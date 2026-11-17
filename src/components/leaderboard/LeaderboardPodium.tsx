"use client"

import * as React from "react"
import { IconCheck, IconMedal } from "@tabler/icons-react"
import type { LeaderboardStudentItem } from "@/components/screens/LeaderboardScreen"

interface LeaderboardPodiumProps {
  top1?: LeaderboardStudentItem
  top2?: LeaderboardStudentItem
  top3?: LeaderboardStudentItem
}

export function LeaderboardPodium({ top1, top2, top3 }: LeaderboardPodiumProps) {
  return (
    <div className="grid grid-cols-3 gap-1.5 sm:gap-4 items-end pt-1 sm:pt-2 pb-2">
      {top2 && (
        <div className="flex flex-col items-center">
          <div className="flex size-8 sm:size-12 items-center justify-center rounded-xl bg-muted border border-border text-foreground font-bold text-xs sm:text-base shadow-2xs mb-1.5 sm:mb-2">
            2
          </div>
          <div className="w-full rounded-xl border border-border bg-card p-2 sm:p-4 text-center space-y-0.5 sm:space-y-1 shadow-2xs">
            <span className="text-[9px] sm:text-[10px] text-muted-foreground block truncate">
              {top2.grade}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
              {top2.name.split(" ")[0]}
            </p>
            <div className="flex items-center justify-center gap-1 text-xs sm:text-sm font-extrabold text-foreground">
              <IconCheck className="size-3.5 text-emerald-600 stroke-[3]" />
              <span>{top2.correctAnswersCount}</span>
              <span className="text-[10px] font-normal text-muted-foreground">відповідей</span>
            </div>
            {top2.streakDays > 0 && (
              <span className="text-[10px] text-amber-500 font-mono block">
                🔥 {top2.streakDays} дн.
              </span>
            )}
          </div>
        </div>
      )}

      {top1 && (
        <div className="flex flex-col items-center">
          <div className="flex size-10 sm:size-14 items-center justify-center rounded-xl bg-amber-500/15 border-2 border-amber-500/40 text-amber-600 dark:text-amber-400 font-bold text-sm sm:text-lg shadow-xs mb-1.5 sm:mb-2 relative">
            <IconMedal className="size-4 sm:size-5 fill-amber-500 text-amber-500" />
            <span className="absolute -top-2 bg-amber-500 text-amber-950 font-black text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.2 rounded-full shadow-2xs">
              #1
            </span>
          </div>
          <div className="w-full rounded-xl border-2 border-amber-500/30 bg-card p-2.5 sm:p-5 text-center space-y-0.5 sm:space-y-1 shadow-2xs">
            <span className="text-[9px] sm:text-[10px] text-muted-foreground block truncate">
              {top1.grade}
            </span>
            <p className="text-xs sm:text-base font-bold text-foreground truncate">
              {top1.name.split(" ")[0]}
            </p>
            <div className="flex items-center justify-center gap-1 text-xs sm:text-base font-extrabold text-amber-600 dark:text-amber-400">
              <IconCheck className="size-4 text-amber-500 stroke-[3]" />
              <span>{top1.correctAnswersCount}</span>
              <span className="text-[10px] font-normal text-muted-foreground">відповідей</span>
            </div>
            {top1.streakDays > 0 && (
              <span className="text-[10px] text-amber-500 font-mono block font-bold">
                🔥 {top1.streakDays} дн. стрік
              </span>
            )}
          </div>
        </div>
      )}

      {top3 && (
        <div className="flex flex-col items-center">
          <div className="flex size-8 sm:size-12 items-center justify-center rounded-xl bg-muted border border-border text-foreground font-bold text-xs sm:text-base shadow-2xs mb-1.5 sm:mb-2">
            3
          </div>
          <div className="w-full rounded-xl border border-border bg-card p-2 sm:p-4 text-center space-y-0.5 sm:space-y-1 shadow-2xs">
            <span className="text-[9px] sm:text-[10px] text-muted-foreground block truncate">
              {top3.grade}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
              {top3.name.split(" ")[0]}
            </p>
            <div className="flex items-center justify-center gap-1 text-xs sm:text-sm font-extrabold text-foreground">
              <IconCheck className="size-3.5 text-emerald-600 stroke-[3]" />
              <span>{top3.correctAnswersCount}</span>
              <span className="text-[10px] font-normal text-muted-foreground">відповідей</span>
            </div>
            {top3.streakDays > 0 && (
              <span className="text-[10px] text-amber-500 font-mono block">
                🔥 {top3.streakDays} дн.
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
