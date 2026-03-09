import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Image from "next/image"
import { 
  BarChart3, 
  Code2, 
  MessageSquare, 
  Database, 
  Layers, 
  Globe,
  CheckCircle2,
  ArrowRight
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const technologies = [
  {
    icon: BarChart3,
    name: "Power BI",
    description: "Microsoft's powerful business intelligence tool for creating interactive visualizations and dashboards from complex datasets.",
  },
  {
    icon: Layers,
    name: "Data Visualization",
    description: "Transform raw travel data into meaningful visual representations that reveal patterns, trends, and insights at a glance.",
  },
  {
    icon: Code2,
    name: "Web Development",
    description: "Built with Next.js and React for a fast, responsive, and modern user experience across all devices.",
  },
  {
    icon: MessageSquare,
    name: "AI Chatbot",
    description: "Intelligent conversational interface powered by AI for natural language queries about travel data and destinations.",
  },
]

const projectGoals = [
  "Democratize access to global travel data",
  "Provide actionable insights for travelers",
  "Support data-driven decision making",
  "Visualize complex tourism patterns",
  "Enable interactive data exploration",
  "Foster understanding of travel trends",
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/city-skyline.jpg"
            alt="Modern city skyline"
            fill
            className="object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Globe className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">About This Project</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Transforming Travel Data Into <span className="text-primary">Actionable Insights</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed text-balance">
            Global Travel Data Visualization is an interactive platform that combines powerful 
            analytics tools with intuitive design to help travelers, analysts, and businesses 
            understand worldwide travel patterns and trends.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We believe that data should be accessible and understandable to everyone. 
                Our mission is to transform complex travel and tourism data into clear, 
                interactive visualizations that empower better decision-making.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you are planning your next vacation, researching market trends, 
                or analyzing tourism economics, our platform provides the tools and 
                insights you need to succeed.
              </p>
              
              <ul className="space-y-3">
                {projectGoals.map((goal, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 p-1 rounded-full bg-primary/10">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                    </div>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/mountains.jpg"
                  alt="Beautiful mountain landscape representing exploration"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-xl border border-border hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Database className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Data-Driven</div>
                    <div className="text-xs text-muted-foreground">195+ Countries</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Technologies We Use</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our platform leverages cutting-edge technologies to deliver powerful 
              analytics and seamless user experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technologies.map((tech, index) => {
              const Icon = tech.icon
              return (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">{tech.name}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {tech.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start exploring interactive dashboards and discover insights about 
            global travel patterns and tourism trends.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="rounded-full px-8 group">
              <Link href="/visualize">
                View Dashboard
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8">
              <Link href="/chatbot">Try AI Assistant</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
