"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"

export type FormState = { ok?: boolean; error?: string } | null

async function db() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")
  return supabase
}

function str(fd: FormData, k: string) {
  return String(fd.get(k) ?? "").trim()
}

/* ---------------- Contacts ---------------- */
export async function saveContact(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = str(fd, "id")
  const name = str(fd, "name")
  if (!name) return { error: "Name is required." }
  const row = {
    name,
    email: str(fd, "email") || null,
    phone: str(fd, "phone") || null,
    company: str(fd, "company") || null,
    stage: str(fd, "stage") || "New",
    tags: str(fd, "tags") ? str(fd, "tags").split(",").map((t) => t.trim()).filter(Boolean) : [],
  }
  try {
    const supabase = await db()
    const res = id
      ? await supabase.from("contacts").update(row).eq("id", id)
      : await supabase.from("contacts").insert(row)
    if (res.error) return { error: res.error.message }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to save contact." }
  }
  revalidatePath("/app/contacts")
  revalidatePath("/app")
  return { ok: true }
}

export async function deleteContact(fd: FormData) {
  const supabase = await db()
  await supabase.from("contacts").delete().eq("id", str(fd, "id"))
  revalidatePath("/app/contacts")
  revalidatePath("/app")
}

/* ---------------- Opportunities ---------------- */
export async function saveOpportunity(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = str(fd, "id")
  const title = str(fd, "title")
  if (!title) return { error: "Title is required." }
  const row = {
    title,
    value: Number(str(fd, "value") || 0),
    stage_id: str(fd, "stage_id") || "new",
    contact_id: str(fd, "contact_id") || null,
  }
  try {
    const supabase = await db()
    const res = id
      ? await supabase.from("opportunities").update(row).eq("id", id)
      : await supabase.from("opportunities").insert(row)
    if (res.error) return { error: res.error.message }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to save opportunity." }
  }
  revalidatePath("/app/opportunities")
  revalidatePath("/app")
  return { ok: true }
}

export async function moveOpportunity(fd: FormData) {
  const supabase = await db()
  await supabase.from("opportunities").update({ stage_id: str(fd, "stage_id") }).eq("id", str(fd, "id"))
  revalidatePath("/app/opportunities")
  revalidatePath("/app")
}

export async function deleteOpportunity(fd: FormData) {
  const supabase = await db()
  await supabase.from("opportunities").delete().eq("id", str(fd, "id"))
  revalidatePath("/app/opportunities")
  revalidatePath("/app")
}

/* ---------------- Appointments ---------------- */
export async function saveAppointment(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = str(fd, "id")
  const title = str(fd, "title")
  const startsAt = str(fd, "starts_at")
  if (!title || !startsAt) return { error: "Title and time are required." }
  const row = {
    title,
    starts_at: new Date(startsAt).toISOString(),
    duration: Number(str(fd, "duration") || 30),
    status: str(fd, "status") || "pending",
    contact_id: str(fd, "contact_id") || null,
  }
  try {
    const supabase = await db()
    const res = id
      ? await supabase.from("appointments").update(row).eq("id", id)
      : await supabase.from("appointments").insert(row)
    if (res.error) return { error: res.error.message }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to save appointment." }
  }
  revalidatePath("/app/calendars")
  revalidatePath("/app")
  return { ok: true }
}

export async function deleteAppointment(fd: FormData) {
  const supabase = await db()
  await supabase.from("appointments").delete().eq("id", str(fd, "id"))
  revalidatePath("/app/calendars")
  revalidatePath("/app")
}

/* ---------------- Conversations / Messages ---------------- */
export async function createConversation(_prev: FormState, fd: FormData): Promise<FormState> {
  const contactId = str(fd, "contact_id")
  const body = str(fd, "body")
  if (!contactId) return { error: "Pick a contact." }
  try {
    const supabase = await db()
    const { data, error } = await supabase
      .from("conversations")
      .insert({ contact_id: contactId, channel: str(fd, "channel") || "web", unread: false })
      .select("id")
      .single()
    if (error) return { error: error.message }
    if (body && data) {
      await supabase.from("messages").insert({ conversation_id: data.id, direction: "outbound", body })
    }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to start conversation." }
  }
  revalidatePath("/app/conversations")
  return { ok: true }
}

export async function sendMessage(fd: FormData) {
  const conversationId = str(fd, "conversation_id")
  const body = str(fd, "body")
  if (!conversationId || !body) return
  const supabase = await db()
  await supabase.from("messages").insert({ conversation_id: conversationId, direction: "outbound", body })
  await supabase.from("conversations").update({ unread: false, updated_at: new Date().toISOString() }).eq("id", conversationId)
  revalidatePath("/app/conversations")
}

export async function deleteConversation(fd: FormData) {
  const supabase = await db()
  await supabase.from("conversations").delete().eq("id", str(fd, "id"))
  revalidatePath("/app/conversations")
}

/* ---------------- Reviews ---------------- */
export async function saveReview(_prev: FormState, fd: FormData): Promise<FormState> {
  const id = str(fd, "id")
  const author = str(fd, "author")
  if (!author) return { error: "Author is required." }
  const row = {
    author,
    rating: Number(str(fd, "rating") || 5),
    body: str(fd, "body") || null,
    source: str(fd, "source") || "Google",
    sentiment: str(fd, "sentiment") || "positive",
  }
  try {
    const supabase = await db()
    const res = id
      ? await supabase.from("reviews").update(row).eq("id", id)
      : await supabase.from("reviews").insert(row)
    if (res.error) return { error: res.error.message }
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to save review." }
  }
  revalidatePath("/app/reputation")
  revalidatePath("/app")
  return { ok: true }
}

export async function deleteReview(fd: FormData) {
  const supabase = await db()
  await supabase.from("reviews").delete().eq("id", str(fd, "id"))
  revalidatePath("/app/reputation")
  revalidatePath("/app")
}
