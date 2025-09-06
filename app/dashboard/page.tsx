"use client"

import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { demoRequests } from "@/lib/demo-data"
import { RequestCard } from "@/components/request-card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const myId = "u1" // mock current user
  const myRequests = demoRequests.filter((r) => r.requesterId === myId)
  const myTasks = demoRequests.filter((r) => r.helperId === myId)
  const history = demoRequests.filter(
    (r) => r.status === "completed" && (r.requesterId === myId || r.helperId === myId),
  )

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="md:col-span-2">
            <CardHeader className="flex items-center justify-between">
              <CardTitle>My Activity</CardTitle>
              <Button asChild variant="outline" size="sm">
                <Link href="/requests/new">Post a Request</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="my-requests">
                <TabsList className="mb-4">
                  <TabsTrigger value="my-requests">My Requests</TabsTrigger>
                  <TabsTrigger value="my-tasks">My Tasks</TabsTrigger>
                  <TabsTrigger value="history">History</TabsTrigger>
                </TabsList>

                <TabsContent value="my-requests">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {myRequests.length ? myRequests.map((r) => <RequestCard key={r.id} item={r} />) : <Empty />}
                  </div>
                </TabsContent>

                <TabsContent value="my-tasks">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {myTasks.length ? myTasks.map((r) => <RequestCard key={r.id} item={r} />) : <Empty />}
                  </div>
                </TabsContent>

                <TabsContent value="history">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {history.length ? history.map((r) => <RequestCard key={r.id} item={r} />) : <Empty />}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link className="text-sm underline" href="/requests">
                  Browse requests
                </Link>
                <Separator />
                <Link className="text-sm underline" href="/auth/login">
                  Log in
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  )
}

function Empty() {
  return <div className="text-sm text-muted-foreground">Nothing here yet.</div>
}
