"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { User, LogOut, Trophy, Coins, Zap, Calendar } from "lucide-react"

export function UserProfile() {
  const { user, logout } = useAuth()

  if (!user) return null

  const handleLogout = async () => {
    await logout()
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-green-200">
          <User className="w-4 h-4 mr-2" />
          {user.username}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-green-600" />
            </div>
            {user.username}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* User Info */}
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Email: {user.email}</p>
            <p className="text-sm text-muted-foreground">
              Member since: {new Date(user.createdAt).toLocaleDateString()}
            </p>
          </div>

          {/* Game Stats */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm">Game Statistics</h3>

            <div className="grid grid-cols-2 gap-3">
              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Coins className="w-4 h-4 text-yellow-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Coins</p>
                    <p className="font-semibold">{user.gameData.coins}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-pink-500" />
                  <div>
                    <p className="text-xs text-muted-foreground">Energy</p>
                    <p className="font-semibold">{user.gameData.energy}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Level</p>
                    <p className="font-semibold">{user.gameData.level}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Streak</p>
                    <p className="font-semibold">{user.gameData.streakDays} days</p>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">Plants Grown</p>
                  <p className="font-semibold">{user.gameData.totalPlantsGrown}</p>
                </div>
                <Badge variant="secondary">
                  {user.gameData.totalPlantsGrown < 5
                    ? "Beginner"
                    : user.gameData.totalPlantsGrown < 20
                      ? "Gardener"
                      : user.gameData.totalPlantsGrown < 50
                        ? "Expert"
                        : "Master"}
                </Badge>
              </div>
            </Card>
          </div>

          {/* Logout Button */}
          <Button onClick={handleLogout} variant="outline" className="w-full bg-transparent">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
