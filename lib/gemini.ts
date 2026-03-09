import { GoogleGenerativeAI } from "@google/generative-ai"

export async function generateChatResponse(message: string): Promise<string> {

  try {

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      throw new Error("Missing GEMINI_API_KEY")
    }

    const genAI = new GoogleGenerativeAI(apiKey)

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    })

    const systemPrompt = `You are a helpful AI travel assistant for a travel data visualization platform.`

    const result = await model.generateContent(
      `${systemPrompt}\n\nUser: ${message}`
    )

    const response = await result.response

    return response.text()

  } catch (error: any) {

    console.error("Gemini API error:", error)

    return "AI service temporarily unavailable."

  }
}