"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/context/UserContext"
import { LeaderboardScreen } from "@/components/screens/LeaderboardScreen"
import { IconLoader2 } from "@tabler/icons-react"

export default function LeaderboardPage() {
  const router = useRouter()
  const { isAuthenticated, isLoadingAuth } = useUser()

  React.useEffect(() => {
    if (!isLoadingAuth && !isAuthenticated) {
      router.replace("/register")
    }
  }, [isLoadingAuth, isAuthenticated, router])

  if (isLoadingAuth || !isAuthenticated) {
    return (
      <div className="flex flex-1 items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3">
          <IconLoader2 className="size-8 animate-spin text-primary" />
          <p className="text-xs text-muted-foreground">Перевірка автентифікації...</p>
        </div>
      </div>
    )
  }

  return <LeaderboardScreen />
}
