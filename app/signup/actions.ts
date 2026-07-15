"use server"

import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { isSupabaseConfigured } from "@/lib/supabase/config"

export type SignupState = { error: string } | { success: string } | null

export async function signup(_prevState: SignupState, formData: FormData): Promise<SignupState> {
  if (!isSupabaseConfigured) {
    return { error: "Sign-ups aren't configured yet. Add your Supabase keys to .env.local." }
  }

  const fullName = String(formData.get("fullName") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const password = String(formData.get("password") ?? "")

  if (!email || !password) {
    return { error: "Please enter your email and password." }
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  })

  if (error) {
    return { error: error.message }
  }

  // If email confirmation is enabled, there's no session yet.
  if (!data.session) {
    return { success: "Check your email to confirm your account, then sign in." }
  }

  redirect("/dashboard")
}
