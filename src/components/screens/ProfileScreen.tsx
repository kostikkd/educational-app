"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconCheck,
  IconArrowRight,
  IconClock,
} from "@tabler/icons-react"
import { useUser } from "@/context/UserContext"

export function ProfileScreen() {
  const { userName } = useUser()

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Greeting Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Привіт!
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Твій прогрес у навчанні
        </p>
      </div>

      {/* Main Progress Showcase Card */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          {/* Circular percentage */}
          <div className="flex items-center gap-5">
            <div className="relative size-20 sm:size-24 flex items-center justify-center shrink-0">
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
                  strokeDashoffset={2 * Math.PI * 40 * (1 - 0.64)}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-extrabold text-lg sm:text-xl text-foreground">
                64%
              </div>
            </div>

            <div className="space-y-2 min-w-0 flex-1">
              <h2 className="text-base sm:text-lg font-bold text-foreground truncate">
                Квадратичні рівняння
              </h2>
              <div className="w-48 sm:w-64 h-2 rounded-full bg-muted overflow-hidden border border-border">
                <div className="h-full bg-primary rounded-full w-[64%]" />
              </div>
              <span className="text-xs text-muted-foreground block font-mono">
                32 / 50 завдань
              </span>
            </div>
          </div>

          <div>
            <Link
              href="/study"
              className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-xs sm:text-sm gap-2 transition-colors shadow-xs"
            >
              <span>Продовжити</span>
              <IconArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-muted border border-border flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground block uppercase font-medium">Точність</span>
              <span className="text-lg font-extrabold text-foreground">82%</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-muted border border-border flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground block uppercase font-medium">Виконано</span>
              <span className="text-lg font-extrabold text-foreground">32</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-muted border border-border flex items-center gap-3.5">
            <div className="size-10 rounded-xl bg-card border border-border flex items-center justify-center text-primary">
              <IconClock className="size-5" />
            </div>
            <div>
              <span className="text-[10px] text-muted-foreground block uppercase font-medium">Час навчання</span>
              <span className="text-lg font-extrabold text-foreground">2г 14х</span>
            </div>
          </div>
        </div>

        {/* Steps Road / Upcoming milestones */}
        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-foreground">Найближчі етапи</span>
            <Link href="/study" className="text-primary font-semibold hover:underline flex items-center gap-1">
              <span>Показати всі</span>
              <IconArrowRight className="size-3" />
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-muted border border-border text-xs shrink-0">
              <span className="size-5 rounded-full bg-card text-foreground font-bold text-[10px] flex items-center justify-center border border-border">
                1
              </span>
              <span className="font-medium text-foreground">Теорія</span>
              <IconCheck className="size-3.5 text-primary stroke-[3]" />
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-muted border border-border text-xs shrink-0">
              <span className="size-5 rounded-full bg-card text-foreground font-bold text-[10px] flex items-center justify-center border border-border">
                2
              </span>
              <span className="font-medium text-foreground">Приклади</span>
              <IconCheck className="size-3.5 text-primary stroke-[3]" />
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-primary/10 border border-primary/30 text-xs text-primary font-bold shrink-0">
              <span className="size-5 rounded-full bg-primary text-primary-foreground font-bold text-[10px] flex items-center justify-center">
                3
              </span>
              <span>Практика</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-muted border border-border text-xs text-muted-foreground shrink-0">
              <span className="size-5 rounded-full bg-card text-muted-foreground font-bold text-[10px] flex items-center justify-center border border-border">
                4
              </span>
              <span>Закріплення</span>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-muted border border-border text-xs text-muted-foreground shrink-0">
              <span className="size-5 rounded-full bg-card text-muted-foreground font-bold text-[10px] flex items-center justify-center border border-border">
                5
              </span>
              <span>Тест</span>
            </div>
          </div>
        </div>

        {/* Motivational banner */}
        <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div>
              <span className="text-xs font-bold text-foreground block">Крок за кроком до мети</span>
              <p className="text-[11px] text-muted-foreground">
                Твоя активність сьогодні — це результат завтра.
              </p>
            </div>
          </div>

          <Link
            href="/study"
            className="size-8 rounded-full bg-card text-primary flex items-center justify-center shadow-xs hover:bg-primary hover:text-primary-foreground border border-border transition-colors"
          >
            <IconArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
