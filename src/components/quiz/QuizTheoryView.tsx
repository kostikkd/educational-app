"use client"

import * as React from "react"
import Link from "next/link"
import { IconArrowLeft, IconArrowRight, IconCheck, IconLock } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

interface StepItem {
  id: number
  title: string
  completed: boolean
  active: boolean
  locked: boolean
}

const DEFAULT_STEPS: StepItem[] = [
  { id: 1, title: "Теорія", completed: true, active: false, locked: false },
  { id: 2, title: "Теорія", completed: true, active: false, locked: false },
  { id: 3, title: "Приклад", completed: true, active: false, locked: false },
  { id: 4, title: "Практика", completed: false, active: true, locked: false },
  { id: 5, title: "Закріплення", completed: false, active: false, locked: true },
  { id: 6, title: "Тест", completed: false, active: false, locked: true },
]

interface QuizTheoryViewProps {
  onStartQuiz: () => void
}

export function QuizTheoryView({ onStartQuiz }: QuizTheoryViewProps) {
  return (
    <div className="flex flex-1 flex-col max-w-6xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <IconArrowLeft className="size-4" />
          <span>До списку тем</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-foreground">3 / 5</span>
          <div className="w-24 sm:w-32 h-2 rounded-full bg-muted overflow-hidden border border-border">
            <div className="h-full bg-primary rounded-full w-[60%]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 rounded-3xl border border-border bg-card p-4 space-y-1.5 shadow-sm">
          {DEFAULT_STEPS.map((step) => (
            <div
              key={step.id}
              className={`flex items-center justify-between p-2.5 rounded-2xl text-xs font-medium transition-all ${
                step.active
                  ? "bg-primary/10 text-primary font-bold"
                  : step.completed
                  ? "text-foreground hover:bg-muted"
                  : "text-muted-foreground/60"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`size-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                    step.active
                      ? "bg-primary text-primary-foreground"
                      : step.completed
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id}
                </span>
                <span>{step.title}</span>
              </div>

              {step.completed && <IconCheck className="size-4 text-primary stroke-[3]" />}
              {step.locked && <IconLock className="size-3.5 text-muted-foreground/50" />}
            </div>
          ))}
        </div>

        <div className="lg:col-span-9 rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Квадратичні рівняння
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
              Розглянь основні поняття та формули, які допоможуть тобі розв&apos;язувати задачі.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-muted p-6 space-y-4">
            <span className="text-xs font-bold text-foreground uppercase tracking-wider block">
              Основна формула
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 bg-card p-5 rounded-2xl border border-border flex items-center justify-center text-center">
                <div className="font-serif italic text-lg sm:text-xl font-bold text-foreground">
                  x = <span className="inline-flex flex-col text-center align-middle mx-1">
                    <span className="border-b border-foreground pb-1 px-1">−b ± √(b² − 4ac)</span>
                    <span className="pt-1">2a</span>
                  </span>
                </div>
              </div>

              <div className="sm:col-span-5 space-y-1.5 text-xs text-muted-foreground">
                <span className="font-bold text-foreground block mb-1">Де:</span>
                <p><span className="font-mono font-semibold text-foreground">a</span> — коефіцієнт при x²</p>
                <p><span className="font-mono font-semibold text-foreground">b</span> — коефіцієнт при x</p>
                <p><span className="font-mono font-semibold text-foreground">c</span> — вільний член</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-border bg-card space-y-3">
            <span className="text-xs font-bold text-foreground block">Приклад</span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-serif italic text-sm sm:text-base font-semibold text-foreground">
                Розв&apos;яжи рівняння: 2x² − 4x − 6 = 0
              </span>

              <Button
                onClick={onStartQuiz}
                className="h-10 px-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-xs gap-1.5 self-start sm:self-auto shadow-xs"
              >
                <span>Розв&apos;язати</span>
                <IconArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
