"use client"

import { useActionState } from "react"
import Link from "next/link"
import { ArrowLeft, Loader2, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { login, type LoginState } from "./actions"
import { isSupabaseConfigured } from "@/lib/supabase/config"

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(login, null)

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4">
      {/* Ambient glow */}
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
              <Lock className="text-primary" size={24} />
            </div>
            <h1 className="text-2xl font-bold">
              Welcome <span className="text-primary glow-text">Back</span>
            </h1>
            <p className="mt-2 text-sm text-gray-400">Sign in to your Downtown Digital Den account.</p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-5 rounded-md border border-yellow-500/40 bg-yellow-900/15 p-3 text-center text-sm text-yellow-300">
              Supabase isn&apos;t configured yet. Add your keys to <code>.env.local</code> and restart the dev server.
              See <code>SUPABASE_SETUP.md</code>.
            </div>
          )}

          <form action={formAction} className="space-y-5">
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
                autoComplete="current-password"
                placeholder="••••••••"
                required
                className="border-border bg-muted focus:border-primary"
              />
            </div>

            {state?.error && (
              <div className="rounded-md border border-red-500/50 bg-red-900/20 p-3 text-center text-sm text-red-400">
                {state.error}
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
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="text-primary underline underline-offset-2 hover:opacity-80">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  )
}
