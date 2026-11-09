"use client"

import * as React from "react"
import {
  IconMedal,
  IconDiamond,
  IconFlame,
  IconSearch,
  IconSparkles,
  IconTrophy,
  IconAward,
  IconUsers,
  IconCheck,
  IconTarget,
} from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BadgesSection } from "@/components/screens/BadgesSection"
import { useUser } from "@/context/UserContext"

export interface LeaderboardStudentItem {
  id: string
  name: string
  code: string
  grade: string
  group: "experimental" | "control"
  correctAnswersCount: number
  practiceCorrectCount: number
  testsCorrectCount: number
  totalAttempts: number
  accuracyPercentage: number
  streakDays: number
}

// Fallback demo students ordered strictly by correct answers count
const DEMO_LEADERBOARD: LeaderboardStudentItem[] = [
  { id: "1", name: "Андрій Коваленко", code: "SQ-101", grade: "11-А", group: "experimental", correctAnswersCount: 48, practiceCorrectCount: 39, testsCorrectCount: 9, totalAttempts: 52, accuracyPercentage: 92, streakDays: 5 },
  { id: "2", name: "Марія Мельник", code: "SQ-102", grade: "11-Б", group: "experimental", correctAnswersCount: 42, practiceCorrectCount: 34, testsCorrectCount: 8, totalAttempts: 48, accuracyPercentage: 88, streakDays: 4 },
  { id: "3", name: "Олександр Шевченко", code: "SQ-103", grade: "11-А", group: "control", correctAnswersCount: 36, practiceCorrectCount: 28, testsCorrectCount: 8, totalAttempts: 42, accuracyPercentage: 86, streakDays: 3 },
  { id: "4", name: "Дарина Бондаренко", code: "SQ-104", grade: "11-В", group: "experimental", correctAnswersCount: 31, practiceCorrectCount: 24, testsCorrectCount: 7, totalAttempts: 38, accuracyPercentage: 82, streakDays: 2 },
  { id: "5", name: "Максим Ткаченко", code: "SQ-105", grade: "11-Б", group: "control", correctAnswersCount: 26, practiceCorrectCount: 20, testsCorrectCount: 6, totalAttempts: 34, accuracyPercentage: 76, streakDays: 2 },
  { id: "6", name: "Софія Кравченко", code: "SQ-106", grade: "11-А", group: "experimental", correctAnswersCount: 22, practiceCorrectCount: 16, testsCorrectCount: 6, totalAttempts: 30, accuracyPercentage: 73, streakDays: 1 },
]

interface LeaderboardScreenProps {
  currentUserCode?: string
}

