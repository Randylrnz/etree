"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useWeb3 } from "@/contexts/web3-context"
import { CONTRACTS, isBaseNetwork } from "@/lib/web3-config"
import { Leaf, Trophy, ExternalLink } from "lucide-react"

interface PlantNFT {
  id: number
  name: string
  image: string
  type?: string
  rarity?: "common" | "rare" | "legendary"
  description?: string
}

export function NFTCollection() {
  const [selectedNFT, setSelectedNFT] = useState<PlantNFT | null>(null)
  const { wallet, plantNFTs } = useWeb3()

  const getRarityColor = (rarity = "common") => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800"
      case "rare":
        return "bg-blue-100 text-blue-800"
      case "legendary":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRarityBorder = (rarity = "common") => {
    switch (rarity) {
      case "common":
        return "border-gray-300"
      case "rare":
        return "border-blue-300"
      case "legendary":
        return "border-purple-300"
      default:
        return "border-gray-300"
    }
  }

  if (!wallet.isConnected || (wallet.chainId && !isBaseNetwork(wallet.chainId))) {
    return (
      <Card className="p-6 text-center">
        <Leaf className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="font-semibold mb-2">Plant NFT Collection</h3>
        <p className="text-sm text-muted-foreground mb-4">Connect your wallet to view your plant NFTs</p>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Plant NFT Collection</h3>
        </div>
        <Badge variant="secondary">{plantNFTs.length} NFTs</Badge>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {plantNFTs.map((nft) => (
          <Dialog key={nft.id}>
            <DialogTrigger asChild>
              <Card
                className={`p-3 cursor-pointer hover:shadow-md transition-shadow border-2 ${getRarityBorder(nft.rarity)}`}
              >
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-2 rounded-lg overflow-hidden bg-green-50 flex items-center justify-center">
                    <img src={nft.image || "/placeholder.svg"} alt={nft.name} className="w-8 h-8 object-cover" />
                  </div>
                  <h4 className="font-medium text-sm mb-1">{nft.name}</h4>
                  <Badge className={getRarityColor(nft.rarity)} size="sm">
                    {nft.rarity || "common"}
                  </Badge>
                </div>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <img src={nft.image || "/placeholder.svg"} alt={nft.name} className="w-8 h-8 object-cover rounded" />
                  {nft.name}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge className={getRarityColor(nft.rarity)}>{nft.rarity || "common"}</Badge>
                  <Badge variant="outline">{nft.type || "Plant"}</Badge>
                </div>

                <p className="text-sm text-muted-foreground">
                  {nft.description ||
                    `A beautiful ${nft.name} NFT earned through your environmental actions in Eco Garden.`}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-muted-foreground">Token ID:</span>
                    <div className="font-mono">#{nft.id}</div>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Blockchain:</span>
                    <div>Base</div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() =>
                    window.open(`https://opensea.io/assets/base/${CONTRACTS.PLANT_NFT}/${nft.id}`, "_blank")
                  }
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on OpenSea
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>

      {plantNFTs.length === 0 && (
        <div className="text-center py-8">
          <Leaf className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            No plant NFTs yet. Complete environmental challenges to earn your first NFT!
          </p>
        </div>
      )}
    </Card>
  )
}
