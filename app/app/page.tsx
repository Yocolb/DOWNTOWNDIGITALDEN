import Link from "next/link"
import { ArrowUpRight, CalendarClock, DollarSign, Star, Target, ThumbsDown, ThumbsUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getAppointments, getContacts, getOverview } from "@/lib/app/queries"
import { currency } from "@/lib/app/data"

export const dynamic = "force-dynamic"

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType
  label: string
  value: string
  sub?: string
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{label}</span>
          <Icon className="size-4 text-muted-foreground" />
        </div>
        <div className="mt-2 text-3xl font-bold">{value}</div>
        {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
      </CardContent>
    </Card>
  )
}

export default async function OverviewPage() {
  const [stats, contacts, appointments] = await Promise.all([getOverview(), getContacts(), getAppointments()])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Overview</h1>
          <p className="text-sm text-muted-foreground">Here&apos;s what&apos;s happening across your business.</p>
        </div>
        <Button asChild>
          <Link href="/app/reputation">Send Review Request</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Contacts" value={stats.contacts.toLocaleString()} sub="in your CRM" />
        <StatCard icon={Target} label="Open Deals" value={String(stats.openDeals)} sub={`${currency(stats.pipelineValue)} in pipeline`} />
        <StatCard icon={CalendarClock} label="Appointments" value={String(stats.appointments)} sub="scheduled" />
        <StatCard icon={Star} label="Avg Rating" value={stats.avgRating ? stats.avgRating.toFixed(1) : "—"} sub={`${stats.reviews} reviews`} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Review Sentiment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-8">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-emerald-500/10 p-3">
                  <ThumbsUp className="size-6 text-emerald-600" />
                </div>
                <div>
                  <div className="text-3xl font-bold">{stats.positive}</div>
                  <div className="text-xs text-muted-foreground">Positive</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-red-500/10 p-3">
                  <ThumbsDown className="size-6 text-red-500" />
                </div>
                <div>
                  <div className="text-3xl font-bold">{stats.negative}</div>
                  <div className="text-xs text-muted-foreground">Negative</div>
                </div>
              </div>
              <div className="ml-auto h-16 flex-1 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Pipeline Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-primary/10 p-3">
                <DollarSign className="size-6 text-primary" />
              </div>
              <div>
                <div className="text-3xl font-bold">{currency(stats.pipelineValue)}</div>
                <div className="text-xs text-muted-foreground">{stats.openDeals} open opportunities</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Recent Contacts</CardTitle>
            <Link href="/app/contacts" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {contacts.length === 0 && <p className="text-sm text-muted-foreground">No contacts yet.</p>}
            {contacts.slice(0, 5).map((c) => (
              <div key={c.id} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{c.name}</div>
                    <div className="text-xs text-muted-foreground">{c.company}</div>
                  </div>
                </div>
                {c.stage && <Badge variant="secondary">{c.stage}</Badge>}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base">Upcoming Appointments</CardTitle>
            <Link href="/app/calendars" className="text-sm text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {appointments.length === 0 && <p className="text-sm text-muted-foreground">No appointments yet.</p>}
            {appointments.slice(0, 5).map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-medium">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.contacts?.name ?? "—"}</div>
                </div>
                <div className="text-right text-xs text-muted-foreground">
                  {new Date(a.starts_at).toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
