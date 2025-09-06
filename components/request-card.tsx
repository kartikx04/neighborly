import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { NeighborRequest } from "@/lib/types"
import { getUserById } from "@/lib/demo-data"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

function StatusBadge({ status }: { status: NeighborRequest["status"] }) {
  const map = {
    open: "bg-emerald-600",
    accepted: "bg-amber-500",
    completed: "bg-gray-600",
  } as const
  return <Badge className={`${map[status]} text-white`}>{status}</Badge>
}

function DistanceBadge({ item }: { item: NeighborRequest }) {
  // Optional distance if coords are present on item and guest has coords
  let text = ""
  try {
    // coords typed as any to avoid breaking existing types if coords are absent
    const coords = (item as any)?.coords as { lat: number; lng: number } | undefined
    if (coords && typeof window !== "undefined") {
      // guest coords come from context; access inside component tree only
      // this component will be used inside pages marked "use client"
    }
    text = "" // distance computed in parent wrapper, leave empty fallback
  } catch {
    text = ""
  }
  return text ? <Badge variant="outline">{text}</Badge> : null
}

export function RequestCard({ item }: { item: NeighborRequest }) {
  const requester = getUserById(item.requesterId)
  const initials = requester?.name
    ?.split(" ")
    .map((p) => p[0])
    .slice(0, 1)
    .join("")
  const requesterId = (requester as any)?.id ?? (item as any)?.requesterId ?? (item as any)?.user?.id

  return (
    <Card className="h-full flex flex-col bg-white border-[#E5E7EB] text-[#111827] hover:bg-[#F3FBF7] hover:shadow-md transition-all duration-300 ease-in-out">
      <CardHeader className="flex items-start justify-between space-y-0">
        <div className="flex items-center gap-3">
          {requesterId ? (
            <Link href={`/users/${requesterId}`} aria-label={`View ${requester?.name ?? "user"} profile`}>
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={requester?.avatarUrl || "/placeholder.svg?height=32&width=32&query=neighbor-avatar"}
                  alt={requester?.name || "Neighbor avatar"}
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
            </Link>
          ) : (
            <Avatar className="h-8 w-8">
              <AvatarImage
                src={requester?.avatarUrl || "/placeholder.svg?height=32&width=32&query=neighbor-avatar"}
                alt={requester?.name || "Neighbor avatar"}
              />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          )}
          <CardTitle className="line-clamp-1 text-pretty">{item.title}</CardTitle>
        </div>
        <StatusBadge status={item.status} />
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{item.category}</Badge>
          <Badge variant="outline">{item.type === "paid" ? "Paid" : "Volunteer"}</Badge>
          {(item as any)?.approxDistanceKm != null ? (
            <Badge variant="outline">{((item as any).approxDistanceKm as number).toFixed(1)} km away</Badge>
          ) : null}
        </div>
        <div className="text-xs text-muted-foreground">
          by{" "}
          {requesterId ? (
            <Link className="underline" href={`/users/${requesterId}`}>
              {requester?.name ?? "Neighbor"}
            </Link>
          ) : (
            (requester?.name ?? "Neighbor")
          )}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <Button asChild variant="outline" size="sm">
          <Link href={`/requests/${item.id}`}>View Details</Link>
        </Button>
        <Button asChild size="sm">
          <Link href={`/chat/${item.id}`}>Chat</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
