"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SiteHeader } from "@/components/site-header"
import { toast } from "sonner" // <-- use sonner directly
import { useGuest } from "@/components/guest-provider"

const CATEGORY_OPTIONS = ["Groceries", "Tutoring", "Pet Care", "Other"] as const
type Category = (typeof CATEGORY_OPTIONS)[number]
type TypeOpt = "volunteer" | "paid"

export default function CreateRequestPage() {
  const router = useRouter()
  const { coords, guestName, avatarUrl, location: userLocation } = useGuest()
  const [type, setType] = useState<TypeOpt>("volunteer")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState<Category | undefined>(undefined)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const title = String(data.get("title") || "")
    const description = String(data.get("description") || "")
    const location = String(data.get("location") || userLocation || "")
    const priceNum = type === "paid" ? Number(price || 0) : undefined

    try {
      const existing = JSON.parse(localStorage.getItem("neighborly.requests") || "[]")
      const id = `r_${Date.now()}`
      existing.push({
        id,
        title,
        description,
        category: category || "Other",
        type: type === "paid" ? "paid" : "volunteer",
        price: priceNum,
        location,
        coords: coords || null,
        poster: {
          id: `u_${(guestName || "guest").toLowerCase()}_${Date.now()}`,
          name: guestName || "Guest",
          avatarUrl: avatarUrl || null,
          rating: null,
          reviews: [],
        },
        createdAt: new Date().toISOString(),
        status: "open",
      })
      localStorage.setItem("neighborly.requests", JSON.stringify(existing))
    } catch {}

    toast.success("Request created — This is a mock UI. Your request would appear in the list.")


    router.push("/requests")
  }

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-2xl px-4 py-10">
        <Card>
          <CardHeader>
            <CardTitle>Post a Request</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" placeholder="e.g., Grocery pickup this weekend" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" placeholder="Describe the help you need..." required />
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={(v: Category) => setCategory(v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORY_OPTIONS.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Volunteer or Paid</Label>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant={type === "volunteer" ? "default" : "outline"}
                    onClick={() => setType("volunteer")}
                    aria-pressed={type === "volunteer"}
                  >
                    Volunteer
                  </Button>
                  <Button
                    type="button"
                    variant={type === "paid" ? "default" : "outline"}
                    onClick={() => setType("paid")}
                    aria-pressed={type === "paid"}
                  >
                    Paid
                  </Button>
                </div>
                {type === "paid" && (
                  <Input
                    type="number"
                    name="price"
                    placeholder="Offered Price (e.g., 20)"
                    min={0}
                    step="1"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">General Location</Label>
                <Input
                  id="location"
                  name="location"
                  placeholder="e.g., Maple St & 3rd"
                  defaultValue={userLocation || ""}
                />
              </div>

              <div className="flex items-center gap-2">
                <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
                  Submit
                </Button>
                <Button type="button" variant="outline" onClick={() => router.back()}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
