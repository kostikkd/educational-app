"use client"

import * as React from "react"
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
import { signIn, signUp } from "@/lib/auth-client"

export type { AuthUserData }

interface LoginScreenProps {
  onLogin?: (user: AuthUserData) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const { login } = useUser()
  const handleLogin = onLogin || login
  const [activeTab, setActiveTab] = React.useState<"login" | "register">("login")

  // Login form state
  const [loginEmail, setLoginEmail] = React.useState("")
  const [loginPassword, setLoginPassword] = React.useState("")
  const [loginError, setLoginError] = React.useState<string | null>(null)
  const [isLoggingIn, setIsLoggingIn] = React.useState(false)

  // Registration form state
  const [regName, setRegName] = React.useState("")
  const [regEmail, setRegEmail] = React.useState("")
  const [regGrade, setRegGrade] = React.useState("11-А")
  const [regPassword, setRegPassword] = React.useState("")
  const [regError, setRegError] = React.useState<string | null>(null)
  const [isRegistering, setIsRegistering] = React.useState(false)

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
            grade: userMeta.grade || "10-А",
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
      grade: "10 клас",
      group: "experimental",
      role: "student",
    })
  }

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = regName.trim()
    const trimmedEmail = regEmail.trim()
    const trimmedPassword = regPassword.trim()

    if (!trimmedName) {
      setRegError("Вкажіть прізвище та ім'я учня")
      return
    }

    if (!trimmedEmail) {
      setRegError("Електронна пошта є обов'язковою для реєстрації")
      return
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(trimmedEmail)) {
      setRegError("Будь ласка, введіть коректну адресу електронної пошти")
      return
    }

    if (!trimmedPassword || trimmedPassword.length < 6) {
      setRegError("Пароль повинен містити щонайменше 6 символів")
      return
    }

    setRegError(null)
    
    // Balanced automatic A/B group allocation (Experimental vs Control)
    let autoGroup: UserGroup = "experimental"
    try {
      const storedLastGroup = localStorage.getItem("gamelearning_last_assigned_group")
      autoGroup = storedLastGroup === "experimental" ? "control" : "experimental"
      localStorage.setItem("gamelearning_last_assigned_group", autoGroup)
    } catch {
      autoGroup = Math.random() < 0.5 ? "experimental" : "control"
    }

    const studentCode = `SQ-${Math.floor(100 + Math.random() * 900)}`

    setIsRegistering(true)
    try {
      const { data, error } = await signUp.email({
        email: trimmedEmail,
        password: trimmedPassword,
        name: trimmedName,
        role: "student",
        grade: regGrade,
        group: autoGroup,
        code: studentCode,
      } as unknown as { email: string; password: string; name: string })

      if (error) {
        setRegError(error.message || "Помилка реєстрації")
        setIsRegistering(false)
        return
      }

      handleLogin({
        id: data?.user?.id || `usr-${Date.now().toString().slice(-4)}`,
        name: trimmedName,
        code: studentCode,
        grade: regGrade,
        group: autoGroup,
        role: "student",
      })
    } catch {
      // Fallback local sign in if network/db issue
      handleLogin({
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: trimmedName,
        code: studentCode,
        grade: regGrade,
        group: autoGroup,
        role: "student",
      })
    } finally {
      setIsRegistering(false)
    }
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
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Прізвище та ім&apos;я учня
                  </label>
                  <div className="relative">
                    <IconUser className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Наприклад: Іваненко Марія"
                      className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                      autoFocus
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">
                    Email <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <IconMail className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="student@example.com"
                      className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Клас <span className="text-destructive">*</span>
                    </label>
                    <select
                      value={regGrade}
                      onChange={(e) => setRegGrade(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-input bg-card text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring font-medium"
                    >
                      <option value="11-А">11-А клас</option>
                      <option value="11-Б">11-Б клас</option>
                      <option value="11-В">11-В клас</option>
                      <option value="11-Г">11-Г клас</option>
                      <option value="11-Д">11-Д клас</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">
                      Пароль <span className="text-destructive">*</span>
                    </label>
                    <div className="relative">
                      <IconKey className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        type="password"
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Мінімум 6 символів"
                        className="pl-9 h-11 text-xs sm:text-sm rounded-xl"
                      />
                    </div>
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
                  disabled={isRegistering}
                  className="w-full h-11 rounded-xl text-xs sm:text-sm font-semibold gap-2 shadow-2xs"
                >
                  {isRegistering ? (
                    <>
                      <IconLoader2 className="size-4 animate-spin" />
                      <span>Реєстрація в Better Auth...</span>
                    </>
                  ) : (
                    <>
                      <span>Зареєструватися та почати</span>
                      <IconArrowRight className="size-4" />
                    </>
                  )}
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
