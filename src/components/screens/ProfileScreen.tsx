"use client"

import * as React from "react"
import {
  IconFlame,
  IconDiamond,
  IconCertificate,
  IconFlask,
  IconBook,
  IconCheck,
  IconClock,
  IconTrendingUp,
} from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import type { UserGroup, StudyStage } from "@/data/mockData"
import { useUser } from "@/context/UserContext"

interface ProfileScreenProps {
  userName?: string
  userCode?: string
  userGrade?: string
  userGroup?: UserGroup
  userXP?: number
  userStreak?: number
  preTestScore?: number | null
  postTestScore?: number | null
  stage?: StudyStage
}

export function ProfileScreen(props: ProfileScreenProps) {
  const ctx = useUser()

  const userName = props.userName ?? ctx.userName
  const userCode = props.userCode ?? ctx.userCode
  const userGrade = props.userGrade ?? ctx.userGrade
  const userGroup = props.userGroup ?? ctx.userGroup
  const userXP = props.userXP ?? ctx.userXP
  const userStreak = props.userStreak ?? ctx.userStreak
  const preTestScore = props.preTestScore ?? ctx.preTestScore
  const postTestScore = props.postTestScore ?? ctx.postTestScore
  const stage = props.stage ?? ctx.currentStage

  const isGamified = userGroup === "experimental"
  const initial = (userName[0] || "U").toUpperCase()

  const stageLabel =
    stage === "completed"
      ? "Курс завершено"
      : stage === "post_test"
      ? "Вихідне тестування"
      : stage === "study"
      ? "Вивчення матеріалу"
      : stage === "pre_test"
      ? "Вхідне тестування"
      : "Не розпочато"

  return (
    <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-4 sm:space-y-6 animate-in fade-in duration-200">
      {/* Top Profile Header Card */}
      <Card className="border-border shadow-xs overflow-hidden">
        <div className="p-4 sm:p-8 border-b border-border bg-card">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="relative">
                <div className="flex size-14 sm:size-20 items-center justify-center rounded-2xl bg-foreground text-background font-bold text-lg sm:text-2xl shadow-xs">
                  {initial}
                </div>
                <div
                  className="absolute -bottom-1 -right-1 size-3.5 sm:size-4 rounded-full bg-emerald-500 border-2 border-card"
                  title="Онлайн"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                    {userName}
                  </h1>
                  <Badge variant="secondary" className="text-[10px] sm:text-xs">
                    {userGrade}
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <Badge
                    variant={isGamified ? "default" : "subtle"}
                    className="text-[10px] py-0 px-2"
                  >
                    {isGamified ? "🎮 Експериментальна група" : "📚 Контрольна група"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
              <Badge variant="subtle" className="py-1 px-2.5 sm:px-3 text-xs gap-1.5 font-mono">
                <IconCertificate className="size-3.5 text-primary" />
                <span>ID: {userCode}</span>
              </Badge>
            </div>
          </div>
        </div>

        {/* Gamified progress bar ONLY for experimental group */}
        {isGamified && (
          <div className="border-t border-border/60 p-4 sm:p-6 space-y-3 bg-card">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Навчальний прогрес
                </span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Бали досвіду за проходження модуля
                </p>
              </div>

              <div className="text-right">
                <span className="font-mono text-xs font-semibold text-foreground">
                  {userXP} XP
                </span>
              </div>
            </div>

            <Progress value={Math.min(100, (userXP / 300) * 100)} className="h-2 rounded-full" />
          </div>
        )}
      </Card>

      {/* Course & Scientific Research Status Card */}
      <Card className="p-5 sm:p-6 border-border space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IconBook className="size-4 text-primary" />
            <h2 className="text-sm sm:text-base font-semibold text-foreground">
              Курс «Українська революція 1917–1921 рр.»
            </h2>
          </div>
          <Badge variant="subtle" className="text-[11px]">
            {stageLabel}
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl border border-border/70 bg-card text-center space-y-1">
            <span className="text-[10px] text-muted-foreground uppercase font-medium block">
              Вхідний тест (Pre-test)
            </span>
            <span className="text-lg sm:text-xl font-bold text-foreground">
              {preTestScore !== null ? `${preTestScore}%` : "—"}
            </span>
          </div>

          <div className="p-3.5 rounded-xl border border-border/70 bg-card text-center space-y-1">
            <span className="text-[10px] text-muted-foreground uppercase font-medium block">
              Вихідний тест (Post-test)
            </span>
            <span className="text-lg sm:text-xl font-bold text-foreground">
              {postTestScore !== null ? `${postTestScore}%` : "—"}
            </span>
          </div>

          <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 text-center space-y-1">
            <span className="text-[10px] text-primary uppercase font-medium block">
              Приріст знань (Δ)
            </span>
            <span className="text-lg sm:text-xl font-bold text-primary">
              {preTestScore !== null && postTestScore !== null
                ? `+${Math.max(0, postTestScore - preTestScore)}%`
                : "—"}
            </span>
          </div>
        </div>

        {/* Gamification metric cards (ONLY for experimental group) */}
        {isGamified && (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-xl border border-border bg-card flex items-center gap-3">
              <IconDiamond className="size-6 text-primary" />
              <div>
                <p className="text-xs font-semibold text-foreground">{userXP} XP</p>
                <p className="text-[10px] text-muted-foreground">Набрано балів</p>
              </div>
            </div>

            <div className="p-3 rounded-xl border border-border bg-card flex items-center gap-3">
              <IconFlame className="size-6 fill-amber-500 text-amber-500" />
              <div>
                <p className="text-xs font-semibold text-foreground">{userStreak} дн.</p>
                <p className="text-[10px] text-muted-foreground">Поточний стрік</p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
