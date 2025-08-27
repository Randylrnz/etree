"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Coins, Heart, ChevronLeft, ChevronRight } from "lucide-react"
import { PlantShop } from "@/components/plant-shop"
import { PlantPlot } from "@/components/plant-plot"
import { DraggableCareTool } from "@/components/drag-drop/draggable-care-tool"
import { type PlantInstance, type PlantType, getPlantType } from "@/lib/plant-data"
import { CARE_TYPES } from "@/lib/drag-drop-system"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { UserProfile } from "@/components/user-profile"
import { NatureFactsModal } from "@/components/educational/nature-facts-modal"
import { TriviaGame } from "@/components/educational/trivia-game"
import { DailyTip } from "@/components/educational/daily-tip"
import { WalletConnect } from "@/components/web3/wallet-connect"
import { Web3Dashboard } from "@/components/web3/web3-dashboard"
import { ImpactDashboard } from "@/components/environmental/impact-dashboard"
import { ImpactTracker } from "@/components/environmental/impact-tracker"
import { CareShop } from "@/components/care-shop"
import { QuestPanel } from "@/components/quest-panel"
import { type Quest, type CareItem, CARE_ITEMS, generateInitialQuestsForSeed } from "@/lib/quest-system"
import { PlantSelectionModal } from "@/components/plant-selection-modal"

