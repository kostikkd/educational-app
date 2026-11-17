"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconCheck,
  IconX,
  IconArrowRight,
  IconArrowLeft,
  IconSparkles,
  IconBook,
  IconFlame,
  IconHelpCircle,
  IconLock,
  IconRotate,
  IconPhoto,
  IconFileText,
  IconListNumbers,
  IconLayersLinked,
  IconLoader2,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useUser } from "@/context/UserContext"
import {
  getDifficultyLabel,
  getDifficultyXpRate,
  calculateXpForAnswer,
} from "@/lib/quizEvaluator"

interface QuestionOption {
  id: string
  key?: string
  label?: string
  text: string
  isCorrect?: boolean
  subGroup?: "LEFT" | "RIGHT"
  matchKey?: string
}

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
  } = useUser()
  const isExperimental = userGroup === "experimental"
  const isGamified = isExperimental

  const [questions, setQuestions] = React.useState<PracticeQuestion[]>([])
  const [loading, setLoading] = React.useState(true)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)

  // Current question index in practice session
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [selectedSingle, setSelectedSingle] = React.useState<string | null>(null)
  const [selectedMulti, setSelectedMulti] = React.useState<string[]>([])
  const [matchingPairs, setMatchingPairs] = React.useState<Array<{ leftId: string; rightId: string }>>([])
  const [activeLeftSelected, setActiveLeftSelected] = React.useState<string | null>(null)
  const [orderedSequence, setOrderedSequence] = React.useState<string[]>([])

  // State of current question attempt
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [earnedPoints, setEarnedPoints] = React.useState(0)
  const [earnedXp, setEarnedXp] = React.useState(0)
  const [filterType, setFilterType] = React.useState<string>("ALL")

  // Load questions from DB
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
      } catch (err: any) {
        if (isMounted) setErrorMsg(err.message || "Помилка зв'язку з базою даних")
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    load()
    return () => {
      isMounted = false
    }
  }, [])

  // Filtered question set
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

  // Reset answer states on question change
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

  // If student is in Control Group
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
        <div className="space-y-1">
          <h3 className="text-base font-bold text-foreground">Доступ обмежено</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {errorMsg || "Запитання не знайдено або вхідний тест ще не пройдено."}
          </p>
        </div>
      </Card>
    )
  }

  // Answer validation logic
  const handleCheckAnswer = () => {
    if (!currentQ || isSubmitted) return

    let isCorrect = false
    let pts = 0

    if (currentQ.type === "SINGLE_CHOICE") {
      const correctOpt = currentQ.options.find((o) => o.isCorrect) || currentQ.options[0]
      const expectedKey = currentQ.correctAnswers?.optionId || correctOpt?.key
      isCorrect = selectedSingle === expectedKey
      pts = isCorrect ? (currentQ.points || 1) : 0
    } else if (currentQ.type === "MULTIPLE_CHOICE") {
      const expectedIds: string[] = currentQ.correctAnswers?.optionIds || []
      const correctMatches = selectedMulti.filter((k) => expectedIds.includes(k)).length
      pts = correctMatches
      isCorrect = correctMatches === expectedIds.length && selectedMulti.length === expectedIds.length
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

    // Asynchronously persist attempt & update daily streak progress in PostgreSQL
    const studentAnswer =
      currentQ.type === "SINGLE_CHOICE"
        ? { optionId: selectedSingle }
        : currentQ.type === "MULTIPLE_CHOICE"
        ? { optionIds: selectedMulti }
        : currentQ.type === "MATCHING"
        ? { pairs: matchingPairs }
        : { orderedItemIds: orderedSequence }

    fetch("/api/practice/attempt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: currentQ.id,
        pointsEarned: pts,
        isCorrect,
        answer: studentAnswer,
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
      {/* Category Pills Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-card border border-border shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 gap-1.5 py-1 px-2.5">
              <IconSparkles className="size-3.5" />
              <span>База завдань ({filteredQuestions.length})</span>
            </Badge>
            <span className="text-xs text-muted-foreground font-mono">
              №{currentQ?.sourceId || currentIndex + 1} ({currentIndex + 1} із {filteredQuestions.length})
            </span>
          </div>

          {/* Progress bar towards 20 questions for Post-test unlock */}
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
                style={{ width: `${Math.min(100, Math.round((practiceCount / practiceRequired) * 100))}%` }}
              />
            </div>
            {practiceCount >= practiceRequired && (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Виконано</span>
            )}
          </div>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { id: "ALL", label: "Усі 60" },
            { id: "SINGLE_CHOICE", label: "Тести 1 із 4" },
            { id: "SOURCES", label: "Джерела" },
            { id: "PORTRAITS", label: "Портрети" },
            { id: "MATCHING", label: "Відповідності" },
            { id: "SEQUENCE", label: "Послідовності" },
            { id: "MULTIPLE_CHOICE", label: "3 із 5" },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilterType(f.id)
                setCurrentIndex(0)
              }}
              className={`px-2.5 py-1 rounded-lg transition-colors font-medium text-[11px] ${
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

      {/* Daily Streak Goal Bar */}
      {isGamified && (
        <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-3">
            <div
              className={`size-9 rounded-xl flex items-center justify-center shrink-0 border ${
                streakCompletedToday
                  ? "bg-amber-500 text-background border-amber-500"
                  : "bg-amber-500/10 text-amber-600 border-amber-500/20"
              }`}
            >
              <IconFlame className={`size-5 ${streakCompletedToday ? "animate-bounce" : ""}`} />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-foreground">
                  Щоденний стрік: <span className="text-amber-600 dark:text-amber-400 font-mono font-extrabold">{userStreak} дн.</span>
                </span>
                {streakCompletedToday ? (
                  <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30 font-semibold">
                    ✓ Виконано сьогодні (5/5)
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-[10px] bg-amber-500/10 text-amber-600 border-amber-500/30 font-semibold">
                    Ціль дня: 5 завдань
                  </Badge>
                )}
              </div>
              <p className="text-[11px] text-muted-foreground">
                {streakCompletedToday
                  ? "Стрік на сьогодні зараховано! Продовжуйте тренування для здобуття додаткового XP."
                  : `Виконайте ще ${Math.max(0, streakGoal - todayQuestionsCount)} ${
                      Math.max(0, streakGoal - todayQuestionsCount) === 1 ? "завдання" : "завдань"
                    } сьогодні, щоб додати +1 до щоденного стріку!`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
            <div className="w-28 sm:w-36 h-2 rounded-full bg-muted border border-border overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  streakCompletedToday ? "bg-emerald-500" : "bg-amber-500"
                }`}
                style={{ width: `${Math.min(100, (todayQuestionsCount / streakGoal) * 100)}%` }}
              />
            </div>
            <span className="text-xs font-mono font-bold text-foreground">
              {Math.min(todayQuestionsCount, streakGoal)}/{streakGoal}
            </span>
          </div>
        </div>
      )}

      {/* Main Question Card */}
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

          {/* Stimulus Quote Box */}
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

          {/* Media Portrait Attachment */}
          {(currentQ.media.length > 0 || currentQ.mediaUrl) && (
            <div className="p-4 rounded-xl bg-muted/40 border border-border flex flex-col items-center justify-center space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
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
          {/* 1. SINGLE CHOICE OPTIONS */}
          {currentQ.type === "SINGLE_CHOICE" && (
            <div className="space-y-2">
              {currentQ.options.map((opt) => {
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
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all ${itemClass}`}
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
          )}

          {/* 2. MULTIPLE CHOICE OPTIONS */}
          {currentQ.type === "MULTIPLE_CHOICE" && (
            <div className="space-y-2">
              {currentQ.options.map((opt) => {
                const optKey = opt.key || opt.id
                const isSelected = selectedMulti.includes(optKey)
                const isExpected = (currentQ.correctAnswers?.optionIds || []).includes(optKey)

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
                    className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all ${itemClass}`}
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
          )}

          {/* 3. MATCHING (Логічні пари) */}
          {currentQ.type === "MATCHING" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Left items */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-muted-foreground uppercase">1-й стовпчик:</span>
                  {currentQ.options.filter((o) => o.subGroup === "LEFT").map((left) => {
                    const matchedRightKey = matchingPairs.find((p) => p.leftId === left.key)?.rightId
                    const isSelectedLeft = activeLeftSelected === left.key

                    return (
                      <button
                        key={left.id}
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => setActiveLeftSelected(left.key || left.id)}
                        className={`w-full p-3 rounded-xl border text-left text-xs transition-colors flex items-center justify-between ${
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

                {/* Right items */}
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-muted-foreground uppercase">2-й стовпчик:</span>
                  {currentQ.options.filter((o) => o.subGroup === "RIGHT").map((right) => {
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
                        className="w-full p-3 rounded-xl border border-border bg-card hover:bg-muted/40 text-left text-xs transition-colors flex items-center gap-2"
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
                    className="text-destructive underline text-[11px] ml-auto"
                  >
                    Скинути всі пари
                  </button>
                </div>
              )}
            </div>
          )}

          {/* 4. SEQUENCE (Послідовність) */}
          {currentQ.type === "SEQUENCE" && (
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground">
                Порядок подій зверху вниз (1-а подія найвища):
              </p>
              <div className="space-y-2">
                {orderedSequence.map((itemKey, idx) => {
                  const opt = currentQ.options.find((o) => o.key === itemKey)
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
                            className="h-7 w-7 p-0"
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
                            className="h-7 w-7 p-0"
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
          )}

          {/* Explanation Box (Revealed upon submission) */}
          {isSubmitted && (
            <div className="p-4 rounded-xl bg-muted/80 border border-border space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <IconHelpCircle className="size-4 text-primary" />
                  <span>Пояснення до відповіді:</span>
                </span>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={earnedPoints > 0 ? "text-emerald-600 border-emerald-500/30" : "text-destructive"}>
                    {earnedPoints > 0 ? `+${earnedPoints} бал(и)` : "0 балів"}
                  </Badge>
                  {isGamified && earnedPoints > 0 && (
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30 font-bold">
                      +{earnedXp} XP
                    </Badge>
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {currentQ.explanation || "Правильна відповідь зафіксована у ключах програми підготовки до ЗНО."}
              </p>
            </div>
          )}

          {/* Action Footer */}
          <div className="pt-4 flex items-center justify-between border-t border-border mt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevQuestion}
              disabled={currentIndex === 0}
              className="gap-1.5 text-xs"
            >
              <IconArrowLeft className="size-3.5" />
              <span>Попереднє</span>
            </Button>

            {!isSubmitted ? (
              <Button
                onClick={handleCheckAnswer}
                disabled={
                  (currentQ.type === "SINGLE_CHOICE" && !selectedSingle) ||
                  (currentQ.type === "MULTIPLE_CHOICE" && selectedMulti.length === 0) ||
                  (currentQ.type === "MATCHING" && matchingPairs.length === 0)
                }
                className="gap-1.5 text-xs font-semibold px-5"
              >
                <span>Перевірити відповідь</span>
                <IconCheck className="size-3.5" />
              </Button>
            ) : (
              <Button
                onClick={handleNextQuestion}
                className="gap-1.5 text-xs font-semibold px-5"
              >
                <span>Наступне завдання</span>
                <IconArrowRight className="size-3.5" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
