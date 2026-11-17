"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconCheck,
  IconArrowRight,
  IconClock,
  IconSparkles,
  IconBook,
  IconTrophy,
  IconFlame,
  IconCalendar,
} from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/context/UserContext"
import { BadgesSection } from "@/components/screens/BadgesSection"
import { StudentGroupGuide } from "@/components/ui/StudentGroupGuide"

export function ProfileScreen() {
  const {
    userName,
    userCode,
    userGrade,
    userGroup,
    hasPreTest,
    preTestScore,
    conspectusRead,
    isPostTestUnlocked,
    hasPostTest,
    practiceCount,
    practiceRequired,
    userXP,
    userStreak,
    bestStreak,
    totalActiveDays,
    todayQuestionsCount,
    streakGoal,
    streakCompletedToday,
  } = useUser()
  const isExperimental = userGroup === "experimental"

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Привіт, {userName}!
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Код учня: <span className="font-mono font-bold text-foreground">{userCode}</span> • Клас: {userGrade}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 py-1 px-3 text-xs gap-1.5">
            <IconBook className="size-3.5" />
            <span>{isExperimental ? "Інтерактивний режим" : "Базовий режим"}</span>
          </Badge>
          {isExperimental && (
            <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500/20 py-1 px-3 text-xs gap-1.5 font-bold">
              <IconTrophy className="size-3.5" />
              <span>{userXP} XP</span>
            </Badge>
          )}
        </div>
      </div>

      {/* Group-specific instructions guide */}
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

      {/* Main Progress Showcase Card */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {/* Circular percentage */}
          <div className="flex items-center gap-5">
            <div className="relative size-20 sm:size-24 flex items-center justify-center shrink-0">
              <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  className="stroke-muted"
                  strokeWidth="8"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  className="stroke-primary"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 40}
                  strokeDashoffset={2 * Math.PI * 40 * (1 - (hasPreTest ? (preTestScore || 70) / 100 : 0))}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-extrabold text-lg sm:text-xl text-foreground">
                {hasPreTest ? `${preTestScore}%` : "0%"}
              </div>
            </div>

            <div className="space-y-2 min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-foreground truncate">
                  Українська революція 1917–1921 рр.
                </h2>
                {hasPreTest ? (
                  <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                    Pre-test складено
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-[10px] text-primary border-primary/30">
                    Потрібен вхідний тест
                  </Badge>
                )}
              </div>
              <div className="w-48 sm:w-64 h-2 rounded-full bg-muted overflow-hidden border border-border">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: hasPreTest ? `${Math.max(preTestScore || 0, 30)}%` : "5%" }}
                />
              </div>
              <span className="text-xs text-muted-foreground block font-mono">
                {hasPreTest ? "Вхідний контроль пройдено • доступ відкрито" : "Очікує проходження вхідного тесту"}
              </span>
            </div>
          </div>

          <div>
            <Link
              href="/study"
              className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-xs sm:text-sm gap-2 transition-colors shadow-xs"
            >
              <span>{hasPreTest ? "Перейти до матеріалів" : "Пройти вхідний тест"}</span>
              <IconArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-muted border border-border flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
              <IconCheck className="size-5" />
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground block uppercase font-medium">Вхідний бал</span>
              <span className="text-lg font-extrabold text-foreground">{preTestScore !== null ? `${preTestScore}%` : "—"}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-muted border border-border flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
              <IconBook className="size-5" />
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground block uppercase font-medium">Конспект</span>
              <span className="text-lg font-extrabold text-foreground">{hasPreTest ? "Відкрито" : "Заблоковано"}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-muted border border-border flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
              <IconSparkles className="size-5" />
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground block uppercase font-medium">База тестів</span>
              <span className="text-lg font-extrabold text-foreground">
                {hasPreTest && isExperimental ? "60 завдань" : hasPreTest ? "Контрольна група" : "Заблоковано"}
              </span>
            </div>
          </div>
        </div>

        {/* Streak & Daily Activity Grid (Experimental only) */}
        {isExperimental && (
          <div className="pt-2 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <IconFlame className="size-4 text-amber-500 fill-amber-500" />
                <span>Щоденна активність та стріки</span>
              </span>
              <span className="text-xs font-mono text-muted-foreground">
                Ціль дня: 5 завдань
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-2xl bg-muted/60 border border-border space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Поточний стрік</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-amber-500 font-mono">{userStreak}</span>
                  <span className="text-xs text-muted-foreground font-medium">днів</span>
                </div>
                <span className="text-[10px] text-muted-foreground block">
                  {streakCompletedToday ? "✓ Виконано сьогодні" : "Очікує виконання"}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-muted/60 border border-border space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Рекордний стрік</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-foreground font-mono">{bestStreak}</span>
                  <span className="text-xs text-muted-foreground font-medium">днів</span>
                </div>
                <span className="text-[10px] text-muted-foreground block">Кращий результат</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-muted/60 border border-border space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Днів на сайті</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-foreground font-mono">{totalActiveDays}</span>
                  <span className="text-xs text-muted-foreground font-medium">активних</span>
                </div>
                <span className="text-[10px] text-muted-foreground block">Унікальні дні</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-muted/60 border border-border space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-foreground block">Сьогодні виконано</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold text-foreground font-mono">
                    {todayQuestionsCount} / {streakGoal}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">завдань</span>
                </div>
                <span className="text-[10px] text-muted-foreground block">
                  {streakCompletedToday ? "Стрік зараховано! 🎉" : `Залишилось: ${Math.max(0, streakGoal - todayQuestionsCount)}`}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Badges and Achievements section (Experimental only) */}
      {isExperimental && (
        <div className="pt-2">
          <BadgesSection />
        </div>
      )}
    </div>
  )
}
