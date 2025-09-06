"use client"

import { SiteHeader } from "@/components/site-header"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <h1 className="text-balance text-2xl font-semibold">About Neighborly</h1>
        <Card className="mt-6 p-6">
          <p className="text-pretty text-sm text-muted-foreground">
            Neighborly connects people who need a hand with nearby helpers, building stronger local communities.
          </p>
        </Card>
        <div className="mt-6">
          <Link href="/" className="text-sm underline">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
