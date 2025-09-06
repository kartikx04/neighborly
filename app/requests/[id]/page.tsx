"use client"

import type React from "react"

import { useEffect, useMemo, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getRequestById, getUserById } from "@/lib/demo-data"
import { ProfileDialog } from "@/components/profile-dialog"
import { PaymentCard } from "@/components/payment-card"
import { toast } from "sonner" // <-- Use sonner directly
import { SiteHeader } from "@/components/site-header"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useGuest } from "@/components/guest-provider"

type Review = { rating: number; text: string; at: number }

export default function RequestDetailsPage() {
  const params = useParams<{ id: string }>()
  const router = useRouter()
  const item = useMemo(() => getRequestById(params.id), [params.id])
  const requester = getUserById(item?.requesterId)

  const [status, setStatus] = useState(item?.status ?? "open")
  const [reviews, setReviews] = useState<Review[]>([])
  const [rating, setRating] = useState<number>(5)
  const [text, setText] = useState("")

  const { email, guestName } = useGuest()
  const userKey = (email || guestName || "guest").toLowerCase()
  const participationKey = `participation:${params.id}:${userKey}`

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`reviews:${params.id}`)
      if (raw) setReviews(JSON.parse(raw))
    } catch {}

    try {
      const rawP = localStorage.getItem(participationKey)
      if (rawP) {
        const p = JSON.parse(rawP) as { accepted?: boolean; completed?: boolean }
        if (p.completed) setStatus("completed")
        else if (p.accepted) setStatus("accepted")
      }
    } catch {}
  }, [params.id, participationKey])

  function accept() {
    setStatus("accepted")
    try {
      localStorage.setItem(participationKey, JSON.stringify({ accepted: true, completed: false }))
    } catch {}
    toast.success("Request accepted! You can now chat with the requester.")
    router.push(`/chat/${item?.id}`)
  }

  const markCompleted = () => {
    setStatus("completed")
    try {
      localStorage.setItem(participationKey, JSON.stringify({ accepted: true, completed: true }))
    } catch {}
    toast.success("Marked as completed")
  }

  const saveReviews = (next: Review[]) => {
    setReviews(next)
    try {
      localStorage.setItem(`reviews:${params.id}`, JSON.stringify(next))
    } catch {}
  }

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault()
    const newReview: Review = { rating, text, at: Date.now() }
    saveReviews([...reviews, newReview])
    setText("")
    setRating(5)
    toast.success("Review submitted. Thank you for your feedback.")
  }

  if (!item) {
    return (
      <main>
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-4 py-10">
          <p className="text-muted-foreground">Request not found.</p>
        </div>
      </main>
    )
  }

  const avg = reviews.length > 0 ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between">
            <CardTitle className="text-pretty">{item.title}</CardTitle>
            <Badge
              className={
                status === "open"
                  ? "bg-emerald-600 text-white"
                  : status === "accepted"
                  ? "bg-amber-500 text-white"
                  : "bg-gray-600 text-white"
              }
            >
              {status}
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground">{item.description}</p>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{item.category}</Badge>
              <Badge variant="outline">{item.type === "paid" ? "Paid" : "Volunteer"}</Badge>
              {item.type === "paid" && item.price != null ? <Badge>${item.price}</Badge> : null}
              {item.location ? <Badge variant="secondary">{item.location}</Badge> : null}
              {avg ? <Badge variant="outline">Avg rating {avg}/5</Badge> : null}
            </div>
            <div className="flex items-center gap-3">
              <ProfileDialog user={requester} />
              {status === "open" && <Button onClick={accept}>Accept request</Button>}
              {status === "accepted" && (
                <Button variant="secondary" onClick={markCompleted}>
                  Mark as completed
                </Button>
              )}
              <Button variant="outline" onClick={() => router.back()}>
                Back
              </Button>
            </div>
          </CardContent>
        </Card>

        {item.type === "paid" && <PaymentCard status={status === "completed" ? "Paid" : "Pending"} amount={item.price} />}

        <Card>
          <CardHeader>
            <CardTitle>Reviews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {status === "completed" ? (
              <form onSubmit={submitReview} className="grid gap-3">
                <div className="grid max-w-xs gap-1.5">
                  <Label htmlFor="rating">Rating (1-5)</Label>
                  <Input
                    id="rating"
                    type="number"
                    min={1}
                    max={5}
                    value={rating}
                    onChange={(e) => setRating(Math.min(5, Math.max(1, Number(e.target.value) || 1)))}
                  />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="text">Review</Label>
                  <Textarea
                    id="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Share your experience…"
                  />
                </div>
                <Button type="submit" className="w-fit">
                  Submit review
                </Button>
              </form>
            ) : (
              <div className="text-sm text-muted-foreground">
                Only participants of a completed job can leave a review.
              </div>
            )}

            {reviews.length === 0 ? (
              <div className="text-sm text-muted-foreground">No reviews yet.</div>
            ) : (
              <div className="grid gap-3">
                {reviews.map((r, i) => (
                  <div key={i} className="rounded-md border p-3">
                    <div className="text-sm font-medium">Rating: {r.rating}/5</div>
                    {r.text && <div className="text-sm text-muted-foreground">{r.text}</div>}
                    <div className="text-xs text-muted-foreground mt-1">{new Date(r.at).toLocaleString()}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
