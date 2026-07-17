import { Badge } from "@/components/ui/badge"
import { getContacts, getPipeline } from "@/lib/app/queries"
import { OpportunityDialog } from "@/components/app/dialogs"
import { DeleteButton } from "@/components/app/delete-button"
import { deleteOpportunity } from "@/lib/app/actions"
import { currency } from "@/lib/app/data"

export const dynamic = "force-dynamic"

export default async function OpportunitiesPage() {
  const [{ stages, opportunities }, contactRows] = await Promise.all([getPipeline(), getContacts()])
  const contacts = contactRows.map((c) => ({ id: c.id, name: c.name }))
  const totalOpen = opportunities.filter((o) => o.stage_id !== "won").reduce((s, o) => s + Number(o.value), 0)

  const stageList = stages.length ? stages : [{ id: "new", name: "New Lead", sort: 1 }]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Opportunities</h1>
          <p className="text-sm text-muted-foreground">{currency(totalOpen)} in open pipeline.</p>
        </div>
        <OpportunityDialog contacts={contacts} stages={stageList} />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stageList.map((stage) => {
          const deals = opportunities.filter((o) => o.stage_id === stage.id)
          const stageValue = deals.reduce((s, o) => s + Number(o.value), 0)
          return (
            <div key={stage.id} className="flex flex-col rounded-xl border border-border bg-muted/30">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold">{stage.name}</span>
                  <Badge variant="secondary" className="text-xs">
                    {deals.length}
                  </Badge>
                </div>
                <span className="text-xs text-muted-foreground">{currency(stageValue)}</span>
              </div>
              <div className="flex flex-col gap-3 p-3">
                {deals.map((deal) => (
                  <div key={deal.id} className="rounded-lg border border-border bg-card p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-medium">{deal.title}</div>
                      <div className="flex shrink-0 items-center">
                        <OpportunityDialog contacts={contacts} stages={stageList} opportunity={deal} />
                        <DeleteButton action={deleteOpportunity} id={deal.id} />
                      </div>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">{deal.contacts?.name ?? "—"}</div>
                    <div className="mt-3 text-sm font-semibold text-primary">{currency(Number(deal.value))}</div>
                  </div>
                ))}
                {deals.length === 0 && (
                  <p className="px-1 py-6 text-center text-xs text-muted-foreground">No deals here.</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
