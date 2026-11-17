"use client"

import * as React from "react"
import {
  IconSearch,
  IconTrophy,
  IconAward,
  IconUsers,
} from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { BadgesSection } from "@/components/screens/BadgesSection"
import { useUser } from "@/context/UserContext"
import { LeaderboardPodium } from "@/components/leaderboard/LeaderboardPodium"
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable"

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

interface LeaderboardScreenProps {
  currentUserCode?: string
}

export function LeaderboardScreen({
  currentUserCode: propUserCode,
}: LeaderboardScreenProps) {
  const { userCode: ctxUserCode, userGroup } = useUser()
  const currentUserCode = propUserCode || ctxUserCode || "SQ-101"
  const isControlGroup = userGroup === "control"

  const [mainView, setMainView] = React.useState<"leaderboard" | "badges">("leaderboard")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [students, setStudents] = React.useState<LeaderboardStudentItem[]>([])

  React.useEffect(() => {
    let isMounted = true
    async function fetchLeaderboard() {
      try {
        const res = await fetch("/api/leaderboard")
        const json = await res.json()
        if (isMounted && json.ok && Array.isArray(json.students)) {
          setStudents(json.students.filter((s: LeaderboardStudentItem) => s.group === "experimental"))
        }
      } catch {
      }
    }
    fetchLeaderboard()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredStudents = React.useMemo(() => {
    let list = students.filter((s) => s.group === "experimental")

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
      )
    }

    return list.sort((a, b) => b.correctAnswersCount - a.correctAnswersCount)
  }, [students, searchQuery])

  if (isControlGroup) {
    return (
      <div className="flex flex-1 flex-col max-w-xl w-full mx-auto p-6 sm:p-12 items-center justify-center text-center space-y-4">
        <div className="size-16 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground border border-border">
          <IconTrophy className="size-8 opacity-40" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
          Розділ недоступний
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Відповідно до умов дослідження, для учасників вашої групи передбачено академічний формат навчання без елементів змагальності, рейтингу та ігрових бейджів.
        </p>
      </div>
    )
  }

  const top1 = filteredStudents[0]
  const top2 = filteredStudents[1]
  const top3 = filteredStudents[2]

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="subtle" className="text-xs font-mono py-0.5 gap-1.5">
              {mainView === "badges" ? (
                <>
                  <IconAward className="size-3.5 text-primary" />
                  <span>Досягнення</span>
                </>
              ) : (
                <>
                  <IconTrophy className="size-3.5 text-primary" />
                  <span>Таблиця лідерів</span>
                </>
              )}
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {mainView === "badges"
              ? "Колекція бейджів"
              : "Рейтинг за правильними відповідями"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            {mainView === "leaderboard"
              ? "Учасники експериментальної групи ранжуються за загальною кількістю правильних відповідей"
              : "Перелік усіх відкритих та закритих бейджів з інструкціями для їх отримання"}
          </p>
        </div>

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

      {mainView === "badges" && <BadgesSection />}

      {mainView === "leaderboard" && (
        <div className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <IconSearch className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Пошук учня за іменем або кодом..."
                className="pl-10 h-10 text-xs sm:text-sm rounded-xl"
              />
            </div>
          </div>

          {filteredStudents.length >= 3 && !searchQuery && (
            <LeaderboardPodium top1={top1} top2={top2} top3={top3} />
          )}

          <LeaderboardTable
            students={filteredStudents}
            currentUserCode={currentUserCode}
          />
        </div>
      )}
    </div>
  )
}
