"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useWeb3 } from "@/contexts/web3-context"
import { useAuth } from "@/contexts/auth-context"
import { TreePine, Leaf, DollarSign, Plus } from "lucide-react"

interface ImpactAction {
  id: string
  type: "tree" | "co2" | "donation"
  amount: number
  description: string
  timestamp: Date
}

export function ImpactTracker() {
  const { environmentalImpact } = useWeb3()
  const { user, updateGameData } = useAuth()
  const [recentActions, setRecentActions] = useState<ImpactAction[]>([])

  // Mock function to add environmental impact
  const addImpactAction = (type: ImpactAction["type"], amount: number, description: string) => {
    const newAction: ImpactAction = {
      id: Date.now().toString(),
      type,
      amount,
      description,
      timestamp: new Date(),
    }

    setRecentActions((prev) => [newAction, ...prev.slice(0, 4)]) // Keep last 5 actions

    // In a real app, this would update the blockchain and backend
    console.log("[v0] Environmental impact recorded:", newAction)
  }

  // Simulate impact actions based on game activities
  useEffect(() => {
    const handleGameAction = (event: CustomEvent) => {
      const { action, data } = event.detail

      switch (action) {
        case "plant_harvested":
          if (data.plantType === "narra" || data.plantType === "acacia") {
            addImpactAction("tree", 1, `Planted a ${data.plantType} tree through virtual gardening`)
            addImpactAction("co2", 48, `CO₂ offset from ${data.plantType} tree planting`)
          }
          break
        case "trivia_completed":
          addImpactAction("donation", 1, "Environmental donation from trivia completion")
          break
        case "daily_streak":
          if (data.streak % 7 === 0) {
            addImpactAction("co2", 10, `Weekly streak bonus: ${data.streak} days`)
          }
          break
      }
    }

    window.addEventListener("eco-garden-action", handleGameAction as EventListener)
    return () => window.removeEventListener("eco-garden-action", handleGameAction as EventListener)
  }, [])

  const getActionIcon = (type: ImpactAction["type"]) => {
    switch (type) {
      case "tree":
        return TreePine
      case "co2":
        return Leaf
      case "donation":
        return DollarSign
    }
  }

  const getActionColor = (type: ImpactAction["type"]) => {
    switch (type) {
      case "tree":
        return "text-green-600"
      case "co2":
        return "text-blue-600"
      case "donation":
        return "text-purple-600"
    }
  }

  if (recentActions.length === 0) {
    return null
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-green-800">Recent Environmental Impact</h3>
        <Button variant="ghost" size="sm" className="text-green-600">
          <Plus className="w-4 h-4 mr-1" />
          View All
        </Button>
      </div>

      <div className="space-y-2">
        {recentActions.map((action) => {
          const Icon = getActionIcon(action.type)
          const color = getActionColor(action.type)

          return (
            <div key={action.id} className="flex items-center gap-3 p-2 bg-white/60 rounded-lg">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{action.description}</p>
                <p className="text-xs text-muted-foreground">
                  {action.timestamp.toLocaleDateString()} • +{action.amount}{" "}
                  {action.type === "donation" ? "USD" : action.type === "tree" ? "tree" : "lbs CO₂"}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
