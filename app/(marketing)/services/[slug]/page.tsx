import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, Check } from "lucide-react"
import { services } from "@/lib/site"
import { Container } from "@/components/shared/section"
import { Button } from "@/components/ui/button"
import { CTABand } from "@/components/shared/cta-band"

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) return { title: "Service" }
  return { title: service.title, description: service.outcome }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((s) => s.slug === slug)
  if (!service) notFound()

  const Icon = service.icon
  const others = services.filter((s) => s.slug !== slug).slice(0, 3)

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="glow-orb absolute -top-24 right-0 -z-10 h-80 w-80" aria-hidden />
        <Container className="py-20 md:py-28">
          <div className="max-w-2xl">
            <div className="mb-6 w-fit rounded-2xl bg-primary/10 p-4">
              <Icon className="size-8 text-primary" />
            </div>
            <h1 className="text-balance text-4xl font-bold md:text-5xl">{service.title}</h1>
            <p className="mt-3 text-xl font-medium text-primary">{service.tagline}</p>
            <p className="mt-4 text-lg text-muted-foreground">{service.outcome}</p>
            <Button asChild size="lg" className="group mt-8">
              <Link href="/contact">
                Book a Free Call
                <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <Container className="py-16">
        <div className="rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-muted-foreground">
          <p className="flex items-center gap-2 font-medium text-foreground">
            <Check className="size-5 text-primary" /> Full service page coming soon
          </p>
          <p className="mt-2 text-sm">
            We&apos;re building out detailed breakdowns — what&apos;s included, our process, pricing, and case studies
            for {service.title.toLowerCase()}. In the meantime, book a call and we&apos;ll walk you through it.
          </p>
        </div>

        <h2 className="mb-6 mt-16 text-2xl font-bold">Other services</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {others.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="card-hover group rounded-2xl border border-border bg-card p-6"
            >
              <s.icon className="mb-3 size-6 text-primary" />
              <h3 className="font-semibold group-hover:text-primary">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.tagline}</p>
            </Link>
          ))}
        </div>
      </Container>

      <CTABand />
    </>
  )
}
