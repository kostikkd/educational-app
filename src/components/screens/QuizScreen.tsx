"use client"

import * as React from "react"
import {
  IconCheck,
  IconX,
  IconArrowRight,
  IconFlame,
  IconDiamond,
  IconTrophy,
  IconSparkles,
  IconBook,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { STUDY_QUESTIONS, type Question, type UserGroup } from "@/data/mockData"
import { useUser } from "@/context/UserContext"

interface QuizScreenProps {
  userGroup?: UserGroup
  onEarnXP?: (xp: number) => void
  onFinishStudy?: () => void
}

export function QuizScreen({
  userGroup: propGroup,
  onEarnXP: propEarnXP,
  onFinishStudy: propFinish,
}: QuizScreenProps) {
  const { userGroup: ctxGroup, earnXP: ctxEarnXP, handleStudyComplete: ctxFinish } = useUser()

  const userGroup = propGroup ?? ctxGroup
  const onEarnXP = propEarnXP ?? ctxEarnXP
  const onFinishStudy = propFinish ?? ctxFinish
  const [questions] = React.useState<Question[]>(STUDY_QUESTIONS)
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isAnswered, setIsAnswered] = React.useState(false)
  const [sessionXP, setSessionXP] = React.useState(0)
  const [localStreak, setLocalStreak] = React.useState(1)
  const [isCompleted, setIsCompleted] = React.useState(false)

  const isExperimental = userGroup === "experimental"
  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex === questions.length - 1
  const isCorrect = selectedIndex !== null && selectedIndex === currentQuestion.correctIndex

  const handleSelectOption = (idx: number) => {
    if (isAnswered) return
    setSelectedIndex(idx)
    setIsAnswered(true)

    if (isExperimental) {
      const correct = idx === currentQuestion.correctIndex
      if (correct) {
        const reward = currentQuestion.xpReward || 25
        setSessionXP((prev) => prev + reward)
        setLocalStreak((prev) => prev + 1)
        onEarnXP(reward)
      } else {
        setLocalStreak(0)
      }
    }
  }

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      setIsCompleted(true)
    } else {
      setCurrentIndex((prev) => prev + 1)
      setSelectedIndex(null)
      setIsAnswered(false)
    }
  }

  // Summary at the end of the study phase
  if (isCompleted) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300">
        <Card className="w-full max-w-lg border-border shadow-xs overflow-hidden">
          {isExperimental ? (
            /* EXPERIMENTAL: Gamified Celebration Summary */
            <>
              <div className="bg-primary/5 border-b border-border/80 p-6 sm:p-8 text-center space-y-3">
                <div className="mx-auto size-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-xs">
                  <IconTrophy className="size-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-foreground">
                    Навчальний етап пройдено!
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Курс: «Українська революція 1917–1921 рр.»
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-3.5 text-center">
                    <span className="text-[10px] sm:text-[11px] font-medium text-primary uppercase tracking-wider block">
                      Зароблено балів
                    </span>
                    <span className="text-2xl font-bold text-primary">
                      +{sessionXP} XP
                    </span>
                  </div>

                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3.5 text-center">
                    <span className="text-[10px] sm:text-[11px] font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                      Стрік навчання
                    </span>
                    <span className="text-2xl font-bold text-amber-600 dark:text-amber-400 flex items-center justify-center gap-1">
                      <IconFlame className="size-5 fill-amber-500 text-amber-500" />
                      {localStreak}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-3.5 text-xs text-muted-foreground leading-relaxed flex items-start gap-2.5">
                  <IconSparkles className="size-4 text-primary shrink-0 mt-0.5" />
                  <p>
                    Матеріал засвоєно! Наступний обов&apos;язковий крок — фінальне вихідне тестування для оцінки наукових результатів.
                  </p>
                </div>

                <Button
                  onClick={onFinishStudy}
                  className="w-full rounded-xl h-11 text-xs sm:text-sm font-semibold gap-2 shadow-2xs"
                >
                  <span>Перейти до вихідного тестування (Post-test)</span>
                  <IconArrowRight className="size-4" />
                </Button>
              </CardContent>
            </>
          ) : (
            /* CONTROL: Clean Neutral Academic Summary */
            <CardContent className="p-6 sm:p-8 space-y-5 text-center">
              <div className="mx-auto size-12 rounded-xl bg-muted border border-border flex items-center justify-center text-foreground">
                <IconBook className="size-6" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  Навчальний блок завершено
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Ви опрацювали всі запитання теми «Українська революція 1917–1921 рр.».
                  Залишився останній крок дослідження — вихідне тестування.
                </p>
              </div>

              <div className="pt-3 border-t border-border">
                <Button
                  onClick={onFinishStudy}
                  className="w-full rounded-xl h-11 text-xs sm:text-sm font-medium gap-2"
                >
                  <span>Перейти до вихідного тестування (Post-test)</span>
                  <IconArrowRight className="size-4" />
                </Button>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    )
  }

  // ==========================================
  // BRANCH A: EXPERIMENTAL GROUP (Gamified)
  // ==========================================
  if (isExperimental) {
    return (
      <div className="flex flex-1 flex-col max-w-3xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-4 sm:space-y-6 animate-in fade-in duration-200">
        {/* Gamified Status Bar: Progress, Streak, XP */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground">
                Питання {currentIndex + 1}
              </span>
              <span>з {questions.length}</span>
              <span className="text-muted-foreground/60">•</span>
              <span className="text-[11px] font-mono text-primary font-medium">
                Експериментальний режим
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold text-xs">
                <IconFlame className="size-3.5 fill-amber-500 text-amber-500" />
                <span>{localStreak}</span>
              </span>
              <span className="flex items-center gap-1 text-primary font-bold text-xs">
                <IconDiamond className="size-3.5" />
                <span>+{currentQuestion.xpReward || 30} XP</span>
              </span>
            </div>
          </div>

          <Progress
            value={((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}
            className="h-2 rounded-full"
          />
        </div>

        {/* Gamified Question Card */}
        <Card className="border-border shadow-xs">
          <CardHeader className="p-4 sm:p-6 pb-3 space-y-2">
            <CardTitle className="text-base sm:text-lg font-medium leading-relaxed text-foreground">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>

          {/* Options with Instant Colored Feedback */}
          <CardContent className="p-4 sm:p-6 pt-1 space-y-2.5">
            {currentQuestion.options.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx)
              const isSelected = selectedIndex === idx
              const isOptionCorrect = idx === currentQuestion.correctIndex

              let optionStyle =
                "border-border bg-card hover:border-primary/50 hover:bg-muted/40 text-foreground cursor-pointer"
              let badgeStyle = "bg-muted text-muted-foreground border-border"

              if (isAnswered) {
                if (isOptionCorrect) {
                  optionStyle =
                    "border-emerald-500 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100 shadow-xs ring-1 ring-emerald-500/30 font-medium"
                  badgeStyle = "bg-emerald-500 text-white border-emerald-500"
                } else if (isSelected && !isOptionCorrect) {
                  optionStyle =
                    "border-destructive bg-destructive/10 text-destructive dark:text-rose-200 ring-1 ring-destructive/30"
                  badgeStyle = "bg-destructive text-white border-destructive"
                } else {
                  optionStyle = "opacity-50 border-border/40 bg-card text-muted-foreground"
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full flex items-center justify-between p-3.5 sm:p-4 rounded-xl border text-left transition-all duration-200 min-h-[48px] active:scale-[0.99] touch-manipulation ${optionStyle}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`size-6 sm:size-7 rounded-lg border flex items-center justify-center text-xs font-semibold shrink-0 transition-colors ${badgeStyle}`}
                    >
                      {letter}
                    </span>
                    <span className="text-xs sm:text-sm font-normal leading-snug">
                      {option}
                    </span>
                  </div>

                  {isAnswered && (
                    <div className="shrink-0 ml-2">
                      {isOptionCorrect && (
                        <IconCheck className="size-5 text-emerald-600 dark:text-emerald-400" />
                      )}
                      {isSelected && !isOptionCorrect && (
                        <IconX className="size-5 text-destructive" />
                      )}
                    </div>
                  )}
                </button>
              )
            })}
          </CardContent>
        </Card>

        {/* Gamified Feedback Drawer */}
        {isAnswered && (
          <div
            className={`rounded-2xl border p-4 sm:p-5 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 ${
              isCorrect
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100"
                : "border-destructive/30 bg-destructive/10 text-destructive-foreground dark:text-rose-100"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <>
                      <span className="flex size-5 sm:size-6 items-center justify-center rounded-full bg-emerald-600 text-white shrink-0">
                        <IconCheck className="size-3.5 stroke-[3]" />
                      </span>
                      <span className="font-semibold text-xs sm:text-sm text-emerald-900 dark:text-emerald-200">
                        Правильно! +{currentQuestion.xpReward || 30} XP
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="flex size-5 sm:size-6 items-center justify-center rounded-full bg-destructive text-white shrink-0">
                        <IconX className="size-3.5 stroke-[3]" />
                      </span>
                      <span className="font-semibold text-xs sm:text-sm text-rose-950 dark:text-rose-200">
                        Неправильна відповідь
                      </span>
                    </>
                  )}
                </div>

                {currentQuestion.explanation && (
                  <p className="text-xs leading-relaxed text-foreground/90 pl-0 sm:pl-8">
                    <strong className="font-semibold">Коментар: </strong>
                    {currentQuestion.explanation}
                  </p>
                )}
              </div>

              <Button
                onClick={handleNextQuestion}
                className={`w-full sm:w-auto rounded-xl px-5 h-11 shrink-0 text-xs sm:text-sm font-semibold shadow-2xs gap-1.5 ${
                  isCorrect
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                <span>{isLastQuestion ? "Завершити модуль" : "Наступне"}</span>
                <IconArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    )
  }

  // ==========================================
  // BRANCH B: CONTROL GROUP (Non-gamified)
  // ==========================================
  return (
    <div className="flex flex-1 flex-col max-w-3xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Neutral Academic Header - strictly NO XP, NO level, NO streak */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium text-foreground">
            Навчальний матеріал: Тема 1
          </span>
          <span className="font-mono">
            Питання {currentIndex + 1} з {questions.length}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground">
          Ознайомтеся із запитанням та оберіть варіант відповіді.
        </p>
      </div>

      {/* Neutral Question Card */}
      <Card className="border-border shadow-2xs">
        <CardHeader className="p-4 sm:p-6 pb-2 space-y-2">
          <CardTitle className="text-base sm:text-lg font-normal leading-relaxed text-foreground">
            {currentQuestion.question}
          </CardTitle>
        </CardHeader>

        {/* Options list: Neutral, NO colored red/green feedback */}
        <CardContent className="p-4 sm:p-6 pt-2 space-y-2.5">
          {currentQuestion.options.map((option, idx) => {
            const letter = String.fromCharCode(65 + idx)
            const isSelected = selectedIndex === idx

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-colors ${
                  isSelected
                    ? "border-foreground bg-muted/60 text-foreground font-medium"
                    : isAnswered
                    ? "border-border bg-card text-muted-foreground opacity-70"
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
                  <span>{option}</span>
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

          {/* Neutral Explanation & Progression (Without gamification / celebratory colors) */}
          {isAnswered && (
            <div className="mt-4 pt-4 border-t border-border space-y-3">
              {currentQuestion.explanation && (
                <div className="rounded-xl border border-border bg-muted/20 p-3.5 text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-foreground block mb-1">
                    Матеріал для засвоєння:
                  </strong>
                  {currentQuestion.explanation}
                </div>
              )}

              <div className="flex justify-end">
                <Button
                  onClick={handleNextQuestion}
                  className="rounded-xl px-5 h-10 text-xs sm:text-sm font-medium gap-1.5"
                >
                  <span>{isLastQuestion ? "Завершити модуль" : "Наступне питання"}</span>
                  <IconArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
