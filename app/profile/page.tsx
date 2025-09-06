"use client"

import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { useGuest } from "@/components/guest-provider"

function ImpactBar({ score }: { score: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-full bg-teal-600" style={{ width: `${Math.min(100, Math.max(0, score))}%` }} />
    </div>
  )
}

export default function ProfilePage() {
  const { guestName, email, phone } = useGuest()
  const username = guestName || "Guest"

  const jobsCompleted = 3
  const jobsRequested = 2
  const completionGoal = 10
  const progress = (jobsCompleted / completionGoal) * 100

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="mb-4 text-xl font-semibold">Profile</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <h2 className="mb-3 text-base font-semibold">User Info</h2>
          <div className="grid gap-2 text-sm">
            <div>
              <Label>Username:</Label> <span className="ml-1">{username}</span>
            </div>
            <div>
              <Label>Phone:</Label> <span className="ml-1">{phone || "—"}</span>
            </div>
            <div>
              <Label>Email:</Label> <span className="ml-1">{email || "—"}</span>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <h2 className="mb-3 text-base font-semibold">Progress</h2>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span>Jobs Completed</span>
            <span>
              {jobsCompleted}/{completionGoal}
            </span>
          </div>
          <Progress value={progress} />
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <Card className="p-3">
              <div className="text-xs text-muted-foreground">Jobs Completed</div>
              <div className="text-lg font-semibold">{jobsCompleted}</div>
            </Card>
            <Card className="p-3">
              <div className="text-xs text-muted-foreground">Jobs Requested</div>
              <div className="text-lg font-semibold">{jobsRequested}</div>
            </Card>
          </div>
        </Card>
      </div>
      {/* Removed Karma Points section */}
    </div>
  )
}
