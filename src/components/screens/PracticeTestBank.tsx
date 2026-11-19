"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconCheck,
  IconX,
  IconArrowRight,
  IconArrowLeft,
  IconBook,
  IconHelpCircle,
  IconLock,
  IconRotate,
  IconFileText,
  IconLoader2,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/context/UserContext"
import {
  getDifficultyLabel,
  calculateXpForAnswer,
} from "@/lib/quizEvaluator"
import {
  PracticeQuestionAnswers,
  type QuestionOption,
} from "@/components/practice/PracticeQuestionAnswers"
import { PracticeDailyStreakBanner } from "@/components/practice/PracticeDailyStreakBanner"
import { PracticeFilterBar } from "@/components/practice/PracticeFilterBar"

interface QuestionMediaItem {
  id: string
  url: string
  type: string
  alt?: string
  attribution?: string
}

interface PracticeQuestion {
  id: string
  externalId: string
  sourceId: number
  type: string
  question: string
  instruction?: string
  stimulusType?: string
  stimulusText?: string
  stimulusInstruction?: string
  mediaUrl?: string
  mediaType?: string
  correctAnswers?: any
  explanation?: string
  difficulty?: string
  points?: number
  order: number
  options: QuestionOption[]
  media: QuestionMediaItem[]
}

export function PracticeTestBank() {
  const {
    userGroup,
    earnXP,
    showToast,
    userStreak,
    todayQuestionsCount,
    streakCompletedToday,
    streakGoal,
    updateStreakState,
    practiceCount,
    practiceRequired,
    userId,
    userCode,
  } = useUser()
  const isExperimental = userGroup === "experimental"
  const isGamified = isExperimental

  const [questions, setQuestions] = React.useState<PracticeQuestion[]>([])
  const [loading, setLoading] = React.useState(true)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [selectedSingle, setSelectedSingle] = React.useState<string | null>(null)
  const [selectedMulti, setSelectedMulti] = React.useState<string[]>([])
  const [matchingPairs, setMatchingPairs] = React.useState<Array<{ leftId: string; rightId: string }>>([])
  const [activeLeftSelected, setActiveLeftSelected] = React.useState<string | null>(null)
  const [orderedSequence, setOrderedSequence] = React.useState<string[]>([])

  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [earnedPoints, setEarnedPoints] = React.useState(0)
  const [earnedXp, setEarnedXp] = React.useState(0)
  const [filterType, setFilterType] = React.useState<string>("ALL")

  React.useEffect(() => {
    let isMounted = true
    async function load() {
      try {
        setLoading(true)
        const res = await fetch("/api/questions?mode=practice")
        const json = await res.json()
        if (!isMounted) return

        if (!json.ok) {
          setErrorMsg(json.error || "Не вдалося завантажити запитання")
          return
        }

        setQuestions(json.questions || [])
      } catch (err: unknown) {
        if (isMounted) setErrorMsg(err instanceof Error ? err.message : "Помилка зв'язку з базою даних")
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    load()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredQuestions = React.useMemo(() => {
    if (filterType === "ALL") return questions
    if (filterType === "SINGLE_CHOICE") return questions.filter((q) => q.type === "SINGLE_CHOICE" && !q.stimulusType && q.media.length === 0)
    if (filterType === "MATCHING") return questions.filter((q) => q.type === "MATCHING")
    if (filterType === "SEQUENCE") return questions.filter((q) => q.type === "SEQUENCE")
    if (filterType === "MULTIPLE_CHOICE") return questions.filter((q) => q.type === "MULTIPLE_CHOICE")
    if (filterType === "SOURCES") return questions.filter((q) => q.stimulusType === "historical_quote")
    if (filterType === "PORTRAITS") return questions.filter((q) => q.media.length > 0 || q.mediaUrl)
    return questions
  }, [questions, filterType])

  const currentQ = filteredQuestions[currentIndex]

  React.useEffect(() => {
    setSelectedSingle(null)
    setSelectedMulti([])
    setMatchingPairs([])
    setActiveLeftSelected(null)
    setIsSubmitted(false)
    setEarnedPoints(0)
    setEarnedXp(0)

    if (currentQ?.type === "SEQUENCE") {
      setOrderedSequence(currentQ.options.map((o) => o.key || o.id))
    }
  }, [currentIndex, currentQ])

  if (!isExperimental) {
    return (
      <div className="max-w-2xl mx-auto p-4 sm:p-8 space-y-6 text-center animate-in fade-in duration-200">
        <Card className="border-border p-6 sm:p-8 space-y-4">
          <div className="size-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center mx-auto border border-amber-500/20">
            <IconBook className="size-6" />
          </div>

          <div className="space-y-2">
            <Badge variant="outline" className="text-amber-600 border-amber-500/30 bg-amber-500/5">
              Стандартний формат підготовки
            </Badge>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Теоретичний формат підготовки
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed text-left max-w-lg mx-auto">
              Для вашого профілю підготовка здійснюється за <strong>теоретичним конспектом</strong>, 
              історичними першоджерелами та систематизацією матеріалу.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-muted/70 border border-border text-xs text-muted-foreground text-left space-y-2">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <IconHelpCircle className="size-4 text-primary" />
              <span>Що робити далі?</span>
            </div>
            <p>1. Опрацюйте навчальний конспект теми (вкладка «Конспект»).</p>
            <p>2. Повторіть ключові дати, Універсали та історичні терміни.</p>
            <p>3. Очікуйте відкриття підсумкового вихідного тесту (post-test) викладачем.</p>
          </div>
        </Card>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] space-y-3">
        <IconLoader2 className="size-8 text-primary animate-spin" />
        <span className="text-xs text-muted-foreground font-medium">
          Завантаження 60 тестових завдань із бази даних...
        </span>
      </div>
    )
  }

  if (errorMsg || filteredQuestions.length === 0) {
    return (
      <Card className="border-border p-6 text-center space-y-4 max-w-md mx-auto">
        <div className="size-10 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
          <IconLock className="size-5" />
        </div>
        <p className="text-xs text-muted-foreground">
          {errorMsg || "У цій категорії запитань наразі немає."}
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setFilterType("ALL")
            setCurrentIndex(0)
          }}
        >
          Скинути фільтр
        </Button>
      </Card>
    )
  }

  const handleEvaluateAnswer = () => {
    if (!currentQ || isSubmitted) return

    let isCorrect = false
    let pts = 0

    if (currentQ.type === "SINGLE_CHOICE") {
      const chosen = currentQ.options.find((o) => (o.key || o.label || "A") === selectedSingle)
      isCorrect = Boolean(chosen?.isCorrect)
      pts = isCorrect ? currentQ.points || 1 : 0
    } else if (currentQ.type === "MULTIPLE_CHOICE") {
      const expectedKeys: string[] = currentQ.correctAnswers?.optionIds || []
      const correctlyChosen = selectedMulti.filter((k) => expectedKeys.includes(k)).length
      const incorrectlyChosen = selectedMulti.filter((k) => !expectedKeys.includes(k)).length
      pts = Math.max(0, correctlyChosen - incorrectlyChosen)
      isCorrect = correctlyChosen === expectedKeys.length && incorrectlyChosen === 0
    } else if (currentQ.type === "MATCHING") {
      const expectedPairs: Array<{ leftId: string; rightId: string }> = currentQ.correctAnswers?.pairs || []
      let matchCount = 0
      for (const p of matchingPairs) {
        const found = expectedPairs.find((ep) => ep.leftId === p.leftId && ep.rightId === p.rightId)
        if (found) matchCount++
      }
      pts = matchCount
      isCorrect = matchCount === expectedPairs.length
    } else if (currentQ.type === "SEQUENCE") {
      const expectedSeq: string[] = currentQ.correctAnswers?.orderedItemIds || []
      const isExact = expectedSeq.every((id, idx) => id === orderedSequence[idx])
      if (isExact) {
        pts = 3
        isCorrect = true
      } else if (expectedSeq[0] === orderedSequence[0] && expectedSeq[expectedSeq.length - 1] === orderedSequence[orderedSequence.length - 1]) {
        pts = 2
      } else if (expectedSeq[0] === orderedSequence[0] || expectedSeq[expectedSeq.length - 1] === orderedSequence[orderedSequence.length - 1]) {
        pts = 1
      }
    }

    const diffInfo = getDifficultyLabel(currentQ.difficulty)
    const awardedXp = calculateXpForAnswer(pts, currentQ.difficulty)

    setEarnedPoints(pts)
    setEarnedXp(awardedXp)
    setIsSubmitted(true)

    if (pts > 0 && isGamified) {
      earnXP(awardedXp)
      showToast(`+${awardedXp} XP (${diffInfo.label} рівень, ${diffInfo.rate} XP/бал)!`)
    }

    const studentAnswer =
      currentQ.type === "SINGLE_CHOICE"
        ? { optionId: selectedSingle }
        : currentQ.type === "MULTIPLE_CHOICE"
        ? { optionIds: selectedMulti }
        : currentQ.type === "MATCHING"
        ? { pairs: matchingPairs }
        : { orderedItemIds: orderedSequence }

    let effectiveStudentId = userId
    let effectiveStudentCode = userCode
    if ((!effectiveStudentId || !effectiveStudentCode) && typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("gamelearning_user") || localStorage.getItem("gamelearning_user_local")
        if (raw) {
          const p = JSON.parse(raw)
          if (!effectiveStudentId) effectiveStudentId = p.id || p.userId || ""
          if (!effectiveStudentCode) effectiveStudentCode = p.code || ""
        }
      } catch {}
    }

    fetch("/api/practice/attempt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: currentQ.id,
        pointsEarned: pts,
        isCorrect,
        answer: studentAnswer,
        studentId: effectiveStudentId,
        studentCode: effectiveStudentCode,
      }),
    })
      .then((r) => r.json())
      .then((resJson) => {
        if (resJson.ok && resJson.streak) {
          updateStreakState({
            currentStreak: resJson.streak.currentStreak,
            bestStreak: resJson.streak.bestStreak,
            todayQuestionsCount: resJson.streak.todayQuestionsCount,
            streakCompletedToday: resJson.streak.streakCompletedToday,
          })
          if (resJson.streak.streakIncremented) {
            showToast(`🔥 Щоденний стрік збільшено до ${resJson.streak.currentStreak} дн.! (Виконано 5/5 завдань за сьогодні)`)
          }
        }
      })
      .catch((err) => {
        console.error("Failed to persist practice attempt:", err)
      })
  }

  const handleNextQuestion = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1)
    } else {
      showToast("Ви дійшли до кінця списку завдань!")
    }
  }

  const handlePrevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <PracticeFilterBar
        filteredCount={filteredQuestions.length}
        currentSourceId={currentQ?.sourceId}
        currentIndex={currentIndex}
        filterType={filterType}
        setFilterType={setFilterType}
        onResetIndex={() => setCurrentIndex(0)}
        practiceCount={practiceCount}
        practiceRequired={practiceRequired}
      />

      {isGamified && (
        <PracticeDailyStreakBanner
          userStreak={userStreak}
          streakCompletedToday={streakCompletedToday}
          todayQuestionsCount={todayQuestionsCount}
          streakGoal={streakGoal}
        />
      )}

      <Card className="border-border shadow-xs overflow-hidden">
        <CardHeader className="p-5 pb-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-muted-foreground">
              Завдання {currentQ.sourceId} • {currentQ.externalId}
            </span>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[10px] font-mono">
                {currentQ.points || 1} {currentQ.points === 1 ? "бал" : "бали"}
              </Badge>
              {(() => {
                const diff = getDifficultyLabel(currentQ.difficulty)
                return (
                  <Badge variant="outline" className={`text-[10px] font-semibold border ${diff.badgeClass}`}>
                    {diff.label} • +{diff.rate} XP/бал
                  </Badge>
                )
              })()}
            </div>
          </div>

          <CardTitle className="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
            {currentQ.question}
          </CardTitle>

          {currentQ.instruction && (
            <p className="text-xs text-primary font-medium">
              {currentQ.instruction}
            </p>
          )}

          {currentQ.stimulusText && (
            <div className="p-4 rounded-xl bg-muted/70 border border-border space-y-1.5">
              <span className="text-[11px] font-bold text-primary flex items-center gap-1.5 uppercase tracking-wide">
                <IconFileText className="size-3.5" />
                <span>Історичне джерело:</span>
              </span>
              <p className="font-serif italic text-sm text-foreground leading-relaxed">
                {currentQ.stimulusText}
              </p>
            </div>
          )}

          {(currentQ.media.length > 0 || currentQ.mediaUrl) && (
            <div className="p-4 rounded-xl bg-muted/40 border border-border flex flex-col items-center justify-center space-y-2">
              <img
                src={currentQ.media[0]?.url || currentQ.mediaUrl}
                alt={currentQ.media[0]?.alt || "Історичне зображення"}
                className="max-h-64 rounded-xl object-contain shadow-xs border border-border"
              />
              <span className="text-[11px] text-muted-foreground italic">
                {currentQ.media[0]?.attribution || "Історичний портрет діяча"}
              </span>
            </div>
          )}
        </CardHeader>

        <CardContent className="p-5 pt-2 space-y-4">
          <PracticeQuestionAnswers
            type={currentQ.type}
            options={currentQ.options}
            correctAnswers={currentQ.correctAnswers}
            isSubmitted={isSubmitted}
            selectedSingle={selectedSingle}
            setSelectedSingle={setSelectedSingle}
            selectedMulti={selectedMulti}
            setSelectedMulti={setSelectedMulti}
            matchingPairs={matchingPairs}
            setMatchingPairs={setMatchingPairs}
            activeLeftSelected={activeLeftSelected}
            setActiveLeftSelected={setActiveLeftSelected}
            orderedSequence={orderedSequence}
            setOrderedSequence={setOrderedSequence}
          />

          {!isSubmitted && (
            <div className="pt-2">
              <Button
                onClick={handleEvaluateAnswer}
                disabled={
                  (currentQ.type === "SINGLE_CHOICE" && !selectedSingle) ||
                  (currentQ.type === "MULTIPLE_CHOICE" && selectedMulti.length === 0) ||
                  (currentQ.type === "MATCHING" && matchingPairs.length === 0)
                }
                className="w-full sm:w-auto h-11 px-8 rounded-xl font-semibold gap-2 shadow-xs cursor-pointer"
              >
                <span>Перевірити відповідь</span>
                <IconCheck className="size-4" />
              </Button>
            </div>
          )}

          {isSubmitted && (
            <div className="p-4 rounded-2xl bg-muted/80 border border-border space-y-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={earnedPoints > 0 ? "text-emerald-600 border-emerald-500/30" : "text-destructive"}>
                    {earnedPoints > 0 ? (
                      <span className="flex items-center gap-1 font-bold">
                        <IconCheck className="size-3.5" />
                        <span>+{earnedPoints} бал(ів)</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 font-bold">
                        <IconX className="size-3.5" />
                        <span>0 балів</span>
                      </span>
                    )}
                  </Badge>

                  {isGamified && earnedXp > 0 && (
                    <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500/30 font-bold">
                      +{earnedXp} XP
                    </Badge>
                  )}
                </div>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <IconRotate className="size-3.5 mr-1" />
                  Спробувати ще раз
                </Button>
              </div>

              {currentQ.explanation && (
                <div className="space-y-1 text-xs">
                  <span className="font-bold text-foreground">Пояснення:</span>
                  <p className="text-muted-foreground leading-relaxed">
                    {currentQ.explanation}
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              disabled={currentIndex === 0}
              onClick={handlePrevQuestion}
              className="gap-1 text-xs cursor-pointer"
            >
              <IconArrowLeft className="size-3.5" />
              <span>Попереднє</span>
            </Button>

            <span className="text-xs text-muted-foreground font-mono">
              {currentIndex + 1} / {filteredQuestions.length}
            </span>

            <Button
              variant="outline"
              size="sm"
              disabled={currentIndex === filteredQuestions.length - 1}
              onClick={handleNextQuestion}
              className="gap-1 text-xs cursor-pointer"
            >
              <span>Наступне</span>
              <IconArrowRight className="size-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
