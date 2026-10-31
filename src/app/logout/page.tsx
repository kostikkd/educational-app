"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { IconLogout, IconArrowLeft, IconCheck } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useUser } from "@/context/UserContext"

export default function LogoutPage() {
  const router = useRouter()
  const { isAuthenticated, userName, userCode, logout } = useUser()
  const [isLoggedOut, setIsLoggedOut] = React.useState(false)

  const handleConfirmLogout = async () => {
    await logout()
    setIsLoggedOut(true)
  }

  if (!isAuthenticated || isLoggedOut) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 text-center max-w-md mx-auto space-y-6 animate-in fade-in duration-200">
        <div className="size-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center shadow-xs">
          <IconCheck className="size-8 stroke-[2.5]" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Ви успішно вийшли з акаунта
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Ваші результати та прогрес збережено. Ви можете повернутися будь-коли.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 w-full justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:bg-primary/90 transition-colors shadow-xs"
          >
            Увійти знову
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-border bg-card text-foreground font-semibold text-xs sm:text-sm hover:bg-muted transition-colors"
          >
            На головну
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 text-center max-w-md mx-auto space-y-6 animate-in fade-in duration-200">
      <Card className="w-full border-border shadow-xs overflow-hidden">
        <CardContent className="p-6 sm:p-8 space-y-5 text-center">
          <div className="size-16 rounded-3xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto shadow-xs">
            <IconLogout className="size-8" />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Вийти з акаунта?
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Ви ввійшли як <strong className="text-foreground">{userName}</strong> ({userCode || "SQ-101"}).
              Бажаєте завершити сесію на цьому пристрої?
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 w-full justify-center">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full border border-border bg-card text-foreground font-semibold text-xs sm:text-sm hover:bg-muted transition-colors order-2 sm:order-1"
            >
              <IconArrowLeft className="size-4" />
              <span>Скасувати</span>
            </button>
            <Button
              variant="destructive"
              onClick={handleConfirmLogout}
              className="h-11 px-6 rounded-full font-semibold text-xs sm:text-sm gap-2 shadow-xs order-1 sm:order-2"
            >
              <IconLogout className="size-4" />
              <span>Підтвердити вихід</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
