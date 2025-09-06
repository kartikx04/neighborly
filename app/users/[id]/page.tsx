"use client"

import Image from "next/image"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type StoredRequest = {
  poster?: {
    id?: string
    name?: string
    avatarUrl?: string | null
    rating?: number | null
    reviews?: { id: string; author: string; rating: number; text: string; date: string }[]
  }
}

function getUserFromStorage(id: string) {
  try {
    const rawReqs = localStorage.getItem("neighborly.requests")
    const list: StoredRequest[] = rawReqs ? JSON.parse(rawReqs) : []
    for (const r of list) {
      if (r.poster?.id === id) return r.poster
    }
  } catch {}
  return null
}

export default function PublicUserPage() {
  const params = useParams<{ id: string }>()
  const user = getUserFromStorage(params.id)

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      {!user ? (
        <p className="text-muted-foreground">User not found.</p>
      ) : (
        <>
          <div className="flex items-center gap-4">
            {user?.avatarUrl ? (
              <Image
                src={user.avatarUrl || "/placeholder.svg"}
                alt="Profile picture"
                width={64}
                height={64}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-muted grid place-items-center text-xl">
                {(user?.name?.[0] || "U").toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-semibold">{user?.name || "User"}</h1>
              <div className="text-sm text-muted-foreground">Rating: {user?.rating ?? "—"}/5</div>
            </div>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {(user?.reviews ?? []).length === 0 ? (
                <p className="text-sm text-muted-foreground">No reviews yet.</p>
              ) : (
                user.reviews!.map((r) => (
                  <div key={r.id} className="rounded-md border p-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{r.author}</div>
                      <div className="text-sm text-muted-foreground">{r.date}</div>
                    </div>
                    <div className="text-sm">Rating: {r.rating}/5</div>
                    <p className="text-sm mt-1">{r.text}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </>
      )}
    </main>
  )
}
