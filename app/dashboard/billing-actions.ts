"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { getStripe } from "@/lib/stripe/server"
import { STRIPE_PRICE_ID, isStripeConfigured } from "@/lib/stripe/config"

async function getBaseUrl() {
  const h = await headers()
  const host = h.get("x-forwarded-host") ?? h.get("host")
  const proto = h.get("x-forwarded-proto") ?? "http"
  return `${proto}://${host}`
}

/**
 * Starts a Stripe Checkout session for the monthly membership and redirects
 * the signed-in user to Stripe's hosted checkout.
 */
export async function startCheckout() {
  if (!isStripeConfigured) {
    throw new Error("Stripe is not configured.")
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const stripe = getStripe()
  const admin = createAdminClient()

  // Reuse an existing Stripe customer, or create one and store it.
  const { data: profile } = await admin
    .from("profiles")
    .select("stripe_customer_id, email")
    .eq("id", user.id)
    .single()

  let customerId = profile?.stripe_customer_id ?? undefined
  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email ?? undefined,
      metadata: { supabase_user_id: user.id },
    })
    customerId = customer.id
    await admin.from("profiles").update({ stripe_customer_id: customerId }).eq("id", user.id)
  }

  const baseUrl = await getBaseUrl()
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
    allow_promotion_codes: true,
    success_url: `${baseUrl}/dashboard?checkout=success`,
    cancel_url: `${baseUrl}/dashboard?checkout=cancelled`,
    subscription_data: { metadata: { supabase_user_id: user.id } },
  })

  if (!session.url) throw new Error("Could not create checkout session.")
  redirect(session.url)
}

/**
 * Opens the Stripe billing portal so members can manage or cancel.
 */
export async function openBillingPortal() {
  if (!isStripeConfigured) {
    throw new Error("Stripe is not configured.")
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const admin = createAdminClient()
  const { data: profile } = await admin
    .from("profiles")
    .select("stripe_customer_id")
    .eq("id", user.id)
    .single()

  if (!profile?.stripe_customer_id) redirect("/dashboard")

  const stripe = getStripe()
  const baseUrl = await getBaseUrl()
  const portal = await stripe.billingPortal.sessions.create({
    customer: profile.stripe_customer_id,
    return_url: `${baseUrl}/dashboard`,
  })

  redirect(portal.url)
}
