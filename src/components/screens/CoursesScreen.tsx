"use client"

import * as React from "react"
import {
  IconBook,
  IconArrowRight,
  IconCheck,
  IconClock,
  IconFlask,
  IconCircleDot,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SINGLE_COURSE, type StudyStage, type UserGroup } from "@/data/mockData"

interface CoursesScreenProps {
  currentStage: StudyStage
  userGroup: UserGroup
  onJoinCourse: () => void
}

export function CoursesScreen({
  currentStage,
  userGroup,
  onJoinCourse,
}: CoursesScreenProps) {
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
        <p className="text-xs sm:text-sm text-muted-foreground">
          Оберіть курс для проходження дослідницької програми.
        </p>
      </div>

      {/* SINGLE Course Card - exactly one as requested */}
      <Card className="border-border shadow-xs overflow-hidden transition-all hover:border-primary/40">
        <div className="p-6 sm:p-8 border-b border-border bg-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-xs font-semibold">
                {SINGLE_COURSE.subject}
              </Badge>
              <Badge variant="subtle" className="text-xs font-mono">
                {SINGLE_COURSE.targetGrade}
              </Badge>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
              <IconClock className="size-3.5" />
              <span>Орієнтовний час: {SINGLE_COURSE.estimatedTime}</span>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {SINGLE_COURSE.title}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {SINGLE_COURSE.description}
            </p>
          </div>
        </div>

        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Research Course Stages Checklist */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Обов&apos;язкові етапи проходження:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Step 1: Pre-test */}
              <div className="p-3.5 rounded-xl border border-border/80 bg-muted/20 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-muted-foreground">Етап 1</span>
                  {currentStage === "study" || currentStage === "post_test" || isCompleted ? (
                    <IconCheck className="size-4 text-emerald-500" />
                  ) : currentStage === "pre_test" ? (
                    <span className="size-2 rounded-full bg-primary animate-pulse" />
                  ) : null}
                </div>
                <p className="text-xs font-semibold text-foreground">
                  Вхідне тестування
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Оцінка початкового рівня знань (pre-test)
                </p>
              </div>

              {/* Step 2: Study */}
              <div className="p-3.5 rounded-xl border border-border/80 bg-muted/20 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-muted-foreground">Етап 2</span>
                  {currentStage === "post_test" || isCompleted ? (
                    <IconCheck className="size-4 text-emerald-500" />
                  ) : currentStage === "study" ? (
                    <span className="size-2 rounded-full bg-primary animate-pulse" />
                  ) : null}
                </div>
                <p className="text-xs font-semibold text-foreground">
                  Навчальний блок
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {userGroup === "experimental"
                    ? "Інтерактивний матеріал із гейміфікацією"
                    : "Тематичний матеріал у стандартному режимі"}
                </p>
              </div>

              {/* Step 3: Post-test */}
              <div className="p-3.5 rounded-xl border border-border/80 bg-muted/20 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-muted-foreground">Етап 3</span>
                  {isCompleted ? (
                    <IconCheck className="size-4 text-emerald-500" />
                  ) : currentStage === "post_test" ? (
                    <span className="size-2 rounded-full bg-primary animate-pulse" />
                  ) : null}
                </div>
                <p className="text-xs font-semibold text-foreground">
                  Вихідне тестування
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Фіксація результатів навчання (post-test)
                </p>
              </div>
            </div>
          </div>

          {/* Action button */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border">
            <div className="text-xs text-muted-foreground">
              {!isStarted && "Після приєднання ви одразу перейдете до вхідного тестування."}
              {currentStage === "pre_test" && "Ви перебуваєте на етапі вхідного тестування."}
              {currentStage === "study" && "Ви перебуваєте на етапі вивчення матеріалу."}
              {currentStage === "post_test" && "Ви перебуваєте на етапі вихідного тестування."}
              {isCompleted && "Курс успішно пройдено! Результати збережено для дослідження."}
            </div>

            <Button
              onClick={onJoinCourse}
              disabled={isCompleted}
              className="w-full sm:w-auto rounded-xl px-6 h-11 text-xs sm:text-sm font-semibold gap-2 shadow-2xs"
            >
              <span>{isCompleted ? "Курс завершено" : isStarted ? "Продовжити курс" : "Приєднатися"}</span>
              <IconArrowRight className="size-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
