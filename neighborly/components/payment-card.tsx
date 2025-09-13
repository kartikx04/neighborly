import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function PaymentCard({
  status,
  amount,
}: {
  status: "Paid" | "Pending"
  amount?: number
}) {
  const isPaid = status === "Paid"
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Payment</CardTitle>
        <Badge className={isPaid ? "bg-emerald-600 text-white" : "bg-amber-500 text-white"}>{status}</Badge>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="text-sm text-muted-foreground">Razorpay (test mode placeholder)</div>
        {amount != null ? <div className="text-lg font-semibold">${amount.toFixed(2)}</div> : null}
        <div className="text-xs text-muted-foreground">No real charges are made in this demo.</div>
      </CardContent>
    </Card>
  )
}
