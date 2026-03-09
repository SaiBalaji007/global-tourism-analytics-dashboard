import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ChatInterface } from "@/components/chatbot/chat-interface"
import { MessageSquare, Sparkles, Zap } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function ChatbotPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="flex-1 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <MessageSquare className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI Travel Assistant</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
              Chat with Our AI Assistant
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Ask questions about travel data, destinations, trends, or get personalized 
              travel recommendations powered by AI.
            </p>
          </div>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="text-sm">Smart Recommendations</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
              <Zap className="h-4 w-4 text-primary" />
              <span className="text-sm">Instant Responses</span>
            </div>
          </div>

          {/* Chat Interface */}
          <ChatInterface />

          {/* Info Note */}
          <Card className="mt-8 border-border/50 bg-secondary/30">
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground text-center">
                This is a UI preview. The AI chatbot will be connected to an API 
                for intelligent travel-related conversations and data queries.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
