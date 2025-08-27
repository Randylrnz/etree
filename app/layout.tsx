import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { AuthProvider } from "@/contexts/auth-context"
import { Web3Provider } from "@/contexts/web3-context"
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: "Eco Garden - Grow Your Virtual Garden",
  description: "A virtual gardening game with real environmental impact on BASE blockchain",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Web3Provider>
          <AuthProvider>
            {children}
            <Toaster />
          </AuthProvider>
        </Web3Provider>
      </body>
    </html>
  )
}
