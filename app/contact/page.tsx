"use client"

import { SiteHeader } from "@/components/site-header"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <h1 className="text-balance text-2xl font-semibold">Contact Us</h1>
        <Card asChild className="mt-6">
          <form className="space-y-4 p-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" placeholder="Your name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" placeholder="How can we help?" rows={5} />
            </div>
            <Button type="submit">Send</Button>
          </form>
        </Card>
      </div>
    </main>
  )
}
