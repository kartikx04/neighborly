"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const INITIAL = [
  { id: 1, from: "them" as const, text: "Hi! Can you help with grocery pickup?" },
  { id: 2, from: "me" as const, text: "Sure, happy to help. When do you need it?" },
  { id: 3, from: "them" as const, text: "Today between 5-6pm would be great." },
  { id: 4, from: "me" as const, text: "Perfect, I’ll be there around 5:15." },
]

export default function ChatPage() {
  const [messages, setMessages] = useState(INITIAL)
  const [draft, setDraft] = useState("")

  const send = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setMessages((m) => [...m, { id: Date.now(), from: "me" as const, text: draft.trim() }])
    setDraft("")
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="mb-3 text-xl font-semibold">Chat</h1>
      <Card className="space-y-3 bg-muted/30 p-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
            <div
              className={[
                "max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow-sm",
                m.from === "me" ? "bg-teal-600 text-white" : "bg-background border",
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
      </Card>
    </div>
  )
}