export function LeaderboardScreen({
  currentUserCode: propUserCode,
}: LeaderboardScreenProps) {
  const { userCode: ctxUserCode, userGroup } = useUser()
  const currentUserCode = propUserCode || ctxUserCode || "SQ-101"

  const [mainView, setMainView] = React.useState<"leaderboard" | "badges">("leaderboard")
  const [activeTab, setActiveTab] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [students, setStudents] = React.useState<LeaderboardStudentItem[]>(DEMO_LEADERBOARD)

  // Fetch real students leaderboard ranked by correct answers count
  React.useEffect(() => {
    let isMounted = true
    async function fetchLeaderboard() {
      try {
        const res = await fetch("/api/leaderboard")
        const json = await res.json()
        if (isMounted && json.ok && Array.isArray(json.students) && json.students.length > 0) {
          setStudents(json.students)
        }
      } catch {
        // use fallback mock
      }
    }
    fetchLeaderboard()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredStudents = React.useMemo(() => {
    let list = [...students]

    if (activeTab === "experimental") {
      list = list.filter((s) => s.group === "experimental")
    } else if (activeTab === "control") {
      list = list.filter((s) => s.group === "control")
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
      )
    }

    // Sort strictly descending by total correct answers count
    return list.sort((a, b) => b.correctAnswersCount - a.correctAnswersCount)
  }, [students, activeTab, searchQuery])

  const top1 = filteredStudents[0]
  const top2 = filteredStudents[1]
  const top3 = filteredStudents[2]

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 animate-in fade-in duration-200">
      {/* Top Main View Switcher: Рейтинг vs Досягнення (Бейджі) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="subtle" className="text-xs font-mono py-0.5 gap-1.5">
              <IconTrophy className="size-3.5 text-primary" />
              <span>Таблиця лідерів</span>
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {mainView === "leaderboard" ? "Рейтинг за правильними відповідями" : "Колекція бейджів"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {mainView === "leaderboard"
              ? "Учасники ранжуються за загальною кількістю правильно розв'язаних завдань без розкриття оцінок інших"
              : "Перелік усіх відкритих та закритих бейджів з інструкціями для їх отримання"}
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/80 border border-border text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMainView("leaderboard")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
              mainView === "leaderboard"
                ? "bg-card text-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <IconUsers className="size-4 text-primary" />
            <span>Рейтинг</span>
          </button>

          <button
            type="button"
            onClick={() => setMainView("badges")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-semibold transition-all cursor-pointer ${
              mainView === "badges"
                ? "bg-card text-foreground shadow-2xs font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <IconAward className="size-4 text-primary" />
            <span>Досягнення (Бейджі)</span>
            <span className="text-[10px] font-mono px-1 rounded bg-primary/10 text-primary">8</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: BADGES COLLECTION */}
      {mainView === "badges" && <BadgesSection />}

      {/* VIEW 2: LEADERBOARD BY CORRECT ANSWERS COUNT */}
      {mainView === "leaderboard" && (
        <div className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Bar */}
            <div className="relative flex-1">
              <IconSearch className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук учня за іменем або кодом..."
                className="pl-10 h-10 text-xs sm:text-sm rounded-xl"
              />
            </div>

            {/* Filter by group */}
            <div className="w-full sm:w-auto">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full sm:w-auto">
                  <TabsTrigger value="all">Усі групи</TabsTrigger>
                  <TabsTrigger value="experimental">Експ. група</TabsTrigger>
                  <TabsTrigger value="control">Контр. група</TabsTrigger>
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
                      {top2.grade} · {top2.group === "experimental" ? "Експ." : "Контр."}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                      {top2.name.split(" ")[0]}
                    </p>
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm font-extrabold text-foreground">
                      <IconCheck className="size-3.5 text-emerald-600 stroke-[3]" />
                      <span>{top2.correctAnswersCount}</span>
                      <span className="text-[10px] font-normal text-muted-foreground">відповідей</span>
                    </div>
                    {top2.streakDays > 0 && (
                      <span className="text-[10px] text-amber-500 font-mono block">
                        🔥 {top2.streakDays} дн.
                      </span>
                    )}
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
                      {top1.grade} · {top1.group === "experimental" ? "Експ." : "Контр."}
                    </span>
                    <p className="text-xs sm:text-base font-bold text-foreground truncate">
                      {top1.name.split(" ")[0]}
                    </p>
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-base font-extrabold text-amber-600 dark:text-amber-400">
                      <IconCheck className="size-4 text-amber-500 stroke-[3]" />
                      <span>{top1.correctAnswersCount}</span>
                      <span className="text-[10px] font-normal text-muted-foreground">відповідей</span>
                    </div>
                    {top1.streakDays > 0 && (
                      <span className="text-[10px] text-amber-500 font-mono block font-bold">
                        🔥 {top1.streakDays} дн. стрік
                      </span>
                    )}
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
                      {top3.grade} · {top3.group === "experimental" ? "Експ." : "Контр."}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-foreground truncate">
                      {top3.name.split(" ")[0]}
                    </p>
                    <div className="flex items-center justify-center gap-1 text-xs sm:text-sm font-extrabold text-foreground">
                      <IconCheck className="size-3.5 text-emerald-600 stroke-[3]" />
                      <span>{top3.correctAnswersCount}</span>
                      <span className="text-[10px] font-normal text-muted-foreground">відповідей</span>
                    </div>
                    {top3.streakDays > 0 && (
                      <span className="text-[10px] text-amber-500 font-mono block">
                        🔥 {top3.streakDays} дн.
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Leaderboard Table List */}
          <Card className="border-border shadow-xs overflow-hidden">
            <div className="divide-y divide-border">
              {filteredStudents.map((student, idx) => {
                const rank = idx + 1
                const isCurrentUser = student.code === currentUserCode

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
                          <Badge
                            variant={student.group === "experimental" ? "default" : "secondary"}
                            className="text-[9px] py-0 px-1.5 h-4"
                          >
                            {student.group === "experimental" ? "Експ." : "Контр."}
                          </Badge>
                          {isCurrentUser && (
                            <Badge variant="subtle" className="text-[9px] py-0 px-1.5 h-4 font-mono">
                              Ви
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-muted-foreground">
                          <span>{student.grade}</span>
                          <span>•</span>
                          <span className="font-mono">{student.code}</span>
                          {student.streakDays > 0 && (
                            <>
                              <span>•</span>
                              <span className="text-amber-600 dark:text-amber-400 font-mono">
                                🔥 {student.streakDays} дн. стрік
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: ONLY Total Correct Answers Count */}
                    <div className="flex items-center gap-2.5 sm:gap-4 shrink-0 text-right">
                      <div className="text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
                          <span className="text-sm sm:text-base font-extrabold text-foreground font-mono">
                            {student.correctAnswersCount}
                          </span>
                        </div>
                        <span className="text-[10px] text-muted-foreground block">
                          правильних відповідей
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
