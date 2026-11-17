"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconArrowRight,
  IconLoader2,
  IconUser,
  IconKey,
  IconMail,
  IconShieldLock,
  IconBook,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Logo } from "@/components/ui/logo"
import { useUser, type UserGroup, type AuthUserData } from "@/context/UserContext"
import { signUp } from "@/lib/auth-client"
import { InformedConsentModal } from "@/components/ui/InformedConsentModal"

export function RegisterScreen() {
  const { login: handleLogin } = useUser()

  const [regName, setRegName] = React.useState("")
  const [regEmail, setRegEmail] = React.useState("")
  const [regGrade, setRegGrade] = React.useState("11-А")
  const [regPassword, setRegPassword] = React.useState("")
  const [hasAgreedConsent, setHasAgreedConsent] = React.useState(false)
  const [allowEmailNotifications, setAllowEmailNotifications] = React.useState(true)
  const [isConsentModalOpen, setIsConsentModalOpen] = React.useState(false)
  const [regError, setRegError] = React.useState<string | null>(null)
  const [isRegistering, setIsRegistering] = React.useState(false)

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedName = regName.trim()
    const trimmedEmail = regEmail.trim()
    const trimmedPassword = regPassword.trim()

    if (!trimmedName || !trimmedEmail || !trimmedPassword) {
      setRegError("Будь ласка, заповніть усі обов'язкові поля")
      return
    }

    if (trimmedPassword.length < 6) {
      setRegError("Пароль має містити щонайменше 6 символів")
      return
    }

    if (!hasAgreedConsent) {
      setRegError("Будь ласка, підтвердьте інформовану згоду учасника наукового дослідження")
      return
    }

    setRegError(null)
    setIsRegistering(true)

    let autoGroup: UserGroup = "experimental"
    try {
      const res = await fetch("/api/auth/get-next-group")
      const json = await res.json()
      if (json.ok && json.nextGroup) {
        autoGroup = json.nextGroup
      }
    } catch {
      try {
        const storedLastGroup = localStorage.getItem("gamelearning_last_assigned_group")
        autoGroup = storedLastGroup === "experimental" ? "control" : "experimental"
      } catch {
        autoGroup = "experimental"
      }
    }

    try {
      localStorage.setItem("gamelearning_last_assigned_group", autoGroup)
    } catch {}

    const studentCode = `SQ-${Math.floor(100 + Math.random() * 900)}`

    try {
      const { data, error } = await signUp.email({
        email: trimmedEmail,
        password: trimmedPassword,
        name: trimmedName,
        role: "student",
        grade: regGrade,
        group: autoGroup,
        code: studentCode,
        emailNotification: allowEmailNotifications,
      } as unknown as { email: string; password: string; name: string })

      if (error) {
        setRegError(error.message || "Помилка реєстрації")
        setIsRegistering(false)
        return
      }

      const finalUser = data?.user as unknown as { id?: string; group?: UserGroup }
      const finalGroup: UserGroup = finalUser?.group || autoGroup

      handleLogin({
        id: finalUser?.id || `usr-${Date.now().toString().slice(-4)}`,
        name: trimmedName,
        code: studentCode,
        grade: regGrade,
        group: finalGroup,
        role: "student",
        hasPreTest: false,
        preTestScore: null,
      })
    } catch {
      handleLogin({
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: trimmedName,
        code: studentCode,
        grade: regGrade,
        group: autoGroup,
        role: "student",
        hasPreTest: false,
        preTestScore: null,
      })
    } finally {
      setIsRegistering(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-3.5 sm:p-6 md:p-10 animate-in fade-in duration-300">
      <div className="w-full max-w-md space-y-6">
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
            Реєстрація учня
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
            Створіть свій профіль для проходження навчального курсу та участі в дослідженні
          </p>
        </div>

        <Card className="border-border shadow-xs overflow-hidden">
          <CardContent className="p-5 sm:p-6 space-y-4">
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Прізвище та ім&apos;я учня <span className="text-destructive">*</span>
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

              <div className="rounded-xl border border-border/80 bg-muted/40 p-3 space-y-1 text-xs">
                <div className="flex items-center justify-between font-semibold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <IconBook className="size-3.5 text-primary" />
                    <span>Розподіл формату навчання</span>
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono">Автоматично</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Формат підготовки (інтерактивний або стандартний) буде призначено автоматично при реєстрації.
                </p>
              </div>

              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-3.5 space-y-2 text-xs">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={hasAgreedConsent}
                    onChange={(e) => setHasAgreedConsent(e.target.checked)}
                    className="mt-0.5 size-4 rounded border-input text-primary focus:ring-primary cursor-pointer accent-primary shrink-0"
                  />
                  <div className="space-y-1 text-[11px] sm:text-xs leading-snug">
                    <span className="font-semibold text-foreground block">
                      Інформована згода учасника дослідження <span className="text-destructive">*</span>
                    </span>
                    <span className="text-muted-foreground block">
                      Я погоджуюся на анонімну обробку результатів мого навчання виключно в межах наукової роботи. Мої персональні дані залишаються конфіденційними.
                    </span>
                  </div>
                </label>
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setIsConsentModalOpen(true)}
                    className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline font-medium cursor-pointer"
                  >
                    <IconShieldLock className="size-3.5" />
                    <span>Читати повні умови згоди</span>
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-3.5 text-xs">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={allowEmailNotifications}
                    onChange={(e) => setAllowEmailNotifications(e.target.checked)}
                    className="mt-0.5 size-4 rounded border-input text-primary focus:ring-primary cursor-pointer accent-primary shrink-0"
                  />
                  <div className="space-y-0.5 text-[11px] sm:text-xs leading-snug">
                    <span className="font-semibold text-foreground block">
                      Отримувати нагадування на пошту (необов&apos;язково)
                    </span>
                    <span className="text-muted-foreground block">
                      Надсилати мотиваційне нагадування о 18:00, якщо сьогодні ще не заходив на сайт, щоб зберегти свій щоденний стрік.
                    </span>
                  </div>
                </label>
              </div>

              {regError && (
                <p className="text-xs text-destructive font-medium">{regError}</p>
              )}

              <Button
                type="submit"
                disabled={isRegistering}
                className="w-full h-11 rounded-xl text-xs sm:text-sm font-semibold gap-2 shadow-2xs cursor-pointer"
              >
                {isRegistering ? (
                  <>
                    <IconLoader2 className="size-4 animate-spin" />
                    <span>Реєстрація...</span>
                  </>
                ) : (
                  <>
                    <span>Зареєструватися та почати</span>
                    <IconArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="pt-2 text-center text-xs text-muted-foreground">
              Вже маєте акаунт?{" "}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Увійти
              </Link>
            </div>
          </CardContent>
        </Card>

        <InformedConsentModal
          isOpen={isConsentModalOpen}
          onClose={() => setIsConsentModalOpen(false)}
        />
      </div>
    </div>
  )
}
