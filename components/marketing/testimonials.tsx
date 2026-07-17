import { Star } from "lucide-react"
import { Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

// NOTE: Placeholder testimonials — replace with real client quotes + names/photos.
const testimonials = [
  {
    quote:
      "We went from four different vendors to one team. I stopped chasing people and started getting results. It's the best decision we've made.",
    name: "Business Owner",
    role: "Home Services",
  },
  {
    quote:
      "Their AI setup books appointments for us around the clock. We're capturing leads we used to miss completely.",
    name: "Owner",
    role: "Local Clinic",
  },
  {
    quote:
      "One bill, one point of contact, and everything just works. It feels like having a full digital department without the overhead.",
    name: "Founder",
    role: "Professional Services",
  },
]

export function Testimonials() {
  return (
    <Section className="border-t border-border bg-muted/30">
      <SectionHeading eyebrow="Trusted by owners like you" title="Less stress. More booked business." />
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{t.name}</span>
                <span className="text-muted-foreground"> · {t.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
