"use client"

import { SiteHeader } from "@/components/site-header"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function FAQPage() {
  return (
    <main>
      <SiteHeader />
      <div className="mx-auto w-full max-w-3xl px-4 py-8">
        <h1 className="text-balance text-2xl font-semibold">Frequently Asked Questions</h1>
        <Card className="mt-6 space-y-4 p-6">
          <div>
            <h2 className="text-lg font-medium">How does Neighborly work?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Post a request or offer help. Chat to align details, then leave a review after the job is done.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-medium">Is there a cost?</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              You can volunteer or set a price. Payments are not processed in this preview.
            </p>
          </div>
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
