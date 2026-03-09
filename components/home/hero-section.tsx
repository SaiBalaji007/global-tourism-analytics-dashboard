"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, BarChart3, Globe, TrendingUp, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setIsVisible(true)
    const authStatus = localStorage.getItem("isAuthenticated")
    setIsAuthenticated(authStatus === "true")
  }, [])

  const handleExploreDashboard = () => {
    if (isAuthenticated) {
      router.push("/visualize")
    } else {
      router.push("/login")
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/travel-hero.jpg"
          alt="Beautiful travel destination"
          fill
          className="object-cover scale-105"
          priority
        />
        {/* Gradient overlay for text readability while preserving image beauty */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-medium text-white">Explore Global Travel Data</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-white drop-shadow-lg text-balance leading-tight">
            Interactive Data Visualization of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
              Global Travel
            </span>{" "}
            and Holidays
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed text-balance font-light drop-shadow-md">
            Unlock powerful insights from worldwide travel patterns, holiday trends, 
            and tourism analytics through stunning interactive visualizations.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button 
              onClick={handleExploreDashboard}
              size="lg" 
              className="rounded-full px-8 py-6 text-base font-semibold bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white shadow-lg shadow-sky-500/30 hover:shadow-xl hover:shadow-sky-500/40 hover:scale-105 transition-all duration-300 group border-0"
            >
              Explore Dashboard
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="rounded-full px-8 py-6 text-base font-semibold bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border-white/30 hover:border-white/50 hover:scale-105 transition-all duration-300"
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-colors">
              <div className="flex items-center justify-center mb-3">
                <div className="p-2.5 rounded-xl bg-sky-500/20">
                  <BarChart3 className="h-5 w-5 text-sky-400" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">500+</div>
              <div className="text-sm text-white/70">Data Points</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-colors">
              <div className="flex items-center justify-center mb-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/20">
                  <Globe className="h-5 w-5 text-cyan-400" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">195</div>
              <div className="text-sm text-white/70">Countries Covered</div>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/15 transition-colors">
              <div className="flex items-center justify-center mb-3">
                <div className="p-2.5 rounded-xl bg-amber-500/20">
                  <TrendingUp className="h-5 w-5 text-amber-400" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-0.5">Real-time</div>
              <div className="text-sm text-white/70">Analytics</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
