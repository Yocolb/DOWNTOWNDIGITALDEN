import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { services } from "@/lib/site"
import { Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

export function ServicesOverview() {
  return (
    <Section id="services">
      <SectionHeading
        eyebrow="One roof"
        title="Everything digital, under one partner."
        description="Instead of hiring a different vendor for every need, get one senior team that runs it all — with one point of contact and one predictable bill."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={(i % 3) * 0.08}>
            <Link
              href={`/services/${service.slug}`}
              className="card-hover group flex h-full flex-col rounded-2xl border border-border bg-card p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-primary/10 p-3">
                  <service.icon className="size-6 text-primary" />
                </div>
                <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{service.tagline}</p>
              <p className="mt-3 text-sm text-muted-foreground">{service.outcome}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
