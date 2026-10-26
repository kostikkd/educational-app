"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  IconArrowLeft,
  IconClock,
  IconBook,
  IconArrowRight,
  IconTrophy,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { useUser } from "@/context/UserContext"

export function CoursesScreen() {
  const router = useRouter()
  const { setCurrentStage } = useUser()

  const handleStart = () => {
    setCurrentStage("pre_test")
    router.push("/study")
  }

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Back button */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <IconArrowLeft className="size-4" />
          <span>Назад</span>
        </Link>
      </div>

      {/* Main Container Card / Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Card: Course overview */}
        <div className="lg:col-span-7 rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
          {/* Sprout Icon */}
          <div className="size-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <svg
              className="size-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 20h10" />
              <path d="M10 20c5.5-2.5.8-6.4 3-10" />
              <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
              <path d="M14.1 6a7 7 0 0 1 4 2c-.6 2.7-2.6 4-4.5 4.2-.3-1.5-.7-2.9-1.5-4.2 1-.8 1.6-1.5 2-2z" />
            </svg>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Готовий почати?
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Тобі знадобиться приблизно 3–7 днів. <br />
              Щодня — трохи часу, і ти побачиш результат.
            </p>
          </div>

          {/* 3 meta pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
              <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
                <IconBook className="size-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-muted-foreground block">Предмет</span>
                <span className="text-xs font-bold text-foreground truncate block">Математика</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
              <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                </svg>
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-muted-foreground block">Тема</span>
                <span className="text-xs font-bold text-foreground truncate block">Квадратичні рівняння</span>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
              <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
                <IconClock className="size-4" />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] text-muted-foreground block">Тривалість</span>
                <span className="text-xs font-bold text-foreground truncate block">3–7 днів</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button
              onClick={handleStart}
              className="h-11 px-8 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold text-sm gap-2 shadow-xs"
            >
              <span>Розпочати</span>
              <IconArrowRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Right Preview Card: Formula illustration */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">Картка теми</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary font-bold text-[10px]">
                  НМТ 2026
                </span>
              </div>

              {/* Formula illustration box */}
              <div className="p-6 rounded-2xl bg-muted border border-border flex flex-col items-center justify-center text-center space-y-3">
                <div className="font-serif italic text-lg sm:text-xl font-bold text-foreground tracking-wide">
                  ax² + bx + c = 0
                </div>

                {/* Parabola curve SVG */}
                <div className="w-36 h-20 flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 120 70" fill="none">
                    <line x1="10" y1="55" x2="110" y2="55" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
                    <line x1="60" y1="10" x2="60" y2="65" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
                    <path
                      d="M25 15 Q60 65 95 15"
                      className="stroke-primary"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>

              {/* Floating green badge badge with trophy */}
              <div className="flex items-center justify-between pt-2">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-foreground">Підсумковий тест</span>
                  <p className="text-[11px] text-muted-foreground">Отримай сертифікат та нагороду</p>
                </div>
                <div className="size-11 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                  <IconTrophy className="size-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
