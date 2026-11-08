"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  IconBook,
  IconCheckbox,
  IconUser,
  IconLayoutDashboard,
} from "@tabler/icons-react"
import { useUser } from "@/context/UserContext"

export function BottomNav() {
  const pathname = usePathname()
  const { userStreak, userGroup, role, isAuthenticated, hasPreTest } = useUser()

  const isAuthPage = pathname === "/login" || pathname === "/register" || pathname === "/logout"
  if (!isAuthenticated || isAuthPage) {
    return null
  }

  const isGamified = userGroup === "experimental"
  const isTeacher = role === "admin"

  const items: {
    href: string
    label: string
    icon: React.ComponentType<{ className?: string }>
    badge?: string | number
  }[] = [
    {
      href: "/",
      label: "Головна",
      icon: IconLayoutDashboard,
    },
    {
      href: "/courses",
      label: "Курс",
      icon: IconBook,
    },
    {
      href: "/study",
      label: hasPreTest ? "Практика" : "Pre-test",
      icon: IconCheckbox,
      badge: !hasPreTest ? "Тест" : isGamified && userStreak > 0 ? `🔥${userStreak}` : undefined,
    },
    {
      href: isTeacher ? "/admin" : "/profile",
      label: isTeacher ? "Панель" : "Кабінет",
      icon: isTeacher ? IconLayoutDashboard : IconUser,
    },
  ]

  return (
    <nav
      aria-label="Мобільна навігація"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-border/80 bg-background/90 backdrop-blur-lg shadow-lg pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1 px-2 transition-colors"
    >
      <div className="grid grid-cols-4 items-center justify-around max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all duration-200 active:scale-95 touch-manipulation ${
                isActive
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
              }`}
            >
              <div
                className={`relative flex items-center justify-center px-3 py-1 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-foreground text-background shadow-xs scale-105"
                    : "bg-transparent text-muted-foreground"
                }`}
              >
                <Icon className="size-4.5 shrink-0" />
                {item.badge && !isActive && (
                  <span className="absolute -top-1 -right-1 text-[9px] font-bold px-1 py-0.2 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                    {item.badge}
                  </span>
                )}
              </div>

              <span
                className={`text-[11px] mt-1 tracking-tight truncate max-w-[64px] ${
                  isActive ? "font-semibold text-foreground" : "font-normal"
                }`}
              >
                {item.label}
              </span>

              {isActive && (
                <span className="absolute bottom-0.5 size-1 rounded-full bg-foreground" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
