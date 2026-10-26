"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconCheck,
  IconArrowRight,
  IconArrowLeft,
  IconClock,
  IconLock,
  IconTrophy,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { useUser } from "@/context/UserContext"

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

export function QuizScreen() {
  const { handleStudyComplete } = useUser()

  // Sub-screens: "theory" | "quiz" | "result"
  const [activeScreen, setActiveScreen] = React.useState<"theory" | "quiz" | "result">("theory")
  const [selectedOption, setSelectedOption] = React.useState<string | null>("B")

  // Question options for 3x^2 - 6x - 9 = 0
  const options = [
    { id: "A", text: "-1, 3" },
    { id: "B", text: "1, 3" },
    { id: "C", text: "-3, 1" },
    { id: "D", text: "3, -1" },
  ]

  // ==========================================
  // SCREEN 3: RESULT SCREEN (Bottom right of screenshot)
  // ==========================================
  if (activeScreen === "result") {
    return (
      <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Trophy + Circular progress */}
            <div className="md:col-span-5 flex flex-col items-center justify-center space-y-4">
              <div className="size-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center shadow-xs">
                <IconTrophy className="size-8" />
              </div>

              {/* Circular Gauge */}
              <div className="relative size-36 flex items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-muted"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    className="stroke-primary"
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - 0.86)}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold text-foreground">86%</span>
                </div>
              </div>
            </div>

            {/* Right: Message & Stats */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  Чудовий результат!
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Ти впорався з завданнями. Продовжуй у тому ж дусі!
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-muted border border-border space-y-1">
                <span className="text-xs text-muted-foreground">Правильних відповідей</span>
                <div className="text-2xl font-bold text-foreground">
                  43 / <span className="text-lg text-muted-foreground">50</span>
                </div>
              </div>

              {/* Meta stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-muted border border-border flex items-center gap-3">
                  <div className="size-8 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
                    <IconClock className="size-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground block">Час</span>
                    <span className="text-xs font-bold text-foreground">18 хв</span>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-muted border border-border flex items-center gap-3">
                  <div className="size-8 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
                    <IconCheck className="size-4 stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-[10px] text-muted-foreground block">Складність</span>
                    <span className="text-xs font-bold text-foreground">Середній</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={handleStudyComplete}
                  className="h-11 px-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm gap-2 shadow-xs"
                >
                  <span>Продовжити</span>
                  <IconArrowRight className="size-4" />
                </Button>
                <Link
                  href="/courses"
                  className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-border bg-card text-xs sm:text-sm font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  До головної
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==========================================
  // SCREEN 2: PRACTICE / QUESTION SOLVER (Middle right in screenshot)
  // ==========================================
  if (activeScreen === "quiz") {
    return (
      <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
        {/* Top Header / Progress bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => setActiveScreen("theory")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            <IconArrowLeft className="size-4" />
            <span>Назад</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-foreground">4 / 10</span>
            <div className="w-24 sm:w-36 h-2 rounded-full bg-muted overflow-hidden border border-border">
              <div className="h-full bg-primary rounded-full w-[40%]" />
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
              <IconClock className="size-3.5" />
              <span>08:24</span>
            </div>
          </div>
        </div>

        {/* Question Container Card */}
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted border border-border text-[11px] font-semibold text-primary">
            Практика
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Розв&apos;яжи рівняння: <span className="font-serif italic font-bold">3x² − 6x − 9 = 0</span>
            </h2>
          </div>

          {/* 4 Answer Options in 2x2 grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {options.map((opt) => {
              const isSelected = selectedOption === opt.id

              return (
                <button
                  key={opt.id}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`flex items-center justify-between p-4 rounded-2xl border text-sm transition-all duration-150 ${
                    isSelected
                      ? "border-primary bg-card ring-2 ring-primary/20 text-foreground font-medium"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`size-7 rounded-xl flex items-center justify-center text-xs font-bold transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground border border-border"
                      }`}
                    >
                      {opt.id}
                    </span>
                    <span className="font-mono text-sm text-foreground">{opt.text}</span>
                  </div>

                  {/* Radio dot */}
                  <div
                    className={`size-5 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected ? "border-primary" : "border-border"
                    }`}
                  >
                    {isSelected && <div className="size-2.5 rounded-full bg-primary" />}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-6 border-t border-border">
            <button
              onClick={() => setActiveScreen("theory")}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border text-xs font-semibold text-muted-foreground hover:bg-muted transition-colors"
            >
              <IconArrowLeft className="size-4" />
              <span>Попереднє</span>
            </button>

            <Button
              onClick={() => setActiveScreen("result")}
              className="h-11 px-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm gap-2 shadow-xs"
            >
              <span>Перевірити</span>
              <IconArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // ==========================================
  // SCREEN 1: THEORY / FORMULA VIEW (Middle left in screenshot)
  // ==========================================
  return (
    <div className="flex flex-1 flex-col max-w-6xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Top Breadcrumb/Step Bar */}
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
        {/* Left Step Roadmap */}
        <div className="lg:col-span-3 rounded-3xl border border-border bg-card p-4 space-y-1.5 shadow-sm">
          {DEFAULT_STEPS.map((step) => {
            return (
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
            )
          })}
        </div>

        {/* Right Content: Theory & Formula Card */}
        <div className="lg:col-span-9 rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Квадратичні рівняння
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
              Розглянь основні поняття та формули, які допоможуть тобі розв&apos;язувати задачі.
            </p>
          </div>

          {/* Formula Display Box */}
          <div className="rounded-2xl border border-border bg-muted p-6 space-y-4">
            <span className="text-xs font-bold text-foreground uppercase tracking-wider block">
              Основна формула
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* Formula display */}
              <div className="sm:col-span-7 bg-card p-5 rounded-2xl border border-border flex items-center justify-center text-center">
                <div className="font-serif italic text-lg sm:text-xl font-bold text-foreground">
                  x = <span className="inline-flex flex-col text-center align-middle mx-1">
                    <span className="border-b border-foreground pb-1 px-1">−b ± √(b² − 4ac)</span>
                    <span className="pt-1">2a</span>
                  </span>
                </div>
              </div>

              {/* Explanation side */}
              <div className="sm:col-span-5 space-y-1.5 text-xs text-muted-foreground">
                <span className="font-bold text-foreground block mb-1">Де:</span>
                <p><span className="font-mono font-semibold text-foreground">a</span> — коефіцієнт при x²</p>
                <p><span className="font-mono font-semibold text-foreground">b</span> — коефіцієнт при x</p>
                <p><span className="font-mono font-semibold text-foreground">c</span> — вільний член</p>
              </div>
            </div>
          </div>

          {/* Example Box */}
          <div className="p-4 rounded-2xl border border-border bg-card space-y-3">
            <span className="text-xs font-bold text-foreground block">Приклад</span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="font-serif italic text-sm sm:text-base font-semibold text-foreground">
                Розв&apos;яжи рівняння: 2x² − 4x − 6 = 0
              </span>

              <Button
                onClick={() => setActiveScreen("quiz")}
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
