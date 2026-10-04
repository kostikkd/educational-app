"use client"

import * as React from "react"
import { TopHeader } from "@/components/layout/TopHeader"
import { LeftSidebar } from "@/components/layout/LeftSidebar"
import { BottomNav } from "@/components/layout/BottomNav"
import { LoginScreen, type AuthUserData } from "@/components/screens/LoginScreen"
import { CoursesScreen } from "@/components/screens/CoursesScreen"
import { PrePostTestScreen } from "@/components/screens/PrePostTestScreen"
import { QuizScreen } from "@/components/screens/QuizScreen"
import { ProfileScreen } from "@/components/screens/ProfileScreen"
import { LeaderboardScreen } from "@/components/screens/LeaderboardScreen"
import { AdminScreen } from "@/components/screens/AdminScreen"
import type { ScreenType } from "@/components/Navbar"
import {
  PRE_TEST_QUESTIONS,
  POST_TEST_QUESTIONS,
  type UserGroup,
  type StudyStage,
} from "@/data/mockData"
import { IconCheck } from "@tabler/icons-react"

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false)
  const [currentScreen, setCurrentScreen] = React.useState<ScreenType>("login")

  // Student Profile & Research Group State
  const [userName, setUserName] = React.useState<string>("Олександр Ш.")
  const [userCode, setUserCode] = React.useState<string>("SQ-101")
  const [userGrade, setUserGrade] = React.useState<string>("10-А клас")
  const [userGroup, setUserGroup] = React.useState<UserGroup>("experimental")
  const [currentStage, setCurrentStage] = React.useState<StudyStage>("courses")
  const [preTestScore, setPreTestScore] = React.useState<number | null>(null)
  const [postTestScore, setPostTestScore] = React.useState<number | null>(null)
  const [userXP, setUserXP] = React.useState<number>(0)
  const [userStreak, setUserStreak] = React.useState<number>(1)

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

  const handleLogin = (user: AuthUserData) => {
    setIsAuthenticated(true)
    setUserName(user.name)
    setUserCode(user.code)
    setUserGrade(user.grade)
    setUserGroup(user.group)

    if (user.role === "admin") {
      setCurrentScreen("admin")
      showToast("Вхід у панель викладача / дослідника МАН")
    } else {
      setCurrentScreen("courses")
      setCurrentStage("courses")
      showToast(
        `Вітаємо, ${user.name}! Група: ${
          user.group === "experimental" ? "Експериментальна" : "Контрольна"
        }`
      )
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentScreen("login")
    showToast("Ви вийшли з акаунта")
  }

  const handleEarnXP = (amount: number) => {
    if (userGroup === "experimental") {
      setUserXP((prev) => prev + amount)
    }
  }

  // Pre-test finished -> automatically moves to Study stage
  const handlePreTestComplete = (scorePercentage: number) => {
    setPreTestScore(scorePercentage)
    setCurrentStage("study")
    setCurrentScreen("study")
    showToast("Вхідний тест завершено. Перехід до навчального модуля.")
  }

  // Study questions finished -> moves to Post-test stage
  const handleStudyComplete = () => {
    setCurrentStage("post_test")
    setCurrentScreen("post_test")
    showToast("Навчальний етап завершено. Розпочніть вихідне тестування.")
  }

  // Post-test finished -> moves to Profile & Completed stage
  const handlePostTestComplete = (scorePercentage: number) => {
    setPostTestScore(scorePercentage)
    setCurrentStage("completed")
    setCurrentScreen("profile")
    showToast("Вихідний тест завершено! Дослідження успішно пройдено.")
  }

  const isUserLoggedIn = isAuthenticated && currentScreen !== "login"

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-foreground/10 font-sans transition-colors overflow-x-hidden">
      {/* Top Header */}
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
        userEmail={userCode}
        userGroup={userGroup}
      />

      {/* Screen Switcher & Research Group Toggle for Testing */}
      <div className="w-full bg-muted/30 border-b border-border/70 py-1.5 px-3 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 max-w-7xl mx-auto">
          {/* Group Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold text-muted-foreground">Група:</span>
            <button
              type="button"
              onClick={() => {
                const next = userGroup === "experimental" ? "control" : "experimental"
                setUserGroup(next)
                showToast(`Перемкнуто на: ${next === "experimental" ? "Експериментальну" : "Контрольну"}`)
              }}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                userGroup === "experimental"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground border border-border"
              }`}
            >
              {userGroup === "experimental" ? "🎮 Експериментальна" : "📚 Контрольна"}
            </button>
          </div>

          {/* Quick Flow Switcher */}
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 no-scrollbar">
            {[
              { id: "login", label: "Вхід" },
              { id: "courses", label: "Курси" },
              { id: "pre_test", label: "Вхідний тест" },
              { id: "study", label: "Навчання" },
              { id: "post_test", label: "Вихідний тест" },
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

      {/* Main Body Area: Left Sidebar (Desktop) + Main Content Canvas */}
      <div className="flex-1 flex w-full">
        {/* Desktop Sidebar */}
        {isUserLoggedIn && (
          <LeftSidebar
            currentScreen={currentScreen}
            onSelectScreen={setCurrentScreen}
            userEmail={userCode}
            userName={userName}
            userGroup={userGroup}
            onLogout={handleLogout}
          />
        )}

        {/* Main Content Area */}
        <main
          className={`flex-1 flex flex-col min-w-0 bg-background overflow-y-auto ${
            isUserLoggedIn ? "pb-24 md:pb-8" : "pb-8"
          }`}
        >
          {!isAuthenticated || currentScreen === "login" ? (
            <LoginScreen onLogin={handleLogin} />
          ) : (
            <>
              {currentScreen === "courses" && (
                <CoursesScreen
                  currentStage={currentStage}
                  userGroup={userGroup}
                  onJoinCourse={() => {
                    setCurrentStage("pre_test")
                    setCurrentScreen("pre_test")
                  }}
                />
              )}

              {currentScreen === "pre_test" && (
                <PrePostTestScreen
                  type="pre_test"
                  questions={PRE_TEST_QUESTIONS}
                  onComplete={handlePreTestComplete}
                />
              )}

              {currentScreen === "study" && (
                <QuizScreen
                  userGroup={userGroup}
                  onEarnXP={handleEarnXP}
                  onFinishStudy={handleStudyComplete}
                />
              )}

              {currentScreen === "post_test" && (
                <PrePostTestScreen
                  type="post_test"
                  questions={POST_TEST_QUESTIONS}
                  onComplete={handlePostTestComplete}
                />
              )}

              {currentScreen === "profile" && (
                <ProfileScreen
                  userName={userName}
                  userCode={userCode}
                  userGrade={userGrade}
                  userGroup={userGroup}
                  userXP={userXP}
                  userStreak={userStreak}
                  preTestScore={preTestScore}
                  postTestScore={postTestScore}
                  stage={currentStage}
                />
              )}

              {currentScreen === "leaderboard" && (
                <LeaderboardScreen currentUserCode={userCode} />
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
          userGroup={userGroup}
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
