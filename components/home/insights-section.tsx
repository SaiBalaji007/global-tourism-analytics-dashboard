"use client"

import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, ArrowRight, Zap, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const insights = [
  "Track global tourism trends and patterns",
  "Analyze seasonal travel behaviors",
  "Compare destination popularity over time",
  "Understand traveler demographics",
  "Explore holiday spending patterns",
  "Monitor travel industry metrics",
]

const stats = [
  { icon: Zap, label: "Fast Analytics", value: "< 1s" },
  { icon: Shield, label: "Data Sources", value: "50+" },
  { icon: Clock, label: "Updated", value: "Daily" },
]

export function InsightsSection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/mountains.jpg"
                alt="Beautiful mountain landscape"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
            </div>
            
            {/* Floating Stats Cards */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-card rounded-2xl p-4 shadow-2xl border border-border">
              <div className="flex items-center gap-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div key={index} className="text-center px-3">
                      <Icon className="h-5 w-5 text-primary mx-auto mb-1" />
                      <div className="text-lg font-bold">{stat.value}</div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Why Choose Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">
              Powerful Analytics for Smarter Travel Decisions
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our platform aggregates data from multiple sources to provide comprehensive 
              insights into global travel patterns. Whether you are planning your next 
              vacation or analyzing market trends, we have the data you need.
            </p>

            {/* Checklist */}
            <ul className="space-y-3 mb-8">
              {insights.map((insight, index) => (
                <li key={index} className="flex items-center gap-3 group">
                  <div className="flex-shrink-0 p-1 rounded-full bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  </div>
                  <span className="text-foreground group-hover:text-primary transition-colors">{insight}</span>
                </li>
              ))}
            </ul>

            <Button asChild size="lg" className="rounded-full group">
              <Link href="/visualize">
                View Dashboard
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
