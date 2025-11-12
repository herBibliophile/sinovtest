"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Dashboard } from "@/components/dashboard"
import { AuthPage } from "@/components/auth-page"
import { TestPage } from "@/components/test-page"
import { BlogPage } from "@/components/blog-page"
import { TopUsersPage } from "@/components/top-users-page"
import { AboutPage } from "@/components/about-page"

export default function Home() {
  const [isClient, setIsClient] = useState(false)
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState("dashboard")

  useEffect(() => {
    setIsClient(true)
    const savedUser = localStorage.getItem("sinovTestUser")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem("sinovTestUser")
      }
    }
  }, [])

  if (!isClient) return null

  if (!user) {
    return <AuthPage onAuth={setUser} />
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation
        user={user}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onLogout={() => {
          localStorage.removeItem("sinovTestUser")
          setUser(null)
        }}
      />

      <main className="animate-in fade-in duration-500">
        {currentPage === "dashboard" && <Dashboard user={user} onNavigate={setCurrentPage} />}
        {currentPage === "tests" && <TestPage user={user} />}
        {currentPage === "blog" && <BlogPage />}
        {currentPage === "top-users" && <TopUsersPage />}
        {currentPage === "about" && <AboutPage />}
      </main>
    </div>
  )
}
