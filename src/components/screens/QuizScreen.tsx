"use client"

import * as React from "react"
import {
  IconCheck,
  IconX,
  IconArrowRight,
  IconFlame,
  IconDiamond,
  IconRotate,
  IconBook,
  IconCircleCheckFilled,
  IconCircleXFilled,
  IconSparkles,
  IconTrophy
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SAMPLE_QUESTIONS, type Question } from "@/data/mockData"

interface QuizScreenProps {
  onEarnXP: (xp: number) => void
  onFinishQuiz: (stats: { correct: number; total: number; earnedXP: number }) => void
}

export function QuizScreen({ onEarnXP, onFinishQuiz }: QuizScreenProps) {
  const [questions] = React.useState<Question[]>(SAMPLE_QUESTIONS)
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isAnswered, setIsAnswered] = React.useState(false)
  const [sessionCorrectCount, setSessionCorrectCount] = React.useState(0)
  const [sessionXP, setSessionXP] = React.useState(0)
  const [isCompleted, setIsCompleted] = React.useState(false)
  const [localStreak, setLocalStreak] = React.useState(3)

  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1
  const isCurrentCorrect = selectedIndex !== null && selectedIndex === currentQuestion.correctIndex

  const handleSelectOption = React.useCallback(
    (idx: number) => {
      if (isAnswered) return
      setSelectedIndex(idx)
      setIsAnswered(true)

      const correct = idx === currentQuestion.correctIndex
      if (correct) {
        const earned = currentQuestion.xpReward
        setSessionCorrectCount((prev) => prev + 1)
        setSessionXP((prev) => prev + earned)
        setLocalStreak((prev) => prev + 1)
        onEarnXP(earned)
      } else {
        setLocalStreak(0)
      }
    },
    [isAnswered, currentQuestion, onEarnXP]
  )

  const handleNextQuestion = React.useCallback(() => {
    if (isLastQuestion) {
      setIsCompleted(true)
      onFinishQuiz({
        correct: sessionCorrectCount,
        total: questions.length,
        earnedXP: sessionXP,
      })
    } else {
      setCurrentIndex((prev) => prev + 1)
      setSelectedIndex(null)
      setIsAnswered(false)
    }
  }, [isLastQuestion, onFinishQuiz, sessionCorrectCount, questions.length, sessionXP])

  // Keyboard shortcut listener (1-4 or A-D)
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isCompleted) return

      if (!isAnswered) {
        let indexToPick = -1
        if (e.key === "1" || e.key.toLowerCase() === "a") indexToPick = 0
        if (e.key === "2" || e.key.toLowerCase() === "b") indexToPick = 1
        if (e.key === "3" || e.key.toLowerCase() === "c") indexToPick = 2
        if (e.key === "4" || e.key.toLowerCase() === "d") indexToPick = 3

        if (indexToPick >= 0 && indexToPick < currentQuestion.options.length) {
          handleSelectOption(indexToPick)
        }
      } else {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          handleNextQuestion()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isAnswered, isCompleted, currentQuestion.options.length, handleSelectOption, handleNextQuestion])

  const handleRestart = () => {
    setCurrentIndex(0)
    setSelectedIndex(null)
    setIsAnswered(false)
    setSessionCorrectCount(0)
    setSessionXP(0)
    setIsCompleted(false)
    setLocalStreak(3)
  }

  // Quiz Completed View (Mature, aesthetic summary)
  if (isCompleted) {
    const accuracy = Math.round((sessionCorrectCount / questions.length) * 100)
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
        <Card className="w-full max-w-lg border-border/80 shadow-lg overflow-hidden">
          <div className="bg-primary/5 border-b border-border/60 p-6 sm:p-8 text-center space-y-3">
            <div className="mx-auto size-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <IconTrophy className="size-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Модуль завершено!
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Генетичні алгоритми та біоінформатичний аналіз
              </p>
            </div>
          </div>

          <CardContent className="p-6 space-y-6">
            {/* Metric counters in Notion grid style */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <div className="rounded-xl border border-border/60 bg-muted/30 p-2.5 sm:p-3.5 text-center">
                <span className="text-[10px] sm:text-[11px] font-medium text-muted-foreground uppercase tracking-wider block truncate">
                  Точність
                </span>
                <span className="text-lg sm:text-2xl font-bold text-foreground">
                  {accuracy}%
                </span>
              </div>

              <div className="rounded-xl border border-primary/20 bg-primary/5 p-2.5 sm:p-3.5 text-center">
                <span className="text-[10px] sm:text-[11px] font-medium text-primary uppercase tracking-wider block truncate">
                  Здобуто XP
                </span>
                <span className="text-lg sm:text-2xl font-bold text-primary">
                  +{sessionXP}
                </span>
              </div>

              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-2.5 sm:p-3.5 text-center">
                <span className="text-[10px] sm:text-[11px] font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wider block truncate">
                  Стрік
                </span>
                <span className="text-lg sm:text-2xl font-bold text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1">
                  <IconFlame className="size-3.5 sm:size-4 fill-amber-500 text-amber-500" />
                  {localStreak}
                </span>
              </div>
            </div>

            {/* Scientific feedback */}
            <div className="rounded-xl border border-border/60 bg-card p-3.5 sm:p-4 text-xs space-y-2">
              <div className="flex items-center gap-2 font-medium text-foreground">
                <IconSparkles className="size-4 text-primary" />
                <span>Аналітичний висновок системи</span>
              </div>
              <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                {accuracy >= 80
                  ? "Відмінний результат! Ви продемонстрували глибоке володіння матеріалом та здатність до критичного розрізнення тонких наукових понять."
                  : "Добрий дослідницький старт! Рекомендується приділити увагу розділу бінарних дерев пошуку та термінології молекулярної реплікації."}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2">
              <Button
                variant="outline"
                onClick={handleRestart}
                className="w-full sm:flex-1 rounded-xl h-11 text-xs gap-2"
              >
                <IconRotate className="size-4" />
                <span>Пройти ще раз</span>
              </Button>
              <Button
                onClick={() => onFinishQuiz({ correct: sessionCorrectCount, total: questions.length, earnedXP: sessionXP })}
                className="w-full sm:flex-1 rounded-xl h-11 text-xs gap-2 font-semibold"
              >
                <span>Переглянути профіль</span>
                <IconArrowRight className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Active Question View
  return (
    <div className="flex flex-1 flex-col max-w-3xl w-full mx-auto p-3 sm:p-6 md:p-8 space-y-4 sm:space-y-6 animate-in fade-in duration-200">
      {/* Top Session Status Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="font-semibold text-foreground">Питання {currentIndex + 1}</span>
            <span>з {questions.length}</span>
            <span className="text-muted-foreground/60">•</span>
            <span className="font-mono text-[11px] truncate max-w-[130px] sm:max-w-none">{currentQuestion.topic}</span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold text-xs">
              <IconFlame className="size-3.5 fill-amber-500 text-amber-500" />
              <span>{localStreak}</span>
            </span>
            <span className="flex items-center gap-1 text-primary font-bold text-xs">
              <IconDiamond className="size-3.5" />
              <span>+{currentQuestion.xpReward} XP</span>
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <Progress
          value={((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}
          className="h-2 rounded-full"
        />
      </div>

      {/* Main Question Card */}
      <Card className="border-border/80 shadow-xs transition-all">
        <CardHeader className="p-4 sm:p-6 pb-3 sm:pb-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="subtle" className="text-[10px] sm:text-[11px] font-normal gap-1.5 py-0.5 truncate">
              <IconBook className="size-3 text-primary shrink-0" />
              <span className="truncate">{currentQuestion.topic}</span>
            </Badge>

            <Badge
              variant={
                currentQuestion.difficulty === "Поглиблений"
                  ? "warning"
                  : currentQuestion.difficulty === "Середній"
                  ? "subtle"
                  : "secondary"
              }
              className="text-[10px] shrink-0"
            >
              {currentQuestion.difficulty}
            </Badge>
          </div>

          <CardTitle className="text-base sm:text-xl font-medium leading-snug sm:leading-relaxed text-foreground">
            {currentQuestion.question}
          </CardTitle>

          {/* Optional Code snippet or formal logic */}
          {currentQuestion.codeSnippet && (
            <div className="mt-2 sm:mt-3 rounded-xl border border-border/70 bg-muted/40 p-2.5 sm:p-3 font-mono text-[11px] sm:text-xs overflow-x-auto text-foreground/90">
              <pre className="whitespace-pre">
                <code>{currentQuestion.codeSnippet}</code>
              </pre>
            </div>
          )}
        </CardHeader>

        {/* 4 Options Grid */}
        <CardContent className="p-4 sm:p-6 pt-1 sm:pt-2 space-y-2 sm:space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx) // A, B, C, D
            const isSelected = selectedIndex === idx
            const isCorrect = idx === currentQuestion.correctIndex

            let optionStyle =
              "border-border/80 bg-card hover:border-primary/50 hover:bg-muted/30 text-foreground cursor-pointer"
            let badgeStyle = "bg-muted text-muted-foreground border-border/80"

            if (isAnswered) {
              if (isCorrect) {
                // Correct option (emerald tone)
                optionStyle =
                  "border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100 shadow-xs cursor-default ring-1 ring-emerald-500/30"
                badgeStyle = "bg-emerald-500 text-white border-emerald-500"
              } else if (isSelected && !isCorrect) {
                // Wrong selected option (soft rose/red tone)
                optionStyle =
                  "border-destructive bg-destructive/10 text-destructive dark:text-rose-200 cursor-default ring-1 ring-destructive/30"
                badgeStyle = "bg-destructive text-white border-destructive"
              } else {
                // Other options fade slightly
                optionStyle = "opacity-50 border-border/40 bg-card text-muted-foreground cursor-default"
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full flex items-center justify-between p-3 sm:p-4 rounded-xl border text-left transition-all duration-200 min-h-[48px] active:scale-[0.99] touch-manipulation ${optionStyle}`}
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <span
                    className={`size-6 sm:size-7 rounded-lg border flex items-center justify-center text-xs font-semibold shrink-0 transition-colors ${badgeStyle}`}
                  >
                    {letter}
                  </span>
                  <span className="text-xs sm:text-sm font-normal leading-snug sm:leading-normal">
                    {option}
                  </span>
                </div>

                {/* Status icon feedback */}
                {isAnswered && (
                  <div className="shrink-0 ml-2">
                    {isCorrect && (
                      <IconCircleCheckFilled className="size-5 text-emerald-600 dark:text-emerald-400 animate-in zoom-in-50 duration-200" />
                    )}
                    {isSelected && !isCorrect && (
                      <IconCircleXFilled className="size-5 text-destructive animate-in zoom-in-50 duration-200" />
                    )}
                  </div>
                )}
              </button>
            )
          })}
        </CardContent>
      </Card>

      {/* Immediate Visual Feedback Drawer */}
      {isAnswered && (
        <div
          className={`rounded-2xl border p-3.5 sm:p-5 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 ${
            isCurrentCorrect
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
              : "border-destructive/30 bg-destructive/10 text-destructive-foreground dark:text-rose-100"
          }`}
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                {isCurrentCorrect ? (
                  <>
                    <span className="flex size-5 sm:size-6 items-center justify-center rounded-full bg-emerald-600 text-white shrink-0">
                      <IconCheck className="size-3.5 stroke-[3]" />
                    </span>
                    <span className="font-semibold text-xs sm:text-base text-emerald-900 dark:text-emerald-200">
                      Бездоганно! Точна відповідь
                    </span>
                    <Badge variant="success" className="text-[10px]">
                      +{currentQuestion.xpReward} XP
                    </Badge>
                  </>
                ) : (
                  <>
                    <span className="flex size-5 sm:size-6 items-center justify-center rounded-full bg-destructive text-white shrink-0">
                      <IconX className="size-3.5 stroke-[3]" />
                    </span>
                    <span className="font-semibold text-xs sm:text-base text-rose-950 dark:text-rose-200">
                      Не зовсім. Перегляньте пояснення
                    </span>
                  </>
                )}
              </div>

              {/* Explanatory callout */}
              <div className="pt-1 text-xs sm:text-sm leading-relaxed text-foreground/80 dark:text-foreground/90 pl-0 sm:pl-7">
                <span className="font-semibold text-foreground">Пояснення: </span>
                {currentQuestion.explanation}
              </div>
            </div>

            <Button
              onClick={handleNextQuestion}
              className={`w-full sm:w-auto rounded-xl px-5 h-11 shrink-0 text-xs sm:text-sm font-semibold shadow-sm transition-all gap-1.5 ${
                isCurrentCorrect
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-foreground text-background hover:bg-foreground/90"
              }`}
            >
              <span>{isLastQuestion ? "Підсумки тесту" : "Наступне"}</span>
              <IconArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
