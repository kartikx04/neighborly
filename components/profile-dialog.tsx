"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import type { User } from "@/lib/types"

export function ProfileDialog({ user }: { user: User | undefined }) {
  if (!user) return null
  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">View profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Neighbor Profile</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage
              src={user.avatarUrl || "/placeholder.svg?height=64&width=64&query=neighbor-avatar"}
              alt={user.name}
            />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{user.name}</div>
            {user.rating ? (
              <div className="text-sm text-muted-foreground">Rating {user.rating.toFixed(1)}/5</div>
            ) : null}
          </div>
        </div>
        {user.bio ? <p className="text-sm text-muted-foreground">{user.bio}</p> : null}
      </DialogContent>
    </Dialog>
  )
}
