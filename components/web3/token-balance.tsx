"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useWeb3 } from "@/contexts/web3-context"
import { isBaseNetwork } from "@/lib/web3-config"
import { Coins, TrendingUp } from "lucide-react"

export function TokenBalance() {
  const { wallet, ecoTokens } = useWeb3()

  if (!wallet.isConnected || (wallet.chainId && !isBaseNetwork(wallet.chainId))) {
    return null
  }

  return (
    <Card className="p-4 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
            <Coins className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h3 className="font-semibold text-green-800">ECO Token Balance</h3>
            <p className="text-sm text-green-600">Earned through environmental actions</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-700">{ecoTokens}</div>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            <TrendingUp className="w-3 h-3 mr-1" />
            ECO
          </Badge>
        </div>
      </div>
    </Card>
  )
}
