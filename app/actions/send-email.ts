"use server"

import { Resend } from "resend"
import { createAdminClient } from "@/lib/supabase/admin"

export async function sendContactEmail(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()

  if (!email || !message) {
    return { success: false, error: "Please fill in your email and a message." }
  }

  let savedToDb = false
  let emailed = false

  // 1) Save the lead to the database (best-effort; needs SUPABASE_SERVICE_ROLE_KEY).
  if (process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.NEXT_PUBLIC_SUPABASE_URL) {
    try {
      const admin = createAdminClient()
      const { error } = await admin.from("leads").insert({ name, email, message, source: "contact_form" })
      if (error) {
        console.error("Lead insert error:", error)
      } else {
        savedToDb = true
      }
    } catch (err) {
      console.error("Lead insert threw:", err)
    }
  }

  // 2) Email a notification (best-effort; needs RESEND_API_KEY).
  const apiKey = process.env.RESEND_API_KEY
  if (apiKey) {
    try {
      const resend = new Resend(apiKey)
      const { error } = await resend.emails.send({
        from: "contact@downtowndigitalden.com", // must be a verified domain in Resend
        to: ["downtowndigitalden@gmail.com"],
        replyTo: email,
        subject: `New lead from ${name || email}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name || "—"}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, "<br>")}</p>
        `,
      })
      if (error) {
        console.error("Email error:", error)
      } else {
        emailed = true
      }
    } catch (err) {
      console.error("Email threw:", err)
    }
  }

  // Success if we captured the lead in at least one place.
  if (savedToDb || emailed) {
    return { success: true }
  }
  return {
    success: false,
    error: "We couldn't submit your message right now. Please email downtowndigitalden@gmail.com directly.",
  }
}
