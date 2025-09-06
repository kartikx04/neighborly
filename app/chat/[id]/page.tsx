"use client"

import type React from "react"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/site-header"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const INITIAL = [
  { id: "1", from: "them" as const, text: "Hi! Can you help with grocery pickup?" },
  { id: "2", from: "me" as const, text: "Sure, happy to help. When do you need it?" },
  { id: "3", from: "them" as const, text: "Today between 5-6pm would be great." },
  { id: "4", from: "me" as const, text: "Perfect, I’ll be there around 5:15." },
]

export default function ChatPage() {
  const params = useParams<{ id: string }>()
  const [messages, setMessages] = useState(INITIAL)
  const [draft, setDraft] = useState("")

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setMessages((m) => [...m, { id: String(Date.now()), from: "me" as const, text: draft.trim() }])
    setDraft("")
  }

  return (
    <main>
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 py-6">
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Chat about request #{params.id}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 bg-muted/30 p-4 rounded-lg">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div
                  className={[
                    "max-w-[75%] rounded-2xl px-3 py-2 text-sm shadow-sm",
                    m.from === "me"
                      ? "bg-[#6EE7B7] text-[#111827] dark:bg-[#6EE7B7] dark:text-[#111827]"
                      : "bg-[#F3F4F6] text-[#111827] border dark:bg-[#374151] dark:text-[#F9FAF9] dark:border-[#4B5563]",
                  ].join(" ")}
                >
                  {m.text}
                </div>
              </div>
            ))}
            <form onSubmit={send} className="sticky bottom-0 mt-3 flex gap-2">
              <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type a message..." />
              <Button type="submit">Send</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
