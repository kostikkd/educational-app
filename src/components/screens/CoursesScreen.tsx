"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  IconBook,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFlask,
  IconCircleDot,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SINGLE_COURSE, type StudyStage, type UserGroup } from "@/data/mockData"
import { useUser } from "@/context/UserContext"

interface CoursesScreenProps {
  currentStage?: StudyStage
  userGroup?: UserGroup
  onJoinCourse?: () => void
}

export function CoursesScreen({
  currentStage: propStage,
  userGroup: propGroup,
  onJoinCourse: propJoin,
}: CoursesScreenProps) {
  const router = useRouter()
  const { currentStage: ctxStage, userGroup: ctxGroup, setCurrentStage } = useUser()

  const currentStage = propStage ?? ctxStage
  const userGroup = propGroup ?? ctxGroup

  const handleJoin = () => {
    if (propJoin) {
      propJoin()
    } else {
      setCurrentStage("pre_test")
      router.push("/study")
    }
  }

  const isStarted = currentStage !== "courses"
  const isCompleted = currentStage === "completed"

  return (
    <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <Badge variant="subtle" className="text-xs font-mono py-0.5 gap-1.5">
            <IconFlask className="size-3.5 text-primary" />
            <span>Дослідницький модуль МАН</span>
          </Badge>
          <span className="text-xs text-muted-foreground">
            Група:{" "}
            <strong className="text-foreground">
              {userGroup === "experimental" ? "Експериментальна" : "Контрольна"}
            </strong>
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Навчальні курси
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
          Єдиний академічний курс у рамках наукового дослідження МАН України для порівняння
          ефективності традиційного та гейміфікованого способів засвоєння знань.
        </p>
      </div>

      {/* Course Card */}
      <Card className="overflow-hidden border-border/80 shadow-md">
        <div className="p-6 space-y-6">
          {/* Top Banner */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border/80">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold font-mono px-2 py-0.5 rounded-md bg-primary/10 text-primary">
                  {SINGLE_COURSE.id}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  {SINGLE_COURSE.subject} • {SINGLE_COURSE.targetGrade}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                {SINGLE_COURSE.title}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {SINGLE_COURSE.description}
              </p>
            </div>

            <div className="shrink-0 flex sm:flex-col items-center sm:items-end justify-between gap-1 border-t sm:border-t-0 pt-3 sm:pt-0 border-border/60">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <IconClock className="size-4 text-muted-foreground" />
                <span>{SINGLE_COURSE.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-foreground">
                <IconBook className="size-4 text-primary" />
                <span>3 етапи дослідження</span>
              </div>
            </div>
          </div>

          {/* Research Stages Flow Checklist */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Послідовний план дослідження (обов&apos;язковий порядок):
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Step 1: Pre-test */}
              <div
                className={`p-3.5 rounded-xl border transition-all ${
                  currentStage === "pre_test"
                    ? "bg-primary/5 border-primary/40 ring-1 ring-primary/20"
                    : currentStage !== "courses"
                    ? "bg-emerald-500/5 border-emerald-500/30"
                    : "bg-muted/30 border-border/60"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Етап 1
                  </span>
                  {currentStage !== "courses" && currentStage !== "pre_test" ? (
                    <IconCheck className="size-4 text-emerald-500 stroke-[3]" />
                  ) : (
                    <IconCircleDot
                      className={`size-4 ${
                        currentStage === "pre_test" ? "text-primary animate-pulse" : "text-muted-foreground"
                      }`}
                    />
                  )}
                </div>
                <p className="text-xs font-bold text-foreground">1. Вхідне тестування</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Оцінка початкового рівня знань (нейтральний UI).
                </p>
              </div>

              {/* Step 2: Study */}
              <div
                className={`p-3.5 rounded-xl border transition-all ${
                  currentStage === "study"
                    ? "bg-primary/5 border-primary/40 ring-1 ring-primary/20"
                    : currentStage === "post_test" || currentStage === "completed"
                    ? "bg-emerald-500/5 border-emerald-500/30"
                    : "bg-muted/30 border-border/60"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Етап 2
                  </span>
                  {currentStage === "post_test" || currentStage === "completed" ? (
                    <IconCheck className="size-4 text-emerald-500 stroke-[3]" />
                  ) : (
                    <IconCircleDot
                      className={`size-4 ${
                        currentStage === "study" ? "text-primary animate-pulse" : "text-muted-foreground"
                      }`}
                    />
                  )}
                </div>
                <p className="text-xs font-bold text-foreground">2. Навчальний модуль</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {userGroup === "experimental"
                    ? "Гейміфікований режим з XP та візуальним фідбеком."
                    : "Контрольний послідовний режим перегляду."}
                </p>
              </div>

              {/* Step 3: Post-test */}
              <div
                className={`p-3.5 rounded-xl border transition-all ${
                  currentStage === "post_test"
                    ? "bg-primary/5 border-primary/40 ring-1 ring-primary/20"
                    : currentStage === "completed"
                    ? "bg-emerald-500/5 border-emerald-500/30"
                    : "bg-muted/30 border-border/60"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Етап 3
                  </span>
                  {currentStage === "completed" ? (
                    <IconCheck className="size-4 text-emerald-500 stroke-[3]" />
                  ) : (
                    <IconCircleDot
                      className={`size-4 ${
                        currentStage === "post_test" ? "text-primary animate-pulse" : "text-muted-foreground"
                      }`}
                    />
                  )}
                </div>
                <p className="text-xs font-bold text-foreground">3. Вихідне тестування</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Підсумковий зріз результатів засвоєння теми.
                </p>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/80">
            <div className="text-xs text-muted-foreground text-center sm:text-left">
              {isCompleted ? (
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <IconCheck className="size-4 stroke-[3]" />
                  Дослідження успішно пройдено! Всі результати збережені.
                </span>
              ) : isStarted ? (
                <span>
                  Поточний статус:{" "}
                  <strong className="text-foreground">
                    {currentStage === "pre_test"
                      ? "Вхідне тестування"
                      : currentStage === "study"
                      ? "Навчання"
                      : "Вихідне тестування"}
                  </strong>
                </span>
              ) : (
                <span>Натисніть кнопку, щоб розпочати вхідний тест</span>
              )}
            </div>

            <Button
              onClick={handleJoin}
              size="lg"
              className="w-full sm:w-auto font-bold gap-2 shadow-sm shrink-0"
              disabled={isCompleted}
            >
              <span>
                {isCompleted
                  ? "Дослідження завершено"
                  : isStarted
                  ? "Продовжити навчання"
                  : "Приєднатися до курсу"}
              </span>
              {!isCompleted && <IconArrowRight className="size-4" />}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
