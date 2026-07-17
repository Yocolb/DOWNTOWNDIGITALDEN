import type { Metadata } from "next"
import { PricingTeaser } from "@/components/marketing/pricing-teaser"
import { Comparison } from "@/components/marketing/comparison"
import { FAQ } from "@/components/marketing/faq"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, flat monthly partnership plans — Starter, Growth, and Operating Partner. A whole digital team for less than the cost of one hire.",
}

export default function PricingPage() {
  return (
    <>
      <div className="pt-10" />
      <PricingTeaser />
      <Comparison />
      <FAQ />
    </>
  )
}
