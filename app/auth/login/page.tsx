"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SiteHeader } from "@/components/site-header"
import { toast } from "sonner"
import { FcGoogle } from "react-icons/fc"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useGuest } from "@/components/guest-provider"

export default function LoginPage() {
  const router = useRouter()
  const { setGuestName, setCoords } = useGuest()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")

  function fakeLogin(provider: "google") {
    toast.success("Logged in with Google (UI only)")
    toast.error("Something went wrong")
    toast("This is a default toast message")
  }

  function continueAsGuest() {
    setOpen(true)
  }

  function confirmGuest() {
    const trimmed = name.trim() || "Guest"
    setGuestName(trimmed)

    if (typeof window !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
          toast.success(`Welcome, ${trimmed}! Location saved for nearby requests.`)
          router.push("/dashboard")
        },
        () => {
          toast.error(`Welcome, ${trimmed}! Location access denied. You can enable it later.`)
          router.push("/dashboard")
        },
        { maximumAge: 60_000, timeout: 10_000 },
      )
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-md px-4 py-10">
        <Card>
          <CardHeader>
            <CardTitle>Welcome to Neighborly</CardTitle>
            <CardDescription>Log in to post and accept requests.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full bg-transparent" variant="outline" onClick={() => fakeLogin("google")}>
              <FcGoogle className="mr-2 h-5 w-5" /> Continue with Google
            </Button>
            <Separator />
            <Button className="w-full" onClick={continueAsGuest}>
              Continue as Guest
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              By continuing, you agree to our{" "}
              <Link href="#" className="underline">
                Terms
              </Link>
              .
            </p>
          </CardContent>
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Continue as Guest</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="guest-name">Your name</Label>
              <Input id="guest-name" placeholder="e.g., Alex" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <p className="text-sm text-muted-foreground">
              We’ll request access to your approximate location to show nearby requests (within 5 km).
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmGuest}>Continue</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  )
}
