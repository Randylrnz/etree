"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Droplets, Sun, Sprout, CheckCircle, AlertCircle } from "lucide-react"
import { type TimedQuest, type QuestSchedule, canCompleteQuest, getNextQuest } from "@/lib/timed-quest-system"

interface TimedQuestPanelProps {
  schedule: QuestSchedule
  onCompleteQuest: (questId: string) => void
  currentTime: string
}

export function TimedQuestPanel({ schedule, onCompleteQuest, currentTime }: TimedQuestPanelProps) {
  const [selectedQuest, setSelectedQuest] = useState<TimedQuest | null>(null)
  const nextQuest = getNextQuest(schedule)

  const getQuestIcon = (type: string) => {
    switch (type) {
      case "water":
        return <Droplets className="w-4 h-4 text-blue-500" />
      case "sunlight":
        return <Sun className="w-4 h-4 text-yellow-500" />
      case "fertilizer":
        return <Sprout className="w-4 h-4 text-green-600" />
      default:
        return null
    }
  }

  const getQuestStatus = (quest: TimedQuest) => {
    if (quest.completed) return "completed"
    if (canCompleteQuest(quest)) return "available"
    return "waiting"
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "available":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "waiting":
        return "bg-gray-100 text-gray-600 border-gray-200"
      default:
        return "bg-gray-100 text-gray-600 border-gray-200"
    }
  }

  const completedCount = schedule.quests.filter((q) => q.completed).length
  const totalQuests = schedule.quests.length
  const progressPercentage = (completedCount / totalQuests) * 100

  return (
    <Card className="p-4 bg-white/90 backdrop-blur-sm border-2 border-green-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-green-600" />
            <h3 className="font-semibold text-green-800">Daily Plant Care</h3>
          </div>
          <Badge variant="outline" className="bg-green-50">
            Day {schedule.currentDay}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Progress</span>
            <span className="font-medium text-green-700">
              {completedCount}/{totalQuests}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Current Time */}
        <div className="text-center p-2 bg-blue-50 rounded-lg border border-blue-200">
          <div className="text-sm text-blue-600">Current Time</div>
          <div className="font-mono text-lg font-bold text-blue-800">{currentTime}</div>
        </div>

        {/* Next Quest Highlight */}
        {nextQuest && (
          <Card
            className={`p-3 border-2 ${canCompleteQuest(nextQuest) ? "border-green-400 bg-green-50" : "border-blue-300 bg-blue-50"}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {getQuestIcon(nextQuest.type)}
                <div>
                  <div className="font-medium text-sm">{nextQuest.description}</div>
                  <div className="text-xs text-gray-500">
                    {canCompleteQuest(nextQuest) ? "Available Now!" : `Scheduled: ${nextQuest.scheduledTime}`}
                  </div>
                </div>
              </div>
              {canCompleteQuest(nextQuest) && (
                <Button
                  size="sm"
                  onClick={() => onCompleteQuest(nextQuest.id)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Complete
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* All Quests List */}
        <div className="space-y-2 max-h-48 overflow-y-auto">
          <h4 className="text-sm font-medium text-gray-700">Today's Schedule</h4>
          {schedule.quests.map((quest) => {
            const status = getQuestStatus(quest)
            return (
              <div
                key={quest.id}
                className={`flex items-center justify-between p-2 rounded-lg border ${getStatusColor(status)}`}
              >
                <div className="flex items-center gap-2">
                  {quest.completed ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : canCompleteQuest(quest) ? (
                    <AlertCircle className="w-4 h-4 text-blue-600" />
                  ) : (
                    getQuestIcon(quest.type)
                  )}
                  <div>
                    <div className="text-xs font-medium">{quest.scheduledTime}</div>
                    <div className="text-xs opacity-75">{quest.type}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-medium">+{quest.pointsReward}</div>
                  <Badge variant="outline" className={`text-xs ${getStatusColor(status)}`}>
                    {status}
                  </Badge>
                </div>
              </div>
            )
          })}
        </div>

        {/* Streak Display */}
        {schedule.streakDays > 0 && (
          <div className="text-center p-2 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-sm text-yellow-600">Care Streak</div>
            <div className="font-bold text-yellow-800">{schedule.streakDays} days</div>
          </div>
        )}

        {/* Completion Message */}
        {completedCount === totalQuests && (
          <div className="text-center p-3 bg-green-100 rounded-lg border border-green-300">
            <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-1" />
            <div className="text-sm font-medium text-green-800">
              All quests completed! Your plant is ready to grow! 🌱
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
