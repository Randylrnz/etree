"use client"

import type React from "react"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { type PlantInstance, getPlantType } from "@/lib/plant-data"
import { Sprout, Coins, AlertTriangle, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface PlantPlotProps {
  plant: PlantInstance | null
  plotIndex: number
  onCareAction: (plotIndex: number, careType: "sun" | "fertilizer" | "water") => void
  onHarvest: (plotIndex: number) => void
  onPlantSeed?: () => void
  canAffordCare: boolean
  inventory?: { [key: string]: number }
}

export function PlantPlot({
  plant,
  plotIndex,
  onCareAction,
  onHarvest,
  onPlantSeed,
  canAffordCare,
  inventory = {},
}: PlantPlotProps) {
  const [isDropZone, setIsDropZone] = useState(false)
  const [dropAnimation, setDropAnimation] = useState(false)
  const { toast } = useToast()

  const handleDragOver = (e: React.DragEvent) => {
    if (!plant || plant.stage === "mature") return

    e.preventDefault()
    e.dataTransfer.dropEffect = "copy"
    setIsDropZone(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDropZone(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDropZone(false)

    if (!plant || plant.stage === "mature") return

    try {
      const dragData = JSON.parse(e.dataTransfer.getData("application/json"))

      if (!inventory[dragData.type] || inventory[dragData.type] <= 0) {
        toast({
          title: "No items in inventory!",
          description: `You need to buy ${dragData.type} from the shop first.`,
          variant: "destructive",
        })
        return
      }

      setDropAnimation(true)
      setTimeout(() => setDropAnimation(false), 1000)

      onCareAction(plotIndex, dragData.type)

      toast({
        title: "Care applied!",
        description: `You used ${dragData.type} on your plant!`,
      })
    } catch (error) {
      console.error("Failed to parse drag data:", error)
    }
  }

  if (!plant) {
    return (
      <Card
        className="h-60 bg-gradient-to-b from-green-100 to-green-200 border-2 border-green-300 shadow-xl rounded-2xl overflow-hidden cursor-pointer hover:border-green-400 transition-colors"
        onClick={onPlantSeed}
      >
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 rounded-full flex items-center justify-center border-2 border-amber-200">
              <Sprout className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-sm text-green-700 font-medium">Plot {plotIndex + 1}</p>
            <p className="text-xs text-green-600 mt-1">Click to plant!</p>
          </div>
        </div>
      </Card>
    )
  }

  const plantType = getPlantType(plant.plantTypeId)
  if (!plantType) return null

  const careHistory = plant.careHistory || []
  const totalCareNeeded = plantType.questsRequired
  const careProgress = careHistory.length / totalCareNeeded
  const isFullyGrown = plant.stage === "mature"

  const getStageDisplay = () => {
    const remainingCare = Math.max(0, totalCareNeeded - careHistory.length)

    switch (plant.stage) {
      case "seed":
        return {
          icon: "🌱",
          size: "text-2xl",
          description: remainingCare > 0 ? `Need ${remainingCare} more care actions` : "Ready to grow!",
        }
      case "sprout":
        return {
          icon: "🌿",
          size: "text-3xl",
          description: remainingCare > 0 ? `Need ${remainingCare} more care actions` : "Ready to grow!",
        }
      case "growing":
        return {
          icon: plantType.icon,
          size: "text-4xl opacity-70",
          description: remainingCare > 0 ? `Need ${remainingCare} more care actions` : "Ready to grow!",
        }
      case "mature":
        return { icon: plantType.icon, size: "text-5xl", description: "Ready to harvest!" }
    }
  }

  const stageDisplay = getStageDisplay()

  return (
    <Card
      className={`h-60 bg-gradient-to-b from-green-100 to-green-200 border-2 shadow-xl rounded-2xl overflow-hidden relative transition-all duration-300 ${
        isDropZone
          ? "border-green-500 border-4 bg-gradient-to-b from-green-200 to-green-300 scale-105"
          : "border-green-300"
      } ${dropAnimation ? "animate-pulse" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {isDropZone && (
        <div className="absolute inset-0 bg-green-400/20 flex items-center justify-center z-10">
          <div className="bg-white/90 rounded-full p-3 animate-bounce">
            <Sparkles className="w-6 h-6 text-green-600" />
          </div>
        </div>
      )}

      {dropAnimation && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <div className="bg-green-500 text-white rounded-full px-4 py-2 animate-ping">
            <span className="text-sm font-bold">Care Applied!</span>
          </div>
        </div>
      )}

      <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm rounded-full px-2 py-1">
        <span className="text-xs font-medium text-green-700">
          Stage {plant.stage === "seed" ? "1" : plant.stage === "sprout" ? "2" : plant.stage === "growing" ? "3" : "4"}
          /4
        </span>
      </div>

      <div className="h-full p-4 flex flex-col">
        {/* Plant Display */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className={`${stageDisplay.size} mb-2 transition-all duration-500`}>{stageDisplay.icon}</div>
            <p className="text-sm text-green-700 font-medium">{plantType.name}</p>
            <p className="text-xs text-green-600 capitalize font-medium">{stageDisplay.description}</p>

            {!isFullyGrown && (
              <div className="mt-3 w-32 mx-auto">
                <div className="relative">
                  <Progress value={careProgress * 100} className="h-3 bg-green-50" />
                  <div className="flex justify-between mt-1">
                    <div className={`w-2 h-2 rounded-full ${careProgress >= 0.25 ? "bg-green-500" : "bg-green-200"}`} />
                    <div className={`w-2 h-2 rounded-full ${careProgress >= 0.5 ? "bg-green-500" : "bg-green-200"}`} />
                    <div className={`w-2 h-2 rounded-full ${careProgress >= 0.75 ? "bg-green-500" : "bg-green-200"}`} />
                    <div className={`w-2 h-2 rounded-full ${careProgress >= 1 ? "bg-green-500" : "bg-green-200"}`} />
                  </div>
                </div>
                <p className="text-xs text-green-600 mt-2 font-medium">
                  {careHistory.length}/{totalCareNeeded} Care Actions
                </p>
              </div>
            )}

            {!isFullyGrown && (
              <div className="flex items-center justify-center gap-1 mt-2 bg-green-50 rounded-full px-2 py-1 animate-pulse">
                <AlertTriangle className="w-3 h-3 text-green-600" />
                <span className="text-xs text-green-700 font-medium">Drag care tools here!</span>
              </div>
            )}

            {isFullyGrown && (
              <div className="flex items-center justify-center gap-1 mt-2 bg-green-50 rounded-full px-2 py-1">
                <Coins className="w-3 h-3 text-green-600 animate-bounce" />
                <span className="text-xs text-green-700 font-medium">Ready to harvest!</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-2">
          {isFullyGrown && (
            <Button
              onClick={() => onHarvest(plotIndex)}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground animate-pulse"
              size="sm"
            >
              <Coins className="w-4 h-4 mr-1" />
              Harvest ({plantType.pointsReward} pts)
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}
