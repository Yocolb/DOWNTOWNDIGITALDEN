import { Clock, Layers, PhoneMissed, Wallet } from "lucide-react"
import { Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

const pains = [
  { icon: Layers, text: "Juggling 6 different vendors who don't talk to each other" },
  { icon: Clock, text: "Doing your marketing and admin at 10pm — again" },
  { icon: PhoneMissed, text: "Losing leads because no one answers fast enough" },
  { icon: Wallet, text: "Paying for tools and subscriptions you barely use" },
]

export function Problem() {
  return (
    <Section className="border-t border-border bg-muted/30">
      <SectionHeading
        eyebrow="Sound familiar?"
        title="Running a business is hard enough without running your tech."
        description="Most owners are stuck stitching together freelancers, tools, and half-finished projects. It's expensive, exhausting, and it steals your time."
      />
      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pains.map((pain, i) => (
          <Reveal key={pain.text} delay={i * 0.08}>
            <div className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6">
              <pain.icon className="size-6 text-primary" />
              <p className="text-sm text-muted-foreground">{pain.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
