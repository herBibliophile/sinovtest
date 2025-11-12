"use client"

import { Crown, TrendingUp } from "lucide-react"

const topUsers = [
  {
    id: 1,
    username: "Ali Olimov",
    score: 2850,
    testsCompleted: 45,
    level: "Master",
    streak: 12,
    avatar: "👨‍💻",
  },
  {
    id: 2,
    username: "Maria Rustamova",
    score: 2650,
    testsCompleted: 42,
    level: "Advanced",
    streak: 8,
    avatar: "👩‍💼",
  },
  {
    id: 3,
    username: "Javohir Karimov",
    score: 2480,
    testsCompleted: 38,
    level: "Advanced",
    streak: 15,
    avatar: "👨‍🔬",
  },
  {
    id: 4,
    username: "Sitora Abdullayeva",
    score: 2290,
    testsCompleted: 35,
    level: "Intermediate",
    streak: 6,
    avatar: "👩‍🎓",
  },
  {
    id: 5,
    username: "Sardor Akhmedov",
    score: 2100,
    testsCompleted: 32,
    level: "Intermediate",
    streak: 10,
    avatar: "👨‍💡",
  },
]

export function TopUsersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 animate-in fade-in duration-500">
        <h2 className="text-3xl font-bold mb-2">Top Foydalanuvchilar</h2>
        <p className="text-muted-foreground">Eng yaxshi foydalanuvchilar reitingi</p>
      </div>

      <div className="space-y-3">
        {topUsers.map((user, index) => (
          <div
            key={user.id}
            className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all duration-300 animate-in fade-in slide-in-from-bottom"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-4">
              {/* Rank */}
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                {index === 0 ? (
                  <Crown className="w-6 h-6 text-yellow-400" />
                ) : index === 1 ? (
                  <Crown className="w-6 h-6 text-gray-400" />
                ) : index === 2 ? (
                  <Crown className="w-6 h-6 text-orange-400" />
                ) : (
                  <span className="text-lg font-bold text-primary">#{index + 1}</span>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{user.avatar}</span>
                  <div>
                    <h3 className="font-semibold text-foreground">{user.username}</h3>
                    <p className="text-xs text-muted-foreground">{user.level}</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="hidden sm:flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Score</p>
                  <p className="text-lg font-bold text-primary">{user.score}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Testlar</p>
                  <p className="text-lg font-bold text-foreground">{user.testsCompleted}</p>
                </div>
                <div className="text-right flex items-center gap-1 text-green-500">
                  <TrendingUp className="w-4 h-4" />
                  <span className="font-semibold">{user.streak}</span>
                </div>
              </div>

              {/* Mobile Stats */}
              <div className="sm:hidden text-right">
                <p className="text-sm font-bold text-primary">{user.score}</p>
                <p className="text-xs text-muted-foreground">{user.testsCompleted} tests</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Your Rank */}
      <div
        className="mt-8 bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 rounded-xl p-6 animate-in fade-in slide-in-from-bottom"
        style={{ animationDelay: `${topUsers.length * 100}ms` }}
      >
        <h3 className="font-semibold mb-4">Sizning Rankingiz</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-muted-foreground text-sm">Ranking</p>
            <p className="text-2xl font-bold text-primary">#1245</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Score</p>
            <p className="text-2xl font-bold text-foreground">450</p>
          </div>
          <div>
            <p className="text-muted-foreground text-sm">Streak</p>
            <p className="text-2xl font-bold text-green-500">3</p>
          </div>
        </div>
      </div>
    </div>
  )
}
