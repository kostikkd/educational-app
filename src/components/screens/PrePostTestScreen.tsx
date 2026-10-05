"use client"

import * as React from "react"
import { IconArrowRight, IconCheck, IconFileCheck } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import type { Question } from "@/data/mockData"
import { useUser } from "@/context/UserContext"

interface PrePostTestScreenProps {
  type: "pre_test" | "post_test"
  questions: Question[]
  onComplete?: (scorePercentage: number, correctCount: number) => void
}

export function PrePostTestScreen({
  type,
  questions,
  onComplete: propComplete,
}: PrePostTestScreenProps) {
  const { handlePreTestComplete, handlePostTestComplete } = useUser()

  const onComplete = React.useCallback(
    (score: number, correct: number) => {
      if (propComplete) {
        propComplete(score, correct)
      } else if (type === "pre_test") {
        handlePreTestComplete(score)
      } else {
        handlePostTestComplete(score)
      }
    },
    [propComplete, type, handlePreTestComplete, handlePostTestComplete]
  )
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<number, number>>({})
  const [isFinished, setIsFinished] = React.useState(false)

  const isPreTest = type === "pre_test"
  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1
  const hasSelected = selectedAnswers[currentIndex] !== undefined

  const handleSelect = (idx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: idx,
    }))
  }

  const [calculatedScore, setCalculatedScore] = React.useState<number>(0)
  const [calculatedCorrect, setCalculatedCorrect] = React.useState<number>(0)

  const handleNext = () => {
    if (!hasSelected) return

    if (isLastQuestion) {
      // Calculate score silently
      let correct = 0
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctIndex) {
          correct += 1
        }
      })
      const score = Math.round((correct / questions.length) * 100)
      setCalculatedScore(score)
      setCalculatedCorrect(correct)
      setIsFinished(true)
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  if (isFinished) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
        <Card className="w-full max-w-md border-border text-center p-6 sm:p-8 space-y-4">
          <div className="mx-auto size-12 rounded-xl bg-muted border border-border flex items-center justify-center text-foreground">
            <IconFileCheck className="size-6" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              {isPreTest ? "Вхідне тестування завершено" : "Вихідне тестування завершено"}
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isPreTest
                ? "Ваші відповіді успішно зафіксовано системою. Попереду — навчальний блок."
                : "Усі етапи дослідження виконано. Дані збережено для порівняльного наукового аналізу."}
            </p>
          </div>

          <div className="pt-3 border-t border-border">
            <Button
              onClick={() => onComplete(calculatedScore, calculatedCorrect)}
              className="w-full rounded-xl h-11 text-xs sm:text-sm font-semibold gap-2"
            >
              <span>{isPreTest ? "Перейти до вивчення матеріалу" : "Завершити та переглянути профіль"}</span>
              <IconArrowRight className="size-4" />
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col max-w-2xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Neutral Academic Header - strictly NO gamification */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">
            {isPreTest ? "Вхідне тестування (Pre-test)" : "Вихідне тестування (Post-test)"}
          </span>
          <span className="font-mono">
            Питання {currentIndex + 1} з {questions.length}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Оберіть один правильний варіант відповіді та натисніть «Далі».
        </p>
      </div>

      {/* Main Question Card (Strictly Neutral) */}
      <Card className="border-border shadow-2xs">
        <CardHeader className="p-4 sm:p-6 pb-2 space-y-2">
          <CardTitle className="text-base sm:text-lg font-normal leading-relaxed text-foreground">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>

        {/* Options list: Neutral radio buttons */}
        <CardContent className="p-4 sm:p-6 pt-2 space-y-2">
          {currentQuestion.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx)
            const isSelected = selectedAnswers[currentIndex] === idx

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`w-full flex items-center justify-between p-3 sm:p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-colors ${
                  isSelected
                    ? "border-foreground bg-muted/60 text-foreground font-medium"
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
                  <span>{opt}</span>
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

          {/* Bottom Navigation */}
          <div className="pt-4 flex items-center justify-between border-t border-border mt-4">
            <span className="text-[11px] text-muted-foreground">
              {!hasSelected && "Оберіть відповідь для продовження"}
            </span>

            <Button
              onClick={handleNext}
              disabled={!hasSelected}
              className="rounded-xl px-5 h-10 text-xs sm:text-sm font-medium gap-1.5"
            >
              <span>{isLastQuestion ? "Завершити тестування" : "Далі"}</span>
              <IconArrowRight className="size-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
