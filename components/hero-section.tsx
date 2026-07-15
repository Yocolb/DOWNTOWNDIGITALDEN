"use client"

import { Button } from "@/components/ui/button"
import AnimateOnScroll from "@/components/animate-on-scroll"
import { ArrowRight, Sparkles } from "lucide-react"

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      {/* Grid backdrop */}
      <div className="absolute inset-0 z-0 grid-bg opacity-60" />

      {/* Animated glow orbs */}
      <div className="glow-orb animate-float absolute left-[15%] top-[20%] z-0 h-72 w-72" />
      <div
        className="glow-orb animate-pulse-glow absolute right-[12%] top-[30%] z-0 h-96 w-96"
        style={{ animationDelay: "2s" }}
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <AnimateOnScroll>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
              <Sparkles size={14} />
              Websites · Automations · AI Agents
            </span>
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
              We Build <span className="text-gradient glow-text">Websites</span>,{" "}
              <span className="text-gradient glow-text">Automations</span>, and{" "}
              <span className="text-gradient glow-text">AI Agents</span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <p className="mx-auto mb-8 max-w-2xl text-xl text-gray-300 md:text-2xl">
              Helping businesses grow through digital firepower — one build at a time.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={300}>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="group bg-primary text-primary-foreground hover:bg-primary/80"
                onClick={() => scrollTo("portfolio")}
              >
                See Our Work
                <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-white hover:bg-primary hover:text-primary-foreground"
                onClick={() => scrollTo("contact")}
              >
                Book a Free Call
              </Button>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={400}>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm text-gray-500">
              <span>
                <strong className="text-white">50+</strong> Projects Delivered
              </span>
              <span className="hidden h-4 w-px bg-white/10 sm:block" />
              <span>
                <strong className="text-white">30+</strong> Happy Clients
              </span>
              <span className="hidden h-4 w-px bg-white/10 sm:block" />
              <span>
                <strong className="text-white">5+</strong> Years Experience
              </span>
            </div>
          </AnimateOnScroll>
        </div>
      </div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 z-0 h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  )
}
