import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BarChart3, Info, Maximize2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function VisualizePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-24 pb-16 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <BarChart3 className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Interactive Dashboard</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
              Travel Data Visualization
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore comprehensive travel insights through our interactive Power BI dashboard. 
              Analyze global tourism trends, destination popularity, and travel patterns.
            </p>
          </div>

          {/* Dashboard Card */}
          <Card className="overflow-hidden shadow-xl border-border/50">
            <CardHeader className="bg-card border-b border-border">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Global Travel Analytics
                </CardTitle>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Info className="h-4 w-4" />
                    <span className="hidden sm:inline">Interactive Dashboard</span>
                  </div>
                  <Maximize2 className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* Power BI Embed */}
              <div className="relative w-full" style={{ paddingBottom: "47.48%" }}>
                <iframe 
                  title="finalreport" 
                  className="absolute inset-0 w-full h-full"
                  src="https://app.powerbi.com/reportEmbed?reportId=cbe136cb-ffc3-41d3-a7ca-f7c6a602cb4e&autoAuth=true&ctid=3b0993d8-31db-4db6-b617-64ac193c7ace"
                  frameBorder="0" 
                  allowFullScreen={true}
                />
              </div>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">How to Use</h3>
                <p className="text-sm text-muted-foreground">
                  Click on any chart element to filter the data. Use the navigation 
                  controls to explore different views and time periods.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Data Sources</h3>
                <p className="text-sm text-muted-foreground">
                  Our dashboard aggregates data from multiple trusted sources including 
                  tourism boards, travel agencies, and industry reports.
                </p>
              </CardContent>
            </Card>
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Export Options</h3>
                <p className="text-sm text-muted-foreground">
                  Use the Power BI export functionality to download reports, 
                  share insights, or embed visualizations in your own projects.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
