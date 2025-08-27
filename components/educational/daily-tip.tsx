"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getRandomFact, type NatureFact } from "@/lib/educational-content"
import { Lightbulb, X, Leaf } from "lucide-react"

export function DailyTip() {
  const [tip, setTip] = useState<NatureFact | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has seen today's tip
    const today = new Date().toDateString()
    const lastTipDate = localStorage.getItem("eco-garden-last-tip-date")

    if (lastTipDate !== today) {
      setTip(getRandomFact())
      setIsVisible(true)
      localStorage.setItem("eco-garden-last-tip-date", today)
    }
  }, [])

  const handleDismiss = () => {
    setIsVisible(false)
  }

  if (!tip || !isVisible) return null

  const getCategoryColor = (category: NatureFact["category"]) => {
    switch (category) {
      case "plant-biology":
        return "bg-green-100 text-green-800"
      case "ecosystem":
        return "bg-blue-100 text-blue-800"
      case "conservation":
        return "bg-amber-100 text-amber-800"
      case "climate":
        return "bg-purple-100 text-purple-800"
    }
  }

  return (
    <Card className="fixed top-4 left-4 right-4 z-50 p-4 bg-white/95 backdrop-blur-sm border-2 border-green-200 shadow-lg max-w-md mx-auto">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Lightbulb className="w-5 h-5 text-green-600" />
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-sm">Daily Nature Tip</h3>
              <Badge className={getCategoryColor(tip.category)} size="sm">
                <Leaf className="w-3 h-3 mr-1" />
                {tip.category.replace("-", " ")}
              </Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={handleDismiss} className="h-6 w-6 p-0">
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div>
            <h4 className="font-medium text-primary mb-1">{tip.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{tip.content}</p>
          </div>

          {tip.funFact && (
            <div className="bg-blue-50 p-2 rounded text-xs">
              <span className="font-medium text-blue-800">💡 Fun Fact: </span>
              <span className="text-blue-700">{tip.funFact}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
