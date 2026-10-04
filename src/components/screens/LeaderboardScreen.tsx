"use client"

import * as React from "react"
import {
  IconMedal,
  IconDiamond,
  IconFlame,
  IconSearch,
  IconSparkles,
} from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { STUDENT_RESULTS } from "@/data/mockData"

interface LeaderboardScreenProps {
  currentUserEmail?: string
}

export function LeaderboardScreen({
  currentUserEmail = "alex@studyquest.dev",
}: LeaderboardScreenProps) {
  const [activeTab, setActiveTab] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredStudents = React.useMemo(() => {
    let list = [...STUDENT_RESULTS]

    if (activeTab === "grade-11") {
      list = list.filter((s) => s.grade.startsWith("11"))
    } else if (activeTab === "grade-10") {
      list = list.filter((s) => s.grade.startsWith("10"))
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
      )
    }

    // Sort descending by XP
    return list.sort((a, b) => b.xp - a.xp)
  }, [activeTab, searchQuery])

  const top1 = filteredStudents[0]
  const top2 = filteredStudents[1]
  const top3 = filteredStudents[2]

  return (
    <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Рейтинг учнів
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Таблиця лідерів за заробленими балами XP та активністю
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full sm:w-auto">
              <TabsTrigger value="all">Усі класи</TabsTrigger>
              <TabsTrigger value="grade-11">11 клас</TabsTrigger>
              <TabsTrigger value="grade-10">10 клас</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Top 3 Podium */}
      {filteredStudents.length >= 3 && !searchQuery && (
        <div className="grid grid-cols-3 gap-1.5 sm:gap-4 items-end pt-1 sm:pt-2 pb-2">
          {/* 2nd Place */}
          {top2 && (
            <div className="flex flex-col items-center">
              <div className="flex size-8 sm:size-12 items-center justify-center rounded-xl bg-muted border border-border text-foreground font-bold text-xs sm:text-base shadow-2xs mb-1.5 sm:mb-2">
                2
              </div>
              <div className="w-full rounded-xl border border-border bg-card p-2 sm:p-4 text-center space-y-0.5 sm:space-y-1 shadow-2xs">
                <span className="text-[9px] sm:text-[10px] text-muted-foreground block truncate">
                  {top2.grade}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                  {top2.name.split(" ")[0]}
                </p>
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-bold text-foreground">
                  <IconDiamond className="size-3 text-primary shrink-0" />
                  <span>{top2.xp} XP</span>
                </div>
                <Badge variant="secondary" className="text-[8px] sm:text-[9px] py-0 px-1 sm:px-1.5 mt-0.5">
                  {top2.accuracy}%
                </Badge>
              </div>
            </div>
          )}

          {/* 1st Place */}
          {top1 && (
            <div className="flex flex-col items-center">
              <div className="flex size-10 sm:size-14 items-center justify-center rounded-xl bg-amber-500/15 border-2 border-amber-500/40 text-amber-600 dark:text-amber-400 font-bold text-sm sm:text-lg shadow-xs mb-1.5 sm:mb-2 relative">
                <IconMedal className="size-4 sm:size-5 fill-amber-500 text-amber-500" />
                <span className="absolute -top-2 bg-amber-500 text-amber-950 font-black text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.2 rounded-full shadow-2xs">
                  #1
                </span>
              </div>
              <div className="w-full rounded-xl border-2 border-amber-500/30 bg-card p-2.5 sm:p-5 text-center space-y-0.5 sm:space-y-1 shadow-2xs">
                <span className="text-[9px] sm:text-[10px] text-muted-foreground block truncate">
                  {top1.grade}
                </span>
                <p className="text-xs sm:text-base font-bold text-foreground truncate">
                  {top1.name.split(" ")[0]}
                </p>
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-xs sm:text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  <IconDiamond className="size-3 sm:size-3.5 text-amber-500 shrink-0" />
                  <span>{top1.xp} XP</span>
                </div>
                <Badge variant="warning" className="text-[8px] sm:text-[9px] py-0 px-1 sm:px-1.5 mt-0.5">
                  {top1.accuracy}%
                </Badge>
              </div>
            </div>
          )}

          {/* 3rd Place */}
          {top3 && (
            <div className="flex flex-col items-center">
              <div className="flex size-8 sm:size-12 items-center justify-center rounded-xl bg-muted border border-border text-foreground font-bold text-xs sm:text-base shadow-2xs mb-1.5 sm:mb-2">
                3
              </div>
              <div className="w-full rounded-xl border border-border bg-card p-2 sm:p-4 text-center space-y-0.5 sm:space-y-1 shadow-2xs">
                <span className="text-[9px] sm:text-[10px] text-muted-foreground block truncate">
                  {top3.grade}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                  {top3.name.split(" ")[0]}
                </p>
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-bold text-foreground">
                  <IconDiamond className="size-3 text-primary shrink-0" />
                  <span>{top3.xp} XP</span>
                </div>
                <Badge variant="secondary" className="text-[8px] sm:text-[9px] py-0 px-1 sm:px-1.5 mt-0.5">
                  {top3.accuracy}%
                </Badge>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Search Bar */}
      <div className="relative">
        <IconSearch className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Пошук учня за іменем або поштою..."
          className="pl-10 h-10 text-xs sm:text-sm rounded-xl"
        />
      </div>

      {/* Leaderboard Table List */}
      <Card className="border-border shadow-xs overflow-hidden">
        <div className="divide-y divide-border">
          {filteredStudents.map((student, idx) => {
            const rank = idx + 1
            const isCurrentUser = student.email === currentUserEmail

            return (
              <div
                key={student.id}
                className={`flex items-center justify-between p-3 sm:p-4 transition-colors ${
                  isCurrentUser
                    ? "bg-muted/60 border-l-4 border-l-foreground"
                    : "hover:bg-muted/30"
                }`}
              >
                {/* Left: Rank & Student Name */}
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                  <div className="flex size-6 sm:size-7 items-center justify-center font-bold text-xs sm:text-sm shrink-0">
                    {rank === 1 ? (
                      <span className="text-amber-500 font-black">#1</span>
                    ) : rank === 2 ? (
                      <span className="text-muted-foreground font-bold">#2</span>
                    ) : rank === 3 ? (
                      <span className="text-amber-700 dark:text-amber-500 font-bold">#3</span>
                    ) : (
                      <span className="text-muted-foreground font-mono">#{rank}</span>
                    )}
                  </div>

                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <p className={`text-xs sm:text-sm font-semibold truncate ${
                        isCurrentUser ? "text-foreground font-bold" : "text-foreground"
                      }`}>
                        {student.name}
                      </p>
                      {isCurrentUser && (
                        <Badge variant="default" className="text-[9px] py-0 px-1.5 h-4">
                          Ви
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-muted-foreground">
                      <span>{student.grade}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline font-mono truncate">{student.email}</span>
                      <span className="hidden md:inline">•</span>
                      <span className="hidden md:inline">{student.testsCompleted} модулів</span>
                    </div>
                  </div>
                </div>

                {/* Right: Accuracy, Streak, XP */}
                <div className="flex items-center gap-2.5 sm:gap-6 shrink-0 text-right">
                  <div className="hidden sm:block text-right">
                    <span className="text-xs font-medium text-foreground block">
                      {student.accuracy}%
                    </span>
                    <span className="text-[10px] text-muted-foreground">точність</span>
                  </div>

                  <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 text-xs font-semibold">
                    <IconFlame className="size-3 sm:size-3.5 fill-amber-500 text-amber-500" />
                    <span>{student.streakDays}</span>
                  </div>

                  <div className="text-right min-w-[58px] sm:min-w-[70px]">
                    <div className="flex items-center justify-end gap-1 font-bold text-xs sm:text-sm text-foreground">
                      <IconDiamond className="size-3 sm:size-3.5 text-primary" />
                      <span>{student.xp}</span>
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-muted-foreground font-medium">XP</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Motivational Bottom Callout */}
      <div className="rounded-xl border border-border bg-card p-3 sm:p-4 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 rounded-lg bg-muted items-center justify-center text-foreground shrink-0">
            <IconSparkles className="size-4" />
          </div>
          <div>
            <p className="font-semibold text-foreground text-xs sm:text-sm">
              Ви посідаєте 4-е місце серед усіх активних учнів!
            </p>
            <p className="text-muted-foreground text-[10px] sm:text-[11px]">
              До 3-го місця (Олена Бойко) залишилося лише 140 XP.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
