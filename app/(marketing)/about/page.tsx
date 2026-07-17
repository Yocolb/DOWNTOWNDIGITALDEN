import type { Metadata } from "next"
import { Handshake, Heart, ShieldCheck, Zap } from "lucide-react"
import { Container, Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"
import { CTABand } from "@/components/shared/cta-band"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description:
    "Downtown Digital Den is a Minot, ND-based digital operations partner helping small businesses simplify and grow — one trusted team for everything digital.",
}

const values = [
  { icon: Handshake, title: "One partner, all in", desc: "We own the whole digital picture so you don't have to coordinate anyone." },
  { icon: Zap, title: "Outcomes over jargon", desc: "We measure success in your leads, time saved, and revenue — not buzzwords." },
  { icon: ShieldCheck, title: "Transparent & no lock-in", desc: "Clear plans, honest pricing, and we earn your business every month." },
  { icon: Heart, title: "Local & personal", desc: "Based in Minot, ND — real people who genuinely care about your success." },
]

export default function AboutPage() {
  return (
    <>
      <Container className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            About us
          </span>
          <h1 className="text-balance text-4xl font-bold md:text-5xl">
            We simplify the digital side of running a business.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            {siteConfig.name} was founded on a simple idea: small-business owners shouldn&apos;t need to hire and
            manage a dozen vendors just to keep up. We bring websites, marketing, AI, automation, IT, branding, and
            business systems under one roof — so you get one trusted team, and your time back.
          </p>
        </div>
      </Container>

      <Section className="border-t border-border bg-muted/30">
        <SectionHeading eyebrow="What we stand for" title="How we operate." />
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <v.icon className="mb-4 size-6 text-primary" />
                <h3 className="mb-2 font-semibold">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTABand title="Let's build something that runs itself." />
    </>
  )
}
