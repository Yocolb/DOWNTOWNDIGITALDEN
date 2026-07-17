import type { Metadata } from "next"
import { Mail, MapPin, Clock } from "lucide-react"
import { Container } from "@/components/shared/section"
import { ContactForm } from "@/components/marketing/contact-form"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Book a Free Call",
  description:
    "Book a free strategy call with Downtown Digital Den. Tell us about your business and we'll show you how to run your entire digital operation under one roof.",
}

export default function ContactPage() {
  return (
    <Container className="py-20 md:py-28">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div>
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Let&apos;s talk
          </span>
          <h1 className="text-balance text-4xl font-bold md:text-5xl">Book your free strategy call.</h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            No pressure, no jargon. We&apos;ll learn about your business, spot the biggest opportunities, and show you
            exactly how we&apos;d run the digital side for you.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <Mail className="size-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">Email</div>
                <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground hover:text-primary">
                  {siteConfig.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <MapPin className="size-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">Location</div>
                <p className="text-muted-foreground">
                  {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
                  {siteConfig.address.zip}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-primary/10 p-3">
                <Clock className="size-5 text-primary" />
              </div>
              <div>
                <div className="font-medium">Response time</div>
                <p className="text-muted-foreground">We reply within one business day.</p>
              </div>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  )
}
