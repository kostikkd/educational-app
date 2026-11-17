"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useUser } from "@/context/UserContext"
import { PrePostTestScreen } from "@/components/screens/PrePostTestScreen"
import { ConspectusView } from "@/components/screens/ConspectusView"
import { PracticeTestBank } from "@/components/screens/PracticeTestBank"
import { Badge } from "@/components/ui/badge"
import { StudentGroupGuide } from "@/components/ui/StudentGroupGuide"
import {
  IconCheck,
  IconSparkles,
  IconFileText,
  IconLock,
  IconLoader2,
  IconArrowLeft,
  IconBook,
} from "@tabler/icons-react"

function StudyContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const {
    isAuthenticated,
    isLoadingAuth,
    hasPreTest,
    preTestScore,
    userGroup,
    isPostTestUnlocked,
    hasPostTest,
    conspectusRead,
    practiceCount,
    practiceRequired,
    userStreak,
    userXP,
  } = useUser()
  const isExperimental = userGroup === "experimental"

  // Active tab when pre-test is passed: "conspectus" | "tests" | "post_test"
  const tabQuery = searchParams.get("tab")
  const initialTab =
    tabQuery === "tests" ? "tests" : tabQuery === "post_test" ? "post_test" : "conspectus"
  const [activeTab, setActiveTab] = React.useState<"conspectus" | "tests" | "post_test">(initialTab)

  React.useEffect(() => {
    const tabParam = searchParams.get("tab")
    if (tabParam === "tests") {
      setActiveTab("tests")
    } else if (tabParam === "post_test") {
      setActiveTab("post_test")
    } else if (tabParam === "conspectus") {
      setActiveTab("conspectus")
    }
  }, [searchParams])

  // Authentication check: redirect to /register if not logged in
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

  // 1. IF PRE-TEST NOT PASSED: ONLY PRE-TEST IS AVAILABLE!
  if (!hasPreTest) {
    return (
      <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-6 space-y-5 animate-in fade-in duration-200">
        {/* Onboarding Guide for New Student */}
        <StudentGroupGuide
          group={userGroup}
          hasPreTest={hasPreTest}
          conspectusRead={conspectusRead}
          isPostTestUnlocked={isPostTestUnlocked}
          hasPostTest={hasPostTest}
          practiceCount={practiceCount}
          practiceRequired={practiceRequired}
          currentStreak={userStreak}
          userXP={userXP}
        />

        {/* Notice for new registered student */}
        <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
              <IconBook className="size-4" />
              <span>Обов&apos;язковий вхідний контроль знань (Етап 1)</span>
            </span>
            <p className="text-xs text-muted-foreground">
              Після завершення вхідного тесту вам відкриється доступ до конспекту теми та бази тренувальних завдань.
            </p>
          </div>
          <Badge variant="outline" className="bg-background text-primary border-primary/30 shrink-0 text-[11px] self-start sm:self-auto">
            10 питань • 10–15 хв
          </Badge>
        </div>

        {/* Pre-test interface */}
        <PrePostTestScreen type="pre_test" />
      </div>
    )
  }

  // 2. IF PRE-TEST PASSED: CONSPECTUS & TEST BANK UNLOCKED!
  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Onboarding Guide for Post-Pre-Test Stages */}
      <StudentGroupGuide
        group={userGroup}
        hasPreTest={hasPreTest}
        conspectusRead={conspectusRead}
        isPostTestUnlocked={isPostTestUnlocked}
        hasPostTest={hasPostTest}
        practiceCount={practiceCount}
        practiceRequired={practiceRequired}
        currentStreak={userStreak}
        userXP={userXP}
      />

      {/* Top Navigation Bar with Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors mr-2 font-medium"
            >
              <IconArrowLeft className="size-3.5" />
              <span>До курсу</span>
            </Link>
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 text-[10px] gap-1">
              <IconCheck className="size-3" />
              <span>Pre-test: {preTestScore}%</span>
            </Badge>
            <Badge variant="outline" className="text-[10px]">
              {isExperimental ? "Експериментальна група" : "Контрольна група"}
            </Badge>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight mt-1">
            Навчальний модуль: Українська революція
          </h1>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/80 border border-border text-xs self-start sm:self-auto">
          {/* Tab 1: Conspectus (Open to all who passed pre-test) */}
          <button
            type="button"
            onClick={() => setActiveTab("conspectus")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-semibold transition-all ${
              activeTab === "conspectus"
                ? "bg-card text-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <IconFileText className="size-4 text-primary" />
            <span>Конспект теми</span>
          </button>

          {/* Tab 2: Test Practice Bank */}
          <button
            type="button"
            onClick={() => setActiveTab("tests")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-semibold transition-all ${
              activeTab === "tests"
                ? "bg-card text-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <IconSparkles className="size-4 text-primary" />
            <span>База тестів</span>
            {isExperimental && (
              <span className="text-[10px] font-mono px-1 rounded bg-primary/10 text-primary">60</span>
            )}
          </button>

          {/* Tab 3: Post-test */}
          <button
            type="button"
            onClick={() => setActiveTab("post_test")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-medium transition-all ${
              activeTab === "post_test"
                ? "bg-card text-foreground shadow-2xs font-bold"
                : isPostTestUnlocked
                  ? "text-primary hover:text-primary/90 font-semibold"
                  : "text-muted-foreground hover:text-foreground opacity-80"
            }`}
          >
            {hasPostTest ? (
              <IconCheck className="size-3.5 text-emerald-600 stroke-[3]" />
            ) : isPostTestUnlocked ? (
              <IconSparkles className="size-3.5 text-primary" />
            ) : (
              <IconLock className="size-3.5" />
            )}
            <span>Post-test</span>
            {isPostTestUnlocked && !hasPostTest && (
              <span className="size-2 rounded-full bg-primary animate-pulse" />
            )}
          </button>
        </div>
      </div>

      {/* TAB CONTENT */}
      {activeTab === "conspectus" && <ConspectusView />}
      {activeTab === "tests" && <PracticeTestBank />}
      {activeTab === "post_test" && <PrePostTestScreen type="post_test" />}
    </div>
  )
}

export default function StudyPage() {
  return (
    <React.Suspense
      fallback={
        <div className="flex flex-1 items-center justify-center min-h-[60vh]">
          <IconLoader2 className="size-8 animate-spin text-primary" />
        </div>
      }
    >
      <StudyContent />
    </React.Suspense>
  )
}
