export interface User {
  id: string
  email: string
  username: string
  walletAddress?: string
  createdAt: number
  gameData: {
    coins: number
    energy: number
    level: number
    totalPlantsGrown: number
    streakDays: number
    lastLoginDate: string
  }
}

export interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
}

// Mock authentication functions - in a real app, these would connect to a backend
export const authService = {
  async login(email: string, password: string): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock user data
    const user: User = {
      id: `user-${Date.now()}`,
      email,
      username: email.split("@")[0],
      createdAt: Date.now(),
      gameData: {
        coins: 150,
        energy: 85,
        level: 1,
        totalPlantsGrown: 0,
        streakDays: 1,
        lastLoginDate: new Date().toISOString().split("T")[0],
      },
    }

    // Store in localStorage for persistence
    localStorage.setItem("eco-garden-user", JSON.stringify(user))
    return user
  },

  async signup(email: string, password: string, username: string): Promise<User> {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const user: User = {
      id: `user-${Date.now()}`,
      email,
      username,
      createdAt: Date.now(),
      gameData: {
        coins: 100, // New users start with less coins
        energy: 100,
        level: 1,
        totalPlantsGrown: 0,
        streakDays: 0,
        lastLoginDate: new Date().toISOString().split("T")[0],
      },
    }

    localStorage.setItem("eco-garden-user", JSON.stringify(user))
    return user
  },

  async logout(): Promise<void> {
    localStorage.removeItem("eco-garden-user")
  },

  getCurrentUser(): User | null {
    if (typeof window === "undefined") return null

    const userData = localStorage.getItem("eco-garden-user")
    if (!userData) return null

    try {
      return JSON.parse(userData)
    } catch {
      return null
    }
  },

  updateUserGameData(gameData: Partial<User["gameData"]>): void {
    const currentUser = this.getCurrentUser()
    if (!currentUser) return

    const updatedUser = {
      ...currentUser,
      gameData: {
        ...currentUser.gameData,
        ...gameData,
      },
    }

    localStorage.setItem("eco-garden-user", JSON.stringify(updatedUser))
  },
}
