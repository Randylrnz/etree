"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Sun, Droplets, Sprout } from "lucide-react"
import type { DragItem } from "@/lib/drag-drop-system"

interface DraggableCareToolProps {
  type: "sun" | "fertilizer" | "water"
  disabled?: boolean
}

export function DraggableCareTool({ type, disabled = false }: DraggableCareToolProps) {
  const [isDragging, setIsDragging] = useState(false)

  const getToolConfig = () => {
    switch (type) {
      case "sun":
        return {
          icon: <Sun className="w-8 h-8 text-yellow-500" />,
          borderColor: "border-yellow-200",
          bgColor: "bg-white/90",
        }
      case "fertilizer":
        return {
          icon: (
            <div className="w-8 h-8 bg-amber-600 rounded-sm flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
          ),
          borderColor: "border-amber-200",
          bgColor: "bg-white/90",
        }
      case "water":
        return {
          icon: <Droplets className="w-8 h-8 text-blue-500" />,
          borderColor: "border-blue-200",
          bgColor: "bg-white/90",
        }
    }
  }

  const config = getToolConfig()

  const handleDragStart = (e: React.DragEvent) => {
    if (disabled) {
      e.preventDefault()
      return
    }

    const dragData: DragItem = {
      type,
      id: `${type}-${Date.now()}`,
    }

    e.dataTransfer.setData("application/json", JSON.stringify(dragData))
    e.dataTransfer.effectAllowed = "copy"
    setIsDragging(true)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  return (
    <Card
      className={`w-16 h-16 flex items-center justify-center ${config.bgColor} backdrop-blur-sm border-2 ${config.borderColor} shadow-lg cursor-grab transition-all duration-200 ${
        isDragging ? "scale-110 rotate-3 shadow-2xl" : "hover:scale-105"
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
      draggable={!disabled}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      {config.icon}
    </Card>
  )
}
