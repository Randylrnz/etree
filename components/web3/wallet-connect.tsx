"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { useWeb3 } from "@/contexts/web3-context"
import { useAuth } from "@/contexts/auth-context"
import { useToast } from "@/hooks/use-toast"
import { Wallet, ExternalLink, Copy, CheckCircle } from "lucide-react"
import { getNetworkName, isBaseNetwork } from "@/lib/web3-config"

export function WalletConnect() {
  const [isOpen, setIsOpen] = useState(false)
  const [copiedAddress, setCopiedAddress] = useState(false)
  const { wallet, isConnecting, connect, disconnect } = useWeb3()
  const { user } = useAuth()
  const { toast } = useToast()

  const handleConnect = async () => {
    try {
      await connect()
      setIsOpen(false)

      // Update user profile with wallet address
      if (user && wallet.address) {
        // In a real app, you'd update this in your backend
        localStorage.setItem(
          "eco-garden-user",
          JSON.stringify({
            ...user,
            walletAddress: wallet.address,
          }),
        )
      }

      toast({
        title: "Wallet Connected!",
        description: "Your wallet has been connected to Eco Garden",
      })
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: "Failed to connect wallet. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleDisconnect = async () => {
    await disconnect()
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been disconnected",
    })
  }

  const copyAddress = async () => {
    if (wallet.address) {
      await navigator.clipboard.writeText(wallet.address)
      setCopiedAddress(true)
      setTimeout(() => setCopiedAddress(false), 2000)
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      })
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (wallet.isConnected && wallet.address) {
    return (
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-blue-200">
            <Wallet className="w-4 h-4 mr-2" />
            {formatAddress(wallet.address)}
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-primary" />
              Wallet Connected
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Card className="p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Network:</span>
                  <Badge variant={wallet.chainId && isBaseNetwork(wallet.chainId) ? "default" : "destructive"}>
                    {wallet.chainId ? getNetworkName(wallet.chainId) : "Unknown"}
                  </Badge>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Address:</span>
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-muted px-2 py-1 rounded">{formatAddress(wallet.address)}</code>
                    <Button variant="ghost" size="sm" onClick={copyAddress} className="h-6 w-6 p-0">
                      {copiedAddress ? (
                        <CheckCircle className="w-3 h-3 text-green-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </div>

                {wallet.balance && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Balance:</span>
                    <span className="text-sm font-medium">{wallet.balance} ETH</span>
                  </div>
                )}
              </div>
            </Card>

            {wallet.chainId && !isBaseNetwork(wallet.chainId) && (
              <Card className="p-4 bg-yellow-50 border-yellow-200">
                <div className="flex items-center gap-2 text-yellow-800">
                  <span className="text-sm font-medium">⚠️ Wrong Network</span>
                </div>
                <p className="text-xs text-yellow-700 mt-1">Please switch to Base network for full functionality</p>
              </Card>
            )}

            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => window.open(`https://basescan.org/address/${wallet.address}`, "_blank")}
                className="flex-1"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Explorer
              </Button>
              <Button variant="destructive" onClick={handleDisconnect} className="flex-1">
                Disconnect
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur-sm border border-blue-200">
          <Wallet className="w-4 h-4 mr-2" />
          Connect Wallet
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            Connect Your Wallet
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Connect your wallet to access blockchain features, earn tokens, and track your environmental impact on BASE.
          </p>

          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start h-12 bg-transparent"
              onClick={handleConnect}
              disabled={isConnecting}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <Wallet className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-medium">{isConnecting ? "Connecting..." : "Connect Wallet"}</div>
                  <div className="text-xs text-muted-foreground">Connect to BASE network</div>
                </div>
              </div>
            </Button>
          </div>

          <Card className="p-3 bg-blue-50 border-blue-200">
            <div className="text-xs text-blue-800">
              <strong>Why connect a wallet?</strong>
              <ul className="mt-1 space-y-1 list-disc list-inside">
                <li>Earn ECO tokens for environmental actions</li>
                <li>Mint plant NFTs as achievements</li>
                <li>Track verified environmental impact</li>
                <li>Participate in DAO governance</li>
              </ul>
            </div>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
