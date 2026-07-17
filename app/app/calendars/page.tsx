import { Clock, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { getAppointments, getContacts, type ApptRow } from "@/lib/app/queries"
import { AppointmentDialog } from "@/components/app/dialogs"
import { DeleteButton } from "@/components/app/delete-button"
import { deleteAppointment } from "@/lib/app/actions"

export const dynamic = "force-dynamic"

const statusStyle: Record<string, string> = {
  confirmed: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  completed: "bg-muted text-muted-foreground",
}

export default async function CalendarsPage() {
  const [appointments, contactRows] = await Promise.all([getAppointments(), getContacts()])
  const contacts = contactRows.map((c) => ({ id: c.id, name: c.name }))

  const groups = appointments.reduce<Record<string, ApptRow[]>>((acc, appt) => {
    const day = new Date(appt.starts_at).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    ;(acc[day] ||= []).push(appt)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Calendars</h1>
          <p className="text-sm text-muted-foreground">{appointments.length} upcoming appointments.</p>
        </div>
        <AppointmentDialog contacts={contacts} />
      </div>

      {appointments.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
          No appointments yet — schedule your first one.
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groups).map(([day, appts]) => (
            <div key={day}>
              <h2 className="mb-3 text-sm font-semibold text-muted-foreground">{day}</h2>
              <div className="space-y-3">
                {appts.map((a) => (
                  <Card key={a.id}>
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className="flex w-16 shrink-0 flex-col items-center rounded-lg bg-primary/10 py-2 text-primary">
                        <span className="text-sm font-bold">
                          {new Date(a.starts_at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium">{a.title}</div>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <User size={12} /> {a.contacts?.name ?? "—"}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={12} /> {a.duration} min
                          </span>
                        </div>
                      </div>
                      <Badge variant="outline" className={statusStyle[a.status]}>
                        {a.status}
                      </Badge>
                      <div className="flex items-center">
                        <AppointmentDialog
                          contacts={contacts}
                          appointment={{
                            id: a.id,
                            title: a.title,
                            starts_at: a.starts_at,
                            duration: a.duration,
                            status: a.status,
                            contact_id: a.contact_id,
                          }}
                        />
                        <DeleteButton action={deleteAppointment} id={a.id} />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
