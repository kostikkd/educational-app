"use client"

import * as React from "react"
import { IconBook, IconCheckbox, IconClock } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"

interface CourseHeaderCardProps {
  isExperimental: boolean
  hasPreTest: boolean
}

export function CourseHeaderCard({ isExperimental, hasPreTest }: CourseHeaderCardProps) {
  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 gap-1.5 py-1 px-3">
            <IconBook className="size-3.5" />
            <span>Дослідження гейміфікації</span>
          </Badge>
          <Badge variant="outline" className="text-xs">
            {isExperimental ? "Експериментальна група" : "Контрольна група"}
          </Badge>
        </div>

        <span className="text-xs font-mono text-muted-foreground">
          Статус: {hasPreTest ? "Навчання відкрито" : "Потрібен вхідний тест"}
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Українська революція 1917–1921 рр.
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
          Комплексний навчальний модуль з історії України в межах дослідження впливу гейміфікації на результативність навчання. 
          Охоплює створення УЦР, аналіз чотирьох Універсалів, діяльність Генерального Секретаріату, історичні постаті, джерела та картосхеми.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
          <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
            <IconBook className="size-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-muted-foreground block">Предмет</span>
            <span className="text-xs font-bold text-foreground truncate block">Історія України</span>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
          <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
            <IconCheckbox className="size-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-muted-foreground block">Банк завдань</span>
            <span className="text-xs font-bold text-foreground truncate block">60 завдань курсу</span>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
          <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
            <IconClock className="size-4" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-muted-foreground block">Формат</span>
            <span className="text-xs font-bold text-foreground truncate block">Pre-test → Теорія/Тести</span>
          </div>
        </div>
      </div>
    </div>
  )
}
