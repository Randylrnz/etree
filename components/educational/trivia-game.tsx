"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { type TriviaQuestion, getRandomTrivia } from "@/lib/educational-content"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Brain, Trophy, Coins, RotateCcw } from "lucide-react"

export function TriviaGame() {
  const [currentQuestion, setCurrentQuestion] = useState<TriviaQuestion | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [gameStats, setGameStats] = useState({ correct: 0, total: 0 })
  const { user, updateGameData } = useAuth()
  const { toast } = useToast()

  const startNewQuestion = () => {
    setCurrentQuestion(getRandomTrivia())
    setSelectedAnswer(null)
    setShowResult(false)
    setIsCorrect(false)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
  }

  const submitAnswer = () => {
    if (selectedAnswer === null || !currentQuestion) return

    const correct = selectedAnswer === currentQuestion.correctAnswer
    setIsCorrect(correct)
    setShowResult(true)
    setGameStats((prev) => ({
      correct: prev.correct + (correct ? 1 : 0),
      total: prev.total + 1,
    }))

    if (correct && user) {
      const currentCoins = user.gameData.coins || 0
      updateGameData({ coins: currentCoins + currentQuestion.pointsReward })
      toast({
        title: "Correct! 🎉",
        description: `You earned ${currentQuestion.pointsReward} coins!`,
      })
    } else if (!correct) {
      toast({
        title: "Not quite right",
        description: "Better luck next time! Keep learning!",
        variant: "destructive",
      })
    }
  }

  const getDifficultyColor = (difficulty: TriviaQuestion["difficulty"]) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "hard":
        return "bg-red-100 text-red-800"
    }
  }

  const getCategoryColor = (category: TriviaQuestion["category"]) => {
    switch (category) {
      case "plants":
        return "bg-green-100 text-green-800"
      case "environment":
        return "bg-blue-100 text-blue-800"
      case "conservation":
        return "bg-amber-100 text-amber-800"
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-purple-200">
          <Brain className="w-4 h-4 mr-2" />
          Trivia
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            Nature Trivia Challenge
          </DialogTitle>
        </DialogHeader>

        {!currentQuestion ? (
          <div className="space-y-6 text-center">
            <div className="space-y-2">
              <Trophy className="w-16 h-16 mx-auto text-yellow-500" />
              <h2 className="text-xl font-bold">Test Your Nature Knowledge!</h2>
              <p className="text-muted-foreground">
                Answer questions correctly to earn coins and learn about the environment.
              </p>
            </div>

            {gameStats.total > 0 && (
              <Card className="p-4">
                <h3 className="font-semibold mb-2">Your Stats</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Questions Answered:</span>
                    <span className="font-bold">{gameStats.total}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Correct Answers:</span>
                    <span className="font-bold text-green-600">{gameStats.correct}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Accuracy:</span>
                    <span className="font-bold">{Math.round((gameStats.correct / gameStats.total) * 100)}%</span>
                  </div>
                  <Progress value={(gameStats.correct / gameStats.total) * 100} className="mt-2" />
                </div>
              </Card>
            )}

            <Button onClick={startNewQuestion} className="w-full">
              Start New Question
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Badge className={getDifficultyColor(currentQuestion.difficulty)}>{currentQuestion.difficulty}</Badge>
                <Badge className={getCategoryColor(currentQuestion.category)}>{currentQuestion.category}</Badge>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Coins className="w-4 h-4 text-yellow-600" />
                <span className="font-bold">{currentQuestion.pointsReward} coins</span>
              </div>
            </div>

            <Card className="p-4">
              <h3 className="font-semibold mb-4">{currentQuestion.question}</h3>

              <div className="space-y-2">
                {currentQuestion.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? "default" : "outline"}
                    className={`w-full text-left justify-start h-auto p-3 ${
                      showResult
                        ? index === currentQuestion.correctAnswer
                          ? "bg-green-100 border-green-500 text-green-800"
                          : selectedAnswer === index && !isCorrect
                            ? "bg-red-100 border-red-500 text-red-800"
                            : ""
                        : ""
                    }`}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                  >
                    <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                    {option}
                  </Button>
                ))}
              </div>
            </Card>

            {showResult && (
              <Card className="p-4 bg-muted/50">
                <h4 className="font-semibold mb-2">{isCorrect ? "✅ Correct!" : "❌ Incorrect"}</h4>
                <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
              </Card>
            )}

            <div className="flex gap-2">
              {!showResult ? (
                <Button onClick={submitAnswer} disabled={selectedAnswer === null} className="flex-1">
                  Submit Answer
                </Button>
              ) : (
                <Button onClick={startNewQuestion} className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Next Question
                </Button>
              )}

              <Button variant="outline" onClick={() => setCurrentQuestion(null)}>
                Back to Menu
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
