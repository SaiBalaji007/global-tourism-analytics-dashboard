"use client"

import { useEffect, useRef, useState } from "react"
import { BarChart3, LineChart, PieChart, Map, TrendingUp, Users } from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "What is This Project?",
    description:
      "Global Travel Data Visualization is an interactive platform that transforms complex travel data into meaningful insights.",
    color: "from-sky-500 to-blue-600",
    iconBg: "bg-sky-500/10",
    iconColor: "text-sky-500",
  },
  {
    icon: LineChart,
    title: "Data Visualization Explained",
    description:
      "Using visual elements like charts, graphs, and maps, we make it easier to see patterns, trends, and outliers in large datasets.",
    color: "from-violet-500 to-purple-600",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-500",
  },
  {
    icon: PieChart,
    title: "Travel Insights Dashboard",
    description:
      "Track worldwide travel patterns, popular destinations, seasonal trends, and tourism statistics in real-time.",
    color: "from-emerald-500 to-teal-600",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-500",
  },
  {
    icon: Map,
    title: "Geographic Analysis",
    description:
      "Explore travel data through interactive maps that showcase destination popularity and regional tourism statistics.",
    color: "from-amber-500 to-orange-600",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
  },
  {
    icon: TrendingUp,
    title: "For Travelers",
    description:
      "Plan your next adventure using data-driven insights. Discover trending destinations and optimal travel times.",
    color: "from-rose-500 to-pink-600",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-500",
  },
  {
    icon: Users,
    title: "For Analysts",
    description:
      "Deep dive into tourism economics, market trends, and consumer behavior with our analytical tools.",
    color: "from-cyan-500 to-sky-600",
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-500",
  },
]

export function FeaturesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"))
            setVisibleCards((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Features</p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">
            Understanding Travel Through Data
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Discover how our platform transforms raw travel data into actionable insights
            for travelers and analysts alike.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                data-index={index}
                className={`group relative p-6 rounded-2xl bg-card border border-border hover:border-transparent hover:shadow-xl transition-all duration-500 overflow-hidden ${
                  visibleCards.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`} />
                <div className="absolute inset-[1px] bg-card rounded-2xl -z-10 group-hover:bg-card/95" />
                
                <div className={`mb-4 inline-flex p-3 rounded-xl ${feature.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
