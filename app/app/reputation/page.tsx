import { Sparkles, Star, ThumbsDown, ThumbsUp, TrendingUp } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getOverview, getReviews } from "@/lib/app/queries"
import { ReviewDialog } from "@/components/app/dialogs"
import { DeleteButton } from "@/components/app/delete-button"
import { deleteReview } from "@/lib/app/actions"

export const dynamic = "force-dynamic"

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={i < rating ? "size-4 fill-amber-400 text-amber-400" : "size-4 text-muted-foreground/30"} />
      ))}
    </div>
  )
}

export default async function ReputationPage() {
  const [reviews, stats] = await Promise.all([getReviews(), getOverview()])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Reputation Management</h1>
          <p className="text-sm text-muted-foreground">Monitor, request, and respond to reviews.</p>
        </div>
        <ReviewDialog />
      </div>

      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
        <CardContent className="p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Sparkles size={16} /> AI Summary
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Customers consistently praise your responsiveness and the &ldquo;one team for everything&rdquo; experience.
          </p>
          <div className="mt-3 flex items-center gap-2 text-sm font-medium">
            <TrendingUp size={15} className="text-emerald-600" />
            Recommendation: ask your happiest clients for a Google review this week.
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="text-sm text-muted-foreground">Reviews</div>
            <div className="mt-2 text-3xl font-bold">{stats.reviews.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="text-sm text-muted-foreground">Average Rating</div>
            <div className="mt-2 flex items-center gap-2 text-3xl font-bold">
              {stats.avgRating.toFixed(1)} <Stars rating={Math.round(stats.avgRating)} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-full bg-emerald-500/10 p-2.5">
              <ThumbsUp className="size-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.positive}</div>
              <div className="text-xs text-muted-foreground">Positive</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <div className="rounded-full bg-red-500/10 p-2.5">
              <ThumbsDown className="size-5 text-red-500" />
            </div>
            <div>
              <div className="text-2xl font-bold">{stats.negative}</div>
              <div className="text-xs text-muted-foreground">Negative</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Reviews</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {reviews.length === 0 && (
            <p className="py-6 text-center text-sm text-muted-foreground">No reviews yet — add one to get started.</p>
          )}
          {reviews.map((r) => (
            <div key={r.id} className="flex flex-col gap-2 rounded-lg border border-border p-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{r.author}</span>
                  {r.source && (
                    <Badge variant="secondary" className="text-xs">
                      {r.source}
                    </Badge>
                  )}
                </div>
                <div className="mt-1">
                  <Stars rating={r.rating} />
                </div>
                {r.body && <p className="mt-2 text-sm text-muted-foreground">&ldquo;{r.body}&rdquo;</p>}
              </div>
              <div className="flex shrink-0 items-center">
                <ReviewDialog review={r} />
                <DeleteButton action={deleteReview} id={r.id} />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
