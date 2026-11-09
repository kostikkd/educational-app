"use client"

import * as React from "react"
import Image from "next/image"
import {
  IconAward,
  IconLock,
  IconCheck,
  IconSparkles,
  IconInfoCircle,
} from "@tabler/icons-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/context/UserContext"
import { BADGES_CATALOG, type BadgeDefinition } from "@/data/badges"
import { evaluateStudentBadges, type EvaluatedBadge } from "@/lib/badgeService"

export function BadgesSection() {
  const {
    userGroup,
    hasPreTest,
    preTestScore,
    hasPostTest,
    postTestScore,
    practiceCount,
    userStreak,
    bestStreak,
  } = useUser()

  const isExperimental = userGroup === "experimental"

  const evaluated = React.useMemo(() => {
    return evaluateStudentBadges({
      group: userGroup,
      hasPreTest,
      preTestScore,
      hasPostTest,
      postTestScore,
      practiceCount,
      currentStreak: userStreak,
      bestStreak,
    })
  }, [
    userGroup,
    hasPreTest,
    preTestScore,
    hasPostTest,
    postTestScore,
    practiceCount,
    userStreak,
    bestStreak,
  ])

  return (
    <div className="space-y-6">
      {/* Top Banner / Summary */}
      <div className="rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-5 sm:p-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-background text-primary border-primary/30 text-xs gap-1.5 py-0.5">
                <IconAward className="size-3.5" />
                <span>Ігрові досягнення</span>
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {isExperimental ? "Експериментальна група" : "Контрольна група"}
              </Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
              Досягнення та бейджі
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {isExperimental
                ? "Виконуйте завдання, підтримуйте стрік та завершуйте тести, щоб розблокувати всі 8 унікальних бейджів дослідження."
                : "Відповідно до наукового протоколу, система гейміфікованих бейджів доступна для учасників експериментальної групи. Контрольна група навчається в нейтральному академічному форматі."}
            </p>
          </div>

          {isExperimental && (
            <div className="p-3.5 sm:p-4 rounded-2xl bg-card border border-border flex items-center gap-4 shrink-0 shadow-2xs">
              <div className="size-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <IconAward className="size-6 stroke-[2.2]" />
              </div>
              <div>
                <span className="text-[10px] text-muted-foreground uppercase font-bold block">Розблоковано</span>
                <span className="text-xl font-extrabold text-foreground font-mono">
                  {evaluated.unlockedCount} / {evaluated.totalCount}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {evaluated.badges.map((b) => {
          const isUnlocked = b.isUnlocked && isExperimental

          return (
            <Card
              key={b.id}
              className={`relative overflow-hidden transition-all duration-200 border-2 flex flex-col justify-between ${
                isUnlocked
                  ? "border-emerald-500/40 bg-card shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  : "border-border/60 bg-muted/30 opacity-75 grayscale-[35%]"
              }`}
            >
              <CardContent className="p-5 flex flex-col items-center text-center space-y-3.5">
                {/* Status Badge */}
                <div className="w-full flex items-center justify-between text-[11px]">
                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <IconCheck className="size-3 stroke-[3]" />
                      Отримано
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full border border-border">
                      <IconLock className="size-3" />
                      Закрито
                    </span>
                  )}

                  <span className="text-[10px] uppercase font-mono text-muted-foreground">
                    {b.category === "test"
                      ? "Тест"
                      : b.category === "streak"
                      ? "Стрік"
                      : b.category === "practice"
                      ? "Практика"
                      : "Фінал"}
                  </span>
                </div>

                {/* Badge Image */}
                <div className="relative size-28 sm:size-32 transition-transform duration-200 group-hover:scale-105">
                  <Image
                    src={b.image}
                    alt={b.title}
                    fill
                    sizes="(max-width: 640px) 112px, 128px"
                    className={`object-contain drop-shadow-md transition-all ${
                      !isUnlocked ? "filter grayscale brightness-75 contrast-90 opacity-70" : ""
                    }`}
                  />
                  {!isUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="size-8 rounded-full bg-background/80 backdrop-blur-xs border border-border flex items-center justify-center text-muted-foreground shadow-sm">
                        <IconLock className="size-4" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Title & Description */}
                <div className="space-y-1 w-full">
                  <h3 className="font-extrabold text-foreground text-sm sm:text-base leading-snug">
                    {b.title}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {b.description}
                  </p>
                </div>

                {/* How to earn instructions box */}
                <div className="w-full pt-2 border-t border-border/80 text-left space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider block flex items-center gap-1">
                    <IconInfoCircle className="size-3 text-primary shrink-0" />
                    <span>Як отримати:</span>
                  </span>
                  <p className="text-[11px] text-foreground font-medium leading-normal">
                    {b.howToEarn}
                  </p>

                  {/* Progress indicator for experimental */}
                  {isExperimental && (
                    <div className="pt-1.5 space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono">
                        <span>{b.progressText}</span>
                        <span>{b.progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isUnlocked ? "bg-emerald-500" : "bg-primary/50"
                          }`}
                          style={{ width: `${b.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
