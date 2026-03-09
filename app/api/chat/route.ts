import { NextRequest, NextResponse } from "next/server"
import { generateChatResponse } from "@/lib/gemini"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      )
    }

    const reply = await generateChatResponse(message)

    return NextResponse.json({ reply })

  } catch (error) {
    console.error("Chat API Error:", error)

    return NextResponse.json(
      { error: "Chatbot failed to respond" },
      { status: 500 }
    )
  }
}