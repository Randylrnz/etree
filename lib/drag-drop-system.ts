export interface DragItem {
  type: "sun" | "fertilizer" | "water"
  id: string
}

export interface DropResult {
  success: boolean
  careType: "sun" | "fertilizer" | "water"
  plotIndex: number
}

export const CARE_TYPES = {
  sun: {
    name: "Sunlight",
    icon: "☀️",
    energyCost: 3,
    growthPoints: 1,
    description: "Provides energy for photosynthesis",
  },
  fertilizer: {
    name: "Fertilizer",
    icon: "🌱",
    energyCost: 5,
    growthPoints: 2,
    description: "Adds nutrients to the soil",
  },
  water: {
    name: "Water",
    icon: "💧",
    energyCost: 4,
    growthPoints: 1,
    description: "Keeps the plant hydrated",
  },
} as const

export function calculateQuestProgress(completedCares: string[], requiredCares: number): number {
  return Math.min(completedCares.length / requiredCares, 1)
}

export function getNextStageRequirement(currentStage: string): number {
  switch (currentStage) {
    case "seed":
      return 3 // Need 3 care actions to become sprout
    case "sprout":
      return 6 // Need 6 total care actions to start growing
    case "growing":
      return 10 // Need 10 total care actions to mature
    default:
      return 0
  }
}
