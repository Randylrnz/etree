export interface Quest {
  id: string
  title: string
  description: string
  careType: "sun" | "fertilizer" | "water"
  reward: number
  completed: boolean
}

export interface CareItem {
  id: string
  name: string
  type: "sun" | "fertilizer" | "water"
  cost: number
  icon: string
  description: string
}

export const CARE_ITEMS: CareItem[] = [
  {
    id: "sunlight",
    name: "Sunlight",
    type: "sun",
    cost: 10,
    icon: "☀️",
    description: "Provides essential energy for photosynthesis",
  },
  {
    id: "fertilizer",
    name: "Fertilizer",
    type: "fertilizer",
    cost: 15,
    icon: "🌱",
    description: "Rich nutrients to boost plant growth",
  },
  {
    id: "water",
    name: "Water",
    type: "water",
    cost: 5,
    icon: "💧",
    description: "Essential hydration for healthy plants",
  },
]

export const QUEST_TEMPLATES = [
  "Water your plant to help it grow",
  "Give your plant some sunlight",
  "Add fertilizer to boost growth",
  "Provide water for healthy roots",
  "Let your plant soak up the sun",
  "Nourish your plant with fertilizer",
  "Hydrate your plant with fresh water",
  "Give your plant morning sunlight",
  "Feed your plant with nutrients",
  "Quench your plant's thirst",
]

export function generateInitialQuestsForSeed(): Quest[] {
  const careTypes: ("sun" | "fertilizer" | "water")[] = ["sun", "fertilizer", "water"]
  const quests: Quest[] = []

  // Generate 3 initial quests, one for each care type
  careTypes.forEach((careType, index) => {
    const templates = QUEST_TEMPLATES.filter((template) =>
      template.toLowerCase().includes(careType === "sun" ? "sun" : careType),
    )
    const randomTemplate =
      templates.length > 0
        ? templates[Math.floor(Math.random() * templates.length)]
        : QUEST_TEMPLATES[Math.floor(Math.random() * QUEST_TEMPLATES.length)]

    quests.push({
      id: `quest-${Date.now()}-${index}`,
      title: `Plant Care Quest`,
      description: randomTemplate,
      careType: careType,
      reward: Math.floor(Math.random() * 15) + 10, // 10-25 coins
      completed: false,
    })
  })

  return quests
}

export function generateRandomQuest(): Quest {
  const careTypes: ("sun" | "fertilizer" | "water")[] = ["sun", "fertilizer", "water"]
  const randomCareType = careTypes[Math.floor(Math.random() * careTypes.length)]
  const randomTemplate = QUEST_TEMPLATES[Math.floor(Math.random() * QUEST_TEMPLATES.length)]

  return {
    id: `quest-${Date.now()}-${Math.random()}`,
    title: `Plant Care Quest`,
    description: randomTemplate,
    careType: randomCareType,
    reward: Math.floor(Math.random() * 20) + 10, // 10-30 coins
    completed: false,
  }
}

export function generateQuestsForPlant(plantStage: string): Quest[] {
  const questCount = plantStage === "seed" ? 2 : plantStage === "sprout" ? 3 : 4
  const quests: Quest[] = []

  for (let i = 0; i < questCount; i++) {
    quests.push(generateRandomQuest())
  }

  return quests
}
