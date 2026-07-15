/**
 * Central Stripe env config. Lets the app run before Stripe is set up —
 * only checkout, billing portal, and the webhook require these.
 */
export const STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY
export const STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET

// The Stripe Price ID for the monthly membership (e.g. price_123...).
export const STRIPE_PRICE_ID = process.env.STRIPE_PRICE_ID

export const isStripeConfigured = Boolean(STRIPE_SECRET_KEY && STRIPE_PRICE_ID)
