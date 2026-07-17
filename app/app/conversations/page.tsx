import { getContacts, getConversations } from "@/lib/app/queries"
import { ConversationsClient } from "@/components/app/conversations-client"

export const dynamic = "force-dynamic"

export default async function ConversationsPage() {
  const [conversations, contactRows] = await Promise.all([getConversations(), getContacts()])
  const contacts = contactRows.map((c) => ({ id: c.id, name: c.name }))
  return <ConversationsClient conversations={conversations} contacts={contacts} />
}
