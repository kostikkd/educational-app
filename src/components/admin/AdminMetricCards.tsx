"use client"

import * as React from "react"
import { IconUsers, IconTrendingUp, IconClock, IconBook } from "@tabler/icons-react"
import { Card } from "@/components/ui/card"

interface AdminMetricCardsProps {
  totalStudents: number
  avgExpDelta: string
  avgCtrlDelta: string
  completionRate: number
  completedCount: number
}

export function AdminMetricCards({
  totalStudents,
  avgExpDelta,
  avgCtrlDelta,
  completionRate,
  completedCount,
}: AdminMetricCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
      <Card className="p-3.5 sm:p-4 space-y-1 border-border">
        <div className="flex items-center justify-between text-muted-foreground">
          <span className="text-[11px] sm:text-xs font-medium">Усього респондентів</span>
          <IconUsers className="size-3.5 sm:size-4 text-primary" />
        </div>
        <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {totalStudents}
        </p>
        <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
          {totalStudents === 0 ? "Немає зареєстрованих учнів" : "Учні 10–11 класів"}
        </p>
      </Card>

      <Card className="p-3.5 sm:p-4 space-y-1 border-primary/30 bg-primary/5">
        <div className="flex items-center justify-between text-muted-foreground">
          <span className="text-[11px] sm:text-xs font-medium text-primary">
            Експ. група (Δ приріст)
          </span>
          <IconTrendingUp className="size-3.5 sm:size-4 text-primary" />
        </div>
        <p className="text-xl sm:text-2xl font-bold tracking-tight text-primary">
          {avgExpDelta === "—" ? "—" : `+${avgExpDelta}%`}
        </p>
        <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
          Гейміфіковане навчання
        </p>
      </Card>

      <Card className="p-3.5 sm:p-4 space-y-1 border-border">
        <div className="flex items-center justify-between text-muted-foreground">
          <span className="text-[11px] sm:text-xs font-medium">Контр. група (Δ приріст)</span>
          <IconClock className="size-3.5 sm:size-4 text-muted-foreground" />
        </div>
        <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {avgCtrlDelta === "—" ? "—" : `+${avgCtrlDelta}%`}
        </p>
        <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
          Традиційний конспект
        </p>
      </Card>

      <Card className="p-3.5 sm:p-4 space-y-1 border-border">
        <div className="flex items-center justify-between text-muted-foreground">
          <span className="text-[11px] sm:text-xs font-medium">Завершили курс</span>
          <IconBook className="size-3.5 sm:size-4 text-primary" />
        </div>
        <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          {totalStudents === 0 ? "0%" : `${completionRate}%`}
        </p>
        <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
          {totalStudents === 0 ? "Очікуємо проходження" : `${completedCount} із ${totalStudents} респондентів`}
        </p>
      </Card>
    </div>
  )
}
