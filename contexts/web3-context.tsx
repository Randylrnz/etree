"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { type WalletState, connectWallet, disconnectWallet } from "@/lib/web3-config"

type Web3ContextType = {
  wallet: WalletState
  isConnecting: boolean
  connect: () => Promise<void>
  disconnect: () => Promise<void>
  ecoTokens: number
  plantNFTs: Array<{ id: number; name: string; image: string }>
  environmentalImpact: {
    treesPlanted: number
    co2Offset: number
    donationsUSD: number
  }
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined)

export function Web3Provider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<WalletState>({ isConnected: false })
  const [isConnecting, setIsConnecting] = useState(false)
  const [ecoTokens, setEcoTokens] = useState(0)
  const [plantNFTs, setPlantNFTs] = useState<Array<{ id: number; name: string; image: string }>>([])
  const [environmentalImpact, setEnvironmentalImpact] = useState({
    treesPlanted: 0,
    co2Offset: 0,
    donationsUSD: 0,
  })

  const connect = async () => {
    setIsConnecting(true)
    try {
      const walletState = await connectWallet()
      setWallet(walletState)

      // Mock loading user's blockchain data
      setEcoTokens(150)
      setPlantNFTs([
        { id: 1, name: "Rose NFT", image: "/single-pink-rose.png" },
        { id: 2, name: "Sunflower NFT", image: "/single-sunflower.png" },
      ])
      setEnvironmentalImpact({
        treesPlanted: 5,
        co2Offset: 120,
        donationsUSD: 25,
      })
    } catch (error) {
      console.error("Failed to connect wallet:", error)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnect = async () => {
    try {
      await disconnectWallet()
      setWallet({ isConnected: false })
      setEcoTokens(0)
      setPlantNFTs([])
      setEnvironmentalImpact({ treesPlanted: 0, co2Offset: 0, donationsUSD: 0 })
    } catch (error) {
      console.error("Failed to disconnect wallet:", error)
    }
  }

  return (
    <Web3Context.Provider
      value={{
        wallet,
        isConnecting,
        connect,
        disconnect,
        ecoTokens,
        plantNFTs,
        environmentalImpact,
      }}
    >
      {children}
    </Web3Context.Provider>
  )
}

export function useWeb3() {
  const context = useContext(Web3Context)
  if (context === undefined) {
    throw new Error("useWeb3 must be used within a Web3Provider")
  }
  return context
}
