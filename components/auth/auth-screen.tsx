"use client"

import { useState } from "react"
import { LoginForm } from "./login-form"
import { SignupForm } from "./signup-form"

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-white flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: "url('/Background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Decorative Clouds */}
        <div className="absolute top-8 left-1/4 w-16 h-8 bg-white rounded-full opacity-80"></div>
        <div className="absolute top-12 right-1/3 w-20 h-10 bg-white rounded-full opacity-70"></div>
        <div className="absolute top-16 left-1/2 w-12 h-6 bg-white rounded-full opacity-60"></div>
      </div>

      {/* Auth Form */}
      <div className="relative z-10 w-full max-w-md">
        {isLogin ? (
          <LoginForm onSwitchToSignup={() => setIsLogin(false)} />
        ) : (
          <SignupForm onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  )
}
