"use client"

import * as React from "react"
import { useUser } from "@/context/UserContext"
import { QuizTheoryView } from "@/components/quiz/QuizTheoryView"
import { QuizQuestionView } from "@/components/quiz/QuizQuestionView"
import { QuizResultView } from "@/components/quiz/QuizResultView"

const OPTIONS = [
  { id: "A", text: "-1, 3" },
  { id: "B", text: "1, 3" },
  { id: "C", text: "-3, 1" },
  { id: "D", text: "3, -1" },
]

export function QuizScreen() {
  const { handleStudyComplete } = useUser()
  const [activeScreen, setActiveScreen] = React.useState<"theory" | "quiz" | "result">("theory")
  const [selectedOption, setSelectedOption] = React.useState<string | null>("B")

  if (activeScreen === "result") {
    return <QuizResultView onContinue={handleStudyComplete} />
  }

  if (activeScreen === "quiz") {
    return (
      <QuizQuestionView
        options={OPTIONS}
        selectedOption={selectedOption}
        onSelectOption={setSelectedOption}
        onBackToTheory={() => setActiveScreen("theory")}
        onCheckAnswer={() => setActiveScreen("result")}
      />
    )
  }

  return <QuizTheoryView onStartQuiz={() => setActiveScreen("quiz")} />
}
