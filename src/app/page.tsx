"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/context/UserContext"

export default function Home() {
  const router = useRouter()
  const { isAuthenticated } = useUser()

  React.useEffect(() => {
    if (isAuthenticated) {
      router.replace("/courses")
    } else {
      router.replace("/login")
    }
  }, [isAuthenticated, router])

  return (
    <div className="flex flex-1 items-center justify-center min-h-[60vh]">
      <div className="flex items-center gap-3 text-muted-foreground text-sm font-medium animate-pulse">
        <div className="size-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
        <span>Завантаження дослідження...</span>
      </div>
    </div>
  )
}
