"use client"

import { useActionState } from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { signup, type SignupState } from "./actions"
import { isSupabaseConfigured } from "@/lib/supabase/config"

export default function SignupPage() {
  const [state, formAction, isPending] = useActionState<SignupState, FormData>(signup, null)
  const error = state && "error" in state ? state.error : null
  const success = state && "success" in state ? state.success : null

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 py-24">
      <div className="glow-orb animate-pulse-glow absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <div className="rounded-2xl border border-white/10 bg-card/80 p-8 backdrop-blur-md">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-3">
              <UserPlus className="text-primary" size={24} />
            </div>
            <h1 className="text-2xl font-bold">
              Create your <span className="text-primary glow-text">account</span>
            </h1>
            <p className="mt-2 text-sm text-gray-400">Join Downtown Digital Den — free to start.</p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-5 rounded-md border border-yellow-500/40 bg-yellow-900/15 p-3 text-center text-sm text-yellow-300">
              Sign-ups aren&apos;t configured yet. Add your Supabase keys to <code>.env.local</code>.
            </div>
          )}

          {success ? (
            <div className="rounded-md border border-green-500/50 bg-green-900/20 p-4 text-center text-sm text-green-400">
              {success}
              <div className="mt-4">
                <Link href="/login" className="text-primary underline underline-offset-2">
                  Go to sign in
                </Link>
              </div>
            </div>
          ) : (
            <form action={formAction} className="space-y-5">
              <div>
                <label htmlFor="fullName" className="mb-2 block text-sm font-medium">
                  Name
                </label>
                <Input
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Your name"
                  className="border-border bg-muted focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className="border-border bg-muted focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium">
                  Password
                </label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  required
                  minLength={8}
                  className="border-border bg-muted focus:border-primary"
                />
              </div>

              {error && (
                <div className="rounded-md border border-red-500/50 bg-red-900/20 p-3 text-center text-sm text-red-400">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isPending}
                className="flex w-full items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/80"
              >
                {isPending ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Creating account...
                  </>
                ) : (
                  "Create Account"
                )}
              </Button>
            </form>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href="/login" className="text-primary underline underline-offset-2 hover:opacity-80">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  )
}
