"use client"

import { Pencil, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FormDialog, Field, TextField, SelectField, TextArea } from "./form-dialog"
import { saveContact, saveOpportunity, saveAppointment, saveReview, createConversation } from "@/lib/app/actions"

type ContactOption = { id: string; name: string }
type StageOption = { id: string; name: string }

const AddButton = ({ label }: { label: string }) => (
  <Button size="sm">
    <Plus size={16} /> {label}
  </Button>
)

const EditButton = () => (
  <button
    type="button"
    aria-label="Edit"
    className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
  >
    <Pencil size={15} />
  </button>
)

/* ---------------- Contact ---------------- */
export function ContactDialog({
  contact,
}: {
  contact?: { id: string; name: string; email: string | null; phone: string | null; company: string | null; stage: string | null; tags: string[] | null }
}) {
  const editing = !!contact
  return (
    <FormDialog
      title={editing ? "Edit Contact" : "Add Contact"}
      action={saveContact}
      trigger={editing ? <EditButton /> : <AddButton label="Add Contact" />}
    >
      {editing && <input type="hidden" name="id" value={contact!.id} />}
      <Field label="Name">
        <TextField name="name" defaultValue={contact?.name} required />
      </Field>
      <Field label="Email">
        <TextField name="email" type="email" defaultValue={contact?.email ?? ""} />
      </Field>
      <Field label="Phone">
        <TextField name="phone" defaultValue={contact?.phone ?? ""} />
      </Field>
      <Field label="Company">
        <TextField name="company" defaultValue={contact?.company ?? ""} />
      </Field>
      <Field label="Stage">
        <SelectField name="stage" defaultValue={contact?.stage ?? "New"}>
          {["New", "Qualified", "Proposal", "Won"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Tags (comma separated)">
        <TextField name="tags" defaultValue={contact?.tags?.join(", ") ?? ""} placeholder="Lead, Hot" />
      </Field>
    </FormDialog>
  )
}

/* ---------------- Opportunity ---------------- */
export function OpportunityDialog({
  contacts,
  stages,
  opportunity,
}: {
  contacts: ContactOption[]
  stages: StageOption[]
  opportunity?: { id: string; title: string; value: number; stage_id: string; contact_id: string | null }
}) {
  const editing = !!opportunity
  return (
    <FormDialog
      title={editing ? "Edit Opportunity" : "New Opportunity"}
      action={saveOpportunity}
      trigger={editing ? <EditButton /> : <AddButton label="New Opportunity" />}
    >
      {editing && <input type="hidden" name="id" value={opportunity!.id} />}
      <Field label="Title">
        <TextField name="title" defaultValue={opportunity?.title} required />
      </Field>
      <Field label="Contact">
        <SelectField name="contact_id" defaultValue={opportunity?.contact_id ?? ""}>
          <option value="">— none —</option>
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Value ($)">
        <TextField name="value" type="number" min="0" defaultValue={opportunity?.value ?? 0} />
      </Field>
      <Field label="Stage">
        <SelectField name="stage_id" defaultValue={opportunity?.stage_id ?? stages[0]?.id ?? "new"}>
          {stages.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </SelectField>
      </Field>
    </FormDialog>
  )
}

/* ---------------- Appointment ---------------- */
export function AppointmentDialog({
  contacts,
  appointment,
}: {
  contacts: ContactOption[]
  appointment?: { id: string; title: string; starts_at: string; duration: number; status: string; contact_id: string | null }
}) {
  const editing = !!appointment
  const localValue = appointment ? new Date(appointment.starts_at).toISOString().slice(0, 16) : ""
  return (
    <FormDialog
      title={editing ? "Edit Appointment" : "New Appointment"}
      action={saveAppointment}
      trigger={editing ? <EditButton /> : <AddButton label="New Appointment" />}
    >
      {editing && <input type="hidden" name="id" value={appointment!.id} />}
      <Field label="Title">
        <TextField name="title" defaultValue={appointment?.title} required />
      </Field>
      <Field label="Contact">
        <SelectField name="contact_id" defaultValue={appointment?.contact_id ?? ""}>
          <option value="">— none —</option>
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Date & time">
        <TextField name="starts_at" type="datetime-local" defaultValue={localValue} required />
      </Field>
      <Field label="Duration (minutes)">
        <TextField name="duration" type="number" min="5" step="5" defaultValue={appointment?.duration ?? 30} />
      </Field>
      <Field label="Status">
        <SelectField name="status" defaultValue={appointment?.status ?? "pending"}>
          {["pending", "confirmed", "completed"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </SelectField>
      </Field>
    </FormDialog>
  )
}

/* ---------------- Review ---------------- */
export function ReviewDialog({
  review,
}: {
  review?: { id: string; author: string; rating: number; body: string | null; source: string | null; sentiment: string | null }
}) {
  const editing = !!review
  return (
    <FormDialog
      title={editing ? "Edit Review" : "Add Review"}
      action={saveReview}
      trigger={editing ? <EditButton /> : <AddButton label="Add Review" />}
    >
      {editing && <input type="hidden" name="id" value={review!.id} />}
      <Field label="Author">
        <TextField name="author" defaultValue={review?.author} required />
      </Field>
      <Field label="Rating">
        <SelectField name="rating" defaultValue={String(review?.rating ?? 5)}>
          {[5, 4, 3, 2, 1].map((r) => (
            <option key={r} value={r}>
              {r} stars
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Source">
        <SelectField name="source" defaultValue={review?.source ?? "Google"}>
          {["Google", "Facebook"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Sentiment">
        <SelectField name="sentiment" defaultValue={review?.sentiment ?? "positive"}>
          {["positive", "neutral", "negative"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Review text">
        <TextArea name="body" defaultValue={review?.body ?? ""} />
      </Field>
    </FormDialog>
  )
}

/* ---------------- New Conversation ---------------- */
export function ConversationDialog({ contacts }: { contacts: ContactOption[] }) {
  return (
    <FormDialog title="New Conversation" action={createConversation} trigger={<AddButton label="New" />} submitLabel="Start">
      <Field label="Contact">
        <SelectField name="contact_id" defaultValue="" required>
          <option value="">— pick a contact —</option>
          {contacts.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="Channel">
        <SelectField name="channel" defaultValue="web">
          {["web", "sms", "email"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </SelectField>
      </Field>
      <Field label="First message">
        <TextArea name="body" placeholder="Type your message..." />
      </Field>
    </FormDialog>
  )
}