export function GameInterface() {
  const [currentPlot, setCurrentPlot] = useState(0)
  const { user, updateGameData } = useAuth()
  const [plots, setPlots] = useState<(PlantInstance | null)[]>([null, null, null])
  const [selectedPlantType, setSelectedPlantType] = useState<PlantType | null>(null)
  const [inventory, setInventory] = useState<Record<string, number>>({})
  const [quests, setQuests] = useState<Quest[]>([])
  const [showPlantModal, setShowPlantModal] = useState(false)
  const [ownedPlants, setOwnedPlants] = useState<string[]>([])
  const { toast } = useToast()

  const coins = user?.gameData.coins || 0
  const energy = user?.gameData.energy || 0

  const dispatchEnvironmentalAction = (action: string, data: any) => {
    const event = new CustomEvent("eco-garden-action", {
      detail: { action, data },
    })
    window.dispatchEvent(event)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setPlots((currentPlots) => {
        let hasChanges = false
        const newPlots = currentPlots.map((plant) => {
          if (!plant) return null

          // Only update if there's an actual change needed
          const shouldNeedWater = Math.random() < 0.05 // Reduced frequency
          const shouldNeedFertilizer = Math.random() < 0.02 // Reduced frequency

          if (plant.needsWater !== shouldNeedWater || plant.needsFertilizer !== shouldNeedFertilizer) {
            hasChanges = true
            return {
              ...plant,
              needsWater: shouldNeedWater,
              needsFertilizer: shouldNeedFertilizer,
            }
          }

          return plant
        })

        // Only update state if there are actual changes
        return hasChanges ? newPlots : currentPlots
      })
    }, 5000) // Increased interval from 1000ms to 5000ms to reduce re-renders

    return () => clearInterval(interval)
  }, [])

  const navigateLeft = () => {
    setCurrentPlot((prev) => Math.max(0, prev - 1))
  }

  const navigateRight = () => {
    setCurrentPlot((prev) => prev + 1)
  }

  const handlePurchase = (plantType: PlantType) => {
    if (coins < plantType.cost) {
      toast({
        title: "Not enough coins!",
        description: `You need ${plantType.cost} coins to buy ${plantType.name}`,
        variant: "destructive",
      })
      return
    }

    setOwnedPlants((prev) => [...prev, plantType.id])
    updateGameData({ coins: coins - plantType.cost })

    toast({
      title: "Plant purchased!",
      description: `You bought ${plantType.name}! Click on an empty plot to plant it.`,
    })
  }

  const handlePurchaseCareItem = (item: CareItem, quantity: number) => {
    const totalCost = item.cost * quantity
    if (coins < totalCost) return

    setInventory((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + quantity,
    }))

    updateGameData({ coins: coins - totalCost })
  }

  const handleCareAction = (plotIndex: number, careType: "sun" | "fertilizer" | "water") => {
    console.log("[v0] Care action started:", { plotIndex, careType, currentPlant: plots[plotIndex] })

    const careItem = CARE_ITEMS.find((item) => item.type === careType)
    if (!careItem || (inventory[careItem.id] || 0) < 1) {
      console.log("[v0] No care item available:", { careItem, inventory: inventory[careItem?.id || ""] })
      toast({
        title: "No care item!",
        description: `You need to buy ${careItem?.name || careType} from the shop first!`,
        variant: "destructive",
      })
      return
    }

    const careConfig = CARE_TYPES[careType]

    if (energy < careConfig.energyCost) {
      console.log("[v0] Not enough energy:", { energy, required: careConfig.energyCost })
      toast({
        title: "Not enough energy!",
        description: `You need at least ${careConfig.energyCost} energy to use ${careConfig.name}`,
        variant: "destructive",
      })
      return
    }

    const matchingQuest = quests.find((q) => q.careType === careType && !q.completed)
    let questReward = 0

    if (matchingQuest) {
      questReward = matchingQuest.reward
    }

    // Update inventory
    const newInventory = {
      ...inventory,
      [careItem.id]: Math.max(0, (inventory[careItem.id] || 0) - 1),
    }

    // Update plant data
    const newPlots = [...plots]
    const plant = newPlots[plotIndex]

    if (plant) {
      const careHistory = plant.careHistory || []
      const newCareHistory = [...careHistory, careType]
      const plantType = getPlantType(plant.plantTypeId)

      console.log("[v0] Plant care update:", {
        plantName: plantType?.name,
        oldStage: plant.stage,
        careHistoryLength: newCareHistory.length,
        questsRequired: plantType?.questsRequired,
      })

      if (!plantType) return

      let newStage = plant.stage
      const careProgress = newCareHistory.length / plantType.questsRequired

      console.log("[v0] Care progress:", { careProgress, currentStage: plant.stage })

      if (careProgress >= 0.25 && plant.stage === "seed") {
        newStage = "sprout"
        console.log("[v0] Stage advanced to sprout")
      } else if (careProgress >= 0.5 && plant.stage === "sprout") {
        newStage = "growing"
        console.log("[v0] Stage advanced to growing")
      } else if (careProgress >= 1.0 && plant.stage === "growing") {
        newStage = "mature"
        console.log("[v0] Stage advanced to mature")
      }

      newPlots[plotIndex] = {
        ...plant,
        careHistory: newCareHistory,
        stage: newStage,
        health: Math.min(100, plant.health + 10),
        lastCaredAt: Date.now(),
      }

      if (newStage !== plant.stage) {
        console.log("[v0] Plant grew from", plant.stage, "to", newStage)
      }
    }

    const gameDataUpdates: any = {
      energy: energy - careConfig.energyCost,
    }

    if (questReward > 0) {
      gameDataUpdates.coins = coins + questReward
    }

    updateGameData(gameDataUpdates)
    setPlots(newPlots)
    setQuests((prev) => prev.map((q) => (q.careType === careType && !q.completed ? { ...q, completed: true } : q)))

    console.log("[v0] Care action completed successfully")

    setTimeout(() => {
      if (questReward > 0) {
        toast({
          title: "Quest completed! ✨",
          description: `You earned ${questReward} coins for completing the quest!`,
        })
      }

      toast({
        title: "Care applied! ✨",
        description: `You used ${careType}!`,
      })
    }, 0)
  }

  const handlePlantSeed = () => {
    if (ownedPlants.length === 0) {
      toast({
        title: "No plants owned",
        description: "Visit the shop to buy plants first!",
        variant: "destructive",
      })
      return
    }

    const currentPlotPlant = plots[currentPlot]
    if (currentPlotPlant) {
      toast({
        title: "Plot occupied",
        description: "This plot already has a plant. Choose an empty plot!",
        variant: "destructive",
      })
      return
    }

    setShowPlantModal(true)
  }

  const handleSelectPlantFromModal = (plantType: PlantType) => {
    const newPlant: PlantInstance = {
      id: `plant-${Date.now()}`,
      plantTypeId: plantType.id,
      plotIndex: currentPlot,
      plantedAt: Date.now(),
      stage: "seed",
      health: 100,
      needsWater: false,
      needsFertilizer: false,
      careHistory: [],
      lastCaredAt: null,
    }

    setPlots((prev) => {
      const newPlots = [...prev]
      newPlots[currentPlot] = newPlant
      return newPlots
    })

    const initialQuests = generateInitialQuestsForSeed()
    setQuests(initialQuests)

    console.log("[v0] Plant planted:", { plantType: plantType.name, plot: currentPlot })
    console.log("[v0] Generated initial quests:", initialQuests)

    toast({
      title: "Plant planted! 🌱",
      description: `Your ${plantType.name} has been planted! Check your quests to start caring for it.`,
    })
  }

  const handleHarvest = (plotIndex: number) => {
    const plant = plots[plotIndex]
    if (!plant) return

    const plantType = getPlantType(plant.plantTypeId)
    if (!plantType) return

    setPlots((prev) => {
      const newPlots = [...prev]
      newPlots[plotIndex] = null
      return newPlots
    })

    const currentTotal = user?.gameData.totalPlantsGrown || 0
    updateGameData({
      coins: coins + plantType.pointsReward,
      totalPlantsGrown: currentTotal + 1,
    })

    dispatchEnvironmentalAction("plant_harvested", {
      plantType: plantType.id,
      plantName: plantType.name,
      category: plantType.category,
    })

    toast({
      title: "Harvest successful!",
      description: `You earned ${plantType.pointsReward} coins from your ${plantType.name}!`,
    })
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-b flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: "url('/Background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="relative min-h-screen w-full overflow-hidden">
        <DailyTip />

        <div className="absolute inset-0 bg-gradient-to-b from-sky-200 via-sky-100 to-white">
          <div className="absolute top-8 left-1/4 w-16 h-8 bg-white rounded-full opacity-80"></div>
          <div className="absolute top-12 right-1/3 w-20 h-10 bg-white rounded-full opacity-70"></div>
          <div className="absolute top-16 left-1/2 w-12 h-6 bg-white rounded-full opacity-60"></div>
        </div>

        <div className="relative z-10 flex justify-between items-start p-4">
          <div className="flex items-center gap-2">
            <UserProfile />
            <WalletConnect />
          </div>
          <div className="flex gap-2">
            <NatureFactsModal />
            <TriviaGame />
            <ImpactDashboard />
            <Web3Dashboard />
          </div>
        </div>

        <div className="relative z-10 flex justify-between items-start p-4 pt-0">
          <div className="flex flex-col gap-3">
            <DraggableCareTool
              type="sun"
              disabled={energy < CARE_TYPES.sun.energyCost || (inventory.sunlight || 0) < 1}
            />
            <DraggableCareTool
              type="fertilizer"
              disabled={energy < CARE_TYPES.fertilizer.energyCost || (inventory.fertilizer || 0) < 1}
            />
            <DraggableCareTool
              type="water"
              disabled={energy < CARE_TYPES.water.energyCost || (inventory.water || 0) < 1}
            />
          </div>

          <div className="flex flex-col gap-3">
            <Card className="w-16 h-16 flex items-center justify-center bg-white/90 backdrop-blur-sm border-2 border-yellow-200 shadow-lg">
              <div className="flex flex-col items-center">
                <Coins className="w-6 h-6" />
                <span className="text-xs font-bold">{coins}</span>
              </div>
            </Card>
            <Card className="w-16 h-16 flex items-center justify-center bg-white/90 backdrop-blur-sm border-2 border-pink-200 shadow-lg">
              <div className="flex flex-col items-center">
                <Heart className="w-6 h-6" />
                <span className="text-xs font-bold">{energy}</span>
              </div>
            </Card>
            <QuestPanel
              quests={quests}
              onCompleteQuest={(questId) => {
                setQuests((prev) => prev.map((q) => (q.id === questId ? { ...q, completed: true } : q)))
              }}
            />
          </div>
        </div>

        <div className="relative z-10 flex-1 flex items-center justify-center px-4 mt-8">
          <div className="w-full max-w-md">
            <PlantPlot
              plant={plots[currentPlot]}
              plotIndex={currentPlot}
              onCareAction={handleCareAction}
              onHarvest={handleHarvest}
              onPlantSeed={handlePlantSeed}
              canAffordCare={energy >= 3}
              inventory={inventory}
            />

            <div className="flex justify-between items-center mt-6 px-8">
              <Button
                variant="ghost"
                size="lg"
                onClick={navigateLeft}
                className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border-2 border-green-200 shadow-lg hover:bg-white/90"
                disabled={currentPlot === 0}
              >
                <ChevronLeft className="w-6 h-6 text-green-600" />
              </Button>

              <div className="flex gap-2">
                {[0, 1, 2].map((plot) => (
                  <div
                    key={plot}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      plot === currentPlot ? "bg-green-500" : "bg-green-200"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="ghost"
                size="lg"
                onClick={navigateRight}
                className="w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm border-2 border-green-200 shadow-lg hover:bg-white/90"
              >
                <ChevronRight className="w-6 h-6 text-green-600" />
              </Button>
            </div>
          </div>
        </div>

        <div className="relative z-10 p-4 pb-8">
          <div className="mb-4">
            <ImpactTracker />
          </div>

          <div className="flex justify-center gap-4">
            <Button
              onClick={handlePlantSeed}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
              disabled={plots[currentPlot] !== null}
            >
              Plant Seeds
            </Button>
            <PlantShop coins={coins} onPurchase={handlePurchase} />
            <CareShop coins={coins} inventory={inventory} onPurchase={handlePurchaseCareItem} />
          </div>
        </div>

        <PlantSelectionModal
          isOpen={showPlantModal}
          onClose={() => setShowPlantModal(false)}
          onSelectPlant={handleSelectPlantFromModal}
          coins={coins}
          ownedPlants={ownedPlants}
        />
      </div>
    </div>
  )
}
