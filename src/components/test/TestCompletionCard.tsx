"use client"

import * as React from "react"
import { IconCheck, IconArrowRight } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface TestCompletionCardProps {
  isPreTest: boolean
  userGroup: string
  preTestScore: number | null
  calculatedScore: number
  calculatedCorrect: number
  totalQuestions: number
  calculatedDelta: number | null
  onContinue: () => void
}

export function TestCompletionCard({
  isPreTest,
  userGroup,
  preTestScore,
  calculatedScore,
  calculatedCorrect,
  totalQuestions,
  calculatedDelta,
  onContinue,
}: TestCompletionCardProps) {
  const deltaVal = calculatedDelta ?? (preTestScore !== null ? calculatedScore - preTestScore : 0)

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200">
      <Card className="w-full max-w-lg border-border text-center p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="mx-auto size-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600">
          <IconCheck className="size-7 stroke-[2.5]" />
        </div>

        <div className="space-y-2">
          <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 text-xs">
            Результат збережено у базі даних
          </Badge>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {isPreTest ? "Вхідне тестування завершено!" : "Вихідний тест (Post-test) пройдено!"}
          </h2>

          {!isPreTest ? (
            <div className="p-4 rounded-2xl bg-muted/70 border border-border space-y-3 text-left">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Оцінка динаміки знань:</span>
                <Badge variant="secondary" className="font-mono text-[10px]">
                  {userGroup === "experimental" ? "Експериментальна група" : "Контрольна група"}
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-2.5 rounded-xl bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block uppercase font-mono">Pre-test</span>
                  <span className="text-base sm:text-lg font-extrabold text-foreground">{preTestScore ?? 0}%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block uppercase font-mono">Post-test</span>
                  <span className="text-base sm:text-lg font-extrabold text-primary">{calculatedScore}%</span>
                </div>
                <div className="p-2.5 rounded-xl bg-card border border-border">
                  <span className="text-[10px] text-muted-foreground block uppercase font-mono">Приріст (Δ)</span>
                  <span className={`text-base sm:text-lg font-extrabold ${deltaVal >= 0 ? "text-emerald-600" : "text-amber-600"}`}>
                    {deltaVal >= 0 ? `+${deltaVal}%` : `${deltaVal}%`}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-muted-foreground text-center pt-1">
                Правильних відповідей: {calculatedCorrect} з {totalQuestions}. Дані зафіксовано для науково-педагогічного аналізу.
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-2xl bg-muted/70 border border-border flex items-center justify-around">
              <div>
                <span className="text-[10px] text-muted-foreground block uppercase font-mono">Правильних</span>
                <span className="text-lg font-extrabold text-foreground">{calculatedCorrect} / {totalQuestions}</span>
              </div>
              <div className="h-8 w-px bg-border" />
              <div>
                <span className="text-[10px] text-muted-foreground block uppercase font-mono">Результат</span>
                <span className="text-lg font-extrabold text-primary">{calculatedScore}%</span>
              </div>
            </div>
          )}

          <p className="text-xs text-muted-foreground leading-relaxed pt-1">
            {isPreTest
              ? userGroup === "experimental"
                ? "Вам відкрито доступ до теоретичного конспекту та інтерактивної бази 60 тестових завдань!"
                : "Вам відкрито доступ до теоретичного конспекту теми."
              : "Дякуємо за проходження навчального курсу та участь у науковому дослідженні!"}
          </p>
        </div>

        <div className="pt-2 border-t border-border">
          <Button
            onClick={onContinue}
            className="w-full rounded-xl h-11 text-xs sm:text-sm font-semibold gap-2 shadow-xs cursor-pointer"
          >
            <span>
              {isPreTest
                ? userGroup === "experimental"
                  ? "Перейти до тестів та конспекту"
                  : "Перейти до конспекту теми"
                : "Пройти коротке опитування (1 хв) →"}
            </span>
            <IconArrowRight className="size-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
