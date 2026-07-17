import { Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

const steps = [
  {
    title: "Audit",
    description: "We review your website, tools, and marketing to find what's costing you time, leads, and money.",
  },
  {
    title: "Plan",
    description: "You get one clear roadmap and a flat monthly plan — no surprise invoices, no vendor chaos.",
  },
  {
    title: "Build",
    description: "Our team executes: site, automations, branding, systems — done right, done for you.",
  },
  {
    title: "Run & Grow",
    description: "We manage, monitor, and improve it every month, so your digital operation keeps compounding.",
  },
]

export function Process() {
  return (
    <Section id="how-it-works" className="border-t border-border bg-muted/30">
      <SectionHeading
        eyebrow="How it works"
        title="A simple partnership, built to remove work from your plate."
      />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-4">
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1}>
            <div className="relative h-full rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex size-11 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {i + 1}
              </div>
              <h3 className="mb-2 font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
