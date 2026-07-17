import type { Metadata } from "next"
import { Container } from "@/components/shared/section"
import { CTABand } from "@/components/shared/cta-band"

export const metadata: Metadata = {
  title: "Our Work",
  description: "Case studies and results from small businesses we run the digital operation for.",
}

export default function WorkPage() {
  return (
    <>
      <Container className="py-20 md:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Our work
          </span>
          <h1 className="text-balance text-4xl font-bold md:text-5xl">Results, not just deliverables.</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            We&apos;re assembling detailed case studies — the businesses we partner with, what we built, and the
            measurable results. Want to be one of them?
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-dashed border-border bg-muted/30 p-10 text-center text-muted-foreground">
          Case studies coming soon.
        </div>
      </Container>

      <CTABand title="Want results like these?" />
    </>
  )
}
