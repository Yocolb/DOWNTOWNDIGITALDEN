import { redirect } from "next/navigation"
import Link from "next/link"
import { Facebook, LogOut, Mail, Workflow } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { Button } from "@/components/ui/button"
import { signOut } from "./actions"

export const metadata = {
  title: "Admin | Downtown Digital Den",
  robots: { index: false, follow: false },
}

// Auth-gated, per-request page — never prerender at build time.
export const dynamic = "force-dynamic"

const cards = [
  {
    icon: Facebook,
    title: "Facebook Poster",
    description: "Status and configuration for the Meta / n8n auto-posting integration.",
  },
  {
    icon: Workflow,
    title: "Automations",
    description: "Monitor your n8n workflows and connected accounts.",
  },
  {
    icon: Mail,
    title: "Contact Submissions",
    description: "Messages received through the website contact form.",
  },
]

export default async function AdminPage() {
  // Not set up yet — nothing to authenticate against.
  if (!isSupabaseConfigured) {
    redirect("/login")
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Defense in depth — middleware already guards this route.
  if (!user) {
    redirect("/login")
  }

  // Owner-only: must be on the ADMIN_EMAILS allowlist.
  const allow = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
  if (!user.email || !allow.includes(user.email.toLowerCase())) {
    redirect("/dashboard")
  }

  return (
    <main className="min-h-screen bg-black pb-20 pt-28">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Admin <span className="text-primary glow-text">Dashboard</span>
            </h1>
            <p className="mt-2 text-gray-400">Signed in as {user.email}</p>
          </div>
          <form action={signOut}>
            <Button
              type="submit"
              variant="outline"
              className="flex items-center gap-2 border-border text-white hover:border-primary hover:text-primary"
            >
              <LogOut size={16} />
              Sign out
            </Button>
          </form>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card-hover rounded-xl border border-border bg-card p-6">
              <div className="mb-4 w-fit rounded-full bg-primary/10 p-3">
                <Icon className="text-primary" size={24} />
              </div>
              <h2 className="mb-2 text-lg font-bold">{title}</h2>
              <p className="text-sm text-gray-400">{description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-gray-600">
          This is your private admin area. Wire up the panels above as you build out the Facebook poster and automation
          tooling. See the{" "}
          <Link href="/privacy-policy" className="text-primary underline underline-offset-2">
            privacy policy
          </Link>{" "}
          for how connected data is handled.
        </p>
      </div>
    </main>
  )
}
