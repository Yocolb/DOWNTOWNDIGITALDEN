import { getContacts } from "@/lib/app/queries"
import { ContactsClient } from "@/components/app/contacts-client"

export const dynamic = "force-dynamic"

export default async function ContactsPage() {
  const contacts = await getContacts()
  return <ContactsClient contacts={contacts} />
}
