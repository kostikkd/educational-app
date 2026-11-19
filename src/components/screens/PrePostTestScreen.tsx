"use client"

import * as React from "react"
import { IconLoader2 } from "@tabler/icons-react"
import type { Question } from "@/data/mockData"
import { useUser } from "@/context/UserContext"
import { PostTestSurvey } from "@/components/screens/PostTestSurvey"
import { TestLockedState } from "@/components/test/TestLockedState"
import { TestCompletionCard } from "@/components/test/TestCompletionCard"
import { TestQuestionCard } from "@/components/test/TestQuestionCard"

interface DbQuestionItem {
  id: string
  index: number
  externalId: string
  sourceId: number
  question: string
  instruction?: string
  stimulusType?: string
  stimulusText?: string
  mediaUrl?: string
  points: number
  options: string[]
  optionsMeta: Array<{ id: string; key: string; label: string; text: string }>
}

interface PrePostTestScreenProps {
  type: "pre_test" | "post_test"
  questions?: Question[]
  onComplete?: (scorePercentage: number, correctCount: number) => void
}

export function PrePostTestScreen({
  type,
  questions: propQuestions,
  onComplete: propComplete,
}: PrePostTestScreenProps) {
  const {
    userGroup,
    preTestScore,
    hasPostTest,
    conspectusRead,
    isPostTestUnlocked,
    practiceCount,
    practiceRequired,
    handlePreTestComplete,
    handlePostTestComplete,
    showToast,
    updateStreakState,
    refreshStatus,
    userId,
    userCode,
  } = useUser()

  const isPreTest = type === "pre_test"

  const [dbQuestions, setDbQuestions] = React.useState<DbQuestionItem[]>([])
  const [loadingQuestions, setLoadingQuestions] = React.useState(true)
  const [currentIndex, setCurrentIndex] = React.useState(0)
  const [selectedAnswers, setSelectedAnswers] = React.useState<Record<number, number>>({})
  const [isFinished, setIsFinished] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [calculatedScore, setCalculatedScore] = React.useState<number>(0)
  const [calculatedCorrect, setCalculatedCorrect] = React.useState<number>(0)
  const [calculatedDelta, setCalculatedDelta] = React.useState<number | null>(null)
  const [showSurvey, setShowSurvey] = React.useState<boolean>(false)
  const [startTime] = React.useState<number>(Date.now())

  React.useEffect(() => {
    let isMounted = true
    async function loadTestQuestions() {
      try {
        const mode = isPreTest ? "pre_test" : "post_test"
        const res = await fetch(`/api/questions?mode=${mode}`)
        const json = await res.json()
        if (isMounted && json.ok && Array.isArray(json.questions) && json.questions.length > 0) {
          setDbQuestions(json.questions)
        }
      } catch (err) {
        console.warn(`Could not load DB ${type} questions:`, err)
      } finally {
        if (isMounted) setLoadingQuestions(false)
      }
    }
    loadTestQuestions()
    return () => {
      isMounted = false
    }
  }, [isPreTest, type])

  if (!isPreTest && !isPostTestUnlocked && !hasPostTest) {
    return (
      <TestLockedState
        userGroup={userGroup}
        conspectusRead={conspectusRead}
        practiceCount={practiceCount}
        practiceRequired={practiceRequired}
      />
    )
  }

  const activeQuestions: Array<{
    id: string | number
    question: string
    options: string[]
    optionsMeta?: Array<{ id: string; key: string; label: string; text: string }>
    correctIndex?: number
  }> = dbQuestions.length > 0 ? dbQuestions : (propQuestions && propQuestions.length > 0 ? propQuestions : [])

  const currentQuestion = activeQuestions[currentIndex]
  const isLastQuestion = currentIndex === activeQuestions.length - 1
  const hasSelected = selectedAnswers[currentIndex] !== undefined

  const handleSelect = (idx: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: idx,
    }))
  }

  const handleNext = async () => {
    if (!hasSelected) return

    if (isLastQuestion) {
      setIsSubmitting(true)
      const durationMs = Date.now() - startTime

      const answersPayload = activeQuestions.map((q, idx) => {
        const selectedOptIdx = selectedAnswers[idx] ?? 0
        const selectedMeta = q.optionsMeta ? q.optionsMeta[selectedOptIdx] : null

        return {
          questionId: String(q.id),
          selectedOptionId: selectedMeta?.id,
          selectedOptionKey: selectedMeta?.key || String.fromCharCode(65 + selectedOptIdx),
          selectedOptionIndex: selectedOptIdx,
        }
      })

      try {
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

          if (!effectiveStudentId || !effectiveStudentCode) {
            try {
              const match = document.cookie.match(/gamelearning_user=([^;]+)/)
              if (match) {
                const p = JSON.parse(decodeURIComponent(match[1]))
                if (!effectiveStudentId) effectiveStudentId = p.id || p.userId || ""
                if (!effectiveStudentCode) effectiveStudentCode = p.code || ""
              }
            } catch {}
          }
        }

        const submitType = isPreTest ? "PRE_TEST" : "POST_TEST"
        const res = await fetch("/api/tests/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: submitType,
            durationMs,
            answers: answersPayload,
            studentId: effectiveStudentId,
            studentCode: effectiveStudentCode,
          }),
        })
        const json = await res.json()

        if (json.ok) {
          setCalculatedScore(json.percentage)
          setCalculatedCorrect(json.score)
          if (!isPreTest && preTestScore !== null) {
            setCalculatedDelta(json.percentage - preTestScore)
          }
          setIsFinished(true)

          if (json.streak) {
            updateStreakState({
              currentStreak: json.streak.currentStreak,
              bestStreak: json.streak.bestStreak,
              todayQuestionsCount: json.streak.todayQuestionsCount,
              streakCompletedToday: json.streak.streakCompletedToday,
            })
          }

          if (isPreTest) {
            showToast(`Вхідний тест збережено в БД! Результат: ${json.percentage}% (${json.score}/${json.maxScore})`)
          } else {
            showToast(`🎉 Вихідний тест (Post-test) збережено в БД! Результат: ${json.percentage}%`)
          }
          await refreshStatus()
        } else {
          showToast(`❌ Помилка збереження результату: ${json.error || "Будь ласка, спробуйте ще раз"}`)
        }
      } catch {
        showToast("❌ Мережева помилка під час збереження тесту. Перевірте з'єднання та натисніть «Завершити тест» ще раз.")
      } finally {
        setIsSubmitting(false)
      }
    } else {
      setCurrentIndex((prev) => prev + 1)
    }
  }

  const handleFinishRedirect = () => {
    if (propComplete) {
      propComplete(calculatedScore, calculatedCorrect)
    } else if (isPreTest) {
      handlePreTestComplete(calculatedScore)
    } else {
      if (!showSurvey) {
        setShowSurvey(true)
        return
      }
      handlePostTestComplete(calculatedScore)
    }
  }

  if (loadingQuestions) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[350px] space-y-3">
        <IconLoader2 className="size-8 text-primary animate-spin" />
        <span className="text-xs text-muted-foreground font-medium">
          {isPreTest ? "Завантаження вхідного тестування..." : "Завантаження вихідного тестування (Post-test)..."}
        </span>
      </div>
    )
  }

  if (activeQuestions.length === 0) {
    return (
      <div className="max-w-md mx-auto p-6 text-center space-y-3">
        <p className="text-xs text-muted-foreground">Питання тесту тимчасово недоступні.</p>
      </div>
    )
  }

  if (isFinished) {
    if (!isPreTest && showSurvey) {
      return (
        <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
          <PostTestSurvey
            userGroup={userGroup}
            onComplete={() => {
              if (propComplete) {
                propComplete(calculatedScore, calculatedCorrect)
              } else {
                handlePostTestComplete(calculatedScore)
              }
            }}
          />
        </div>
      )
    }

    return (
      <TestCompletionCard
        isPreTest={isPreTest}
        userGroup={userGroup}
        preTestScore={preTestScore}
        calculatedScore={calculatedScore}
        calculatedCorrect={calculatedCorrect}
        totalQuestions={activeQuestions.length}
        calculatedDelta={calculatedDelta}
        onContinue={handleFinishRedirect}
      />
    )
  }

  return (
    <TestQuestionCard
      isPreTest={isPreTest}
      question={currentQuestion}
      currentIndex={currentIndex}
      totalQuestions={activeQuestions.length}
      selectedOptionIndex={selectedAnswers[currentIndex]}
      isSubmitting={isSubmitting}
      isLastQuestion={isLastQuestion}
      onSelectOption={handleSelect}
      onNext={handleNext}
    />
  )
}
