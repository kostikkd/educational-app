"use client"

import * as React from "react"
import { TopHeader } from "@/components/layout/TopHeader"
import { LeftSidebar } from "@/components/layout/LeftSidebar"
import { BottomNav } from "@/components/layout/BottomNav"
import { LoginScreen } from "@/components/screens/LoginScreen"
import { QuizScreen } from "@/components/screens/QuizScreen"
import { ProfileScreen } from "@/components/screens/ProfileScreen"
import { LeaderboardScreen } from "@/components/screens/LeaderboardScreen"
import { AdminScreen } from "@/components/screens/AdminScreen"
import type { ScreenType } from "@/components/Navbar"
import { IconCheck } from "@tabler/icons-react"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(true)
  const [currentScreen, setCurrentScreen] = React.useState<ScreenType>("quiz")
  const [userEmail, setUserEmail] = React.useState<string>("alex@studyquest.dev")
  const [userName, setUserName] = React.useState<string>("Олександр Ш.")
  const [userXP, setUserXP] = React.useState<number>(1420)
  const [userStreak, setUserStreak] = React.useState<number>(5)
  const [isDarkMode, setIsDarkMode] = React.useState<boolean>(false)
  const [toastMessage, setToastMessage] = React.useState<string | null>(null)

  const handleToggleTheme = () => {
    const nextDark = !isDarkMode
    setIsDarkMode(nextDark)
    if (nextDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }

  const handleLogin = (email: string) => {
    setUserEmail(email)
    setIsAuthenticated(true)

    if (email.startsWith("admin")) {
      setUserName("Адміністратор")
      setCurrentScreen("admin")
      showToast("Успішний вхід у панель викладача")
    } else if (email.startsWith("sofia")) {
      setUserName("Софія М.")
      setCurrentScreen("quiz")
      showToast("Вітаємо, Софіє! Модуль готовий до проходження")
    } else {
      setUserName("Олександр Ш.")
      setCurrentScreen("quiz")
      showToast(`Вітаємо у StudyQuest! Модуль відкрито`)
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentScreen("login")
    showToast("Ви вийшли з акаунта")
  }

  const handleEarnXP = (amount: number) => {
    setUserXP((prev) => prev + amount)
  }

  const handleFinishQuiz = (stats: { correct: number; total: number; earnedXP: number }) => {
    setUserStreak((prev) => prev + 1)
    setCurrentScreen("profile")
    showToast(`Модуль завершено! +${stats.earnedXP} XP зараховано`)
  }

  const isUserLoggedIn = isAuthenticated && currentScreen !== "login"

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-foreground/10 font-sans transition-colors overflow-x-hidden">
      {/* Top Header: Responsive brand, gamification counters, theme switch & profile avatar */}
      <TopHeader
        userName={isAuthenticated ? userName : "Гість"}
        userXP={userXP}
        userStreak={userStreak}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        onOpenProfile={() => {
          if (isAuthenticated) setCurrentScreen("profile")
          else setCurrentScreen("login")
        }}
        onLogout={handleLogout}
        userEmail={userEmail}
      />

      {/* Screen Switcher for Testing (Compact & responsive) */}
      <div className="w-full bg-muted/30 border-b border-border/70 py-1 px-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 max-w-7xl mx-auto">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] sm:text-[11px]">
            <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-foreground">Демо:</span>
            <span className="hidden sm:inline">Швидкий перехід:</span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar">
            {[
              { id: "login", label: "Вхід" },
              { id: "quiz", label: "Тести" },
              { id: "profile", label: "Профіль" },
              { id: "leaderboard", label: "Рейтинг" },
              { id: "admin", label: "Панель" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  if (s.id === "login") {
                    setIsAuthenticated(false)
                    setCurrentScreen("login")
                  } else {
                    setIsAuthenticated(true)
                    setCurrentScreen(s.id as ScreenType)
                  }
                }}
                className={`px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-medium transition-colors shrink-0 ${
                  (currentScreen === s.id && (s.id !== "login" || !isAuthenticated))
                    ? "bg-foreground text-background font-semibold shadow-2xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Body Area: Desktop Left Sidebar + Main Content Canvas */}
      <div className="flex-1 flex w-full">
        {/* Desktop Sidebar */}
        {isUserLoggedIn && (
          <LeftSidebar
            currentScreen={currentScreen}
            onSelectScreen={setCurrentScreen}
            userEmail={userEmail}
            userName={userName}
            onLogout={handleLogout}
          />
        )}

        {/* Main Content: with bottom padding for mobile bottom bar */}
        <main className={`flex-1 flex flex-col min-w-0 bg-background overflow-y-auto ${isUserLoggedIn ? "pb-24 md:pb-8" : "pb-8"}`}>
          {!isAuthenticated || currentScreen === "login" ? (
            <LoginScreen onLogin={handleLogin} />
          ) : (
            <>
              {currentScreen === "quiz" && (
                <QuizScreen onEarnXP={handleEarnXP} onFinishQuiz={handleFinishQuiz} />
              )}
              {currentScreen === "profile" && (
                <ProfileScreen
                  userXP={userXP}
                  userStreak={userStreak}
                  userEmail={userEmail}
                />
              )}
              {currentScreen === "leaderboard" && (
                <LeaderboardScreen currentUserEmail={userEmail} />
              )}
              {currentScreen === "admin" && <AdminScreen />}
            </>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar: visible only on mobile when logged in */}
      {isUserLoggedIn && (
        <BottomNav
          currentScreen={currentScreen}
          onSelectScreen={setCurrentScreen}
          userStreak={userStreak}
          isAdmin={userEmail.startsWith("admin")}
        />
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-lg text-xs font-medium text-foreground animate-in slide-in-from-bottom-3 duration-200">
          <div className="flex size-5 items-center justify-center rounded-full bg-foreground text-background shrink-0">
            <IconCheck className="size-3 stroke-[3]" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
