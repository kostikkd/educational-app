"use client"

import * as React from "react"
import Link from "next/link"
import { useUser } from "@/context/UserContext"
import { PrePostTestScreen } from "@/components/screens/PrePostTestScreen"
import { QuizScreen } from "@/components/screens/QuizScreen"
import { PRE_TEST_QUESTIONS, POST_TEST_QUESTIONS } from "@/data/mockData"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { IconCheck, IconArrowRight, IconBook } from "@tabler/icons-react"

export default function StudyPage() {
  const { currentStage, setCurrentStage } = useUser()

  if (currentStage === "pre_test") {
    return <PrePostTestScreen type="pre_test" questions={PRE_TEST_QUESTIONS} />
  }

  if (currentStage === "study") {
    return <QuizScreen />
  }

  if (currentStage === "post_test") {
    return <PrePostTestScreen type="post_test" questions={POST_TEST_QUESTIONS} />
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 max-w-xl mx-auto text-center space-y-6 animate-in fade-in duration-200">
      <Card className="p-6 sm:p-8 space-y-5 border-border/80 shadow-md">
        <div className="size-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
          {currentStage === "completed" ? (
            <IconCheck className="size-6 stroke-[3] text-emerald-500" />
          ) : (
            <IconBook className="size-6" />
          )}
        </div>

        <div className="space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {currentStage === "completed"
              ? "Дослідження успішно завершено!"
              : "Розпочніть з вхідного тестування"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {currentStage === "completed"
              ? "Ви пройшли всі три етапи (вхідний тест, навчальний модуль та вихідний тест). Ваші результати збережені в базі даних дослідження."
              : "Для початку навчання приєднайтесь до курсу на сторінці 'Курси' або розпочніть вхідний тест."}
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          {currentStage === "completed" ? (
            <Link
              href="/profile"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background font-bold text-sm shadow-xs hover:bg-foreground/90 transition-colors"
            >
              <span>Переглянути результати у профілі</span>
              <IconArrowRight className="size-4" />
            </Link>
          ) : (
            <>
              <Button onClick={() => setCurrentStage("pre_test")} className="gap-2 font-bold">
                <span>Розпочати вхідний тест</span>
                <IconArrowRight className="size-4" />
              </Button>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors"
              >
                Перейти до курсу
              </Link>
            </>
          )}
        </div>
      </Card>
    </div>
  )
}
