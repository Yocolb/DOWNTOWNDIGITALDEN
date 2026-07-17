"use client"

import { useState } from "react"
import { Globe, Mail, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { ConversationDialog } from "./dialogs"
import { DeleteButton } from "./delete-button"
import { sendMessage, deleteConversation } from "@/lib/app/actions"
import type { ConvRow } from "@/lib/app/queries"

const channelIcon = { email: Mail, sms: MessageSquare, web: Globe } as const

function sortMsgs(c: ConvRow) {
  return [...(c.messages ?? [])].sort((a, b) => a.created_at.localeCompare(b.created_at))
}

export function ConversationsClient({
  conversations,
  contacts,
}: {
  conversations: ConvRow[]
  contacts: { id: string; name: string }[]
}) {
  const [activeId, setActiveId] = useState(conversations[0]?.id ?? "")
  const active = conversations.find((c) => c.id === activeId) ?? conversations[0]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Conversations</h1>
        <ConversationDialog contacts={contacts} />
      </div>

      {conversations.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
          No conversations yet. Start one with a contact.
        </div>
      ) : (
        <div className="grid h-[calc(100vh-12rem)] grid-cols-1 overflow-hidden rounded-xl border border-border md:grid-cols-[320px_1fr]">
          {/* Threads */}
          <div className="overflow-y-auto border-b border-border md:border-b-0 md:border-r">
            {conversations.map((c) => {
              const Icon = channelIcon[(c.channel as keyof typeof channelIcon) ?? "web"] ?? Globe
              const msgs = sortMsgs(c)
              const last = msgs[msgs.length - 1]
              const name = c.contacts?.name ?? "Unknown"
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveId(c.id)}
                  className={cn(
                    "flex w-full items-start gap-3 border-b border-border p-4 text-left transition-colors hover:bg-muted/50",
                    active?.id === c.id && "bg-muted",
                  )}
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                    {name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium">{name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Icon size={11} />
                      <span className="truncate">{last?.body ?? "No messages yet"}</span>
                    </div>
                  </div>
                  {c.unread && <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />}
                </button>
              )
            })}
          </div>

          {/* Pane */}
          {active && (
            <div className="flex flex-col">
              <div className="flex items-center justify-between border-b border-border p-4">
                <div>
                  <div className="font-medium">{active.contacts?.name ?? "Unknown"}</div>
                  <div className="text-xs capitalize text-muted-foreground">{active.channel} conversation</div>
                </div>
                <DeleteButton action={deleteConversation} id={active.id} />
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto bg-muted/20 p-4">
                {sortMsgs(active).map((m) => (
                  <div key={m.id} className={cn("flex", m.direction === "outbound" ? "justify-end" : "justify-start")}>
                    <div
                      className={cn(
                        "max-w-[75%] rounded-2xl px-4 py-2 text-sm",
                        m.direction === "outbound"
                          ? "rounded-br-sm bg-primary text-primary-foreground"
                          : "rounded-bl-sm border border-border bg-card",
                      )}
                    >
                      <p>{m.body}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form action={sendMessage} className="flex items-center gap-2 border-t border-border p-3">
                <input type="hidden" name="conversation_id" value={active.id} />
                <Input name="body" placeholder="Type a reply..." className="flex-1" autoComplete="off" required />
                <Button type="submit" size="icon" aria-label="Send">
                  <Send size={16} />
                </Button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
