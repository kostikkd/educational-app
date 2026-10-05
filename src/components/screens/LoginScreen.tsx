"use client"

import * as React from "react"
import {
  IconUser,
  IconKey,
  IconArrowRight,
  IconSparkles,
  IconSchool,
  IconCheck,
  IconFlask,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import type { UserGroup } from "@/data/mockData"
import type { AuthUserData } from "@/types/user"
import { useUser } from "@/context/UserContext"

export type { AuthUserData }

interface LoginScreenProps {
  onLogin?: (user: AuthUserData) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const { login } = useUser()
  const handleLogin = onLogin || login
  const [activeTab, setActiveTab] = React.useState<"login" | "register">("login")

  // Login form state
  const [loginIdentifier, setLoginIdentifier] = React.useState("")
  const [loginPassword, setLoginPassword] = React.useState("")
  const [loginError, setLoginError] = React.useState<string | null>(null)

  // Registration form state
  const [regName, setRegName] = React.useState("")
  const [regGrade, setRegGrade] = React.useState("10-А")
  const [regPassword, setRegPassword] = React.useState("")
  const [regGroup, setRegGroup] = React.useState<UserGroup>("experimental")
  const [regError, setRegError] = React.useState<string | null>(null)

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedId = loginIdentifier.trim()
    if (!trimmedId) {
      setLoginError("Будь ласка, введіть ім'я або код учня")
      return
    }

    setLoginError(null)

    if (trimmedId.toLowerCase().includes("admin") || trimmedId.toLowerCase() === "викладач") {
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

    // Default regular student login
    handleLogin({
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: trimmedId,
      code: `SQ-${Math.floor(100 + Math.random() * 900)}`,
      grade: "10 клас",
      group: "experimental",
      role: "student",
    })
  }

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = regName.trim()
    if (!trimmedName) {
      setRegError("Вкажіть прізвище та ім'я учня")
      return
    }

    setRegError(null)
    // Автоматичний розподіл між експериментальною та контрольною групами (A/B)
    const autoGroup: UserGroup = Date.now() % 2 === 0 ? "experimental" : "control"

    handleLogin({
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: trimmedName,
      code: `SQ-${Math.floor(100 + Math.random() * 900)}`,
      grade: regGrade,
      group: autoGroup,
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
        grade: "10-А",
        group: "experimental",
        role: "student",
      })
    } else {
      handleLogin({
        id: "ctrl-01",
        name: "Максим (Контр. група)",
        code: "SQ-102",
        grade: "10-Б",
        group: "control",
        role: "student",
      })
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-3.5 sm:p-6 md:p-10 animate-in fade-in duration-300">
      <div className="w-full max-w-md space-y-6">
        {/* Brand & Academic Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
            <IconFlask className="size-3.5" />
            <span>Дослідження МАН України</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            StudyQuest Research
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
            Платформа для дослідження впливу гейміфікації на результативність навчання
          </p>
        </div>

        {/* Auth Card */}
        <Card className="border-border shadow-xs overflow-hidden">
          {/* Tabs: Вхід / Реєстрація */}
          <div className="grid grid-cols-2 border-b border-border bg-muted/40 p-1 text-xs">
            <button
              type="button"
              onClick={() => setActiveTab("login")}
              className={`py-2 text-center rounded-lg font-semibold transition-all ${
                activeTab === "login"
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Вхід
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("register")}
              className={`py-2 text-center rounded-lg font-semibold transition-all ${
                activeTab === "register"
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Реєстрація учня
            </button>
          </div>

          <CardContent className="p-5 sm:p-6 space-y-4">
            {activeTab === "login" ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Ім&apos;я або персональний код учня
                  </label>
                  <div className="relative">
                    <IconUser className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      placeholder="Наприклад: Олексій Шевченко або SQ-101"
                      className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                      autoFocus
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Пароль або код доступу
                  </label>
                  <div className="relative">
                    <IconKey className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Введіть ваш пароль"
                      className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground">
                    Для демо-доступу пароль не є обов&apos;язковим
                  </p>
                </div>

                {loginError && (
                  <p className="text-xs text-destructive font-medium">{loginError}</p>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 rounded-xl text-xs sm:text-sm font-semibold gap-2 shadow-2xs"
                >
                  <span>Увійти до навчання</span>
                  <IconArrowRight className="size-4" />
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Прізвище та ім&apos;я учня
                  </label>
                  <Input
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Наприклад: Іваненко Марія"
                    className="h-11 text-xs sm:text-sm rounded-xl"
                    autoFocus
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Клас</label>
                    <select
                      value={regGrade}
                      onChange={(e) => setRegGrade(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-input bg-card text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="10-А">10-А клас</option>
                      <option value="10-Б">10-Б клас</option>
                      <option value="11-А">11-А клас</option>
                      <option value="11-Б">11-Б клас</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Код/пароль</label>
                    <Input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="Необов'язково"
                      className="h-11 text-xs sm:text-sm rounded-xl"
                    />
                  </div>
                </div>

                {/* Automatic Research Group Allocation Note */}
                <div className="rounded-xl border border-border/80 bg-muted/40 p-3 space-y-1 text-xs">
                  <div className="flex items-center justify-between font-semibold text-foreground">
                    <span className="flex items-center gap-1.5">
                      <IconFlask className="size-3.5 text-primary" />
                      <span>Автоматичний розподіл груп</span>
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">A/B експеримент</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    Групу (експериментальну або контрольну) буде призначено автоматично для забезпечення наукової точності дослідження МАН.
                  </p>
                </div>

                {regError && (
                  <p className="text-xs text-destructive font-medium">{regError}</p>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 rounded-xl text-xs sm:text-sm font-semibold gap-2 shadow-2xs"
                >
                  <span>Зареєструватися та почати</span>
                  <IconArrowRight className="size-4" />
                </Button>
              </form>
            )}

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
