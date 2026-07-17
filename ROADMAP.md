# Downtown Digital Den — Product Roadmap

_Last updated: 2026-07-15_

**North-star goal:** turn visitors into **booked calls / consultations**, then convert them
into clients and members.

**What we sell (positioning):** AI agents + automations that capture leads and **book
appointments 24/7** — e.g. an AI receptionist powered by an n8n workflow — plus websites and
membership content.

---

## Phase 0 — Baseline (DONE ✅)
- One-page marketing site (hero, portfolio, services, pricing, contact, footer).
- Supabase auth: public signup + login; owner-only `/admin` (email allowlist).
- Stripe membership scaffolding (free + monthly premium), checkout, billing portal, webhook.
- Member `/dashboard` with premium paywall gating.
- Privacy policy (ND LLC), robots/sitemap, performance fixes, graceful env degradation.
- Pushed to GitHub (`main`) on both remotes; ready for Vercel.

## Phase 1 — Capture & convert (IN PROGRESS 🔨)
Goal: every visitor can become a lead, and the site sells the AI-agent story.
- [x] **Contact form → database + email** (leads stored in Supabase `leads` table).
- [x] **"Meet Our AI Agents / How It Works"** section (replaces Meet the Team).
- [x] **Primary CTA = "Book a Free Call"** across hero/nav.
- [x] **Leads visible in `/admin`** dashboard.
- [ ] Real portfolio images + accurate case-study copy _(needs assets)_.
- [ ] Branding polish — final colors/logo/fonts _(needs direction)_.
- [ ] Finalize membership price + tier contents _(needs decision)_.

## Phase 2 — Booking system 📅
Goal: replace "email us" with real scheduling so "Book a Free Call" is one click.
- Integrate scheduling (Cal.com embed or native booking on top of Supabase).
- AI receptionist demo: a live chat/booking widget that shows the n8n flow in action.
- Auto-confirm + calendar sync + reminder emails.
- Track booking source → attribute leads to marketing.

## Phase 3 — Members-only content & app 🔒
Goal: deliver real value behind the paywall (a top "build next" priority).
- Content library (courses/tutorials/videos), gated by subscription.
- Premium downloads (templates, n8n workflow exports, asset packs).
- The members-only "app/tool" — scope TBD (candidate: a self-serve AI-agent builder).
- Community/support space + priority support routing.

## Phase 4 — FB poster (n8n) admin 🤖
Goal: owner tooling to run/monitor the Meta auto-poster (a top "build next" priority).
- Connect Facebook/Instagram accounts (OAuth) and store tokens securely.
- Dashboard: schedule posts, view queue/history, see publish status & basic insights.
- Trigger/monitor n8n workflows from `/admin`.
- Complete Meta app review (privacy policy + data-deletion already in place).

## Phase 5 — Growth & polish 📈
- Blog / SEO resources section for organic traffic.
- Analytics + conversion tracking on the "Book a Call" funnel.
- Email nurture sequences for captured leads (via n8n + Resend).
- Testimonials / social proof, case studies.

---

## Open decisions (need your input)
1. **Portfolio assets** — real screenshots/URLs for your projects (current images 404).
2. **Branding** — keep the dark + neon-cyan look, or evolve colors/logo/fonts?
3. **Membership price** — the real monthly amount (placeholder is $29) and what each tier includes.
4. **Booking tool** — Cal.com/Calendly embed (fast) vs. native booking (more control)?
5. **AI agents** — names/roles to feature (e.g. "Ava – AI Receptionist") and any real demo to link.
