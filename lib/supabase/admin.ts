import { createClient } from "@supabase/supabase-js"
import { SUPABASE_URL } from "./config"

/**
 * Service-role Supabase client for trusted server contexts only (e.g. the
 * Stripe webhook). Bypasses Row Level Security — NEVER import this into
 * client components or expose the service role key to the browser.
 */
export function createAdminClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!SUPABASE_URL || !serviceRoleKey) {
    throw new Error(
      "Supabase admin client requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (see STRIPE_SETUP.md).",
    )
  }
  return createClient(SUPABASE_URL, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
