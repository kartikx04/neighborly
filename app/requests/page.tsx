"use client"

import { useEffect, useMemo, useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { demoRequests, categories } from "@/lib/demo-data"
import type { NeighborRequest } from "@/lib/types"
import { RequestCard } from "@/components/request-card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useGuest } from "@/components/guest-provider"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"

type TypeFilter = "all" | "volunteer" | "paid"
type SortKey = "newest" | "price" | "status"

export default function BrowseRequestsPage() {
  const [q, setQ] = useState("")
  const [cat, setCat] = useState<string>("all")
  const [type, setType] = useState<TypeFilter>("all")
  const [sort, setSort] = useState<SortKey>("newest")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [distanceKm, setDistanceKm] = useState<number>(5)
  const { coords, setCoords } = useGuest()

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    const t = setTimeout(() => {
      if (!active) return
      setLoading(false)
    }, 600)
    return () => {
      active = false
      clearTimeout(t)
    }
  }, [])

  const decorated = useMemo(() => {
    if (!coords) return demoRequests
    return demoRequests.map((r) => {
      const c = (r as any)?.coords as { lat: number; lng: number } | undefined
      if (!c) return r
      const toRad = (d: number) => (d * Math.PI) / 180
      const R = 6371
      const dLat = toRad(c.lat - coords.lat)
      const dLng = toRad(c.lng - coords.lng)
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(coords.lat)) * Math.cos(toRad(c.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2)
      const d = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * R
      return { ...r, approxDistanceKm: d }
    })
  }, [coords])

  const filtered = useMemo(() => {
    let list: any[] = decorated.slice()
    if (q) list = list.filter((r) => (r.title + r.description).toLowerCase().includes(q.toLowerCase()))
    if (cat !== "all") list = list.filter((r) => r.category === cat)
    if (type !== "all") list = list.filter((r) => r.type === type)
    if (sort === "newest") list.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    if (sort === "price") list.sort((a, b) => (b.price ?? 0) - (a.price ?? 0))
    if (sort === "status") {
      const order = { open: 0, accepted: 1, completed: 2 } as const
      list.sort((a, b) => order[a.status] - order[b.status])
    }
    if (coords) list = list.filter((r) => (r.approxDistanceKm ?? Number.POSITIVE_INFINITY) <= distanceKm)
    return list as NeighborRequest[]
  }, [q, cat, type, sort, decorated, coords, distanceKm])

  const requestLocation = () => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => {}, // ignore errors silently
      { enableHighAccuracy: false, maximumAge: 60000, timeout: 8000 },
    )
  }

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        <div className="grid gap-3 md:grid-cols-4 md:gap-4">
          <Input
            placeholder="Search requests..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="md:col-span-2"
          />
          <Select value={cat} onValueChange={setCat}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={type} onValueChange={(v: TypeFilter) => setType(v)}>
            <SelectTrigger>
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Volunteer & Paid</SelectItem>
              <SelectItem value="volunteer">Volunteer</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={(v: SortKey) => setSort(v)}>
            <SelectTrigger className="md:col-start-4">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price">Highest price</SelectItem>
              <SelectItem value="status">Status</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
          <div className="grid gap-1">
            <div className="text-sm font-medium">Search radius</div>
            <div className="flex items-center gap-3">
              <Slider
                value={[distanceKm]}
                min={1}
                max={20}
                step={1}
                onValueChange={(v) => setDistanceKm(v[0] ?? distanceKm)}
                className="max-w-xs"
              />
              <div className="text-sm text-muted-foreground">{distanceKm} km</div>
            </div>
            {!coords ? (
              <div className="text-xs text-muted-foreground">Enable location to filter by distance.</div>
            ) : (
              <div className="text-xs text-muted-foreground">Filtering within {distanceKm} km of your location.</div>
            )}
          </div>
          {!coords ? (
            <Button variant="outline" onClick={requestLocation} className="w-fit bg-transparent">
              Use my location
            </Button>
          ) : null}
        </div>

        {error ? (
          <div className="mt-6">
            <Alert variant="destructive" role="alert">
              <AlertTitle>Couldn’t load requests</AlertTitle>
              <AlertDescription>Please try again later.</AlertDescription>
            </Alert>
          </div>
        ) : null}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-20 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-24" />
                  <Skeleton className="h-8 w-24" />
                </div>
              </div>
            ))
          ) : filtered.length === 0 ? (
            <div className="col-span-full rounded-lg border p-6 text-sm text-muted-foreground">
              No requests found. Try adjusting your filters or broadening your search.
            </div>
          ) : (
            filtered.map((item: any) => <RequestCard key={item.id} item={item} />)
          )}
        </div>
      </div>
    </main>
  )
}
