"use client"

import * as React from "react"
import { IconFlame } from "@tabler/icons-react"

interface PracticeDailyStreakBannerProps {
  userStreak: number
  streakCompletedToday: boolean
  todayQuestionsCount: number
  streakGoal: number
}

export function PracticeDailyStreakBanner({
  userStreak,
  streakCompletedToday,
  todayQuestionsCount,
  streakGoal,
}: PracticeDailyStreakBannerProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-border bg-card shadow-2xs">
      <div className="flex items-center gap-3">
        <div
          className={`size-10 rounded-xl flex items-center justify-center shrink-0 border ${
            userStreak > 0
              ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
              : "bg-muted text-muted-foreground border-border"
          }`}
        >
          <IconFlame className="size-5" />
        </div>
        <div>
          <div className="text-xs font-semibold text-foreground">
            Щоденний стрік:{" "}
            <span className="text-amber-600 dark:text-amber-400 font-mono font-extrabold">
              {userStreak} дн.
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            {streakCompletedToday
              ? "Чудово! Сьогоднішню норму виконано. Стрік зараховано!"
              : `Розв'яжіть ще ${Math.max(0, streakGoal - todayQuestionsCount)} завдань, щоб зберегти вогник на сьогодні.`}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
        <div className="w-28 sm:w-36 h-2 rounded-full bg-muted border border-border overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              streakCompletedToday ? "bg-emerald-500" : "bg-amber-500"
            }`}
            style={{
              width: `${Math.min(100, (todayQuestionsCount / streakGoal) * 100)}%`,
            }}
          />
        </div>
        <span className="text-xs font-mono font-bold text-foreground">
          {Math.min(todayQuestionsCount, streakGoal)}/{streakGoal}
        </span>
      </div>
    </div>
  )
}
