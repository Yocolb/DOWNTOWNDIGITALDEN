"use client"

import { useActionState } from "react"
import { Loader2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { sendContactEmail } from "@/app/actions/send-email"

type State = { success?: boolean; error?: string } | null

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    async (_prev: State, formData: FormData) => sendContactEmail(formData),
    null,
  )

  if (state?.success) {
    return (
      <div className="rounded-2xl border border-primary/40 bg-primary/5 p-8 text-center">
        <h3 className="text-xl font-semibold">Thanks — we&apos;ve got it. 🎉</h3>
        <p className="mt-2 text-muted-foreground">
          We&apos;ll reach out shortly to book your free strategy call.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Name
          </label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email
          </label>
          <Input id="email" name="email" type="email" placeholder="you@business.com" required />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          What can we help with?
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your business and what's on your plate..."
          required
          className="min-h-[140px]"
        />
      </div>

      {state?.error && (
        <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          {state.error}
        </div>
      )}

      <Button type="submit" size="lg" disabled={isPending} className="w-full">
        {isPending ? (
          <>
            <Loader2 size={16} className="mr-1 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Book My Free Call <Send size={16} className="ml-1" />
          </>
        )}
      </Button>
    </form>
  )
}
