# Downtown Digital Den — Platform Strategy & Architecture

_Version 1.0 · 2026-07-15 · Status: **DRAFT for approval** (no code until approved)_

> **The platform's one job:** turn a stressed, vendor-juggling small-business owner into a
> long-term Downtown Digital Den partner.
>
> **Core message:** _"Run your business. We'll handle the rest."_

This is a business platform, not a brochure. Every decision below optimizes for **trust → booked
call → signed partner → retained & expanded**.

---

## 1. Brand Strategy

### 1.1 Positioning statement
> For small-business owners drowning in disconnected tools and vendors, **Downtown Digital Den is
> the single digital operations partner** that runs your websites, marketing, AI, automation, IT,
> branding, CRM, and business systems under one roof — so you get one team, one bill, one point of
> contact, and your time back.

### 1.2 Category
We are **not** competing in the crowded "marketing agency" category. We define a new one:

**The Digital Operations Partner** (a.k.a. your outsourced digital department / fractional digital team).

| Alternative | Their pain | Our wedge |
|---|---|---|
| DIY tools | Overwhelming, time-sink, disjointed | We run it for you |
| 5+ freelancers/vendors | Coordination chaos, finger-pointing, inconsistent | One team, one throat to choke |
| Big agencies | Expensive, slow, impersonal, retainer traps | Local, senior, flexible, transparent |
| Hiring in-house | $$$, hard to hire, single point of failure | A whole team for less than one salary |

### 1.3 Brand personality
Confident · Calm · Clear · Competent · Human. We reduce anxiety. We speak in outcomes, never jargon.
Think "trusted operating partner in a hoodie," not "hype agency."

### 1.4 Messaging pillars (repeat everywhere)
1. **One roof** — everything digital, one partner.
2. **Your time back** — we handle it so you can run the business.
3. **Lower cost, less complexity** — one bill vs. many; a team for less than a hire.
4. **Growth on autopilot** — systems, AI, and automation that compound.

### 1.5 Proof themes
Local (Minot, ND) + senior team + measurable outcomes + long-term relationships + real systems (AI/automation) that competitors can't match.

---

## 2. Business Goals

**Primary goal:** Booked **discovery/strategy calls** from qualified SMB owners.

**Secondary goals**
- Convert calls → retained partners (monthly partnership plans / retainers).
- Grow **MRR** and average client LTV via cross-sell (add services over time).
- Build authority & organic pipeline (SEO content, tools, case studies).
- Capture & nurture leads not yet ready to buy.
- Reduce sales friction (self-serve proof, transparent process, easy booking).

**North-star metric:** Qualified calls booked / month → then MRR.

**KPI tree**
- Traffic → Lead rate → Call-booking rate → Show rate → Close rate → Onboarded → Retained (churn) → Expanded (net revenue retention).
- Supporting: organic sessions, Core Web Vitals, CAC, LTV\:CAC, time-to-first-value.

---

## 3. Target Audience

### 3.1 Primary segment
Owners of **established local/regional small businesses** (≈5–50 staff, $500k–$10M revenue),
service-based: contractors/trades, home services, clinics & dental, professional services (law,
accounting, real estate), fitness/wellness, restaurants/retail.

### 3.2 Personas
**"Owner Olivia" — 44, runs a 15-person HVAC company.**
- Goals: more booked jobs, stop losing leads, look professional, stop doing marketing at 10pm.
- Pains: website is stale, 4 different vendors, no one owns results, missed calls = missed money.
- Objections: "I've been burned by agencies," "Is this just another monthly bill?"
- Trigger: growth plateau, a competitor looks slicker, tech overwhelm.

**"Founder Frank" — 38, growing multi-location clinic.**
- Goals: systematize operations, CRM + intake automation, consistent brand across locations.
- Pains: duct-taped tools, staff wasting hours on manual admin, no single source of truth.
- Objection: "Can one partner really do all of this well?"

**"Solo-scaling Sam" — 31, service solopreneur going from 1 → team.**
- Goals: professional presence, automate lead capture/booking, look bigger than they are.
- Objection: budget sensitivity → needs a clear entry tier.

### 3.3 Anti-personas (disqualify politely)
Enterprises, other agencies, zero-budget DIY hobbyists, one-off "just build me a cheap site" buyers.

