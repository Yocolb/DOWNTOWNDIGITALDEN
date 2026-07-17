import { Hero } from "@/components/marketing/hero"
import { Problem } from "@/components/marketing/problem"
import { ServicesOverview } from "@/components/marketing/services-overview"
import { Process } from "@/components/marketing/process"
import { Stats } from "@/components/marketing/stats"
import { Comparison } from "@/components/marketing/comparison"
import { Testimonials } from "@/components/marketing/testimonials"
import { PricingTeaser } from "@/components/marketing/pricing-teaser"
import { FAQ } from "@/components/marketing/faq"
import { CTABand } from "@/components/shared/cta-band"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <ServicesOverview />
      <Process />
      <Stats />
      <Comparison />
      <Testimonials />
      <PricingTeaser />
      <FAQ />
      <CTABand />
    </>
  )
}
