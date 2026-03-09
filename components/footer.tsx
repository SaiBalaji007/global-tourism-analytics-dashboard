import Link from "next/link"
import { Plane, Globe, BarChart3, MessageSquare } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="p-2 rounded-lg bg-primary/10">
                <Plane className="h-5 w-5 text-primary" />
              </div>
              <span className="font-semibold text-lg">TravelViz</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
              Interactive Data Visualization of Global Travel and Holidays. 
              Explore comprehensive travel insights through powerful analytics 
              and stunning visualizations.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Home
                </Link>
              </li>
              <li>
                <Link href="/visualize" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Visualize
                </Link>
              </li>
              <li>
                <Link href="/chatbot" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Chatbot
                </Link>
              </li>
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="font-semibold mb-4">Technologies</h3>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">Power BI</li>
              <li className="text-sm text-muted-foreground">Data Visualization</li>
              <li className="text-sm text-muted-foreground">Web Development</li>
              <li className="text-sm text-muted-foreground">AI Chatbot</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Global Travel Data Visualization. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Built with Next.js & Power BI
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
