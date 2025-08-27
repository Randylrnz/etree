"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { ScrollText, Coins, CheckCircle } from "lucide-react"
import type { Quest } from "@/lib/quest-system"

interface QuestPanelProps {
  quests: Quest[]
  onCompleteQuest: (questId: string) => void
}

export function QuestPanel({ quests, onCompleteQuest }: QuestPanelProps) {
  const [isOpen, setIsOpen] = useState(false)

  const activeQuests = quests.filter((q) => !q.completed)
  const completedQuests = quests.filter((q) => q.completed)

  const getCareTypeColor = (careType: string) => {
    switch (careType) {
      case "sun":
        return "bg-yellow-100 text-yellow-800"
      case "water":
        return "bg-blue-100 text-blue-800"
      case "fertilizer":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCareTypeIcon = (careType: string) => {
    switch (careType) {
      case "sun":
        return "☀️"
      case "water":
        return "💧"
      case "fertilizer":
        return "🌱"
      default:
        return "❓"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card className="w-16 h-16 flex items-center justify-center bg-white/90 backdrop-blur-sm border-2 border-purple-200 shadow-lg cursor-pointer hover:bg-white/95 transition-colors">
          <div className="flex flex-col items-center">
            <ScrollText className="w-6 h-6 text-purple-600" />
            {activeQuests.length > 0 && (
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                {activeQuests.length}
              </Badge>
            )}
          </div>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ScrollText className="w-5 h-5" />
            Plant Care Quests
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {activeQuests.length > 0 && (
            <div>
              <h3 className="font-semibold text-green-700 mb-2">Active Quests</h3>
              <div className="space-y-2">
                {activeQuests.map((quest) => (
                  <Card key={quest.id} className="p-3 border-l-4 border-l-green-500">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">{getCareTypeIcon(quest.careType)}</span>
                          <Badge className={getCareTypeColor(quest.careType)}>{quest.careType}</Badge>
                        </div>
                        <h4 className="font-medium">{quest.title}</h4>
                        <p className="text-sm text-muted-foreground">{quest.description}</p>
                        <div className="flex items-center gap-1 mt-2">
                          <Coins className="w-4 h-4 text-yellow-600" />
                          <span className="text-sm font-medium">{quest.reward} coins</span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {completedQuests.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Completed Quests</h3>
              <div className="space-y-2">
                {completedQuests.slice(-5).map((quest) => (
                  <Card key={quest.id} className="p-3 bg-gray-50 border-l-4 border-l-gray-400">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{quest.description}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Coins className="w-3 h-3 text-yellow-600" />
                        <span className="text-xs">{quest.reward}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeQuests.length === 0 && completedQuests.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <ScrollText className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No quests available yet.</p>
              <p className="text-sm">Plant a seed to get started!</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