---

## 4. Customer Journey

| Stage | Mindset | Touchpoints | Our job |
|---|---|---|---|
| **Awareness** | "I'm overwhelmed / losing leads" | Google, referral, social, GBP | Get found; name the pain |
| **Consideration** | "Can one partner fix this?" | Home, Services, How It Works, Case Studies | Prove breadth + results |
| **Evaluation** | "Are they legit & affordable?" | Pricing, About, Reviews, FAQ | Build trust, remove risk |
| **Decision** | "Let's talk" | Book-a-Call, Free Audit | Frictionless booking |
| **Onboarding** | "Did I choose right?" | Discovery call, portal onboarding | Fast first value |
| **Retention** | "Are they delivering?" | Client Portal, reports, support | Visible ongoing value |
| **Expansion** | "What else can they do?" | Portal upsells, QBRs | Cross-sell services |
| **Advocacy** | "You should call them" | Referral, review requests | Turn clients into channel |

---

## 5. Conversion Funnel

```
TOFU  Blog / SEO / GBP / Social ──► Free tools (ROI calc, Digital Audit)   ─┐
                                                                            │ micro-convert: newsletter, download
MOFU  Services + How It Works + Case Studies + "vs. hiring 6 vendors"  ─────┤
                                                                            │ micro-convert: save quote, follow
BOFU  Pricing + Reviews + FAQ + Book-a-Call ───────────────────────────────┤
                                                                            ▼
CLOSE Discovery call ─► Proposal ─► Sign ─► Portal onboarding
RETAIN/EXPAND  Client Portal · reports · QBRs · add services
```

**Primary conversion:** Book a Free Strategy Call.
**Secondary conversion (lead magnet):** "Get a Free Digital Audit" → email + auto-qualification.
**Micro-conversions:** newsletter, resource downloads, ROI calculator result.

---

## 6. Information Architecture

Top-level nav (max 6 items + 2 CTAs):

- **Services** (mega-menu → 7 service pages + "All Services")
- **Solutions** (by industry &/or by outcome) *(phase 2)*
- **Work** (case studies)
- **Pricing** (partnership plans)
- **Resources** (blog, guides, tools) *(phase 2 for blog)*
- **About**
- CTA: **Book a Call** (primary) · **Client Login** (secondary)

Footer = full sitemap + trust + newsletter + legal + local NAP.

---

## 7. Sitemap

```
/                              Home
/services                      Services overview (hub)
  /services/websites           Websites & Web Apps
  /services/marketing          Marketing & SEO
  /services/ai-automation      AI & Automation (incl. AI receptionist / n8n)
  /services/it-support         IT & Support
  /services/branding           Branding & Design
  /services/crm-systems        CRM & Business Systems
/solutions                     Solutions hub (by industry)         [phase 2]
  /solutions/[industry]        e.g. /solutions/home-services       [phase 2]
/how-it-works                  Our process / partnership model
/work                          Case studies index
  /work/[slug]                 Case study detail
/pricing                       Partnership plans
/about                         Story, mission, team, values
/resources                     Content hub                          [phase 2]
  /resources/blog              Blog index
  /resources/blog/[slug]       Article
  /resources/guides/[slug]     Long-form guides / lead magnets
  /tools/digital-audit         Free audit lead magnet
  /tools/roi-calculator        Interactive ROI calculator
/contact                       Contact + book a call
/book                          Booking page (calendar)
/privacy-policy                Legal (exists)
/terms                         Legal
/login  /signup                Auth
/dashboard                     CLIENT PORTAL (auth)
  /dashboard/projects          Active projects & status
  /dashboard/requests          Submit/track service requests
  /dashboard/documents         Files & deliverables (Supabase Storage)
  /dashboard/billing           Plan, invoices (Stripe portal)
  /dashboard/reports           Performance reports
/admin                         Owner/team back office (leads, content, clients)
```

---

## 8. Page-by-Page Breakdown

Each page answers the five questions: _Why am I here? Why trust you? What problem do you solve?
Why are you different? What next?_

