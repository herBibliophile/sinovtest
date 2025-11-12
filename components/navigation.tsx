"use client"

import { Menu, LogOut, Home, BookOpen, Users, FileText, Info } from "lucide-react"
import { useState } from "react"

interface NavigationProps {
  user: any
  currentPage: string
  onPageChange: (page: string) => void
  onLogout: () => void
}

export function Navigation({ user, currentPage, onPageChange, onLogout }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "tests", label: "Testlar", icon: FileText },
    { id: "blog", label: "Blog", icon: BookOpen },
    { id: "top-users", label: "Top Foydalanuvchilar", icon: Users },
    { id: "about", label: "Biz haqimizda", icon: Info },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border gradient-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer smooth-scale"
            onClick={() => {
              onPageChange("dashboard")
              setIsOpen(false)
            }}
          >
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-primary">Sinov Test</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    currentPage === item.id
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </button>
              )
            })}
          </div>

          {/* User Info & Logout */}
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right text-sm">
              <p className="font-medium">{user?.username}</p>
              <p className="text-muted-foreground text-xs">Score: {user?.score || 0}</p>
            </div>
            <button
              onClick={onLogout}
              className="p-2 hover:bg-secondary/50 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-secondary/50 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onPageChange(item.id)
                      setIsOpen(false)
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 w-full ${
                      currentPage === item.id
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                )
              })}
              <hr className="border-border my-2" />
              <div className="px-4 py-2 text-sm">
                <p className="font-medium">{user?.username}</p>
                <p className="text-muted-foreground text-xs">Score: {user?.score || 0}</p>
              </div>
              <button
                onClick={() => {
                  onLogout()
                  setIsOpen(false)
                }}
                className="flex items-center gap-2 px-4 py-2 text-destructive hover:bg-secondary/50 rounded-lg transition-colors w-full"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
