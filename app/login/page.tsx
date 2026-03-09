"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LoginForm } from "@/components/auth/login-form"
import { SignupForm } from "@/components/auth/signup-form"
import { Plane } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState("login")

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      
      <section className="flex-1 flex items-center justify-center pt-24 pb-16 bg-secondary/30">
        <div className="w-full max-w-md mx-auto px-4">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="p-4 rounded-2xl bg-primary/10 mb-4">
              <Plane className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Welcome to TravelViz</h1>
            <p className="text-muted-foreground text-center mt-2">
              Access your travel analytics dashboard
            </p>
          </div>

          {/* Auth Card */}
          <Card className="border-border/50 shadow-xl">
            <CardHeader className="pb-4">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="signup">Sign Up</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardHeader>
            <CardContent>
              {activeTab === "login" ? (
                <>
                  <CardTitle className="text-lg mb-1">Sign in to your account</CardTitle>
                  <CardDescription className="mb-6">
                    Enter your credentials to access the dashboard
                  </CardDescription>
                  <LoginForm />
                </>
              ) : (
                <>
                  <CardTitle className="text-lg mb-1">Create an account</CardTitle>
                  <CardDescription className="mb-6">
                    Join us to explore travel data insights
                  </CardDescription>
                  <SignupForm onSuccess={() => setActiveTab("login")} />
                </>
              )}
            </CardContent>
          </Card>

          {/* Instructions */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            Create an account to access the travel analytics dashboard
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
