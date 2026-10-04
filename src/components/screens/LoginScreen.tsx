"use client"

import * as React from "react"
import {
  IconMail,
  IconArrowRight,
  IconInfoCircle
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"

interface LoginScreenProps {
  onLogin: (email: string) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError("Будь ласка, введіть вашу електронну пошту")
      return
    }
    if (!trimmed.includes("@") || !trimmed.includes(".")) {
      setError("Введіть коректну адресу пошти (наприклад: student@example.com)")
      return
    }
    setError(null)
    onLogin(trimmed)
  }

  const handleQuickDemo = (demoEmail: string) => {
    setEmail(demoEmail)
    setError(null)
    onLogin(demoEmail)
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-6 md:p-10 animate-in fade-in duration-300">
      <div className="w-full max-w-sm space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-1.5">
          <div className="inline-flex size-10 items-center justify-center rounded-xl bg-foreground text-background font-bold text-lg mb-2 shadow-xs">
            SQ
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            StudyQuest
          </h1>
          <p className="text-xs text-muted-foreground">
            Увійдіть для доступу до тестів та навчальних модулів
          </p>
        </div>

        {/* Auth Card */}
        <Card className="border-border shadow-xs">
          <CardHeader className="pb-3 text-center">
            <CardTitle className="text-base font-semibold">
              Авторизація
            </CardTitle>
            <CardDescription className="text-xs">
              Оберіть зручний спосіб входу
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Google OAuth Button (Ready for Better Auth) */}
            <Button
              type="button"
              variant="outline"
              onClick={() => handleQuickDemo("google.user@studyquest.dev")}
              className="w-full h-11 rounded-xl text-xs sm:text-sm font-medium gap-2.5 border-border hover:bg-muted/40 transition-colors"
            >
              <svg className="size-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Продовжити з Google</span>
            </Button>

            {/* Subtle Divider */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <span className="relative bg-card px-2.5 text-[11px] text-muted-foreground uppercase tracking-wider font-medium">
                або за поштою
              </span>
            </div>

            {/* Email Login Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <div className="relative">
                  <IconMail className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError(null)
                    }}
                    placeholder="student@example.com"
                    className="pl-10 h-11 text-sm font-normal rounded-xl"
                    autoFocus
                  />
                </div>
                {error && (
                  <p className="text-xs text-destructive flex items-center gap-1">
                    <IconInfoCircle className="size-3.5" />
                    <span>{error}</span>
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-11 text-xs sm:text-sm font-medium gap-2 rounded-xl transition-all"
              >
                <span>Увійти за поштою</span>
                <IconArrowRight className="size-4" />
              </Button>
            </form>
          </CardContent>

          {/* Quick Demo Credentials */}
          <CardFooter className="flex-col items-start gap-2.5 border-t border-border bg-muted/20 pt-4">
            <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
              Швидкий вхід (Демо)
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
              <button
                type="button"
                onClick={() => handleQuickDemo("alex@studyquest.dev")}
                className="flex items-center justify-between p-2.5 rounded-xl border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-all text-left text-xs group"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    Олександр Ш.
                  </p>
                  <p className="text-[11px] text-muted-foreground">11-А клас · 1,420 XP</p>
                </div>
                <IconArrowRight className="size-3 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemo("sofia@studyquest.dev")}
                className="flex items-center justify-between p-2.5 rounded-xl border border-border bg-card hover:border-foreground/30 hover:bg-muted/30 transition-all text-left text-xs group"
              >
                <div>
                  <p className="font-semibold text-foreground">
                    Софія М.
                  </p>
                  <p className="text-[11px] text-muted-foreground">10-Б клас · 1,350 XP</p>
                </div>
                <IconArrowRight className="size-3 text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleQuickDemo("admin@studyquest.dev")}
              className="w-full text-center text-xs text-muted-foreground hover:text-foreground py-1 border border-dashed border-border rounded-lg hover:border-foreground/40 transition-colors"
            >
              🔑 Панель викладача: admin@studyquest.dev
            </button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
