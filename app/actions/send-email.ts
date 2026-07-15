"use server"

import { Resend } from "resend"

export async function sendContactEmail(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const message = formData.get("message") as string

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set — cannot send contact email.")
    return { success: false, error: "Email is not configured yet. Please email us directly." }
  }

  // Create the client lazily so a missing key never crashes the page at import time.
  const resend = new Resend(apiKey)

  try {
    const { data, error } = await resend.emails.send({
      from: "contact@downtowndigitalden.com", // You'll need to verify this domain
      to: ["downtowndigitalden@gmail.com"],
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    })

    if (error) {
      console.error("Email error:", error)
      return { success: false, error: "Failed to send email" }
    }

    return { success: true, data }
  } catch (error) {
    console.error("Email error:", error)
    return { success: false, error: "Failed to send email" }
  }
}
