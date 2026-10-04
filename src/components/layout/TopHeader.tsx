"use client"

import * as React from "react"
import {
  IconFlame,
  IconDiamond,
  IconSun,
  IconMoon,
  IconSparkles,
  IconLogout,
  IconUser,
  IconX,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

interface TopHeaderProps {
  userName: string
  userXP: number
  userStreak: number
  isDarkMode: boolean
  onToggleTheme: () => void
  onOpenProfile?: () => void
  onLogout?: () => void
  userEmail?: string
  userGroup?: "experimental" | "control"
}

export function TopHeader({
  userName,
  userXP,
  userStreak,
  isDarkMode,
  onToggleTheme,
  onOpenProfile,
  onLogout,
  userEmail,
  userGroup = "experimental",
}: TopHeaderProps) {
  const [isUserMenuOpen, setIsUserMenuOpen] = React.useState(false)
  const initial = (userName[0] || "U").toUpperCase()

  // Format XP for small screens: e.g. 1420 -> 1.4k if needed, or compact
  const formattedXP = userXP >= 10000 ? `${(userXP / 1000).toFixed(1)}k` : userXP
  const isGamified = userGroup === "experimental"

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-border/80 bg-background/85 backdrop-blur-md transition-colors select-none">
        <div className="flex h-14 items-center justify-between px-3 sm:px-6 max-w-7xl mx-auto">
          {/* Brand: StudyQuest with modern logo mark */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenProfile}
              className="flex items-center gap-2 group text-left transition-transform active:scale-95"
            >
              <div className="flex size-8 items-center justify-center rounded-xl bg-foreground text-background font-black text-xs shadow-2xs group-hover:bg-foreground/90 transition-colors">
                <span className="font-mono tracking-tighter">SQ</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-bold tracking-tight text-foreground">
                    StudyQuest
                  </span>
                  <span className="hidden sm:inline-flex text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.2 rounded-md bg-muted text-muted-foreground border border-border/60">
                    МАН
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Right Controls: Streak, XP (only for experimental), Theme & User Avatar */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Gamification Stats: Streak & XP Chip (ONLY for experimental group) */}
            {isGamified && (
              <div className="flex items-center rounded-lg border border-border/80 bg-card/60 p-0.5 shadow-2xs backdrop-blur-xs">
                {/* Streak */}
                <div
                  className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-foreground hover:bg-muted/50 rounded-md transition-colors cursor-default"
                  title={`Стрік щоденного навчання: ${userStreak} днів поспіль`}
                >
                  <IconFlame className="size-3.5 fill-amber-500 text-amber-500 shrink-0" />
                  <span className="text-xs font-bold font-mono">{userStreak}</span>
                  <span className="hidden md:inline text-[10px] text-muted-foreground">дн.</span>
                </div>

                <div className="h-3.5 w-px bg-border my-auto" />

                {/* XP Points */}
                <div
                  className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-foreground hover:bg-muted/50 rounded-md transition-colors cursor-default"
                  title={`Зароблені бали: ${userXP} XP`}
                >
                  <IconDiamond className="size-3.5 text-primary shrink-0" />
                  <span className="text-xs font-bold font-mono">{formattedXP}</span>
                  <span className="text-[10px] text-muted-foreground">XP</span>
                </div>
              </div>
            )}

            {/* Theme Toggle */}
            <Button
              variant="outline"
              size="icon"
              onClick={onToggleTheme}
              className="size-8 rounded-lg border-border/80 bg-card/60 text-foreground hover:bg-muted/60 shadow-2xs transition-colors shrink-0"
              aria-label="Змінити тему"
              title={isDarkMode ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
            >
              {isDarkMode ? (
                <IconSun className="size-3.5 text-amber-400 transition-transform rotate-0" />
              ) : (
                <IconMoon className="size-3.5 text-foreground transition-transform rotate-0" />
              )}
            </Button>

            {/* User Profile Pill / Avatar Button */}
            <button
              type="button"
              onClick={() => setIsUserMenuOpen(true)}
              className="flex items-center gap-2 pl-1 pr-1.5 py-1 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border/60 active:scale-95"
              aria-label="Меню користувача"
              title="Відкрити налаштування профілю"
            >
              <div className="relative">
                <div className="flex size-8 items-center justify-center rounded-xl bg-foreground text-background font-bold text-xs shadow-2xs">
                  {initial}
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full bg-emerald-500 border-2 border-background"
                  title="Онлайн"
                />
              </div>

              <span className="text-xs font-semibold tracking-tight text-foreground hidden sm:inline truncate max-w-[100px]">
                {userName.split(" ")[0]}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile/Quick User Menu Drawer (Backdrop + Panel) */}
      {isUserMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setIsUserMenuOpen(false)}
          />

          {/* Drawer Sheet */}
          <div className="relative z-50 w-full max-w-xs bg-card border-l border-border h-full shadow-2xl p-5 flex flex-col justify-between animate-in slide-in-from-right duration-200">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Акаунт користувача
                </span>
                <button
                  type="button"
                  onClick={() => setIsUserMenuOpen(false)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Закрити"
                >
                  <IconX className="size-4" />
                </button>
              </div>

              {/* User Card */}
              <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-muted/40 border border-border/80">
                <div className="flex size-12 items-center justify-center rounded-xl bg-foreground text-background font-bold text-base shadow-xs">
                  {initial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-foreground truncate">
                    {userName}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono truncate">
                    {userEmail || "alex@studyquest.dev"}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="size-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
                      Рівень 4 · Дослідник
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions List */}
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsUserMenuOpen(false)
                    onOpenProfile?.()
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-foreground hover:bg-muted transition-colors text-left"
                >
                  <div className="p-1.5 rounded-lg bg-primary/10 text-primary">
                    <IconUser className="size-4" />
                  </div>
                  <div className="flex-1">
                    <p>Перейти до профілю</p>
                    <p className="text-[11px] font-normal text-muted-foreground">
                      Досягнення, нагороди, стрік
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onToggleTheme}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-foreground hover:bg-muted transition-colors text-left"
                >
                  <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-500">
                    {isDarkMode ? <IconSun className="size-4" /> : <IconMoon className="size-4" />}
                  </div>
                  <div className="flex-1">
                    <p>{isDarkMode ? "Світла тема" : "Темна тема"}</p>
                    <p className="text-[11px] font-normal text-muted-foreground">
                      Перемкнути оформлення
                    </p>
                  </div>
                </button>
              </div>

              {/* Stats overview card */}
              <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-muted/20 border border-border text-center">
                <div className="p-2">
                  <span className="text-[10px] text-muted-foreground uppercase font-medium block">
                    Стрік
                  </span>
                  <span className="text-base font-bold text-foreground">
                    🔥 {userStreak} днів
                  </span>
                </div>
                <div className="p-2 border-l border-border">
                  <span className="text-[10px] text-muted-foreground uppercase font-medium block">
                    Досвід
                  </span>
                  <span className="text-base font-bold text-primary">
                    💎 {userXP} XP
                  </span>
                </div>
              </div>
            </div>

            {/* Logout Footer */}
            {onLogout && (
              <div className="pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => {
                    setIsUserMenuOpen(false)
                    onLogout()
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-medium text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <IconLogout className="size-4" />
                  <span>Вийти з акаунта</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
