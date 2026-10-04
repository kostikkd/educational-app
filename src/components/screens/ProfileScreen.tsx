"use client"

import * as React from "react"
import {
  IconFlame,
  IconDiamond,
  IconTrophy,
  IconTarget,
  IconClock,
  IconSparkles,
  IconLock,
  IconCheck,
  IconArrowUpRight,
  IconCertificate
} from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ACHIEVEMENTS } from "@/data/mockData"

interface ProfileScreenProps {
  userXP: number
  userStreak: number
  userEmail?: string
}

export function ProfileScreen({
  userXP,
  userStreak,
  userEmail = "alex@studyquest.dev",
}: ProfileScreenProps) {
  const currentLevel = 4
  const levelTitle = "Дослідник-аналітик"
  const nextLevelTitle = "Майстер знань"
  const currentLevelBaseXP = 1200
  const nextLevelXP = 1800
  const xpInCurrentLevel = Math.max(0, userXP - currentLevelBaseXP)
  const xpNeededForNext = nextLevelXP - currentLevelBaseXP
  const levelProgressPercentage = Math.min(
    Math.round((xpInCurrentLevel / xpNeededForNext) * 100),
    100
  )

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-4 sm:space-y-6 animate-in fade-in duration-200">
      {/* Top Profile Header Card */}
      <Card className="border-border shadow-xs overflow-hidden">
        <div className="p-4 sm:p-8 border-b border-border bg-card">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div className="relative">
                <div className="flex size-14 sm:size-20 items-center justify-center rounded-2xl bg-foreground text-background font-bold text-lg sm:text-2xl shadow-xs">
                  ОШ
                </div>
                <div className="absolute -bottom-1 -right-1 size-3.5 sm:size-4 rounded-full bg-emerald-500 border-2 border-card" title="Онлайн" />
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-foreground">
                    Олександр Шевченко
                  </h1>
                  <Badge variant="secondary" className="text-[10px] sm:text-xs">
                    11-А клас
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground font-mono truncate max-w-[200px] sm:max-w-none">
                  {userEmail}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-start sm:justify-end">
              <Badge variant="subtle" className="py-1 px-2.5 sm:px-3 text-xs gap-1.5 font-mono">
                <IconCertificate className="size-3.5 text-primary" />
                <span>ID: SQ-11A-09</span>
              </Badge>
            </div>
          </div>
        </div>

        {/* Level Progression Bar */}
        <div className="border-t border-border/60 p-4 sm:p-6 space-y-3 bg-card">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Рівень {currentLevel}
                </span>
                <span className="text-sm font-bold text-foreground">
                  — {levelTitle}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">
                Наступне звання: <span className="text-foreground font-medium">{nextLevelTitle}</span> (ще {Math.max(0, nextLevelXP - userXP)} XP)
              </p>
            </div>

            <div className="text-right">
              <span className="font-mono text-xs font-semibold text-foreground">
                {userXP} / {nextLevelXP} XP
              </span>
              <span className="text-xs text-muted-foreground ml-1.5 font-medium">
                ({levelProgressPercentage}%)
              </span>
            </div>
          </div>

          <Progress value={levelProgressPercentage} className="h-3 rounded-full" />
        </div>
      </Card>

      {/* Notion-Style Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <Card className="p-4 space-y-1 border-border/70">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Загальний XP</span>
            <IconDiamond className="size-4 text-primary" />
          </div>
          <p className="text-2xl font-bold tracking-tight text-foreground">{userXP}</p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 flex items-center gap-0.5">
            <IconArrowUpRight className="size-3" />
            <span>+120 XP за цей тиждень</span>
          </p>
        </Card>

        <Card className="p-4 space-y-1 border-border/70">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Точність</span>
            <IconTarget className="size-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold tracking-tight text-foreground">89.4%</p>
          <p className="text-[11px] text-muted-foreground">
            Топ-5% у вибірці 11-х класів
          </p>
        </Card>

        <Card className="p-4 space-y-1 border-border/70">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Стрік активності</span>
            <IconFlame className="size-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold tracking-tight text-amber-600 dark:text-amber-400 flex items-center gap-1">
            <span>{userStreak}</span>
            <span className="text-xs font-normal text-muted-foreground">днів</span>
          </p>
          <p className="text-[11px] text-muted-foreground">
            Регулярність за Еббінгаузом
          </p>
        </Card>

        <Card className="p-4 space-y-1 border-border/70">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-xs font-medium">Середній час</span>
            <IconClock className="size-4 text-muted-foreground" />
          </div>
          <p className="text-2xl font-bold tracking-tight text-foreground">22.4 с</p>
          <p className="text-[11px] text-muted-foreground">
            На 6 с швидше за медіану
          </p>
        </Card>
      </div>

      {/* Badges Collection & Mastery Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Badges Collection (2 Columns) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <IconTrophy className="size-4 text-primary" />
              <h2 className="text-base font-semibold text-foreground">
                Колекція досягнень
              </h2>
            </div>
            <Badge variant="subtle" className="text-xs">
              4 з 6 розблоковано
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((badge) => {
              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-xl border transition-all text-left relative ${
                    badge.unlocked
                      ? "border-border/80 bg-card hover:border-primary/50 hover:shadow-xs"
                      : "border-border/40 bg-muted/20 opacity-70"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`size-11 rounded-xl flex items-center justify-center text-xl shrink-0 border ${
                        badge.unlocked
                          ? "bg-primary/10 border-primary/20"
                          : "bg-muted border-border/50 grayscale"
                      }`}
                    >
                      {badge.unlocked ? badge.icon : <IconLock className="size-4 text-muted-foreground" />}
                    </div>

                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {badge.title}
                        </p>
                        <Badge
                          variant={
                            badge.rarity === "Легендарний"
                              ? "warning"
                              : badge.rarity === "Рідкісний"
                              ? "default"
                              : "subtle"
                          }
                          className="text-[9px] px-1.5 py-0 shrink-0"
                        >
                          {badge.rarity}
                        </Badge>
                      </div>

                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {badge.description}
                      </p>

                      {badge.unlocked && badge.unlockedAt && (
                        <p className="text-[10px] text-muted-foreground/80 flex items-center gap-1 pt-1 font-mono">
                          <IconCheck className="size-3 text-emerald-600 dark:text-emerald-400" />
                          <span>Отримано: {badge.unlockedAt}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Topic Mastery breakdown */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <IconSparkles className="size-4 text-primary" />
            <h2 className="text-base font-semibold text-foreground">
              Прогрес за темами
            </h2>
          </div>

          <Card className="p-5 border-border space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-foreground">Молекулярна генетика</span>
                <span className="font-mono text-muted-foreground">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-foreground">Алгоритми та структури даних</span>
                <span className="font-mono text-muted-foreground">88%</span>
              </div>
              <Progress value={88} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-foreground">Біоінформатика</span>
                <span className="font-mono text-muted-foreground">84%</span>
              </div>
              <Progress value={84} className="h-2" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-foreground">Теорія ймовірностей</span>
                <span className="font-mono text-muted-foreground">78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>

            <div className="pt-2 border-t border-border">
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Показники оновлюються автоматично після кожного завершеного модуля.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
