"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  IconBook,
  IconCheckbox,
  IconUser,
  IconTrophy,
  IconLayoutDashboard,
  IconLogout,
} from "@tabler/icons-react"
import { useUser } from "@/context/UserContext"

export function LeftSidebar() {
  const pathname = usePathname()
  const { userName, userCode, userGroup, role, logout } = useUser()

  const initial = (userName[0] || "U").toUpperCase()
  const isGamified = userGroup === "experimental"
  const isTeacher = role === "admin"

  const mainNav: {
    href: string
    label: string
    icon: React.ComponentType<{ className?: string }>
    badge?: string
    teacherOnly?: boolean
  }[] = [
    {
      href: "/",
      label: "Головна",
      icon: IconLayoutDashboard,
    },
    {
      href: "/profile",
      label: "Кабінет",
      icon: IconUser,
    },
    {
      href: "/courses",
      label: "Навчання",
      icon: IconBook,
    },
    {
      href: "/study",
      label: "Практика",
      icon: IconCheckbox,
    },
    {
      href: "/leaderboard",
      label: "Результати",
      icon: IconTrophy,
    },
    ...(isTeacher
      ? [
          {
            href: "/admin",
            label: "Панель викладача",
            icon: IconLayoutDashboard,
            badge: "CSV",
            teacherOnly: true,
          },
        ]
      : []),
  ]

  return (
    <aside className="hidden md:flex sticky top-14 h-[calc(100vh-3.5rem)] w-64 shrink-0 flex-col justify-between border-r border-border/80 bg-background/90 p-4 transition-colors select-none">
      {/* Navigation Groups */}
      <div className="space-y-6">
        <div>
          <Link href="/" className="flex items-center gap-2.5 px-3 mb-5 group">
            <div className="flex size-7 items-center justify-center rounded-lg bg-[#154D3F] text-white">
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="6" width="20" height="12" rx="4" />
                <path d="M6 12h4m-2-2v4" />
                <line x1="15" y1="11" x2="15.01" y2="11" />
                <line x1="18" y1="13" x2="18.01" y2="13" />
              </svg>
            </div>
            <span className="font-bold text-foreground text-sm tracking-tight group-hover:text-primary transition-colors">
              GameLearning
            </span>
          </Link>

          <div className="space-y-1">
            {mainNav.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`w-full group flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`size-4.5 shrink-0 transition-transform group-hover:scale-105 ${
                        isActive ? "text-background" : "text-muted-foreground group-hover:text-foreground"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md transition-colors ${
                        isActive
                          ? "bg-background/20 text-background"
                          : "bg-muted text-muted-foreground border border-border/60"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Research Group Info Banner */}
        <div className="p-3 rounded-2xl bg-muted/40 border border-border/70 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Група дослідження
            </span>
            <span
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${
                isGamified
                  ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
                  : "bg-muted text-muted-foreground border-border"
              }`}
            >
              {isGamified ? "Гейміфікована" : "Контрольна"}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            {isGamified
              ? "Увімкнено XP, стрік, бейджі та кольорову підказку за відповіді."
              : "Нейтральний режим: послідовні питання без підказок та оцінок."}
          </p>
        </div>
      </div>

      {/* Footer User Info & Logout */}
      <div className="pt-3 border-t border-border/80 space-y-2">
        <Link
          href="/profile"
          className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/60 transition-colors group"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-foreground text-background font-bold text-xs shadow-2xs group-hover:scale-105 transition-transform">
            {initial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-foreground truncate">{userName}</p>
            <p className="text-[10px] text-muted-foreground font-mono truncate">{userCode || "SQ-101"}</p>
          </div>
        </Link>

        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <IconLogout className="size-3.5" />
          <span>Вийти з акаунта</span>
        </button>
      </div>
    </aside>
  )
}
