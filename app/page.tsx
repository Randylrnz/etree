"use client"

import { useAuth } from "@/contexts/auth-context"
import { GameInterface } from "@/components/game-interface"
import { AuthScreen } from "@/components/auth/auth-screen"
import { Loader2 } from "lucide-react"

export default function Home() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-sky-200 to-sky-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Loading your garden...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <AuthScreen />
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-200 to-sky-100">
      <GameInterface />
    </main>
  )
}
