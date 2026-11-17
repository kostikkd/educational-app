"use client"

import * as React from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { LeaderboardStudentItem } from "@/components/screens/LeaderboardScreen"

interface LeaderboardTableProps {
  students: LeaderboardStudentItem[]
  currentUserCode: string
}

export function LeaderboardTable({ students, currentUserCode }: LeaderboardTableProps) {
  if (students.length === 0) {
    return (
      <Card className="border-border shadow-xs p-8 text-center space-y-1.5">
        <p className="text-sm font-semibold text-foreground">Зараз у рейтингу немає учнів</p>
        <p className="text-xs text-muted-foreground">
          Учні з&apos;являться тут автоматично після розв&apos;язання тренувальних завдань.
        </p>
      </Card>
    )
  }

  return (
    <Card className="border-border shadow-xs overflow-hidden">
      <div className="divide-y divide-border">
        {students.map((student, idx) => {
          const rank = idx + 1
          const isCurrentUser = student.code === currentUserCode

          return (
            <div
              key={student.id}
              className={`flex items-center justify-between p-3 sm:p-4 transition-colors ${
                isCurrentUser
                  ? "bg-muted/60 border-l-4 border-l-foreground"
                  : "hover:bg-muted/30"
              }`}
            >
              <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                <div className="flex size-6 sm:size-7 items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                  {rank === 1 ? (
                    <span className="text-amber-500 font-black">#1</span>
                  ) : rank === 2 ? (
                    <span className="text-muted-foreground font-bold">#2</span>
                  ) : rank === 3 ? (
                    <span className="text-amber-700 dark:text-amber-500 font-bold">#3</span>
                  ) : (
                    <span className="text-muted-foreground font-mono">#{rank}</span>
                  )}
                </div>

                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                    <p className={`text-xs sm:text-sm font-semibold truncate ${
                      isCurrentUser ? "text-foreground font-bold" : "text-foreground"
                    }`}>
                      {student.name}
                    </p>
                    {isCurrentUser && (
                      <Badge variant="subtle" className="text-[9px] py-0 px-1.5 h-4 font-mono">
                        Ви
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-muted-foreground">
                    <span>{student.grade}</span>
                    <span>•</span>
                    <span className="font-mono">{student.code}</span>
                    {student.streakDays > 0 && (
                      <>
                        <span>•</span>
                        <span className="text-amber-600 dark:text-amber-400 font-mono">
                          🔥 {student.streakDays} дн. стрік
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-4 shrink-0 text-right">
                <div className="text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-sm sm:text-base font-extrabold text-foreground font-mono">
                      {student.correctAnswersCount}
                    </span>
                  </div>
                  <span className="text-[10px] text-muted-foreground block">
                    правильних відповідей
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
