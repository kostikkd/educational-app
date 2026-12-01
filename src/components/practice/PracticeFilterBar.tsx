"use client"

import * as React from "react"
import { IconSparkles } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"

interface PracticeFilterBarProps {
  filteredCount: number
  currentSourceId: number
  currentIndex: number
  filterType: string
  setFilterType: (id: string) => void
  onResetIndex: () => void
  practiceCount: number
  practiceRequired: number
}

const FILTER_ITEMS = [
  { id: "ALL", label: "Усі 60" },
  { id: "SINGLE_CHOICE", label: "Тести 1 із 4" },
  { id: "SOURCES", label: "Джерела" },
  { id: "PORTRAITS", label: "Портрети" },
  { id: "MATCHING", label: "Відповідності" },
  { id: "SEQUENCE", label: "Послідовності" },
  { id: "MULTIPLE_CHOICE", label: "3 із 5" },
]

export function PracticeFilterBar({
  filteredCount,
  currentSourceId,
  currentIndex,
  filterType,
  setFilterType,
  onResetIndex,
  practiceCount,
  practiceRequired,
}: PracticeFilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-card border border-border shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 gap-1.5 py-1 px-2.5">
            <IconSparkles className="size-3.5" />
            <span>База завдань ({filteredCount})</span>
          </Badge>
          <span className="text-xs text-muted-foreground font-mono">
            №{currentSourceId || currentIndex + 1} ({currentIndex + 1} із {filteredCount})
          </span>
        </div>

        {practiceRequired > 0 && (
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-muted/60 border border-border text-[11px]">
            <span className="text-muted-foreground">Допуск до Post-test:</span>
            <span className="font-bold text-foreground">
              {practiceCount} / {practiceRequired}
            </span>
            <div className="w-16 h-1.5 rounded-full bg-border overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  practiceCount >= practiceRequired ? "bg-emerald-500" : "bg-primary"
                }`}
                style={{
                  width: `${Math.min(100, Math.round((practiceCount / practiceRequired) * 100))}%`,
                }}
              />
            </div>
            {practiceCount >= practiceRequired && (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Виконано</span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        {FILTER_ITEMS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFilterType(f.id)
              onResetIndex()
            }}
            className={`px-2.5 py-1 rounded-lg transition-colors font-medium text-[11px] cursor-pointer ${
              filterType === f.id
                ? "bg-primary text-primary-foreground font-bold"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}