### 8.1 Home `/`
**Purpose:** Communicate the one message and drive the call.
**Sections (in order) & why:**
1. **Hero** — headline "Run your business. We'll handle the rest." + subhead + primary CTA (Book a Call) + secondary (See How It Works) + trust strip (client logos / "trusted by X local businesses"). *Why: instant clarity + conversion.*
2. **The problem** — "Juggling 6 vendors, a dozen logins, and still doing it at midnight?" (empathy). *Why: name the pain → resonance.*
3. **The solution / one roof** — visual of all services unified under DDD. *Why: the core reframe.*
4. **Services overview grid** — 7 service cards linking to detail pages. *Why: breadth + navigation.*
5. **How it works** — 3–4 step partnership process. *Why: reduce uncertainty.*
6. **Outcomes / stats** — measurable results (leads ↑, hours saved, cost ↓). *Why: proof.*
7. **Case study spotlight** — 1 featured, link to /work. *Why: credible proof.*
8. **Why different** — comparison vs. freelancers/agencies/in-house. *Why: differentiation.*
9. **Testimonials** — carousel + review sources. *Why: social proof.*
10. **Pricing teaser** — plans preview → /pricing. *Why: qualify + transparency.*
11. **AI & automation highlight** — the receptionist/n8n story (our unfair advantage). *Why: modern edge.*
12. **FAQ** — top objections. *Why: remove friction.*
13. **Final CTA band** — "Ready to hand it off?" Book a Call. *Why: last conversion.*
**Primary CTA:** Book a Free Strategy Call. **Secondary:** See How It Works / Free Digital Audit.

### 8.2 Services hub `/services`
**Purpose:** Prove full breadth; route to the right service.
**Sections:** intro (one roof), service cards (all 7 w/ outcomes), "not sure? book a call / take the audit", process teaser, CTA.
**CTA:** Book a Call · secondary: individual service.

### 8.3 Service detail (×7) `/services/[service]`
**Template sections:** hero (problem→outcome for that service) · what's included · how we do it · outcomes/metrics · relevant case study · related services (cross-sell) · FAQ · CTA.
**Why:** each is an SEO landing page for a service keyword + conversion page. **CTA:** Book a Call / Get this handled.

### 8.4 How It Works `/how-it-works`
**Purpose:** De-risk by showing the partnership model.
**Sections:** the DDD model (one team/one bill/one contact) · step-by-step (Audit → Plan → Build → Run → Grow) · what onboarding looks like · the portal preview · guarantees/no-lock-in · CTA.

### 8.5 Work / Case Studies `/work` + `/work/[slug]`
**Index:** filterable grid (by service/industry) + featured. **Detail:** client + challenge + what we did (services used) + results (metrics) + testimonial + visuals + CTA "get results like these."
**Why:** the highest-trust asset.

### 8.6 Pricing `/pricing`
**Purpose:** Qualify + set expectations + reduce sales friction.
**Model recommendation:** **Partnership plans (monthly retainers)**, tiered — e.g. **Starter / Growth / Operating Partner** — plus "Custom." Show what's included, who it's for, and a clear "not sure → book a call." (Optional: keep the existing free/paid membership as a light entry point or fold it into Starter — decision needed.)
**Sections:** plan cards · comparison table · what's always included · FAQ · guarantee · CTA.

### 8.7 About `/about`
**Purpose:** Human trust — who's behind the promise.
**Sections:** origin story & mission ("we simplify") · values · team (real faces, Minot ND) · why we exist · community/local · CTA.

### 8.8 Resources `/resources` *(phase 2)*
Blog (SEO engine), guides (lead magnets), tools (ROI calculator, Digital Audit). Each article: TOC, related, CTA, newsletter.

### 8.9 Contact / Book `/contact`, `/book`
**Purpose:** Frictionless conversion. Booking calendar (Cal.com embed or native), short form (name, email, business, biggest challenge), response promise, alt contact, map/local.

### 8.10 Client Portal `/dashboard/*` (auth)
**Purpose:** Deliver visible ongoing value = retention + expansion.
Dashboard (status at a glance) · Projects (progress/milestones) · Requests (submit/track work) · Documents (Storage) · Billing (Stripe portal) · Reports (performance). **This is the retention engine.**

### 8.11 Admin `/admin` (owner/team)
Leads inbox (exists) · clients & projects · content (case studies, posts, testimonials) · FB poster/n8n tools · settings.

---

## 9. Homepage Wireframe (desktop)

