"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { IconArrowLeft } from "@tabler/icons-react"
import { useUser } from "@/context/UserContext"
import { StudentGroupGuide } from "@/components/ui/StudentGroupGuide"
import { CourseHeaderCard } from "@/components/courses/CourseHeaderCard"
import { CourseStagesGrid } from "@/components/courses/CourseStagesGrid"

export function CoursesScreen() {
  const router = useRouter()
  const {
    hasPreTest,
    preTestScore,
    hasPostTest,
    postTestScore,
    delta,
    conspectusRead,
    isPostTestUnlocked,
    practiceCount,
    practiceRequired,
    userGroup,
    userStreak,
    userXP,
    setCurrentStage,
  } = useUser()
  const isExperimental = userGroup === "experimental"

  const handleStartPreTest = () => {
    setCurrentStage("pre_test")
    router.push("/study")
  }

  const handleStartPostTest = () => {
    setCurrentStage("post_test")
    router.push("/study?tab=post_test")
  }

  const handleOpenConspectus = () => {
    router.push("/study?tab=conspectus")
  }

  const handleOpenPractice = () => {
    router.push("/study?tab=tests")
  }

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <IconArrowLeft className="size-4" />
          <span>На головну</span>
        </Link>
      </div>

      <CourseHeaderCard
        isExperimental={isExperimental}
        hasPreTest={hasPreTest}
      />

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

      <CourseStagesGrid
        hasPreTest={hasPreTest}
        preTestScore={preTestScore}
        conspectusRead={conspectusRead}
        isPostTestUnlocked={isPostTestUnlocked}
        hasPostTest={hasPostTest}
        postTestScore={postTestScore}
        delta={delta}
        practiceCount={practiceCount}
        practiceRequired={practiceRequired}
        isExperimental={isExperimental}
        onStartPreTest={handleStartPreTest}
        onStartPostTest={handleStartPostTest}
        onOpenConspectus={handleOpenConspectus}
        onOpenPractice={handleOpenPractice}
      />
    </div>
  )
}
