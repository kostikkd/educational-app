"use client"

import * as React from "react"
import Link from "next/link"
import { useUser } from "@/context/UserContext"
import { AdminScreen } from "@/components/screens/AdminScreen"
import { IconLock, IconArrowLeft, IconLoader2 } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

export default function AdminPage() {
  const { role, isAuthenticated, isLoadingAuth } = useUser()

  if (isLoadingAuth) {
    return (
      <div className="flex flex-1 items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <IconLoader2 className="size-8 animate-spin text-primary" />
          <p className="text-xs text-muted-foreground">Перевірка прав доступу...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated || role !== "admin") {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-12 text-center max-w-md mx-auto space-y-5 animate-in fade-in duration-200">
        <div className="size-16 rounded-3xl bg-destructive/10 text-destructive flex items-center justify-center shadow-xs">
          <IconLock className="size-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Доступ обмежено
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Панель викладача та експорт аналітичних даних доступні виключно для
            користувачів із роллю <strong className="text-foreground">Викладач / Адміністратор</strong>.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 w-full justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-xs"
          >
            <IconArrowLeft className="size-4" />
            <span>На головну</span>
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center h-10 px-5 rounded-full border border-border bg-card text-xs sm:text-sm font-semibold text-foreground hover:bg-muted transition-colors"
          >
            Увійти як викладач
          </Link>
        </div>
      </div>
    )
  }

  return <AdminScreen />
}
