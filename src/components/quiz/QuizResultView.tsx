"use client"

import * as React from "react"
import Link from "next/link"
import { IconArrowRight, IconCheck, IconClock, IconTrophy } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

interface QuizResultViewProps {
  onContinue: () => void
}

export function QuizResultView({ onContinue }: QuizResultViewProps) {
  return (
    <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center space-y-4">
            <div className="size-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center shadow-xs">
              <IconTrophy className="size-8" />
            </div>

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
                onClick={onContinue}
                className="h-11 px-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm gap-2 shadow-xs cursor-pointer"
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
