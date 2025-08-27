"use client"

import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { TokenBalance } from "./token-balance"
import { NFTCollection } from "./nft-collection"
import { WalletConnect } from "./wallet-connect"
import { useWeb3 } from "@/contexts/web3-context"
import { Coins, Trophy, TrendingUp } from "lucide-react"

export function Web3Dashboard() {
  const { isConnected } = useWeb3()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-green-200">
          <Coins className="w-4 h-4 mr-2" />
          Web3
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Web3 Dashboard
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {!isConnected ? (
            <Card className="p-6 text-center">
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center">
                  <Coins className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Connect to BASE Network</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Connect your wallet to access blockchain features and earn rewards for your environmental impact.
                  </p>
                  <WalletConnect />
                </div>
              </div>
            </Card>
          ) : (
            <>
              <TokenBalance />
              <NFTCollection />

              <Card className="p-4 bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
                <div className="flex items-center gap-3">
                  <Trophy className="w-8 h-8 text-blue-600" />
                  <div>
                    <h3 className="font-semibold text-blue-800">Blockchain Benefits</h3>
                    <p className="text-sm text-blue-600">
                      Your environmental actions are permanently recorded on BASE blockchain, creating verifiable proof
                      of your positive impact.
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
