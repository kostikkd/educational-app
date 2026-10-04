"use client"

import * as React from "react"
import {
  IconBook,
  IconCheckbox,
  IconUser,
  IconTrophy,
  IconLayoutDashboard,
  IconLogout,
  IconSparkles,
  IconFlame,
  IconFlask,
} from "@tabler/icons-react"
import type { ScreenType } from "@/components/Navbar"
import type { UserGroup } from "@/data/mockData"

interface LeftSidebarProps {
  currentScreen: ScreenType
  onSelectScreen: (screen: ScreenType) => void
  userEmail: string
  userName?: string
  userGroup?: UserGroup
  onLogout: () => void
}

export function LeftSidebar({
  currentScreen,
  onSelectScreen,
  userEmail,
  userName = "Учень",
  userGroup = "experimental",
  onLogout,
}: LeftSidebarProps) {
  const initial = (userName[0] || "U").toUpperCase()
  const isGamified = userGroup === "experimental"

  const mainNav: {
    id: ScreenType
    label: string
    icon: React.ComponentType<{ className?: string }>
    badge?: string
  }[] = [
    {
      id: "courses",
      label: "Курси",
      icon: IconBook,
      badge: "МАН",
    },
    {
      id: "study",
      label: "Навчання",
      icon: IconCheckbox,
    },
    {
      id: "profile",
      label: "Профіль",
      icon: IconUser,
    },
    {
      id: "leaderboard",
      label: "Рейтинг",
      icon: IconTrophy,
    },
    {
      id: "admin",
      label: "Панель викладача",
      icon: IconLayoutDashboard,
      badge: "CSV",
    },
  ]

  return (
    <aside className="hidden md:flex sticky top-14 h-[calc(100vh-3.5rem)] w-64 shrink-0 flex-col justify-between border-r border-border/80 bg-background/90 p-4 transition-colors select-none">
      {/* Navigation Groups */}
      <div className="space-y-6">
        <div>
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Навігація
          </p>

          <div className="space-y-1">
            {mainNav.map((item) => {
              const Icon = item.icon
              const isActive =
                currentScreen === item.id ||
                (item.id === "study" &&
                  (currentScreen === "pre_test" || currentScreen === "post_test"))

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectScreen(item.id)}
                  className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-foreground text-background font-semibold shadow-xs"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`size-4.5 shrink-0 transition-transform group-hover:scale-110 ${
                        isActive
                          ? "text-background"
                          : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono transition-colors ${
                        isActive
                          ? "bg-background/20 text-background"
                          : "bg-muted text-muted-foreground group-hover:bg-muted/80"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Dynamic Research / Gamification Banner */}
        {isGamified ? (
          <div className="rounded-xl border border-border/80 bg-muted/30 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-foreground">
                <IconSparkles className="size-3.5 text-primary" />
                <span>Щоденна мета</span>
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">Експ.</span>
            </div>

            <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500 w-3/4" />
            </div>

            <p className="text-[11px] text-muted-foreground leading-tight">
              Заробляйте XP за кожну правильну відповідь.
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-border/80 bg-muted/20 p-3.5 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <IconFlask className="size-3.5 text-muted-foreground" />
              <span>Контрольна група</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-tight">
              Традиційне навчання без гейміфікованих стимулів для чистоти експерименту.
            </p>
          </div>
        )}
      </div>

      {/* User profile footer card */}
      <div className="border-t border-border/80 pt-3 space-y-2">
        <div className="flex items-center justify-between p-2 rounded-xl bg-card border border-border/70 hover:border-border transition-colors">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative">
              <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background font-bold text-xs">
                {initial}
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full bg-emerald-500" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-semibold text-foreground truncate">
                {userName}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {isGamified ? "Експериментальна гр." : "Контрольна гр."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
            title="Вийти з акаунта"
            aria-label="Вийти з акаунта"
          >
            <IconLogout className="size-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
