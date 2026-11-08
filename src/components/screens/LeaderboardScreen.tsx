"use client"

import * as React from "react"
import {
  IconMedal,
  IconDiamond,
  IconFlame,
  IconSearch,
  IconSparkles,
  IconTrophy,
} from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MOCK_STUDENTS, type StudentResult } from "@/data/mockData"

interface LeaderboardScreenProps {
  currentUserCode?: string
}

export function LeaderboardScreen({
  currentUserCode = "SQ-101",
}: LeaderboardScreenProps) {
  const [activeTab, setActiveTab] = React.useState("all")
  const [searchQuery, setSearchQuery] = React.useState("")

  const filteredStudents = React.useMemo(() => {
    let list = [...MOCK_STUDENTS]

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

    // Sort descending by postTestScore or delta or xp
    return list.sort((a, b) => {
      const aVal = a.postTestScore ?? a.xp
      const bVal = b.postTestScore ?? b.xp
      return bVal - aVal
    })
  }, [activeTab, searchQuery])

  const top1 = filteredStudents[0]
  const top2 = filteredStudents[1]
  const top3 = filteredStudents[2]

  return (
    <div className="flex flex-1 flex-col max-w-4xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-4 sm:space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="subtle" className="text-xs font-mono py-0.5 gap-1.5">
              <IconTrophy className="size-3.5 text-primary" />
              <span>Таблиця лідерів</span>
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Рейтинг учасників
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Таблиця результативності проходження курсу «Українська революція 1917–1921 рр.»
          </p>
        </div>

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
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-bold text-foreground">
                  <span>{top2.postTestScore ? `${top2.postTestScore}%` : `${top2.xp} XP`}</span>
                </div>
                {top2.delta !== null && (
                  <Badge variant="secondary" className="text-[8px] sm:text-[9px] py-0 px-1 sm:px-1.5 mt-0.5">
                    +{top2.delta}% Δ
                  </Badge>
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
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-xs sm:text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  <span>{top1.postTestScore ? `${top1.postTestScore}%` : `${top1.xp} XP`}</span>
                </div>
                {top1.delta !== null && (
                  <Badge variant="warning" className="text-[8px] sm:text-[9px] py-0 px-1 sm:px-1.5 mt-0.5">
                    +{top1.delta}% Δ
                  </Badge>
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
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-[11px] sm:text-xs font-bold text-foreground">
                  <span>{top3.postTestScore ? `${top3.postTestScore}%` : `${top3.xp} XP`}</span>
                </div>
                {top3.delta !== null && (
                  <Badge variant="secondary" className="text-[8px] sm:text-[9px] py-0 px-1 sm:px-1.5 mt-0.5">
                    +{top3.delta}% Δ
                  </Badge>
                )}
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
          placeholder="Пошук учня за іменем або кодом..."
          className="pl-10 h-10 text-xs sm:text-sm rounded-xl"
        />
      </div>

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
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">Статус: {student.status}</span>
                    </div>
                  </div>
                </div>

                {/* Right: Scores & Delta */}
                <div className="flex items-center gap-2.5 sm:gap-6 shrink-0 text-right">
                  <div className="text-right">
                    <span className="text-xs font-bold text-foreground block">
                      {student.postTestScore !== null ? `${student.postTestScore}%` : "—"}
                    </span>
                    <span className="text-[9px] text-muted-foreground">Post-test</span>
                  </div>

                  {student.delta !== null && (
                    <div className="text-right min-w-[50px]">
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                        +{student.delta}%
                      </span>
                      <span className="text-[9px] text-muted-foreground">Δ приріст</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