```
┌───────────────────────────────────────────────────────────────┐
│ LOGO      Services▾  Work  Pricing  Resources  About   [Login] [Book a Call] │  sticky, shrinks on scroll
├───────────────────────────────────────────────────────────────┤
│                     ● subtle animated glow                     │
│           RUN YOUR BUSINESS. WE'LL HANDLE THE REST.            │  H1 (gradient accent)
│     One partner for websites, marketing, AI, automation,       │  subhead
│               IT, branding, CRM & business systems.            │
│        [ Book a Free Strategy Call → ]   [ See How It Works ]  │  primary + secondary
│     ✦ Trusted by local businesses   ▪▪▪▪ client logos ▪▪▪▪     │  trust strip
├───────────────────────────────────────────────────────────────┤
│  THE PROBLEM: 6 vendors, 12 logins, and you're still doing it. │  empathy row (icons)
├───────────────────────────────────────────────────────────────┤
│  ONE ROOF  →  [ hub diagram: DDD in center, 7 services around ]│  the reframe (animated)
├───────────────────────────────────────────────────────────────┤
│  SERVICES GRID  [Web][Marketing][AI/Auto][IT][Brand][CRM][Sys] │  7 cards → detail
├───────────────────────────────────────────────────────────────┤
│  HOW IT WORKS   1 Audit → 2 Plan → 3 Build → 4 Run & Grow      │  process timeline
├───────────────────────────────────────────────────────────────┤
│  OUTCOMES   [+142% leads] [30 hrs/mo saved] [-38% tool cost]   │  count-up stats
├───────────────────────────────────────────────────────────────┤
│  CASE STUDY SPOTLIGHT  (image + result + quote)   → /work      │
├───────────────────────────────────────────────────────────────┤
│  WHY DIFFERENT  comparison table (DDD vs freelancers/agency)   │
├───────────────────────────────────────────────────────────────┤
│  TESTIMONIALS  ◄ carousel ►   ★★★★★ Google reviews             │
├───────────────────────────────────────────────────────────────┤
│  PRICING TEASER  Starter · Growth · Operating Partner → /pricing│
├───────────────────────────────────────────────────────────────┤
│  AI EDGE  "Your AI receptionist books jobs 24/7" (n8n)         │  differentiator
├───────────────────────────────────────────────────────────────┤
│  FAQ  accordion (top 6 objections)                             │
├───────────────────────────────────────────────────────────────┤
│  FINAL CTA BAND  "Ready to hand it off?"  [ Book a Call → ]    │
├───────────────────────────────────────────────────────────────┤
│  FOOTER  services · company · resources · newsletter · NAP · legal │
└───────────────────────────────────────────────────────────────┘
```

---

## 10. Navigation Structure

- **Header (sticky, shrinks on scroll):** Logo · Services (mega-menu) · Work · Pricing · Resources · About · **Book a Call** (primary btn) · **Client Login** (ghost).
- **Services mega-menu:** 2-col — 7 services with icons + one-line outcomes; right rail "Not sure? → Free Digital Audit / Book a Call."
- **Mobile:** hamburger → full-screen drawer, accordion for Services, persistent Book-a-Call button.
- **Footer:** 4 columns (Services, Company, Resources, Legal) + newsletter + social + NAP + copyright.
- **Portal nav:** left sidebar (Dashboard, Projects, Requests, Documents, Reports, Billing) + top bar (company switcher, user menu).

---

## 11. Component Hierarchy

```
<RootLayout>
 ├─ (marketing) layout: <SiteHeader/> <main> <SiteFooter/>
 │   ├─ Home: Hero, ProblemRow, OneRoofDiagram, ServicesGrid, ProcessTimeline,
 │   │        StatsBand, CaseStudySpotlight, ComparisonTable, TestimonialCarousel,
 │   │        PricingTeaser, AIEdge, FAQAccordion, CTABand
 │   ├─ ServiceDetail: ServiceHero, IncludedList, ProcessSteps, OutcomeStats,
 │   │        RelatedCaseStudy, RelatedServices, FAQAccordion, CTABand
 │   ├─ Work: CaseStudyFilter, CaseStudyCard[]  → CaseStudyDetail
 │   ├─ Pricing: PricingCard[], ComparisonTable, FAQAccordion, GuaranteeBadge
 │   └─ shared: SectionHeading, Container, Reveal (motion), Badge, Button, Icon
 ├─ (auth) layout: minimal — <AuthCard/> (Login/Signup)
 └─ (portal) layout: <PortalSidebar/> <PortalTopbar/>
     └─ DashboardCard, ProjectTable, RequestForm, FileUploader, InvoiceList, ReportChart
```

