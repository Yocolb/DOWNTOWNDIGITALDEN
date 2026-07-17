import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Container } from "./section"
import { Reveal } from "./reveal"

export function CTABand({
  title = "Ready to hand it off?",
  description = "Book a free strategy call and see how we can run the digital side of your business.",
  primaryLabel = "Book a Free Call",
  primaryHref = "/contact",
}: {
  title?: string
  description?: string
  primaryLabel?: string
  primaryHref?: string
}) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <Reveal className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-background to-accent/10 px-6 py-16 text-center md:px-16">
          <div className="glow-orb absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2" aria-hidden />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold md:text-4xl">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">{description}</p>
            <Button asChild size="lg" className="group mt-8">
              <Link href={primaryHref}>
                {primaryLabel}
                <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
