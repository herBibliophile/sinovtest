"use client"

import { BarChart3, Clock, Trophy, BookOpen, User, Settings, History, LogOut } from "lucide-react"
import { useState } from "react"

interface DashboardProps {
  user: any
  onNavigate: (page: string) => void
  onLogout: () => void
}

const userProfile = {
  name: "Алим Рефатович Рамазанов",
  email: "alim.ramazanov@example.com",
  rank: "#1",
  score: 160,
  totalTests: 3282,
  correctAnswers: 85,
  averageScore: 82,
}

const testHistory = [
  { name: "Boshlang'ich ta'lim", time: "1:45:23", date: "12 oktabr 2025", score: 88 },
  { name: "Ingliz tili", time: "1:32:15", date: "10 oktabr 2025", score: 92 },
  { name: "Maktabgacha ta'lim muassasalari tarbiyachisi", time: "1:28:45", date: "8 oktabr 2025", score: 85 },
]

const testStats = [
  { label: "Jami Testlar", value: userProfile.totalTests, icon: BarChart3 },
  { label: "To'g'ri Javoblar", value: `${userProfile.correctAnswers}%`, icon: Trophy },
  { label: "O'rtacha Ball", value: userProfile.averageScore, icon: BookOpen },
  { label: "Ranking", value: userProfile.rank, icon: BarChart3 },
]

export function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "profile" | "history" | "settings">("overview")

  if (activeTab === "profile") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setActiveTab("overview")}
          className="mb-6 text-primary hover:text-primary/80 font-medium transition-colors"
        >
          ← Orqaga
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-xl p-8 animate-in fade-in duration-500">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/60 mx-auto mb-6 flex items-center justify-center">
                <User className="w-12 h-12 text-primary-foreground" />
              </div>
              <h2 className="text-2xl font-bold text-center mb-2">{userProfile.name}</h2>
              <p className="text-center text-muted-foreground mb-4">{userProfile.email}</p>
              <div className="flex justify-center gap-2 mb-6">
                <div className="px-4 py-2 bg-primary/20 rounded-full">
                  <p className="text-sm font-semibold text-primary">{userProfile.rank} Joylar</p>
                </div>
                <div className="px-4 py-2 bg-secondary rounded-full">
                  <p className="text-sm font-semibold">{userProfile.score} Balllar</p>
                </div>
              </div>
              <button
                onClick={onLogout}
                className="w-full bg-red-500/20 hover:bg-red-500/30 text-red-400 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Chiqish
              </button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold mb-6">Statistika</h3>
            <div className="grid grid-cols-2 gap-4">
              {testStats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div
                    key={index}
                    className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                        <p className="text-2xl font-bold text-primary">{stat.value}</p>
                      </div>
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (activeTab === "history") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setActiveTab("overview")}
          className="mb-6 text-primary hover:text-primary/80 font-medium transition-colors"
        >
          ← Orqaga
        </button>

        <h2 className="text-3xl font-bold mb-8">Testlar Tarixi</h2>

        <div className="space-y-4">
          {testHistory.map((item, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {item.time}
                    </span>
                    <span>{item.date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">{item.score}%</p>
                  <p className="text-sm text-muted-foreground">To'g'ri javoblar</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (activeTab === "settings") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => setActiveTab("overview")}
          className="mb-6 text-primary hover:text-primary/80 font-medium transition-colors"
        >
          ← Orqaga
        </button>

        <h2 className="text-3xl font-bold mb-8">Sozlamalar</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-2xl">
          <div className="bg-card border border-border rounded-xl p-6 animate-in fade-in duration-500">
            <h3 className="font-semibold mb-4">Bildirishnomalar</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm">Test natijalariga oid bildirishnoma</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4" />
                <span className="text-sm">Yangi blog postlari haqida</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4" />
                <span className="text-sm">Marketing xatlar</span>
              </label>
            </div>
          </div>

          <div
            className="bg-card border border-border rounded-xl p-6 animate-in fade-in duration-500"
            style={{ animationDelay: "100ms" }}
          >
            <h3 className="font-semibold mb-4">Ko'rinishi</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="theme" defaultChecked className="w-4 h-4" />
                <span className="text-sm">Avtomatik rejim</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="theme" className="w-4 h-4" />
                <span className="text-sm">Qorong'i rejim</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="radio" name="theme" className="w-4 h-4" />
                <span className="text-sm">Yorug' rejim</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8 animate-in fade-in slide-in-from-top duration-500">
        <h2 className="text-3xl font-bold mb-2">Salom, {userProfile.name.split(" ")[0]}!</h2>
        <p className="text-muted-foreground">Bugun qanday testlar ishlash cheklingiz?</p>
      </div>

      {/* Profile Quick View */}
      <div
        className="bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 rounded-xl p-8 mb-8 animate-in fade-in slide-in-from-top duration-500"
        style={{ animationDelay: "100ms" }}
      >
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Ranking</p>
            <p className="text-2xl font-bold text-primary">{userProfile.rank}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Ball</p>
            <p className="text-2xl font-bold text-primary">{userProfile.score}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Testlar</p>
            <p className="text-2xl font-bold text-primary">{userProfile.totalTests}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">To'g'ri</p>
            <p className="text-2xl font-bold text-primary">{userProfile.correctAnswers}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">O'rtacha</p>
            <p className="text-2xl font-bold text-primary">{userProfile.averageScore}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {testStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                </div>
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Navigation Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
            activeTab === "overview"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border hover:border-primary/50"
          }`}
        >
          Asosiy
        </button>
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
            activeTab === "profile"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border hover:border-primary/50"
          }`}
        >
          <User className="w-4 h-4" />
          Profil
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
            activeTab === "history"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border hover:border-primary/50"
          }`}
        >
          <History className="w-4 h-4" />
          Tarix
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
            activeTab === "settings"
              ? "bg-primary text-primary-foreground"
              : "bg-card border border-border hover:border-primary/50"
          }`}
        >
          <Settings className="w-4 h-4" />
          Sozlamalar
        </button>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => onNavigate("tests")}
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl py-6 px-8 font-semibold transition-all duration-300 smooth-scale animate-in fade-in slide-in-from-left"
        >
          🚀 Testlarni Ishlaashni Boshlash
        </button>
        <button
          onClick={() => onNavigate("blog")}
          className="bg-secondary hover:bg-secondary/80 text-foreground rounded-xl py-6 px-8 font-semibold transition-all duration-300 smooth-scale animate-in fade-in slide-in-from-right"
        >
          📚 Blog Postlarni O'qish
        </button>
      </div>
    </div>
  )
}
