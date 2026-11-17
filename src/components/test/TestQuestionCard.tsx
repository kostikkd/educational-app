"use client"

import * as React from "react"
import { IconArrowRight, IconLoader2 } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

interface ActiveQuestion {
  id: string | number
  question: string
  options: string[]
  optionsMeta?: Array<{ id: string; key: string; label: string; text: string }>
}

interface TestQuestionCardProps {
  isPreTest: boolean
  question: ActiveQuestion
  currentIndex: number
  totalQuestions: number
  selectedOptionIndex?: number
  isSubmitting: boolean
  isLastQuestion: boolean
  onSelectOption: (optionIndex: number) => void
  onNext: () => void
}

export function TestQuestionCard({
  isPreTest,
  question,
  currentIndex,
  totalQuestions,
  selectedOptionIndex,
  isSubmitting,
  isLastQuestion,
  onSelectOption,
  onNext,
}: TestQuestionCardProps) {
  const hasSelected = selectedOptionIndex !== undefined

  return (
    <div className="flex flex-1 flex-col max-w-2xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 animate-in fade-in duration-200">
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">
            {isPreTest ? "Вхідне тестування (Pre-test)" : "Вихідне тестування (Post-test)"} • Історія України
          </span>
          <span className="font-mono font-bold text-primary">
            Питання {currentIndex + 1} з {totalQuestions}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Оберіть один варіант відповіді та натисніть «Далі». Результати фіксуються в системі для об&apos;єктивного аналізу.
        </p>
      </div>

      <Card className="border-border shadow-2xs overflow-hidden">
        <CardHeader className="p-4 sm:p-6 pb-2 space-y-2">
          <CardTitle className="text-base sm:text-lg font-medium leading-relaxed text-foreground">
            {question.question}
          </CardTitle>
        </CardHeader>

        <CardContent className="p-4 sm:p-6 pt-2 space-y-2.5">
          {question.options.map((optText, idx) => {
            const letter = String.fromCharCode(65 + idx)
            const isSelected = selectedOptionIndex === idx

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectOption(idx)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? "border-foreground bg-muted/70 text-foreground font-semibold"
                    : "border-border bg-card text-foreground hover:bg-muted/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`size-6 rounded-md border flex items-center justify-center text-xs font-mono shrink-0 ${
                      isSelected
                        ? "bg-foreground text-background border-foreground font-bold"
                        : "bg-muted text-muted-foreground border-border"
                    }`}
                  >
                    {letter}
                  </span>
                  <span>{optText}</span>
                </div>

                <div
                  className={`size-4 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected ? "border-foreground" : "border-muted-foreground/40"
                  }`}
                >
                  {isSelected && <div className="size-2 rounded-full bg-foreground" />}
                </div>
              </button>
            )
          })}

          <div className="pt-4 flex items-center justify-between border-t border-border mt-4">
            <span className="text-[11px] text-muted-foreground">
              {!hasSelected && "Оберіть відповідь для продовження"}
            </span>

            <Button
              onClick={onNext}
              disabled={!hasSelected || isSubmitting}
              className="rounded-xl px-5 h-10 text-xs sm:text-sm font-medium gap-1.5 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <IconLoader2 className="size-3.5 animate-spin" />
                  <span>Збереження у БД...</span>
                </>
              ) : (
                <>
                  <span>{isLastQuestion ? "Завершити тестування" : "Далі"}</span>
                  <IconArrowRight className="size-3.5" />
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
