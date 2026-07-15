import Stripe from "stripe"
import { STRIPE_SECRET_KEY } from "./config"

/**
 * Server-side Stripe client. Throws if called without STRIPE_SECRET_KEY set,
 * so guard with isStripeConfigured before using it.
 */
export function getStripe() {
  if (!STRIPE_SECRET_KEY) {
    throw new Error("Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local (see STRIPE_SETUP.md).")
  }
  return new Stripe(STRIPE_SECRET_KEY, {
    apiVersion: "2026-06-24.dahlia",
    typescript: true,
  })
}
