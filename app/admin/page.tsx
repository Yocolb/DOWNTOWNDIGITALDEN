import { redirect } from "next/navigation"
import Link from "next/link"
import { Facebook, LogOut, Mail, Workflow } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { isSupabaseConfigured } from "@/lib/supabase/config"
import { Button } from "@/components/ui/button"
import { signOut } from "./actions"

export const metadata = {
  title: "Admin | Downtown Digital Den",
  robots: { index: false, follow: false },
}

// Auth-gated, per-request page — never prerender at build time.
export const dynamic = "force-dynamic"

type Lead = {
  id: string
  name: string | null
  email: string
  message: string | null
  source: string
  created_at: string
}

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
]

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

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

  // Load recent leads (needs the service-role key).
  let leads: Lead[] = []
  let leadsNote: string | null = null
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const admin = createAdminClient()
      const { data, error } = await admin
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(25)
      if (error) leadsNote = `Could not load leads: ${error.message}`
      else leads = (data as Lead[]) ?? []
    } catch {
      leadsNote = "Could not connect to the database."
    }
  } else {
    leadsNote = "Add SUPABASE_SERVICE_ROLE_KEY to your env to capture and view leads."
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

        {/* Leads */}
        <div className="mb-12">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Mail className="text-primary" size={20} />
              Leads
            </h2>
            <span className="text-sm text-gray-500">{leads.length} recent</span>
          </div>

          {leads.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border text-gray-400">
                  <tr>
                    <th className="p-4 font-medium">Name</th>
                    <th className="p-4 font-medium">Email</th>
                    <th className="p-4 font-medium">Message</th>
                    <th className="whitespace-nowrap p-4 font-medium">Received</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id} className="border-b border-border/50 last:border-0">
                      <td className="p-4">{lead.name || "—"}</td>
                      <td className="p-4">
                        <a href={`mailto:${lead.email}`} className="text-primary hover:underline">
                          {lead.email}
                        </a>
                      </td>
                      <td className="max-w-sm p-4 text-gray-400">{lead.message}</td>
                      <td className="whitespace-nowrap p-4 text-gray-500">{formatDate(lead.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-card/50 p-8 text-center text-sm text-gray-500">
              {leadsNote ?? "No leads yet — submissions from the contact form will show up here."}
            </div>
          )}
        </div>

        {/* Feature panels (coming soon) */}
        <h2 className="mb-4 text-xl font-bold text-gray-300">Tools</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {cards.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card-hover rounded-xl border border-border bg-card p-6">
              <div className="mb-4 w-fit rounded-full bg-primary/10 p-3">
                <Icon className="text-primary" size={24} />
              </div>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="text-sm text-gray-400">{description}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-gray-600">
          Private admin area. See the{" "}
          <Link href="/privacy-policy" className="text-primary underline underline-offset-2">
            privacy policy
          </Link>{" "}
          for how connected data is handled.
        </p>
      </div>
    </main>
  )
}
