import { Container } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

// NOTE: Replace with real aggregate numbers once we have them.
const stats = [
  { value: "6-in-1", label: "Services under one roof" },
  { value: "1", label: "Point of contact, one monthly bill" },
  { value: "24/7", label: "AI agents working your leads" },
  { value: "100%", label: "Done-for-you — you focus on the business" },
]

export function Stats() {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 gap-8 rounded-3xl border border-border bg-card px-6 py-12 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-gradient text-3xl font-bold md:text-4xl">{stat.value}</div>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
