export interface TimedQuest {
  id: string
  type: "water" | "fertilizer" | "sunlight"
  scheduledTime: string // Format: "HH:mm" (24-hour)
  description: string
  completed: boolean
  completedAt?: Date
  plantId: string
  questDay: number
  pointsReward: number
  timeWindow: number // Minutes before/after scheduled time when quest can be completed
}

export interface QuestSchedule {
  plantId: string
  currentDay: number
  quests: TimedQuest[]
  completedQuests: TimedQuest[]
  streakDays: number
  lastCompletedDate?: Date
}

// Generate daily quests for a plant
export function generateDailyQuests(plantId: string, day: number): TimedQuest[] {
  const questTemplates = [
    // Morning quests (6 AM - 11 AM)
    {
      type: "sunlight" as const,
      times: ["06:00", "07:30", "09:00", "10:30"],
      descriptions: [
        "Give morning sunlight at {time}",
        "Provide early sunlight at {time}",
        "Let the plant enjoy morning rays at {time}",
        "Expose to gentle morning light at {time}",
      ],
    },

    // Midday quests (12 PM - 3 PM)
    {
      type: "water" as const,
      times: ["12:00", "13:30", "14:00", "15:00"],
      descriptions: [
        "Water the plant exactly at {time}",
        "Give refreshing water at {time}",
        "Hydrate your plant at {time}",
        "Provide midday watering at {time}",
      ],
    },

    // Afternoon/Evening quests (4 PM - 8 PM)
    {
      type: "fertilizer" as const,
      times: ["16:00", "17:30", "18:00", "19:30"],
      descriptions: [
        "Apply fertilizer at {time}",
        "Feed your plant nutrients at {time}",
        "Give evening fertilizer at {time}",
        "Nourish with fertilizer at {time}",
      ],
    },

    // Additional water quests
    {
      type: "water" as const,
      times: ["08:00", "16:30", "20:00"],
      descriptions: ["Morning hydration at {time}", "Afternoon watering at {time}", "Evening water care at {time}"],
    },

    // Additional sunlight quests
    {
      type: "sunlight" as const,
      times: ["14:30", "17:00"],
      descriptions: ["Afternoon sunlight session at {time}", "Golden hour sunlight at {time}"],
    },
  ]

  const quests: TimedQuest[] = []
  const usedTimes = new Set<string>()

  // Generate 3-4 quests per day, ensuring variety
  const questCount = 3 + (day % 2) // Alternates between 3 and 4 quests
  const questTypes = ["water", "sunlight", "fertilizer"]

  for (let i = 0; i < questCount; i++) {
    const typeIndex = i % questTypes.length
    const questType = questTypes[typeIndex] as "water" | "sunlight" | "fertilizer"

    const template = questTemplates.find((t) => t.type === questType)
    if (!template) continue

    // Pick a random time that hasn't been used
    let attempts = 0
    let selectedTime: string
    let selectedDescription: string

    do {
      const timeIndex = Math.floor(Math.random() * template.times.length)
      selectedTime = template.times[timeIndex]
      selectedDescription = template.descriptions[Math.floor(Math.random() * template.descriptions.length)]
      attempts++
    } while (usedTimes.has(selectedTime) && attempts < 10)

    if (attempts >= 10) continue // Skip if can't find unique time

    usedTimes.add(selectedTime)

    quests.push({
      id: `${plantId}-day${day}-${questType}-${selectedTime}`,
      type: questType,
      scheduledTime: selectedTime,
      description: selectedDescription.replace("{time}", formatTime(selectedTime)),
      completed: false,
      plantId,
      questDay: day,
      pointsReward: getQuestReward(questType),
      timeWindow: 30, // 30 minutes window
    })
  }

  // Sort quests by time
  return quests.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))
}

function formatTime(time24: string): string {
  const [hours, minutes] = time24.split(":").map(Number)
  const period = hours >= 12 ? "PM" : "AM"
  const hours12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours
  return `${hours12}:${minutes.toString().padStart(2, "0")} ${period}`
}

function getQuestReward(type: "water" | "sunlight" | "fertilizer"): number {
  const rewards = {
    water: 10,
    sunlight: 15,
    fertilizer: 20,
  }
  return rewards[type]
}

// Check if current time is within quest completion window
export function canCompleteQuest(quest: TimedQuest): boolean {
  if (quest.completed) return false

  const now = new Date()
  const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`

  const [questHours, questMinutes] = quest.scheduledTime.split(":").map(Number)
  const [currentHours, currentMinutes] = currentTime.split(":").map(Number)

  const questTimeInMinutes = questHours * 60 + questMinutes
  const currentTimeInMinutes = currentHours * 60 + currentMinutes

  const timeDifference = Math.abs(currentTimeInMinutes - questTimeInMinutes)

  return timeDifference <= quest.timeWindow
}

// Get next available quest
export function getNextQuest(schedule: QuestSchedule): TimedQuest | null {
  const availableQuests = schedule.quests.filter((q) => !q.completed)
  if (availableQuests.length === 0) return null

  // Return the earliest quest that can be completed now or is upcoming
  const now = new Date()
  const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`

  // First, check for quests that can be completed now
  for (const quest of availableQuests) {
    if (canCompleteQuest(quest)) {
      return quest
    }
  }

  // If no quest can be completed now, return the next upcoming quest
  return availableQuests[0]
}

// Complete a quest and check if plant should grow
export function completeQuest(
  schedule: QuestSchedule,
  questId: string,
): {
  success: boolean
  pointsEarned: number
  shouldGrow: boolean
  message: string
} {
  const quest = schedule.quests.find((q) => q.id === questId)

  if (!quest) {
    return { success: false, pointsEarned: 0, shouldGrow: false, message: "Quest not found" }
  }

  if (quest.completed) {
    return { success: false, pointsEarned: 0, shouldGrow: false, message: "Quest already completed" }
  }

  if (!canCompleteQuest(quest)) {
    const timeWindow = `${formatTime(quest.scheduledTime)} (±${quest.timeWindow} minutes)`
    return {
      success: false,
      pointsEarned: 0,
      shouldGrow: false,
      message: `Quest can only be completed during: ${timeWindow}`,
    }
  }

  // Complete the quest
  quest.completed = true
  quest.completedAt = new Date()
  schedule.completedQuests.push(quest)

  // Check if all quests for the day are completed
  const allQuestsCompleted = schedule.quests.every((q) => q.completed)

  // Update streak if all daily quests are completed
  if (allQuestsCompleted) {
    const today = new Date().toDateString()
    const lastCompleted = schedule.lastCompletedDate?.toDateString()

    if (lastCompleted !== today) {
      schedule.streakDays += 1
      schedule.lastCompletedDate = new Date()
    }
  }

  return {
    success: true,
    pointsEarned: quest.pointsReward,
    shouldGrow: allQuestsCompleted, // Plant only grows when all daily quests are done
    message: `Quest completed! Earned ${quest.pointsReward} points.${allQuestsCompleted ? " Plant is ready to grow!" : ""}`,
  }
}

// Initialize quest schedule for a new plant
export function initializeQuestSchedule(plantId: string): QuestSchedule {
  return {
    plantId,
    currentDay: 1,
    quests: generateDailyQuests(plantId, 1),
    completedQuests: [],
    streakDays: 0,
  }
}

// Advance to next day (generate new quests)
export function advanceToNextDay(schedule: QuestSchedule): void {
  schedule.currentDay += 1
  schedule.quests = generateDailyQuests(schedule.plantId, schedule.currentDay)
}
