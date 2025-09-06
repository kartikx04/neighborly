import { NextResponse } from "next/server"
import { MOCK_REQUESTS } from "@/lib/mock-requests"

export async function GET() {
  await new Promise((r) => setTimeout(r, 600)) // simulate latency
  return NextResponse.json({ data: MOCK_REQUESTS })
}
