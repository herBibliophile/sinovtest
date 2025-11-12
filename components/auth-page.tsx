"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react"

interface AuthPageProps {
  onAuth: (user: any) => void
}

export function AuthPage({ onAuth }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [username, setUsername] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const users = JSON.parse(localStorage.getItem("sinovTestUsers") || "[]")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    setTimeout(() => {
      if (isLogin) {
        const user = users.find((u: any) => u.email === email && u.password === password)
        if (user) {
          localStorage.setItem("sinovTestUser", JSON.stringify(user))
          onAuth(user)
        } else {
          setError("Email yoki parol noto'g'ri")
        }
      } else {
        if (users.some((u: any) => u.email === email)) {
          setError("Bu email allaqachon ro'yxatdan o'tgan")
        } else if (!username.trim()) {
          setError("Foydalanuvchi nomi kerak")
        } else {
          const newUser = {
            id: Date.now(),
            email,
            password,
            username,
            score: 0,
            createdAt: new Date().toISOString(),
          }
          users.push(newUser)
          localStorage.setItem("sinovTestUsers", JSON.stringify(users))
          localStorage.setItem("sinovTestUser", JSON.stringify(newUser))
          onAuth(newUser)
        }
      }
      setIsLoading(false)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background flex items-center justify-center p-4">
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/20 mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">ST</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Sinov Test</h1>
          <p className="text-muted-foreground">Professional Test Platform</p>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-xl p-8 shadow-xl">
          {/* Tabs */}
          <div className="flex gap-2 mb-8">
            {["Login", "Signup"].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setIsLogin(tab === "Login")
                  setError("")
                }}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-300 ${
                  isLogin === (tab === "Login")
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative group">
                <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="Foydalanuvchi nomi"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
                />
              </div>
            )}

            <div className="relative group">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
              />
            </div>

            <div className="relative group">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Parol"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-10 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all duration-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-muted-foreground hover:text-primary transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/50 rounded-lg text-destructive text-sm animate-in slide-in-from-top duration-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed smooth-scale"
            >
              {isLoading ? "Yuklanmoqda..." : isLogin ? "Kirish" : "Ro'yxatdan o'tish"}
            </button>
          </form>

          {/* Demo */}
          <div className="mt-6 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground text-center mb-3">Demo account:</p>
            <p className="text-xs text-center text-muted-foreground">
              <span className="text-primary">test@test.com</span> / <span className="text-primary">123456</span>
            </p>
            <button
              onClick={() => {
                setEmail("test@test.com")
                setPassword("123456")
              }}
              className="w-full mt-3 py-2 text-sm border border-border rounded-lg hover:bg-secondary/50 transition-colors text-muted-foreground"
            >
              Demo Accountdan Kirish
            </button>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          &copy; 2025 Sinov Test. Barcha huquqlar himoyalangan.
        </p>
      </div>
    </div>
  )
}
