import { redirect } from "next/navigation"
import Link from "next/link"
import { BookOpen, Bot, CheckCircle2, Download, LogOut, Lock, MessageCircle, Sparkles } from "lucide-react"
import { getSessionProfile } from "@/lib/profile"
import { isStripeConfigured } from "@/lib/stripe/config"
import { Button } from "@/components/ui/button"
import { signOut } from "./actions"
import { startCheckout, openBillingPortal } from "./billing-actions"

export const metadata = { title: "Dashboard | Downtown Digital Den", robots: { index: false, follow: false } }
export const dynamic = "force-dynamic"

const premiumFeatures = [
  { icon: Bot, title: "The Web App / Tool", desc: "Full access to our members-only application and automations." },
  { icon: BookOpen, title: "Content Library", desc: "Every exclusive course, tutorial, and deep-dive." },
  { icon: Download, title: "Premium Downloads", desc: "All templates, automations, and asset packs." },
  { icon: MessageCircle, title: "Community & Support", desc: "Members-only community and priority support." },
]

const freeFeatures = [
  { icon: MessageCircle, title: "Community Access", desc: "Join the general community channels." },
  { icon: Download, title: "Starter Downloads", desc: "A selection of free templates to get going." },
]

function formatDate(iso: string | null) {
  if (!iso) return null
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>
}) {
  const { user, profile, isPremium } = await getSessionProfile()
  if (!user) redirect("/login")

  const { checkout } = await searchParams
  const renews = formatDate(profile?.current_period_end ?? null)
  const name = profile?.full_name || user.email

  return (
    <main className="min-h-screen bg-black pb-20 pt-28">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Your <span className="text-primary glow-text">Dashboard</span>
            </h1>
            <div className="mt-2 flex items-center gap-3 text-gray-400">
              <span>{name}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  isPremium ? "bg-primary/15 text-primary" : "bg-white/10 text-gray-300"
                }`}
              >
                {isPremium ? "Premium" : "Free"}
              </span>
            </div>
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

        {/* Checkout result banner */}
        {checkout === "success" && (
          <div className="mb-8 rounded-lg border border-green-500/50 bg-green-900/20 p-4 text-green-400">
            🎉 Welcome to Premium! Your membership is active. (If it doesn&apos;t show yet, give it a few seconds and
            refresh.)
          </div>
        )}
        {checkout === "cancelled" && (
          <div className="mb-8 rounded-lg border border-yellow-500/40 bg-yellow-900/15 p-4 text-yellow-300">
            Checkout cancelled — no charge was made. You can upgrade any time.
          </div>
        )}

        {isPremium ? (
          <>
            <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <Sparkles size={18} className="text-primary" />
                  Premium membership active
                </h2>
                {renews && (
                  <p className="mt-1 text-sm text-gray-400">
                    {profile?.cancel_at_period_end
                      ? `Access ends on ${renews}.`
                      : `Renews on ${renews}.`}
                  </p>
                )}
              </div>
              <form action={openBillingPortal}>
                <Button
                  type="submit"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Manage billing
                </Button>
              </form>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {premiumFeatures.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="card-hover rounded-xl border border-border bg-card p-6">
                  <div className="mb-4 w-fit rounded-full bg-primary/10 p-3">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{title}</h3>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            {/* Paywall / upgrade card */}
            <div className="mb-10 overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-transparent p-8">
              <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-lg">
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
                    <Lock size={12} />
                    Premium locked
                  </span>
                  <h2 className="text-2xl font-bold">Unlock everything with Premium</h2>
                  <p className="mt-2 text-gray-400">
                    Get the members-only app, the full content library, all premium downloads, and priority community
                    support.
                  </p>
                  <ul className="mt-4 space-y-2">
                    {premiumFeatures.map((f) => (
                      <li key={f.title} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle2 size={16} className="text-primary" />
                        {f.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-full md:w-auto">
                  <form action={startCheckout}>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={!isStripeConfigured}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/80 md:w-auto"
                    >
                      Upgrade to Premium
                    </Button>
                  </form>
                  {!isStripeConfigured && (
                    <p className="mt-2 max-w-[220px] text-center text-xs text-yellow-400/80">
                      Billing isn&apos;t configured yet (see STRIPE_SETUP.md).
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Free tier content */}
            <h3 className="mb-4 text-lg font-bold text-gray-300">Included with your free account</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {freeFeatures.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-xl border border-border bg-card p-6">
                  <div className="mb-4 w-fit rounded-full bg-primary/10 p-3">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold">{title}</h3>
                  <p className="text-sm text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </>
        )}

        <p className="mt-10 text-sm text-gray-600">
          Need help? Email{" "}
          <a href="mailto:downtowndigitalden@gmail.com" className="text-primary underline underline-offset-2">
            downtowndigitalden@gmail.com
          </a>
          .
        </p>
      </div>
    </main>
  )
}
