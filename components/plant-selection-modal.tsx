"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Coins } from "lucide-react"
import { type PlantType, PLANT_TYPES } from "@/lib/plant-data"

interface PlantSelectionModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectPlant: (plantType: PlantType) => void
  coins: number
  ownedPlants: string[] // Array of plant type IDs that the user owns
}

export function PlantSelectionModal({ isOpen, onClose, onSelectPlant, coins, ownedPlants }: PlantSelectionModalProps) {
  const [selectedPlant, setSelectedPlant] = useState<PlantType | null>(null)

  const availablePlants = PLANT_TYPES.filter((plant) => ownedPlants.includes(plant.id))

  const handlePlantSelection = () => {
    if (selectedPlant) {
      onSelectPlant(selectedPlant)
      onClose()
      setSelectedPlant(null)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-green-700">Choose a Plant to Grow</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {availablePlants.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">You don't own any plants yet!</p>
              <p className="text-sm text-gray-500">Visit the Plant Shop to buy seeds first.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto">
                {availablePlants.map((plant) => (
                  <Card
                    key={plant.id}
                    className={`p-3 cursor-pointer transition-all hover:shadow-md ${
                      selectedPlant?.id === plant.id
                        ? "border-green-500 border-2 bg-green-50"
                        : "border-gray-200 hover:border-green-300"
                    }`}
                    onClick={() => setSelectedPlant(plant)}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{plant.icon}</div>
                      <p className="text-sm font-medium text-gray-700">{plant.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{plant.category}</p>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Coins className="w-3 h-3 text-yellow-600" />
                        <span className="text-xs text-yellow-700">{plant.pointsReward}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button
                  onClick={handlePlantSelection}
                  disabled={!selectedPlant}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  Plant {selectedPlant?.name || "Selected"}
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
