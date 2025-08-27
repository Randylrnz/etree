"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { PLANT_TYPES, type PlantType } from "@/lib/plant-data"
import { Coins, Clock, Star } from "lucide-react"

interface PlantShopProps {
  coins: number
  onPurchase: (plantType: PlantType) => void
}

export function PlantShop({ coins, onPurchase }: PlantShopProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | "flower" | "fruit" | "tree">("all")

  const filteredPlants = PLANT_TYPES.filter(
    (plant) => selectedCategory === "all" || plant.category === selectedCategory,
  )

  const getCategoryColor = (category: PlantType["category"]) => {
    switch (category) {
      case "flower":
        return "bg-pink-100 text-pink-800"
      case "fruit":
        return "bg-orange-100 text-orange-800"
      case "tree":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-lg">
          Shop
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span>Plant Shop</span>
            <div className="flex items-center gap-1 text-sm">
              <Coins className="w-4 h-4 text-yellow-600" />
              <span className="font-bold text-yellow-700">{coins}</span>
            </div>
          </DialogTitle>
        </DialogHeader>

        {/* Category Filter */}
        <div className="flex gap-2 mb-4">
          {["all", "flower", "fruit", "tree"].map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category as any)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Plant Grid */}
        <div className="grid grid-cols-1 gap-3">
          {filteredPlants.map((plant) => (
            <Card key={plant.id} className="p-4">
              <div className="flex items-center gap-3">
                <div className="text-3xl">{plant.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{plant.name}</h3>
                    <Badge className={getCategoryColor(plant.category)}>{plant.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{plant.description}</p>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{plant.growthTime}m</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      <span>{plant.pointsReward} pts</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-2">
                    <Coins className="w-4 h-4 text-yellow-600" />
                    <span className="font-bold">{plant.cost}</span>
                  </div>
                  <Button size="sm" onClick={() => onPurchase(plant)} disabled={coins < plant.cost} className="w-full">
                    Buy
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
