import { Check, X } from "lucide-react"
import { Section, SectionHeading } from "@/components/shared/section"
import { Reveal } from "@/components/shared/reveal"

const rows = [
  { feature: "One point of contact", freelancers: false, agency: false, ddd: true },
  { feature: "One predictable monthly bill", freelancers: false, agency: true, ddd: true },
  { feature: "Covers every digital need", freelancers: false, agency: false, ddd: true },
  { feature: "Senior team, no hand-offs", freelancers: false, agency: false, ddd: true },
  { feature: "Local & personal", freelancers: true, agency: false, ddd: true },
  { feature: "No long-term lock-in", freelancers: true, agency: false, ddd: true },
]

function Cell({ ok }: { ok: boolean }) {
  return ok ? (
    <Check className="mx-auto size-5 text-primary" />
  ) : (
    <X className="mx-auto size-5 text-muted-foreground/40" />
  )
}

export function Comparison() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Why we're different"
        title="One partner beats a pile of vendors."
        description="Freelancers leave gaps. Big agencies are expensive and impersonal. We're the middle you've been missing."
      />
      <Reveal className="mt-14">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 overflow-hidden rounded-2xl border border-border">
            <thead>
              <tr className="bg-muted/50 text-sm">
                <th className="p-4 text-left font-medium text-muted-foreground">What matters</th>
                <th className="p-4 font-medium text-muted-foreground">Freelancers</th>
                <th className="p-4 font-medium text-muted-foreground">Big agency</th>
                <th className="bg-primary/10 p-4 font-semibold text-primary">Downtown Digital Den</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.feature} className="border-t border-border text-sm">
                  <td className="border-t border-border p-4 text-left font-medium">{row.feature}</td>
                  <td className="border-t border-border p-4">
                    <Cell ok={row.freelancers} />
                  </td>
                  <td className="border-t border-border p-4">
                    <Cell ok={row.agency} />
                  </td>
                  <td className="border-t border-border bg-primary/5 p-4">
                    <Cell ok={row.ddd} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  )
}
