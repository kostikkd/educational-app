"use client"

import * as React from "react"
import { IconCheck, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export interface QuestionOption {
  id: string
  key?: string
  label?: string
  text: string
  isCorrect?: boolean
  subGroup?: "LEFT" | "RIGHT"
  matchKey?: string
}

interface PracticeQuestionAnswersProps {
  type: string
  options: QuestionOption[]
  correctAnswers?: any
  isSubmitted: boolean
  selectedSingle: string | null
  setSelectedSingle: (key: string) => void
  selectedMulti: string[]
  setSelectedMulti: React.Dispatch<React.SetStateAction<string[]>>
  matchingPairs: Array<{ leftId: string; rightId: string }>
  setMatchingPairs: React.Dispatch<React.SetStateAction<Array<{ leftId: string; rightId: string }>>>
  activeLeftSelected: string | null
  setActiveLeftSelected: (key: string | null) => void
  orderedSequence: string[]
  setOrderedSequence: React.Dispatch<React.SetStateAction<string[]>>
}

export function PracticeQuestionAnswers({
  type,
  options,
  correctAnswers,
  isSubmitted,
  selectedSingle,
  setSelectedSingle,
  selectedMulti,
  setSelectedMulti,
  matchingPairs,
  setMatchingPairs,
  activeLeftSelected,
  setActiveLeftSelected,
  orderedSequence,
  setOrderedSequence,
}: PracticeQuestionAnswersProps) {
  if (type === "SINGLE_CHOICE") {
    return (
      <div className="space-y-2">
        {options.map((opt) => {
          const optKey = opt.key || opt.label || "A"
          const isSelected = selectedSingle === optKey
          const isThisCorrect = opt.isCorrect

          let itemClass = "border-border bg-card text-foreground hover:bg-muted/40"
          if (isSubmitted) {
            if (isThisCorrect) {
              itemClass = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
            } else if (isSelected && !isThisCorrect) {
              itemClass = "border-destructive bg-destructive/10 text-destructive line-through"
            }
          } else if (isSelected) {
            itemClass = "border-primary bg-primary/10 text-primary font-semibold"
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isSubmitted}
              onClick={() => setSelectedSingle(optKey)}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${itemClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="size-6 rounded-md bg-muted flex items-center justify-center text-xs font-mono font-bold shrink-0">
                  {opt.label || opt.key}
                </span>
                <span>{opt.text}</span>
              </div>

              {isSubmitted && isThisCorrect && (
                <IconCheck className="size-4 text-emerald-600 shrink-0" />
              )}
              {isSubmitted && isSelected && !isThisCorrect && (
                <IconX className="size-4 text-destructive shrink-0" />
              )}
            </button>
          )
        })}
      </div>
    )
  }

  if (type === "MULTIPLE_CHOICE") {
    return (
      <div className="space-y-2">
        {options.map((opt) => {
          const optKey = opt.key || opt.id
          const isSelected = selectedMulti.includes(optKey)
          const isExpected = (correctAnswers?.optionIds || []).includes(optKey)

          let itemClass = "border-border bg-card text-foreground hover:bg-muted/40"
          if (isSubmitted) {
            if (isExpected) {
              itemClass = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-semibold"
            } else if (isSelected && !isExpected) {
              itemClass = "border-destructive bg-destructive/10 text-destructive line-through"
            }
          } else if (isSelected) {
            itemClass = "border-primary bg-primary/10 text-primary font-semibold"
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isSubmitted}
              onClick={() => {
                setSelectedMulti((prev) =>
                  prev.includes(optKey) ? prev.filter((k) => k !== optKey) : [...prev, optKey]
                )
              }}
              className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all cursor-pointer ${itemClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="size-6 rounded-md bg-muted flex items-center justify-center text-xs font-mono font-bold shrink-0">
                  {opt.label || opt.key}
                </span>
                <span>{opt.text}</span>
              </div>
              <div className="size-4 rounded border flex items-center justify-center shrink-0">
                {isSelected && <div className="size-2 rounded bg-primary" />}
              </div>
            </button>
          )
        })}
      </div>
    )
  }

  if (type === "MATCHING") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">1-й стовпчик:</span>
            {options.filter((o) => o.subGroup === "LEFT").map((left) => {
              const matchedRightKey = matchingPairs.find((p) => p.leftId === left.key)?.rightId
              const isSelectedLeft = activeLeftSelected === left.key

              return (
                <button
                  key={left.id}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => setActiveLeftSelected(left.key || left.id)}
                  className={`w-full p-3 rounded-xl border text-left text-xs transition-colors flex items-center justify-between cursor-pointer ${
                    isSelectedLeft
                      ? "border-primary bg-primary/10 font-bold"
                      : matchedRightKey
                      ? "border-border bg-muted/60"
                      : "border-border bg-card hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="size-5 rounded bg-muted flex items-center justify-center font-mono font-bold text-xs">
                      {left.label || left.key}
                    </span>
                    <span>{left.text}</span>
                  </div>
                  {matchedRightKey && (
                    <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary">
                      Пара: {matchedRightKey}
                    </Badge>
                  )}
                </button>
              )
            })}
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-muted-foreground uppercase">2-й стовпчик:</span>
            {options.filter((o) => o.subGroup === "RIGHT").map((right) => {
              return (
                <button
                  key={right.id}
                  type="button"
                  disabled={isSubmitted || !activeLeftSelected}
                  onClick={() => {
                    if (!activeLeftSelected) return
                    const leftKey = activeLeftSelected
                    const rightKey = right.key || right.id
                    setMatchingPairs((prev) => [
                      ...prev.filter((p) => p.leftId !== leftKey),
                      { leftId: leftKey, rightId: rightKey },
                    ])
                    setActiveLeftSelected(null)
                  }}
                  className="w-full p-3 rounded-xl border border-border bg-card hover:bg-muted/40 text-left text-xs transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span className="size-5 rounded bg-muted flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    {right.label || right.key}
                  </span>
                  <span>{right.text}</span>
                </button>
              )
            })}
          </div>
        </div>

        {matchingPairs.length > 0 && !isSubmitted && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Встановлено пар: {matchingPairs.length} з 4</span>
            <button
              type="button"
              onClick={() => setMatchingPairs([])}
              className="text-destructive underline text-[11px] ml-auto cursor-pointer"
            >
              Скинути всі пари
            </button>
          </div>
        )}
      </div>
    )
  }

  if (type === "SEQUENCE") {
    return (
      <div className="space-y-3">
        <p className="text-xs text-muted-foreground">
          Порядок подій зверху вниз (1-а подія найвища):
        </p>
        <div className="space-y-2">
          {orderedSequence.map((itemKey, idx) => {
            const opt = options.find((o) => o.key === itemKey)
            return (
              <div
                key={itemKey}
                className="flex items-center justify-between p-3 rounded-xl border border-border bg-card text-xs sm:text-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="size-6 rounded-md bg-primary/10 text-primary font-mono font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{opt?.text}</span>
                </div>

                {!isSubmitted && (
                  <div className="flex items-center gap-1 shrink-0">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 w-7 p-0 cursor-pointer"
                      disabled={idx === 0}
                      onClick={() => {
                        const next = [...orderedSequence]
                        const temp = next[idx - 1]
                        next[idx - 1] = next[idx]
                        next[idx] = temp
                        setOrderedSequence(next)
                      }}
                    >
                      ↑
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 w-7 p-0 cursor-pointer"
                      disabled={idx === orderedSequence.length - 1}
                      onClick={() => {
                        const next = [...orderedSequence]
                        const temp = next[idx + 1]
                        next[idx + 1] = next[idx]
                        next[idx] = temp
                        setOrderedSequence(next)
                      }}
                    >
                      ↓
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return null
}
