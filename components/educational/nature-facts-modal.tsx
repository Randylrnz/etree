"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { type NatureFact, NATURE_FACTS, getFactsByCategory } from "@/lib/educational-content"
import { BookOpen, Leaf, Globe, Shield, Thermometer, ChevronRight } from "lucide-react"

export function NatureFactsModal() {
  const [selectedFact, setSelectedFact] = useState<NatureFact | null>(null)

  const getCategoryIcon = (category: NatureFact["category"]) => {
    switch (category) {
      case "plant-biology":
        return <Leaf className="w-4 h-4" />
      case "ecosystem":
        return <Globe className="w-4 h-4" />
      case "conservation":
        return <Shield className="w-4 h-4" />
      case "climate":
        return <Thermometer className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: NatureFact["category"]) => {
    switch (category) {
      case "plant-biology":
        return "bg-green-100 text-green-800"
      case "ecosystem":
        return "bg-blue-100 text-blue-800"
      case "conservation":
        return "bg-amber-100 text-amber-800"
      case "climate":
        return "bg-purple-100 text-purple-800"
    }
  }

  const getDifficultyColor = (difficulty: NatureFact["difficulty"]) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-blue-200">
          <BookOpen className="w-4 h-4 mr-2" />
          Nature Facts
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Nature Encyclopedia
          </DialogTitle>
        </DialogHeader>

        {selectedFact ? (
          <div className="space-y-4">
            <Button variant="ghost" size="sm" onClick={() => setSelectedFact(null)} className="mb-2">
              ← Back to all facts
            </Button>

            <Card className="p-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <h2 className="text-xl font-bold text-primary">{selectedFact.title}</h2>
                  <div className="flex gap-2">
                    <Badge className={getCategoryColor(selectedFact.category)}>
                      {getCategoryIcon(selectedFact.category)}
                      <span className="ml-1 capitalize">{selectedFact.category.replace("-", " ")}</span>
                    </Badge>
                    <Badge className={getDifficultyColor(selectedFact.difficulty)}>{selectedFact.difficulty}</Badge>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{selectedFact.content}</p>

                {selectedFact.funFact && (
                  <Card className="p-4 bg-blue-50 border-blue-200">
                    <h3 className="font-semibold text-blue-800 mb-2">🌟 Fun Fact</h3>
                    <p className="text-blue-700">{selectedFact.funFact}</p>
                  </Card>
                )}

                {selectedFact.actionTip && (
                  <Card className="p-4 bg-green-50 border-green-200">
                    <h3 className="font-semibold text-green-800 mb-2">💡 Action Tip</h3>
                    <p className="text-green-700">{selectedFact.actionTip}</p>
                  </Card>
                )}

                {selectedFact.relatedPlants && selectedFact.relatedPlants.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-2">Related Plants in Game:</h3>
                    <div className="flex gap-2">
                      {selectedFact.relatedPlants.map((plantId) => (
                        <Badge key={plantId} variant="outline" className="capitalize">
                          {plantId.replace("-", " ")}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="plant-biology">Plants</TabsTrigger>
              <TabsTrigger value="ecosystem">Ecosystem</TabsTrigger>
              <TabsTrigger value="conservation">Conservation</TabsTrigger>
              <TabsTrigger value="climate">Climate</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-3">
              {NATURE_FACTS.map((fact) => (
                <Card
                  key={fact.id}
                  className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => setSelectedFact(fact)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{fact.title}</h3>
                        <Badge className={getCategoryColor(fact.category)} size="sm">
                          {getCategoryIcon(fact.category)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{fact.content}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </Card>
              ))}
            </TabsContent>

            {(["plant-biology", "ecosystem", "conservation", "climate"] as const).map((category) => (
              <TabsContent key={category} value={category} className="space-y-3">
                {getFactsByCategory(category).map((fact) => (
                  <Card
                    key={fact.id}
                    className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => setSelectedFact(fact)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{fact.title}</h3>
                          <Badge className={getDifficultyColor(fact.difficulty)} size="sm">
                            {fact.difficulty}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{fact.content}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </Card>
                ))}
              </TabsContent>
            ))}
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  )
}