**Reusable UI (shadcn-based):** Button, Card, Badge, Accordion, Dialog, Sheet (mobile nav),
Tabs, Table, Form+Input+Textarea+Select, Avatar, Tooltip, Toast/Sonner, NavigationMenu (mega-menu),
Carousel, Skeleton, Separator.

**Custom composites:** `Section`, `Container`, `SectionHeading`, `Reveal`, `Stat`, `ServiceCard`,
`ProcessTimeline`, `ComparisonTable`, `TestimonialCarousel`, `LogoCloud`, `CaseStudyCard`,
`PricingCard`, `FAQAccordion`, `CTABand`, `LeadForm`, `BookingEmbed`, `Marquee`.

---

## 12. Design System

> Recommendation: **evolve, don't abandon** the current dark + neon-cyan identity, but make it feel
> like a premium operating partner (more depth, more whitespace, add a light mode). Final palette is
> a branding decision — see open questions.

**Color tokens (HSL, dark-first; add light mode):**
- `--background` near-black `#0A0B0D` / light `#FFFFFF`
- `--foreground` `#FAFAFA` / `#0A0B0D`
- `--primary` electric cyan `180 100% 50%` (keep) — used sparingly for CTAs/accents
- `--secondary`/surfaces: slate `#12141A`, `#1A1D25`
- `--accent-2` (optional) confident indigo/blue for depth
- Semantic: success, warning, destructive, muted, border, ring.

**Typography:** Display = **Space Grotesk** (keep); Body = **Inter** (add, for readability/AA). Scale
type with a modular ratio; generous line-height for body.

**Spacing/Layout:** 4px base scale; container max-w 1200–1280; section rhythm `py-24`; 12-col grid.
**Radius:** md `0.625rem`; cards `1rem`. **Elevation:** soft shadows + subtle cyan glow on primary.
**Iconography:** lucide-react, 1.5px stroke, consistent sizing.
**States:** focus-visible rings (AA), hover lifts, disabled, loading skeletons.
**Accessibility:** WCAG AA contrast, keyboard nav, aria labels, `prefers-reduced-motion`, semantic HTML, alt text.

---

## 13. Content Strategy

