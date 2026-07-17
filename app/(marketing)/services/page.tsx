import type { Metadata } from "next"
import { ServicesOverview } from "@/components/marketing/services-overview"
import { Process } from "@/components/marketing/process"
import { CTABand } from "@/components/shared/cta-band"

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, marketing, AI & automation, IT, branding, and CRM & business systems — every digital service your small business needs, under one roof.",
}

export default function ServicesPage() {
  return (
    <>
      <div className="pt-10" />
      <ServicesOverview />
      <Process />
      <CTABand />
    </>
  )
}
