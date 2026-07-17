import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

export const plans = [
  {
    name: "Starter",
    for: "Getting your foundation right",
    features: ["Professional website", "Branding basics", "Core setup & hosting", "Email support"],
    popular: false,
  },
  {
    name: "Growth",
    for: "Actively growing your business",
    features: [
      "Everything in Starter",
      "Marketing & SEO",
      "AI & automation (lead capture)",
      "CRM & integrations",
      "Monthly reporting",
    ],
    popular: true,
  },
  {
    name: "Operating Partner",
    for: "We run your entire digital operation",
    features: [
      "Everything in Growth",
      "Dedicated team & strategy",
      "Priority support & IT",
      "Ongoing optimization",
      "Quarterly business reviews",
    ],
    popular: false,
  },
]

export function PricingTeaser() {
  return (
    <Section id="pricing">
      <SectionHeading
        eyebrow="Partnership plans"
        title="One flat monthly plan. No surprises."
        description="Pick the level of partnership you need today and scale up as you grow. Every plan is a real team — for less than the cost of one hire."
      />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((plan, i) => (
          <Reveal key={plan.name} delay={i * 0.08}>
            <div
              className={`relative flex h-full flex-col rounded-2xl border bg-card p-8 ${
                plan.popular ? "border-primary shadow-lg shadow-primary/10" : "border-border"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.for}</p>
              <div className="mt-5 text-sm font-medium text-primary">Custom monthly pricing</div>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant={plan.popular ? "default" : "outline"} className="mt-8 w-full">
                <Link href="/contact">Get a Quote</Link>
              </Button>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
