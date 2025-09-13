import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="relative mx-auto max-w-6xl px-4 py-10 md:py-16">
        <div className="absolute inset-0 bg-gradient-to-br from-[#6EE7B7]/10 via-[#3B7A57]/5 to-transparent rounded-3xl -mx-4"></div>
        <div className="relative grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <h1 className="text-balance text-3xl font-semibold md:text-4xl">Neighborly – Help in your community</h1>
            <p className="text-pretty text-muted-foreground">
              Post requests for help—tutoring, groceries, pet care—and let neighbors lend a hand. Volunteer or offer a
              small payment. Build kindness with convenience.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/requests/new">Post a Request</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/requests">Browse Requests</Link>
              </Button>
            </div>
          </div>
          <div className="order-first md:order-last">
            <img
              src="/neighbors-helping-illustration.png"
              alt="Neighbors helping each other"
              className="mx-auto rounded-lg border"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 md:pb-16">
        <h2 className="mb-6 text-2xl font-semibold">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Post", d: "Share what you need—tutoring, errands, pet care, and more." },
            { t: "Connect", d: "Neighbors volunteer or take tasks for a small payment." },
            { t: "Complete", d: "Chat, meet, and mark it done. Everyone wins." },
          ].map((s, i) => (
            <Card
              key={i}
              className="bg-[#F3FBF7] border-[#3B7A57] text-[#111827] hover:shadow-md transition-shadow duration-300 ease-in-out"
            >
              <CardHeader>
                <CardTitle>{s.t}</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">{s.d}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-semibold">Why Neighborly?</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-[#F3FBF7] border-[#3B7A57] text-[#111827] hover:shadow-md transition-shadow duration-300 ease-in-out">
            <CardHeader>
              <CardTitle>Community</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Meet helpful neighbors and build trust on your block.
            </CardContent>
          </Card>
          <Card className="bg-[#F3FBF7] border-[#3B7A57] text-[#111827] hover:shadow-md transition-shadow duration-300 ease-in-out">
            <CardHeader>
              <CardTitle>Convenience</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Get help fast, when you need it. Volunteer or paid—your choice.
            </CardContent>
          </Card>
          <Card className="bg-[#F3FBF7] border-[#3B7A57] text-[#111827] hover:shadow-md transition-shadow duration-300 ease-in-out">
            <CardHeader>
              <CardTitle>Safety</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Profiles and status tracking help keep things clear and reliable.
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  )
}
