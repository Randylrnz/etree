"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ShoppingCart, Coins } from "lucide-react"
import { CARE_ITEMS, type CareItem } from "@/lib/quest-system"
import { useToast } from "@/hooks/use-toast"

interface CareShopProps {
  coins: number
  inventory: Record<string, number>
  onPurchase: (item: CareItem, quantity: number) => void
}

export function CareShop({ coins, inventory, onPurchase }: CareShopProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { toast } = useToast()

  const handlePurchase = (item: CareItem) => {
    if (coins < item.cost) {
      toast({
        title: "Not enough coins!",
        description: `You need ${item.cost} coins to buy ${item.name}`,
        variant: "destructive",
      })
      return
    }

    onPurchase(item, 1)
    toast({
      title: "Purchase successful!",
      description: `You bought 1x ${item.name}`,
    })
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur-sm">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Care Shop
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            Care Items Shop
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          {CARE_ITEMS.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                    <p className="text-xs text-green-600">Owned: {inventory[item.id] || 0}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-2">
                    <Coins className="w-4 h-4 text-yellow-600" />
                    <span className="font-bold">{item.cost}</span>
                  </div>
                  <Button size="sm" onClick={() => handlePurchase(item)} disabled={coins < item.cost}>
                    Buy
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
