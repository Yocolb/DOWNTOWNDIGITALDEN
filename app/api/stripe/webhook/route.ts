import { NextResponse, type NextRequest } from "next/server"
import type Stripe from "stripe"
import { getStripe } from "@/lib/stripe/server"
import { STRIPE_WEBHOOK_SECRET, isStripeConfigured } from "@/lib/stripe/config"
import { createAdminClient } from "@/lib/supabase/admin"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

// Read the current period end from the subscription (location varies by API version).
function getPeriodEnd(sub: Stripe.Subscription): string | null {
  const anySub = sub as unknown as {
    current_period_end?: number
    items?: { data?: Array<{ current_period_end?: number }> }
  }
  const ts = anySub.current_period_end ?? anySub.items?.data?.[0]?.current_period_end
  return ts ? new Date(ts * 1000).toISOString() : null
}

async function syncSubscription(sub: Stripe.Subscription) {
  const admin = createAdminClient()
  const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer.id
  const userId = sub.metadata?.supabase_user_id

  const update = {
    subscription_status: sub.status,
    price_id: sub.items.data[0]?.price.id ?? null,
    current_period_end: getPeriodEnd(sub),
    cancel_at_period_end: sub.cancel_at_period_end ?? false,
    stripe_customer_id: customerId,
  }

  // Prefer matching by the user id we stashed in metadata; fall back to customer id.
  if (userId) {
    await admin.from("profiles").update(update).eq("id", userId)
  } else {
    await admin.from("profiles").update(update).eq("stripe_customer_id", customerId)
  }
}

export async function POST(req: NextRequest) {
  if (!isStripeConfigured || !STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 })
  }

  const body = await req.text()
  const signature = req.headers.get("stripe-signature")
  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 })
  }

  const stripe = getStripe()
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, signature, STRIPE_WEBHOOK_SECRET)
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature"
    return NextResponse.json({ error: `Webhook signature verification failed: ${message}` }, { status: 400 })
  }

  try {
    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
        await syncSubscription(event.data.object as Stripe.Subscription)
        break

      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session
        if (session.subscription) {
          const subId =
            typeof session.subscription === "string" ? session.subscription : session.subscription.id
          const sub = await stripe.subscriptions.retrieve(subId)
          await syncSubscription(sub)
        }
        break
      }

      default:
        // Unhandled event types are fine to ignore.
        break
    }
  } catch (err) {
    console.error("Stripe webhook handler error:", err)
    return NextResponse.json({ error: "Handler error" }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