- **Voice:** confident, clear, reassuring, outcome-led, zero jargon. Speak to time & money saved.
- **Headline formula:** [Outcome] without [pain]. e.g. "More booked jobs, without lifting a finger."
- **Every page** leads with the customer's problem, then our outcome, then proof, then CTA.
- **Content types:** service pages (conversion+SEO), case studies (proof), comparison ("vs. hiring
  6 vendors"), guides/lead magnets, blog clusters, FAQ, tools (ROI calc, audit).
- **Editorial cadence (phase 2):** 2–4 SEO articles/mo in topic clusters mapped to services + local.
- **Proof library:** collect metrics, quotes, logos, before/after from every client (feeds case studies).

---

## 14. CTA Strategy

- **Global primary (one per page):** **Book a Free Strategy Call.** Sticky in header; repeated in
  hero, mid-page, and a final CTA band.
- **Lead magnet (secondary):** **Get a Free Digital Audit** (captures leads not ready to call).
- **Micro-CTAs:** newsletter, download guide, ROI calculator, "save this plan."
- **Portal CTA:** existing clients → "Request work" / "Add a service" (expansion).
- **Rules:** never two competing primaries; buttons state the outcome ("Get this handled") not the
  mechanic ("Submit"); every page ends in a CTA band.

**Per-page primary CTA map**

| Page | Primary | Secondary |
|---|---|---|
| Home | Book a Call | Free Digital Audit |
| Service detail | Book a Call | See related work |
| Work | Get results like these | Book a Call |
| Pricing | Book a Call | Compare plans |
| About | Book a Call | Meet the team |
| Resources/blog | Free Digital Audit | Newsletter |
| Contact | Book a Call | Email us |

---

## 15. SEO Strategy

**Technical:** SSR/SSG via Server Components; per-route `metadata` (title/desc/OG/Twitter);
`sitemap.ts` + `robots.ts` (exist); canonical URLs; JSON-LD structured data — `Organization`,
`LocalBusiness` (NAP, geo, hours), `Service`, `FAQPage`, `BreadcrumbList`, `Article`, `Review`;
image optimization; Core Web Vitals budget; clean semantic HTML.

**Content/keywords:** topic clusters — pillar = each service page; supporting = blog articles;
**local + service** intent ("small business website Minot ND", "marketing automation for small
business", "all-in-one digital services for small business", "AI receptionist for [industry]").
**Programmatic (phase 2):** services × industries landing pages (`/solutions/[industry]`).

**Local SEO:** Google Business Profile, consistent NAP everywhere, local schema, reviews strategy.
**Measurement:** GA4 + Vercel Analytics + Search Console; track call bookings as conversions.

---

## 16. Trust-Building Elements (use liberally)

Client logos · star ratings + Google reviews · case studies with hard metrics · named testimonials
with photos · real team faces + local Minot ND presence · transparent pricing · **no long-term
lock-in / satisfaction guarantee** · clear process · response-time promise · "one point of contact"
· partner badges (Meta, Google, Vercel, Stripe) · security/privacy (RLS, data-deletion) · FAQ ·
years in business / projects delivered counters.

---

## 17. Supabase Database Schema

> Extends the existing `profiles` + `leads`. RLS on everything. Public/marketing content is
> readable by anon (published only); client data is scoped by `company_id`; writes via service role
> or scoped policies; admin/team gated by role.

```
profiles            id(uuid,pk→auth.users) email full_name avatar_url
                    role(enum: client|team|admin) company_id(fk) 
                    stripe_customer_id subscription_status price_id current_period_end
companies           id(pk) name slug industry website logo_url primary_contact_id created_at
leads               id(pk) name email phone company message service_interest(text[])
                    source status(enum: new|qualified|booked|won|lost) assigned_to created_at
services            id(pk) slug title excerpt icon body(mdx) order published  -- dynamic service pages
case_studies        id(pk) slug title client_name industry challenge solution
                    services(text[]) results(jsonb: metric→value) cover_url gallery(text[])
                    testimonial_id(fk) featured published published_at
testimonials        id(pk) author role company quote avatar_url rating source featured published
posts               id(pk) slug title excerpt body(mdx) cover_url author_id
                    category tags(text[]) published published_at seo(jsonb)
bookings            id(pk) lead_id(fk) name email business preferred_time status
                    cal_event_id created_at   -- or delegate entirely to Cal.com
projects            id(pk) company_id(fk) name status(enum) service progress(int)
                    start_date target_date created_at
project_updates     id(pk) project_id(fk) title body author_id created_at
requests            id(pk) company_id(fk) created_by(fk) title description
                    type status(enum: open|in_progress|done) priority created_at
documents           id(pk) company_id(fk) project_id(fk?) name storage_path
                    size mime uploaded_by created_at   -- Supabase Storage
reports             id(pk) company_id(fk) period metrics(jsonb) file_path created_at
newsletter_subs     id(pk) email source status created_at
resources           id(pk) slug title type(guide|tool) gated(bool) file_path published
```

**Storage buckets:** `public-media` (case study images, avatars — public), `client-documents`
(private, RLS by company), `resources` (gated downloads).
**Edge Functions:** Stripe webhook (exists as route → can move to Edge), lead routing/notify,
audit-request processor, scheduled report generation, n8n triggers.

---

## 18. Next.js Folder Architecture (scalable)

```
app/
  (marketing)/
    layout.tsx                # SiteHeader + SiteFooter
    page.tsx                  # Home
    services/page.tsx
    services/[service]/page.tsx
    solutions/[industry]/page.tsx
    how-it-works/page.tsx
    work/page.tsx
    work/[slug]/page.tsx
    pricing/page.tsx
    about/page.tsx
    resources/(blog|guides)/...
    contact/page.tsx
    book/page.tsx
  (auth)/
    layout.tsx
    login/page.tsx
    signup/page.tsx
  (portal)/
    dashboard/layout.tsx      # PortalSidebar + Topbar (auth-guarded)
    dashboard/page.tsx
    dashboard/projects/page.tsx
    dashboard/requests/page.tsx
    dashboard/documents/page.tsx
    dashboard/billing/page.tsx
    dashboard/reports/page.tsx
  admin/...                   # owner/team back office
  api/
    stripe/webhook/route.ts
    leads/route.ts
  layout.tsx  globals.css  robots.ts  sitemap.ts
components/
  ui/            # shadcn primitives
  marketing/     # Hero, ServicesGrid, ProcessTimeline, ComparisonTable, ...
  portal/        # DashboardCard, ProjectTable, RequestForm, FileUploader, ...
  shared/        # Section, Container, SectionHeading, Reveal, CTABand, LeadForm
lib/
  supabase/      # client, server, admin, middleware, config (exist)
  stripe/        # config, server (exist)
  seo/           # metadata helpers, json-ld builders
  utils.ts  validations.ts (zod)
content/         # MDX for blog/guides/services (or DB-driven)
hooks/  types/  emails/ (react-email templates)
docs/            # STRATEGY.md, ROADMAP.md
supabase/        # schema.sql, migrations/
```

Principles: **Server Components by default** (client only for interactivity/motion); route groups
isolate marketing vs. auth vs. portal layouts; colocate section components; typed data access in `lib`.

---

## 19. Animation & Interaction (Framer Motion)

- Scroll-reveal (`Reveal` wrapper): fade + rise, staggered children per section.
- Hero: subtle animated gradient/parallax glow; respects reduced-motion.
- Stats: count-up on in-view.
- One-Roof diagram: services animate into the hub (the signature moment).
- Cards: hover lift + border glow; magnetic primary buttons (subtle).
- Nav: sticky shrink + backdrop blur on scroll; mega-menu fade/slide.
- Logo cloud / testimonials: marquee + carousel.
- Page transitions: light fade between routes.
- **Always** gate motion behind `prefers-reduced-motion` and keep it purposeful (never janky/slow).

---

## 20. Future Scalability

- **Productized services / e-commerce:** buy fixed-scope packages online (Stripe).
- **Client portal depth:** approvals, time tracking, chat, real-time (Supabase Realtime).
- **Programmatic SEO:** services × industries pages at scale.
- **CMS:** MDX now → move case studies/posts/services fully DB-driven with an admin editor.
- **AI features productized:** the AI receptionist/n8n as a sellable, self-serve product with usage billing.
- **Team & roles:** multi-user client accounts, team assignments, permissions.
- **Multi-location / white-label / i18n** as the client base grows.
- **Integrations:** Cal.com, n8n, HubSpot/CRM sync, QuickBooks, analytics dashboards in-portal.

---

## 21. How this relates to the current baseline

The existing site already gives us: Next.js 15 + Tailwind + shadcn, Supabase auth (signup/login,
admin allowlist), Stripe scaffolding, `leads` capture, privacy policy, robots/sitemap, perf setup.
**Migration path:** restructure into route groups → build the marketing pages against this strategy
→ evolve "membership" into **partnership plans + client portal** → layer in Resources/SEO and the
FB-poster admin per `ROADMAP.md`. Framer Motion + shadcn `NavigationMenu` (mega-menu) + Inter font
are the main net-new additions.

---

## 22. Decisions (resolved 2026-07-15)

1. **Pricing model:** ✅ **Partnership retainers** — Starter / Growth / Operating Partner. The old
   free/paid membership is **retired** (Stripe stays for retainer billing).
2. **Branding:** ✅ **Full rebrand** — new palette/logo/fonts. Direction being selected (see below).
3. **Booking:** ✅ **Native Supabase booking** system (own the data & flow; no third-party embed).
4. **Build order:** ✅ **Restructure + Home first** — route groups + design system, then rebuild Home.
   Then: Services hub + 7 details → How It Works → Work → Pricing → About → Contact/Book → Portal → Resources.
5. **Content/assets:** _still open_ — real case studies, testimonials, logos, team photos, service copy.
   Placeholder/AI-generated visuals to be used meanwhile (confirm).

_Impact of the rebrand + native booking + retainers:_ the design-system tokens in §12 will be
replaced by the chosen brand direction; §17 schema adds `bookings`/availability tables for native
scheduling and drops membership-specific assumptions in favor of retainer plans.
```
