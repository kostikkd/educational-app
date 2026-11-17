"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/context/UserContext"
import { IconLoader2, IconShieldCheck, IconAlertCircle } from "@tabler/icons-react"
import Link from "next/link"

export default function SupervisorAuthPage() {
  const router = useRouter()
  const { login, isAuthenticated, role } = useUser()
  const [status, setStatus] = React.useState<"authenticating" | "success" | "error">("authenticating")

  React.useEffect(() => {
    // Perform supervisor sign-in with full administrator privileges
    try {
      login({
        id: "supervisor-man-01",
        name: "Науковий керівник",
        code: "SUPERVISOR",
        grade: "Науковий керівник",
        group: "experimental",
        role: "admin",
      })
      setStatus("success")
      const timer = setTimeout(() => {
        router.replace("/admin")
      }, 700)
      return () => clearTimeout(timer)
    } catch {
      setStatus("error")
    }
  }, [login, router])

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-12 min-h-[70vh] text-center max-w-md mx-auto space-y-4 animate-in fade-in duration-300">
      {status === "authenticating" && (
        <>
          <div className="size-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center shadow-xs">
            <IconLoader2 className="size-8 animate-spin" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground">
              Авторизація керівника...
            </h1>
            <p className="text-xs text-muted-foreground">
              Встановлення сесії доступу до аналітики та бази дослідження
            </p>
          </div>
        </>
      )}

      {status === "success" && (
        <>
          <div className="size-16 rounded-3xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-xs">
            <IconShieldCheck className="size-8 stroke-[2.5]" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-bold text-foreground">
              Доступ надано!
            </h1>
            <p className="text-xs text-muted-foreground">
              Перенаправлення до панелі аналітики...
            </p>
          </div>
        </>
      )}

      {status === "error" && (
        <>
          <div className="size-16 rounded-3xl bg-destructive/10 text-destructive flex items-center justify-center shadow-xs">
            <IconAlertCircle className="size-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-foreground">
              Помилка авторизації
            </h1>
            <p className="text-xs text-muted-foreground">
              Не вдалося ініціалізувати сесію. Спробуйте увійти знову.
            </p>
          </div>
          <Link
            href="/login"
            className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            До форми входу
          </Link>
        </>
      )}
    </div>
  )
}
