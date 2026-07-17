import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-bg" aria-hidden />
      <div className="glow-orb absolute -top-20 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2" aria-hidden />

      <Container className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
              <Sparkles size={14} className="text-primary" />
              Your all-in-one digital operations partner
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="text-balance text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">
              Run your business.
              <br />
              <span className="text-gradient">We&apos;ll handle the rest.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              One trusted team for your websites, marketing, AI, automation, IT, branding, CRM, and business systems —
              so you stop juggling vendors and get your time back.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="group">
                <Link href="/contact">
                  Book a Free Strategy Call
                  <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <p className="mt-10 text-sm text-muted-foreground">
              Trusted by small businesses to run their entire digital operation.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
