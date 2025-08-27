export interface PlantType {
  id: string
  name: string
  category: "flower" | "fruit" | "tree"
  growthTime: number // in minutes for demo purposes
  pointsReward: number
  cost: number
  icon: string
  description: string
  questsRequired: number // Total quests needed to fully grow
}

export const PLANT_TYPES: PlantType[] = [
  // Flowers - Quick growth, small rewards
  {
    id: "rose",
    name: "Rose",
    category: "flower",
    growthTime: 2, // 2 minutes
    pointsReward: 10,
    cost: 5,
    icon: "🌹",
    description: "Beautiful roses that bloom quickly",
    questsRequired: 6,
  },
  {
    id: "tulip",
    name: "Tulip",
    category: "flower",
    growthTime: 1.5, // 1.5 minutes
    pointsReward: 8,
    cost: 4,
    icon: "🌷",
    description: "Colorful tulips perfect for beginners",
    questsRequired: 6,
  },
  {
    id: "sunflower",
    name: "Sunflower",
    category: "flower",
    growthTime: 3, // 3 minutes
    pointsReward: 15,
    cost: 8,
    icon: "🌻",
    description: "Bright sunflowers that follow the sun",
    questsRequired: 6,
  },
  // Fruits - Moderate growth, balanced rewards
  {
    id: "mango",
    name: "Mango",
    category: "fruit",
    growthTime: 5, // 5 minutes
    pointsReward: 35,
    cost: 20,
    icon: "🥭",
    description: "Sweet tropical mangoes",
    questsRequired: 12,
  },
  // Trees - Long growth, high rewards
  {
    id: "narra",
    name: "Narra Tree",
    category: "tree",
    growthTime: 10, // 10 minutes
    pointsReward: 100,
    cost: 50,
    icon: "🌳",
    description: "Majestic Narra tree, Philippines national tree",
    questsRequired: 21,
  },
  {
    id: "acacia",
    name: "Acacia Tree",
    category: "tree",
    growthTime: 8, // 8 minutes
    pointsReward: 80,
    cost: 40,
    icon: "🌲",
    description: "Hardy Acacia tree that grows in various climates",
    questsRequired: 21,
  },
]

export interface PlantInstance {
  id: string
  plantTypeId: string
  plotIndex: number
  plantedAt: number
  wateredAt?: number
  fertilizedAt?: number
  stage: "seed" | "sprout" | "growing" | "mature"
  health: number
  needsWater: boolean
  needsFertilizer: boolean
  careHistory?: string[]
  lastCaredAt?: number | null
  dailyStreak?: number
  questsCompleted: number // Track how many quests have been completed
}

export function getPlantType(id: string): PlantType | undefined {
  return PLANT_TYPES.find((plant) => plant.id === id)
}

export function calculateGrowthProgress(plant: PlantInstance): number {
  const plantType = getPlantType(plant.plantTypeId)
  if (!plantType) return 0

  const questsCompleted = plant.questsCompleted || 0
  return Math.min(questsCompleted / plantType.questsRequired, 1)
}

export function getPlantStage(plant: PlantInstance): PlantInstance["stage"] {
  const plantType = getPlantType(plant.plantTypeId)
  if (!plantType) return "seed"

  const questsCompleted = plant.questsCompleted || 0
  const totalQuests = plantType.questsRequired

  // Calculate stage based on quest completion percentage
  const progress = questsCompleted / totalQuests

  if (progress >= 1) return "mature"
  if (progress >= 0.75) return "growing"
  if (progress >= 0.33) return "sprout"
  return "seed"
}

export function needsCare(plant: PlantInstance): boolean {
  const now = Date.now()
  const lastCaredAt = plant.lastCaredAt

  // Plant needs care if it hasn't been cared for in the last 4 hours
  // or if it's a new plant that hasn't been cared for yet
  if (!lastCaredAt) return true

  const hoursSinceLastCare = (now - lastCaredAt) / (1000 * 60 * 60)
  return hoursSinceLastCare > 4
}

export function getDailyCareStreak(plant: PlantInstance): number {
  return plant.dailyStreak || 0
}

export function canAdvanceStage(plant: PlantInstance): boolean {
  const currentStage = plant.stage
  const plantType = getPlantType(plant.plantTypeId)
  if (!plantType) return false

  const questsCompleted = plant.questsCompleted || 0
  const totalQuests = plantType.questsRequired
  const progress = questsCompleted / totalQuests

  switch (currentStage) {
    case "seed":
      return progress >= 0.33
    case "sprout":
      return progress >= 0.75
    case "growing":
      return progress >= 1
    default:
      return false
  }
}
