"use client"

import * as React from "react"
import { IconArrowLeft, IconArrowRight, IconClock } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

interface OptionItem {
  id: string
  text: string
}

interface QuizQuestionViewProps {
  options: OptionItem[]
  selectedOption: string | null
  onSelectOption: (id: string) => void
  onBackToTheory: () => void
  onCheckAnswer: () => void
}

export function QuizQuestionView({
  options,
  selectedOption,
  onSelectOption,
  onBackToTheory,
  onCheckAnswer,
}: QuizQuestionViewProps) {
  return (
    <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBackToTheory}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <IconArrowLeft className="size-4" />
          <span>Назад</span>
        </button>

        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-foreground">4 / 10</span>
          <div className="w-24 sm:w-36 h-2 rounded-full bg-muted overflow-hidden border border-border">
            <div className="h-full bg-primary rounded-full w-[40%]" />
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
            <IconClock className="size-3.5" />
            <span>08:24</span>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted border border-border text-[11px] font-semibold text-primary">
          Практика
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
            Розв&apos;яжи рівняння: <span className="font-serif italic font-bold">3x² − 6x − 9 = 0</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {options.map((opt) => {
            const isSelected = selectedOption === opt.id

            return (
              <button
                key={opt.id}
                onClick={() => onSelectOption(opt.id)}
                className={`flex items-center justify-between p-4 rounded-2xl border text-sm transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "border-primary bg-card ring-2 ring-primary/20 text-foreground font-medium"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-muted"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`size-7 rounded-xl flex items-center justify-center text-xs font-bold transition-colors ${
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground border border-border"
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="font-mono text-sm text-foreground">{opt.text}</span>
                </div>

                <div
                  className={`size-5 rounded-full border flex items-center justify-center transition-colors ${
                    isSelected ? "border-primary" : "border-border"
                  }`}
                >
                  {isSelected && <div className="size-2.5 rounded-full bg-primary" />}
                </div>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-border">
          <button
            onClick={onBackToTheory}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border text-xs font-semibold text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <IconArrowLeft className="size-4" />
            <span>Попереднє</span>
          </button>

          <Button
            onClick={onCheckAnswer}
            className="h-11 px-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm gap-2 shadow-xs cursor-pointer"
          >
            <span>Перевірити</span>
            <IconArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
