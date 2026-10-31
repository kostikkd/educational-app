"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconUser,
  IconKey,
  IconArrowRight,
  IconFlask,
  IconMail,
  IconLoader2,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import type { UserGroup } from "@/data/mockData"
import type { AuthUserData } from "@/types/user"
import { useUser } from "@/context/UserContext"
import { signIn } from "@/lib/auth-client"
import { Logo } from "@/components/ui/logo"

export type { AuthUserData }

interface LoginScreenProps {
  onLogin?: (user: AuthUserData) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const { login } = useUser()
  const handleLogin = onLogin || login

  const [loginEmail, setLoginEmail] = React.useState("")
  const [loginPassword, setLoginPassword] = React.useState("")
  const [loginError, setLoginError] = React.useState<string | null>(null)
  const [isLoggingIn, setIsLoggingIn] = React.useState(false)

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedIdentifier = loginEmail.trim()
    if (!trimmedIdentifier) {
      setLoginError("Будь ласка, введіть email або ім'я/код учня")
      return
    }

    setLoginError(null)

    // Quick admin keyword check for demo bypass
    if (trimmedIdentifier.toLowerCase().includes("admin") || trimmedIdentifier.toLowerCase() === "викладач") {
      handleLogin({
        id: "admin-01",
        name: "Науковий керівник МАН",
        code: "ADMIN-01",
        grade: "Викладач",
        group: "experimental",
        role: "admin",
      })
      return
    }

    // If identifier is an email and password is provided, attempt Better Auth sign-in
    if (trimmedIdentifier.includes("@") && loginPassword) {
      setIsLoggingIn(true)
      try {
        const { data, error } = await signIn.email({
          email: trimmedIdentifier,
          password: loginPassword,
        })

        if (error) {
          setLoginError(error.message || "Невірний email або пароль")
          setIsLoggingIn(false)
          return
        }

        if (data?.user) {
          const userMeta = data.user as unknown as {
            role?: "student" | "admin"
            grade?: string
            group?: UserGroup
            code?: string
          }
          handleLogin({
            id: data.user.id,
            name: data.user.name || trimmedIdentifier,
            code: userMeta.code || `SQ-${Math.floor(100 + Math.random() * 900)}`,
            grade: userMeta.grade || "11-А",
            group: userMeta.group || "experimental",
            role: userMeta.role || "student",
          })
          setIsLoggingIn(false)
          return
        }
      } catch (err: unknown) {
        setLoginError(err instanceof Error ? err.message : "Помилка авторизації")
        setIsLoggingIn(false)
        return
      }
      setIsLoggingIn(false)
    }

    // Default student demo login (fallback if no password or quick login)
    handleLogin({
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: trimmedIdentifier,
      code: `SQ-${Math.floor(100 + Math.random() * 900)}`,
      grade: "11-А",
      group: "experimental",
      role: "student",
    })
  }

  // Quick demo presets for testing the two research branches
  const handleQuickPreset = (preset: "experimental" | "control" | "admin") => {
    if (preset === "admin") {
      handleLogin({
        id: "admin-01",
        name: "Науковий керівник МАН",
        code: "ADMIN-01",
        grade: "Викладач",
        group: "experimental",
        role: "admin",
      })
    } else if (preset === "experimental") {
      handleLogin({
        id: "exp-01",
        name: "Олександр (Експ. група)",
        code: "SQ-101",
        grade: "11-А",
        group: "experimental",
        role: "student",
      })
    } else {
      handleLogin({
        id: "ctrl-01",
        name: "Максим (Контр. група)",
        code: "SQ-102",
        grade: "11-Б",
        group: "control",
        role: "student",
      })
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-3.5 sm:p-6 md:p-10 animate-in fade-in duration-300">
      <div className="w-full max-w-md space-y-6">
        {/* Brand & Academic Header */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <Link href="/" className="inline-flex items-center gap-2 transition-transform active:scale-95">
              <Logo size={44} />
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
            <IconFlask className="size-3.5" />
            <span>Дослідження МАН України</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Вхід до акаунта
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
            Увійдіть для продовження підготовки та збереження вашого прогресу
          </p>
        </div>

        {/* Auth Card */}
        <Card className="border-border shadow-xs overflow-hidden">
          <CardContent className="p-5 sm:p-6 space-y-4">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Email або персональний код / ім&apos;я учня
                </label>
                <div className="relative">
                  <IconMail className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@studyquest.edu або SQ-101"
                    className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                    autoFocus
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Пароль
                </label>
                <div className="relative">
                  <IconKey className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Введіть ваш пароль (необов'язково для демо)"
                    className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                  />
                </div>
                <p className="text-[10px] text-muted-foreground">
                  Підтримує безпечний вхід через Better Auth або швидкий демо-доступ
                </p>
              </div>

              {loginError && (
                <p className="text-xs text-destructive font-medium">{loginError}</p>
              )}

              <Button
                type="submit"
                disabled={isLoggingIn}
                className="w-full h-11 rounded-xl text-xs sm:text-sm font-semibold gap-2 shadow-2xs"
              >
                {isLoggingIn ? (
                  <>
                    <IconLoader2 className="size-4 animate-spin" />
                    <span>Вхід...</span>
                  </>
                ) : (
                  <>
                    <span>Увійти до навчання</span>
                    <IconArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="pt-2 text-center text-xs text-muted-foreground">
              Ще не маєте акаунта?{" "}
              <Link href="/register" className="font-semibold text-primary hover:underline">
                Зареєструватися
              </Link>
            </div>

            {/* Quick Demo Accounts for Scientific Verification */}
            <div className="pt-3 border-t border-border space-y-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block text-center">
                Швидкий тестовий вхід для комісії / перевірки:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickPreset("experimental")}
                  className="px-2.5 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-muted/40 text-[11px] font-medium text-foreground transition-colors text-center"
                >
                  🎮 Експ. група
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset("control")}
                  className="px-2.5 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-muted/40 text-[11px] font-medium text-foreground transition-colors text-center"
                >
                  📚 Контр. група
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickPreset("admin")}
                  className="px-2.5 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-muted/40 text-[11px] font-medium text-foreground transition-colors text-center"
                >
                  📊 Викладач (МАН)
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
