"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { TopHeader } from "./TopHeader"
import { LeftSidebar } from "./LeftSidebar"
import { BottomNav } from "./BottomNav"
import { useUser } from "@/context/UserContext"
import { BadgeUnlockModal } from "@/components/ui/BadgeUnlockModal"
import { IconCheck } from "@tabler/icons-react"

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { isAuthenticated, toastMessage, unlockedBadgeModal, closeBadgeModal } = useUser()
  const isLandingPage = pathname === "/"
  const isAuthPage = pathname === "/login" || pathname === "/register" || pathname === "/logout"
  const knownValidPaths = [
    "/",
    "/login",
    "/register",
    "/logout",
    "/courses",
    "/study",
    "/leaderboard",
    "/profile",
    "/admin",
  ]
  const isExplicitErrorPage = pathname === "/404" || pathname === "/403" || pathname === "/500"
  const isUnknownPath = !knownValidPaths.includes(pathname)
  const isErrorPage = isExplicitErrorPage || isUnknownPath

  const isUserLoggedIn = isAuthenticated && !isAuthPage && !isLandingPage && !isErrorPage

  if (isLandingPage) {
    return <main className="min-h-screen bg-background text-foreground">{children}</main>
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground selection:bg-foreground/10 font-sans transition-colors overflow-hidden">
      {/* Top Navigation Header */}
      <TopHeader />

      {/* Main Container: Sidebar + Page Canvas */}
      <div className="flex-1 flex min-h-0 w-full overflow-hidden">
        {/* Desktop Sidebar */}
        {isUserLoggedIn && <LeftSidebar />}

        {/* Dynamic Route Canvas */}
        <main
          className={`flex-1 flex flex-col min-w-0 bg-background overflow-y-auto ${
            isUserLoggedIn ? "pb-24 md:pb-8" : "pb-8"
          }`}
        >
          {children}
        </main>
      </div>

      {/* Mobile Bottom Bar */}
      {isUserLoggedIn && <BottomNav />}

      {/* Global Badge Unlock Celebration Modal */}
      <BadgeUnlockModal
        badge={unlockedBadgeModal}
        onClose={closeBadgeModal}
      />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-lg text-xs font-medium text-foreground animate-in slide-in-from-bottom-3 duration-200">
          <div className="flex size-5 items-center justify-center rounded-full bg-foreground text-background shrink-0">
            <IconCheck className="size-3 stroke-[3]" />
          </div>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  )
}
