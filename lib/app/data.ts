/**
 * Sample data for the business dashboard (V1).
 * The UI is built against these types; swap these functions for Supabase
 * queries once the app tables are created (see supabase/schema.sql).
 */

export type Contact = {
  id: string
  name: string
  email: string
  phone: string
  company: string
  tags: string[]
  stage: string
  lastActivity: string
}

export type Opportunity = {
  id: string
  title: string
  contact: string
  value: number
  stageId: string
}

export type PipelineStage = { id: string; name: string }

export type Message = { from: "them" | "me"; text: string; time: string }

export type Conversation = {
  id: string
  name: string
  channel: "email" | "sms" | "web"
  preview: string
  time: string
  unread: boolean
  messages: Message[]
}

export type Appointment = {
  id: string
  title: string
  contact: string
  date: string // ISO
  duration: number // minutes
  status: "confirmed" | "pending" | "completed"
}

export type Review = {
  id: string
  author: string
  rating: number
  text: string
  source: "Google" | "Facebook"
  date: string
  sentiment: "positive" | "neutral" | "negative"
}

export const contacts: Contact[] = [
  { id: "c1", name: "Sarah Johnson", email: "sarah@brightsmiledental.com", phone: "(701) 555-0142", company: "Bright Smile Dental", tags: ["Lead", "Hot"], stage: "Qualified", lastActivity: "2h ago" },
  { id: "c2", name: "Mike Reynolds", email: "mike@reynoldshvac.com", phone: "(701) 555-0198", company: "Reynolds HVAC", tags: ["Client"], stage: "Won", lastActivity: "1d ago" },
  { id: "c3", name: "Elena Cruz", email: "elena@cruzlaw.com", phone: "(701) 555-0111", company: "Cruz Law Group", tags: ["Lead"], stage: "New", lastActivity: "3d ago" },
  { id: "c4", name: "David Park", email: "david@parkfitness.com", phone: "(701) 555-0173", company: "Park Fitness Co.", tags: ["Lead", "Follow-up"], stage: "Proposal", lastActivity: "5h ago" },
  { id: "c5", name: "Tanya Boldt", email: "tanya@boldtroofing.com", phone: "(701) 555-0155", company: "Boldt Roofing", tags: ["Client"], stage: "Won", lastActivity: "2d ago" },
  { id: "c6", name: "Chris Nolan", email: "chris@nolanautorepair.com", phone: "(701) 555-0120", company: "Nolan Auto Repair", tags: ["Lead"], stage: "Qualified", lastActivity: "6h ago" },
]

export const pipelineStages: PipelineStage[] = [
  { id: "new", name: "New Lead" },
  { id: "qualified", name: "Qualified" },
  { id: "proposal", name: "Proposal Sent" },
  { id: "won", name: "Won" },
]

export const opportunities: Opportunity[] = [
  { id: "o1", title: "Website + CRM Setup", contact: "Elena Cruz", value: 4800, stageId: "new" },
  { id: "o2", title: "Full Operating Partner Plan", contact: "Sarah Johnson", value: 2400, stageId: "qualified" },
  { id: "o3", title: "AI Receptionist + Automation", contact: "Chris Nolan", value: 1800, stageId: "qualified" },
  { id: "o4", title: "Branding + Marketing Retainer", contact: "David Park", value: 3200, stageId: "proposal" },
  { id: "o5", title: "Growth Plan (annual)", contact: "Mike Reynolds", value: 12000, stageId: "won" },
  { id: "o6", title: "Reputation + Reviews", contact: "Tanya Boldt", value: 900, stageId: "won" },
]

export const conversations: Conversation[] = [
  {
    id: "cv1", name: "Sarah Johnson", channel: "sms", preview: "That sounds perfect — when can we start?", time: "2m", unread: true,
    messages: [
      { from: "them", text: "Hi! Saw your site — do you handle Google reviews too?", time: "10:02 AM" },
      { from: "me", text: "We do! It's part of our Reputation module. Want me to walk you through it on a quick call?", time: "10:05 AM" },
      { from: "them", text: "That sounds perfect — when can we start?", time: "10:07 AM" },
    ],
  },
  {
    id: "cv2", name: "David Park", channel: "email", preview: "Attached the logo files you asked for.", time: "1h", unread: true,
    messages: [
      { from: "them", text: "Attached the logo files you asked for.", time: "9:14 AM" },
    ],
  },
  {
    id: "cv3", name: "Chris Nolan", channel: "web", preview: "Thanks for the demo yesterday.", time: "4h", unread: false,
    messages: [
      { from: "them", text: "Thanks for the demo yesterday.", time: "Yesterday" },
      { from: "me", text: "Anytime! I'll send over the proposal today.", time: "Yesterday" },
    ],
  },
]

export const appointments: Appointment[] = [
  { id: "a1", title: "Strategy Call", contact: "Sarah Johnson", date: "2026-07-16T15:00:00", duration: 30, status: "confirmed" },
  { id: "a2", title: "Onboarding — Reynolds HVAC", contact: "Mike Reynolds", date: "2026-07-16T18:00:00", duration: 60, status: "confirmed" },
  { id: "a3", title: "Proposal Review", contact: "David Park", date: "2026-07-17T16:30:00", duration: 45, status: "pending" },
  { id: "a4", title: "Discovery Call", contact: "Elena Cruz", date: "2026-07-18T14:00:00", duration: 30, status: "pending" },
]

export const reviews: Review[] = [
  { id: "r1", author: "Mike Reynolds", rating: 5, text: "Downtown Digital Den runs our entire digital operation. One team, zero headaches.", source: "Google", date: "3d ago", sentiment: "positive" },
  { id: "r2", author: "Tanya Boldt", rating: 5, text: "Our phone hasn't stopped ringing since they set up our site and reviews.", source: "Google", date: "1w ago", sentiment: "positive" },
  { id: "r3", author: "Jordan M.", rating: 4, text: "Great work overall, communication could be a touch faster.", source: "Facebook", date: "2w ago", sentiment: "neutral" },
]

export const overviewStats = {
  contacts: 1240,
  contactsChange: 12,
  openDeals: opportunities.filter((o) => o.stageId !== "won").length,
  pipelineValue: opportunities.filter((o) => o.stageId !== "won").reduce((s, o) => s + o.value, 0),
  appointments: appointments.length,
  reviews: 1210,
  positive: 900,
  negative: 300,
  avgRating: 4.8,
}

export function currency(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
}
