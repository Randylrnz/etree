"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useWeb3 } from "@/contexts/web3-context"
import { useAuth } from "@/contexts/auth-context"
import { TreePine, Leaf, DollarSign, TrendingUp, Award, Globe } from "lucide-react"

export function ImpactDashboard() {
  const { environmentalImpact, wallet } = useWeb3()
  const { user } = useAuth()

  const impactMetrics = [
    {
      icon: TreePine,
      label: "Trees Planted",
      value: environmentalImpact.treesPlanted,
      unit: "trees",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      description: "Each tree you've helped plant through your actions",
    },
    {
      icon: Leaf,
      label: "CO₂ Offset",
      value: environmentalImpact.co2Offset,
      unit: "lbs",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      description: "Carbon dioxide removed from the atmosphere",
    },
    {
      icon: DollarSign,
      label: "Environmental Donations",
      value: environmentalImpact.donationsUSD,
      unit: "USD",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      description: "Funds contributed to environmental organizations",
    },
  ]

  const calculateImpactLevel = () => {
    const totalImpact =
      environmentalImpact.treesPlanted * 10 + environmentalImpact.co2Offset + environmentalImpact.donationsUSD * 2
    if (totalImpact >= 500)
      return { level: "Eco Champion", color: "text-purple-600", badge: "bg-purple-100 text-purple-800" }
    if (totalImpact >= 200)
      return { level: "Green Guardian", color: "text-green-600", badge: "bg-green-100 text-green-800" }
    if (totalImpact >= 50) return { level: "Nature Friend", color: "text-blue-600", badge: "bg-blue-100 text-blue-800" }
    return { level: "Eco Beginner", color: "text-gray-600", badge: "bg-gray-100 text-gray-800" }
  }

  const impactLevel = calculateImpactLevel()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-green-200">
          <Globe className="w-4 h-4 mr-2" />
          Impact
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" />
            Environmental Impact Dashboard
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Impact Level Card */}
          <Card className="p-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <Award className={`w-6 h-6 ${impactLevel.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Your Impact Level</h3>
                  <p className="text-sm text-muted-foreground">Keep growing your environmental contribution!</p>
                </div>
              </div>
              <Badge className={impactLevel.badge} size="lg">
                {impactLevel.level}
              </Badge>
            </div>
          </Card>

          {/* Impact Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {impactMetrics.map((metric) => (
              <Card key={metric.label} className={`p-4 ${metric.bgColor} ${metric.borderColor} border-2`}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <metric.icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-1">
                      <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-700">{metric.label}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{metric.description}</p>
              </Card>
            ))}
          </div>

          {/* Real-World Impact Explanation */}
          <Card className="p-4 bg-yellow-50 border-yellow-200">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-yellow-800 mb-2">Real-World Impact</h4>
                <div className="space-y-2 text-sm text-yellow-700">
                  {environmentalImpact.treesPlanted > 0 && (
                    <p>
                      • Your {environmentalImpact.treesPlanted} trees will produce oxygen for{" "}
                      {environmentalImpact.treesPlanted * 2} people daily
                    </p>
                  )}
                  {environmentalImpact.co2Offset > 0 && (
                    <p>
                      • You've offset the equivalent of driving {Math.round(environmentalImpact.co2Offset / 0.89)} miles
                      in a car
                    </p>
                  )}
                  {environmentalImpact.donationsUSD > 0 && (
                    <p>
                      • Your ${environmentalImpact.donationsUSD} donation supports critical conservation projects
                      worldwide
                    </p>
                  )}
                  {environmentalImpact.treesPlanted === 0 &&
                    environmentalImpact.co2Offset === 0 &&
                    environmentalImpact.donationsUSD === 0 && (
                      <p>• Start playing Eco Garden to make your first environmental impact!</p>
                    )}
                </div>
              </div>
            </div>
          </Card>

          {/* Blockchain Verification */}
          {wallet.isConnected && (
            <Card className="p-4 bg-blue-50 border-blue-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Globe className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800">Blockchain Verified</h4>
                  <p className="text-sm text-blue-600">
                    Your environmental impact is permanently recorded on the BASE blockchain, creating verifiable proof
                    of your positive actions.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Next Steps */}
          <Card className="p-4">
            <h4 className="font-semibold mb-3">Increase Your Impact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Plant and nurture more virtual plants to unlock tree planting donations</p>
              <p>• Complete educational trivia to earn tokens and support conservation</p>
              <p>• Share your progress to inspire others to join the movement</p>
              <p>• Connect your wallet to earn blockchain-verified impact tokens</p>
            </div>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
