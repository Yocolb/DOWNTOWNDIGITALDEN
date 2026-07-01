"use client"

import { Button } from "@/components/ui/button"
import AnimateOnScroll from "@/components/animate-on-scroll"

export default function HeroSection() {
  const scrollToPortfolio = () => {
    const portfolioSection = document.getElementById("portfolio")
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black/90 z-0"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('/placeholder.svg?height=800&width=800')] bg-repeat opacity-10 z-0"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimateOnScroll>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              We Build <span className="text-primary glow-text">Websites</span>,{" "}
              <span className="text-primary glow-text">Automations</span>, and{" "}
              <span className="text-primary glow-text">AI Agents</span>
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Helping businesses grow through digital firepower — one build at a time.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={400}>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/80"
                onClick={scrollToPortfolio}
              >
                See Our Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-white hover:bg-primary hover:text-primary-foreground"
                onClick={scrollToContact}
              >
                Book a Free Call
              </Button>
            </div>
          </AnimateOnScroll>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  )
}
