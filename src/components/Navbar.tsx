"use client"

import * as React from "react"
import {
  IconKey,
  IconCheckbox,
  IconUser,
  IconTrophy,
  IconReportAnalytics,
  IconSun,
  IconMoon,
  IconFlame,
  IconDiamond,
  IconSchool
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export type ScreenType = "login" | "quiz" | "profile" | "leaderboard" | "admin"

interface NavbarProps {
  currentScreen: ScreenType
  onSelectScreen: (screen: ScreenType) => void
  userXP: number
  userStreak: number
  isDarkMode: boolean
  onToggleTheme: () => void
  studentCode?: string
}

export function Navbar({
  currentScreen,
  onSelectScreen,
  userXP,
  userStreak,
  isDarkMode,
  onToggleTheme,
  studentCode,
}: NavbarProps) {
  const navItems: { id: ScreenType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "login", label: "Вхід за кодом", icon: IconKey },
    { id: "quiz", label: "Тест", icon: IconCheckbox },
    { id: "profile", label: "Профіль", icon: IconUser },
    { id: "leaderboard", label: "Рейтинг", icon: IconTrophy },
    { id: "admin", label: "Адмін-панель", icon: IconReportAnalytics },
  ]

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md transition-colors">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand / Academic Project Title */}
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
            <IconSchool className="size-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-tight text-foreground sm:text-base">
                МАН Дослідження
              </span>
              <Badge variant="subtle" className="text-[10px] hidden sm:inline-flex py-0 px-2 font-mono">
                v2.4 · 10-11 кл
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground hidden sm:block">
              Адаптивне тестування з гейміфікацією
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/60 bg-muted/40 p-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentScreen === item.id
            return (
              <button
                key={item.id}
                onClick={() => onSelectScreen(item.id)}
                className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-card text-foreground shadow-xs font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/50"
                }`}
              >
                <Icon className={`size-3.5 ${isActive ? "text-primary" : ""}`} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Right side widgets: Streak, XP, Theme toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Streak pill */}
          <div
            className="flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-300"
            title="Поточний стрік щоденного навчання"
          >
            <IconFlame className="size-3.5 fill-amber-500 text-amber-500 animate-pulse" />
            <span>{userStreak}</span>
            <span className="text-[10px] hidden sm:inline text-amber-600/80 dark:text-amber-400/80">дн.</span>
          </div>

          {/* XP counter pill */}
          <div
            className="flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary"
            title="Зароблені наукові бали (XP)"
          >
            <IconDiamond className="size-3.5" />
            <span>{userXP}</span>
            <span className="text-[10px] hidden sm:inline text-primary/70">XP</span>
          </div>

          {/* Theme toggle button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleTheme}
            className="rounded-full size-8.5 text-muted-foreground hover:text-foreground"
            aria-label="Змінити тему"
            title={isDarkMode ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
          >
            {isDarkMode ? <IconSun className="size-4" /> : <IconMoon className="size-4" />}
          </Button>

          {/* Student code indicator if logged in */}
          {studentCode && (
            <div className="hidden lg:flex items-center gap-1 text-[11px] font-mono text-muted-foreground bg-muted/60 px-2 py-1 rounded-md border border-border/50">
              <span>{studentCode}</span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar for easy thumb navigation on phones */}
      <div className="md:hidden flex items-center justify-around border-t border-border/80 bg-background/95 py-2 px-1 backdrop-blur-md">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentScreen === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelectScreen(item.id)}
              className={`flex flex-col items-center gap-1 py-1 px-2 text-[10px] font-medium transition-colors ${
                isActive ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-colors ${
                  isActive ? "bg-primary/15 text-primary" : "bg-transparent"
                }`}
              >
                <Icon className="size-4" />
              </div>
              <span className="truncate max-w-[58px]">{item.label}</span>
            </button>
          )
        })}
      </div>
    </header>
  )
}
