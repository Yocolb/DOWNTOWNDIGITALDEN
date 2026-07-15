"use client"
import { useActionState } from "react"
import AnimateOnScroll from "@/components/animate-on-scroll"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MapPin, Send } from "lucide-react"
import { sendContactEmail } from "@/app/actions/send-email"

export default function ContactSection() {
  const [state, formAction, isPending] = useActionState(sendContactEmail, null)

  return (
    <section id="contact" className="relative py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">
            Get in <span className="text-primary glow-text">Touch</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="mx-auto mb-14 max-w-2xl text-center text-xl text-gray-400">
            Ready to start your next digital project? Reach out to us and let's discuss how we can help.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimateOnScroll>
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-gray-400">downtowndigitalden@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/10">
                    <MapPin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Location</h4>
                    <p className="text-gray-400">
                      12 S MAIN ST
                      <br />
                      MINOT, ND 58701
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200}>
            <form action={formAction} className="space-y-6 rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Your name"
                  required
                  className="bg-muted border-border focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  required
                  className="bg-muted border-border focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your project..."
                  required
                  className="bg-muted border-border focus:border-primary min-h-[150px]"
                />
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/80 flex items-center justify-center gap-2"
              >
                {isPending ? (
                  "Sending..."
                ) : (
                  <>
                    Let's Talk <Send size={16} />
                  </>
                )}
              </Button>

              {state?.success && (
                <div className="p-4 bg-green-900/20 border border-green-500 text-green-500 rounded-md text-center">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {state?.error && (
                <div className="p-4 bg-red-900/20 border border-red-500 text-red-500 rounded-md text-center">
                  Sorry, there was an error sending your message. Please try again.
                </div>
              )}
            </form>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
