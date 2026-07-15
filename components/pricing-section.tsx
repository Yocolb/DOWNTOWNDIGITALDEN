import Link from "next/link"
import { Check } from "lucide-react"
import AnimateOnScroll from "@/components/animate-on-scroll"
import { Button } from "@/components/ui/button"

// NOTE: This price is display-only marketing copy. The amount actually charged
// is set by your Stripe Price — keep this number in sync with it (STRIPE_SETUP.md).
const PREMIUM_PRICE = "$29"

const tiers = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    description: "Get started and explore the community.",
    features: ["Community access", "Starter template downloads", "Product updates & newsletter"],
    cta: "Join Free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Premium",
    price: PREMIUM_PRICE,
    cadence: "/month",
    description: "Everything you need to build and grow.",
    features: [
      "Members-only web app & automations",
      "Full content & course library",
      "All premium downloads & templates",
      "Priority community & support",
      "Cancel anytime",
    ],
    cta: "Get Premium",
    href: "/signup",
    highlighted: true,
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">
            Become a <span className="text-primary glow-text">Member</span>
          </h2>
        </AnimateOnScroll>
        <AnimateOnScroll delay={100}>
          <p className="mx-auto mb-14 max-w-2xl text-center text-xl text-gray-400">
            Start free, upgrade when you&apos;re ready. Cancel anytime.
          </p>
        </AnimateOnScroll>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {tiers.map((tier, index) => (
            <AnimateOnScroll key={tier.name} delay={index * 100}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border bg-card p-8 ${
                  tier.highlighted ? "border-primary glow-border" : "border-border"
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold">{tier.name}</h3>
                <p className="mt-1 text-sm text-gray-400">{tier.description}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="mb-1 text-gray-400">{tier.cadence}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-gray-300">
                      <Check size={18} className="mt-0.5 shrink-0 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  variant={tier.highlighted ? "default" : "outline"}
                  className={
                    tier.highlighted
                      ? "mt-8 w-full bg-primary text-primary-foreground hover:bg-primary/80"
                      : "mt-8 w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  }
                >
                  <Link href={tier.href}>{tier.cta}</Link>
                </Button>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
