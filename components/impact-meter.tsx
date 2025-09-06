import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

export function ImpactMeter({
  neighborsHelped,
  points,
  goal = 10,
}: {
  neighborsHelped: number
  points: number
  goal?: number
}) {
  const pct = Math.min(100, Math.round((neighborsHelped / goal) * 100))
  return (
    <Card>
      <CardHeader>
        <CardTitle>Impact</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-sm">
          Neighbors helped: <span className="font-medium">{neighborsHelped}</span>
        </div>
        <Progress value={pct} aria-label="Impact progress" />
        <div className="text-sm text-muted-foreground">
          Points earned: <span className="font-medium">{points}</span>
        </div>
      </CardContent>
    </Card>
  )
}
