"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconUser,
  IconKey,
  IconArrowRight,
  IconBook,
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
    const trimmedEmail = loginEmail.trim()
    const trimmedPassword = loginPassword.trim()

    if (!trimmedEmail) {
      setLoginError("Будь ласка, введіть вашу електронну пошту")
      return
    }

    if (!trimmedPassword) {
      setLoginError("Будь ласка, введіть пароль")
      return
    }

    setLoginError(null)
    setIsLoggingIn(true)

    try {
      const { data, error } = await signIn.email({
        email: trimmedEmail,
        password: trimmedPassword,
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
          name: data.user.name || trimmedEmail,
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
            <IconBook className="size-3.5" />
            <span>Науковий проєкт • Дослідження гейміфікації</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Вхід до акаунта
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
            Увійдіть для продовження навчання та фіксації вашого поступу
          </p>
        </div>

        {/* Auth Card */}
        <Card className="border-border shadow-xs overflow-hidden">
          <CardContent className="p-5 sm:p-6 space-y-4">
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Email учня
                </label>
                <div className="relative">
                  <IconMail className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="student@example.com"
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
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Введіть ваш пароль"
                    className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                  />
                </div>
              </div>

              {loginError && (
                <p className="text-xs text-destructive font-medium">{loginError}</p>
              )}

              <Button
                type="submit"
                disabled={isLoggingIn}
                className="w-full h-11 rounded-xl text-xs sm:text-sm font-semibold gap-2 shadow-2xs cursor-pointer"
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
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
