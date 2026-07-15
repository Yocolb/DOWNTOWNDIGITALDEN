# Membership & Stripe — Setup

The site now supports **public sign-up** (free accounts) and a **monthly paid membership**
behind a paywall. Auth is Supabase; billing is Stripe.

- **Free / paid tiers** — anyone can sign up free at `/signup`; paid unlocks premium.
- **`/dashboard`** — member area. Premium sections are gated on an active subscription.
- **`/admin`** — owner-only (email allowlist), separate from members.
- Everything degrades gracefully: if Stripe/Supabase env vars are missing, the public
  site still works and the upgrade button shows a "not configured" note.

---

## 1. Supabase: run the schema

In the Supabase dashboard → **SQL Editor**, paste and run [`supabase/schema.sql`](supabase/schema.sql).
This creates the `profiles` table, Row Level Security, and a trigger that auto-creates a
profile whenever someone signs up.

Then get your **service role key**: Project Settings → API → **`service_role`** (secret).

> Enable public sign-up: Authentication → **Sign In / Providers → Email** → keep
> "Allow new users to sign up" **ON**. Leave email confirmation on for security
> (users get a confirm email before they can sign in).

## 2. Stripe: create the membership product

1. Create a free account at <https://dashboard.stripe.com>. Stay in **Test mode** while developing.
2. **Product catalog → + Add product**:
   - Name: `Premium Membership`
   - Pricing: **Recurring**, **Monthly**, set your price (e.g. `$29.00`).
   - Save, then copy the **Price ID** (`price_...`) — that's `STRIPE_PRICE_ID`.
   - Keep the marketing price in `components/pricing-section.tsx` (`PREMIUM_PRICE`) in sync.
3. **Developers → API keys** → copy the **Secret key** (`sk_test_...`) → `STRIPE_SECRET_KEY`.

## 3. Environment variables

Add to `.env.local` (see `.env.example`):

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...        # secret
ADMIN_EMAILS=you@example.com         # who can reach /admin
STRIPE_SECRET_KEY=sk_test_...        # secret
STRIPE_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...      # from step 4
```

## 4. Webhook (keeps subscription status in sync)

The paywall relies on Stripe telling us when a subscription starts/ends.

**Local development** — use the Stripe CLI:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

It prints a signing secret (`whsec_...`) → put it in `STRIPE_WEBHOOK_SECRET` and restart `npm run dev`.

**Production** — Stripe dashboard → **Developers → Webhooks → Add endpoint**:
- URL: `https://downtowndigitalden.com/api/stripe/webhook`
- Events: `checkout.session.completed`, `customer.subscription.created`,
  `customer.subscription.updated`, `customer.subscription.deleted`
- Copy that endpoint's signing secret into `STRIPE_WEBHOOK_SECRET` on Vercel.

## 5. Test the flow

1. `npm run dev`, sign up at `/signup`, confirm email, sign in → lands on `/dashboard` (Free).
2. Click **Upgrade to Premium** → Stripe Checkout. Use test card `4242 4242 4242 4242`,
   any future expiry, any CVC/ZIP.
3. After paying you return to `/dashboard`; the webhook flips you to **Premium** within a few seconds.
4. **Manage billing** opens the Stripe customer portal (cancel, update card, etc.).

## Files

| File | Purpose |
| --- | --- |
| `supabase/schema.sql` | Profiles table, RLS, signup trigger |
| `lib/stripe/*` | Stripe config + server client |
| `lib/supabase/admin.ts` | Service-role client (webhook only) |
| `lib/profile.ts` | Loads user + subscription status (`isPremium`) |
| `app/signup/`, `app/login/` | Auth pages + actions |
| `app/dashboard/` | Member area, checkout & billing-portal actions |
| `app/api/stripe/webhook/route.ts` | Syncs Stripe → `profiles` |
