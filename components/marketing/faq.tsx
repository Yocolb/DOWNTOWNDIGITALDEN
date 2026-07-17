import { Section, SectionHeading } from "@/components/shared/section"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    q: "Do I really get everything from one team?",
    a: "Yes. Websites, marketing, AI & automation, IT, branding, and CRM/business systems all run through one partner with a single point of contact — no juggling vendors.",
  },
  {
    q: "How much does it cost?",
    a: "We work on flat monthly partnership plans tailored to what you need — typically far less than hiring in-house or stacking multiple vendors. Book a call and we'll scope a plan and quote.",
  },
  {
    q: "Am I locked into a long contract?",
    a: "No long-term lock-in. We earn your business every month by delivering results and staying transparent.",
  },
  {
    q: "What if I already have a website or tools?",
    a: "Great — we'll audit what you have, keep what works, and improve the rest. You don't start from scratch.",
  },
  {
    q: "How fast can we get started?",
    a: "Most partnerships kick off within a week of your strategy call. We start with a quick audit and a clear plan.",
  },
  {
    q: "Where are you located?",
    a: "We're based in Minot, North Dakota, and work with small businesses locally and remotely.",
  },
]

export function FAQ() {
  return (
    <Section id="faq" className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Everything you're probably wondering." />
        <Accordion type="single" collapsible className="mt-10 w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-base font-medium">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  )
}
