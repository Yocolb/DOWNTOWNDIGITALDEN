import { createClient } from "@/lib/supabase/server"

export type ContactRow = {
  id: string
  name: string
  email: string | null
  phone: string | null
  company: string | null
  tags: string[] | null
  stage: string | null
  created_at: string
  last_activity: string
}

export type StageRow = { id: string; name: string; sort: number }

export type OppRow = {
  id: string
  title: string
  value: number
  stage_id: string
  contact_id: string | null
  contacts: { name: string } | null
}

export type ApptRow = {
  id: string
  title: string
  starts_at: string
  duration: number
  status: string
  contact_id: string | null
  contacts: { name: string } | null
}

export type ConvRow = {
  id: string
  channel: string
  unread: boolean
  contact_id: string | null
  contacts: { name: string } | null
  messages: { id: string; direction: string; body: string; created_at: string }[]
}

export type ReviewRow = {
  id: string
  author: string
  rating: number
  body: string | null
  source: string | null
  sentiment: string | null
  created_at: string
}

export async function getContacts(): Promise<ContactRow[]> {
  const supabase = await createClient()
  const { data } = await supabase.from("contacts").select("*").order("created_at", { ascending: false })
  return (data as ContactRow[]) ?? []
}

export async function getPipeline(): Promise<{ stages: StageRow[]; opportunities: OppRow[] }> {
  const supabase = await createClient()
  const [stagesRes, oppsRes] = await Promise.all([
    supabase.from("pipeline_stages").select("*").order("sort"),
    supabase.from("opportunities").select("*, contacts(name)").order("created_at", { ascending: false }),
  ])
  return {
    stages: (stagesRes.data as StageRow[]) ?? [],
    opportunities: (oppsRes.data as OppRow[]) ?? [],
  }
}

export async function getAppointments(): Promise<ApptRow[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("appointments")
    .select("*, contacts(name)")
    .order("starts_at", { ascending: true })
  return (data as ApptRow[]) ?? []
}

export async function getConversations(): Promise<ConvRow[]> {
  const supabase = await createClient()
  const { data } = await supabase
    .from("conversations")
    .select("*, contacts(name), messages(id, direction, body, created_at)")
    .order("updated_at", { ascending: false })
  return (data as ConvRow[]) ?? []
}

export async function getReviews(): Promise<ReviewRow[]> {
  const supabase = await createClient()
  const { data } = await supabase.from("reviews").select("*").order("created_at", { ascending: false })
  return (data as ReviewRow[]) ?? []
}

export async function getOverview() {
  const supabase = await createClient()
  const [contacts, appts, reviews, opps] = await Promise.all([
    supabase.from("contacts").select("id", { count: "exact", head: true }),
    supabase.from("appointments").select("id", { count: "exact", head: true }),
    supabase.from("reviews").select("rating, sentiment"),
    supabase.from("opportunities").select("value, stage_id"),
  ])

  const reviewRows = (reviews.data as { rating: number; sentiment: string }[]) ?? []
  const oppRows = (opps.data as { value: number; stage_id: string }[]) ?? []
  const openOpps = oppRows.filter((o) => o.stage_id !== "won")

  return {
    contacts: contacts.count ?? 0,
    appointments: appts.count ?? 0,
    reviews: reviewRows.length,
    positive: reviewRows.filter((r) => r.sentiment === "positive").length,
    negative: reviewRows.filter((r) => r.sentiment === "negative").length,
    avgRating: reviewRows.length
      ? reviewRows.reduce((s, r) => s + (r.rating ?? 0), 0) / reviewRows.length
      : 0,
    openDeals: openOpps.length,
    pipelineValue: openOpps.reduce((s, o) => s + Number(o.value ?? 0), 0),
  }
}
