import { createClient } from "@/lib/supabase/server"

export type Profile = {
  id: string
  email: string | null
  full_name: string | null
  stripe_customer_id: string | null
  subscription_status: string | null
  price_id: string | null
  current_period_end: string | null
  cancel_at_period_end: boolean
}

const PREMIUM_STATUSES = ["active", "trialing"]

/**
 * Loads the current user and their profile row. Returns nulls if not signed in.
 * `isPremium` reflects an active/trialing Stripe subscription.
 */
export async function getSessionProfile() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { user: null, profile: null as Profile | null, isPremium: false }
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const isPremium = Boolean(profile && PREMIUM_STATUSES.includes(profile.subscription_status ?? ""))

  return { user, profile: (profile as Profile) ?? null, isPremium }
}
