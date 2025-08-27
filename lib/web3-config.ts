// BASE network configuration - simplified for browser compatibility
export const BASE_CHAIN_ID = 8453 // Base Mainnet
export const BASE_SEPOLIA_CHAIN_ID = 84532 // Base Sepolia Testnet

// Smart contract addresses (these would be deployed contracts)
export const CONTRACTS = {
  // Mock contract addresses - in production these would be real deployed contracts
  ECO_TOKEN: "0x1234567890123456789012345678901234567890" as `0x${string}`,
  PLANT_NFT: "0x2345678901234567890123456789012345678901" as `0x${string}`,
  ENVIRONMENTAL_IMPACT: "0x3456789012345678901234567890123456789012" as `0x${string}`,
} as const

// Contract ABIs (simplified for demo)
export const ECO_TOKEN_ABI = [
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "account", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    name: "transfer",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [{ name: "", type: "bool" }],
  },
  {
    name: "mint",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
] as const

export const PLANT_NFT_ABI = [
  {
    name: "mintPlant",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "to", type: "address" },
      { name: "plantType", type: "string" },
      { name: "metadata", type: "string" },
    ],
    outputs: [{ name: "tokenId", type: "uint256" }],
  },
  {
    name: "balanceOf",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "owner", type: "address" }],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    name: "tokenURI",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "tokenId", type: "uint256" }],
    outputs: [{ name: "", type: "string" }],
  },
] as const

export const ENVIRONMENTAL_IMPACT_ABI = [
  {
    name: "recordImpact",
    type: "function",
    stateMutability: "nonpayable",
    inputs: [
      { name: "user", type: "address" },
      { name: "impactType", type: "string" },
      { name: "amount", type: "uint256" },
    ],
    outputs: [],
  },
  {
    name: "getUserImpact",
    type: "function",
    stateMutability: "view",
    inputs: [{ name: "user", type: "address" }],
    outputs: [
      { name: "totalTrees", type: "uint256" },
      { name: "totalCO2Offset", type: "uint256" },
      { name: "totalDonations", type: "uint256" },
    ],
  },
] as const

// Network utilities
export const isBaseNetwork = (chainId: number) => {
  return chainId === BASE_CHAIN_ID || chainId === BASE_SEPOLIA_CHAIN_ID
}

export const getNetworkName = (chainId: number) => {
  switch (chainId) {
    case BASE_CHAIN_ID:
      return "Base"
    case BASE_SEPOLIA_CHAIN_ID:
      return "Base Sepolia"
    default:
      return "Unknown"
  }
}

// Simplified wallet connection interface
export interface WalletState {
  isConnected: boolean
  address?: string
  chainId?: number
  balance?: string
}

// Mock wallet functions for demo (in production, use proper wallet libraries)
export const connectWallet = async (): Promise<WalletState> => {
  // Mock wallet connection - in production this would use actual wallet APIs
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        isConnected: true,
        address: "0x742d35Cc6634C0532925a3b8D4C9db96590c6C87",
        chainId: BASE_CHAIN_ID,
        balance: "1.5",
      })
    }, 1000)
  })
}

export const disconnectWallet = async (): Promise<void> => {
  // Mock disconnect
  return Promise.resolve()
}
