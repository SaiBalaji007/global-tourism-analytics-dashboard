import Image from "next/image"
import Link from "next/link"
import { ArrowRight, MessageSquare, BarChart3 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/city-skyline.jpg"
          alt="City skyline at night"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm font-semibold text-sky-400 uppercase tracking-wider mb-3">Get Started</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-white text-balance">
              Ready to Explore Global Travel Data?
            </h2>
            <p className="text-lg text-white/70 mb-8 leading-relaxed">
              Start exploring interactive dashboards, gain valuable insights, and make 
              data-driven decisions about travel and tourism worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full px-8 bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white shadow-lg shadow-sky-500/30 border-0 group">
                <Link href="/visualize">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Open Dashboard
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50">
                <Link href="/chatbot">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Try AI Assistant
                </Link>
              </Button>
            </div>
          </div>

          {/* Feature cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">24/7</div>
              <div className="text-white/70">AI Support Available</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">Free</div>
              <div className="text-white/70">To Get Started</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-white/70">Visualization Types</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              <div className="text-4xl font-bold text-white mb-2">100%</div>
              <div className="text-white/70">Data Privacy</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
