"use client"

import * as React from "react"
import { IconDownload, IconCheck, IconBook } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { StudentResult } from "@/data/mockData"
import { AdminMetricCards } from "@/components/admin/AdminMetricCards"
import { AdminStudentsTable } from "@/components/admin/AdminStudentsTable"

export function AdminScreen() {
  const [data, setData] = React.useState<StudentResult[]>([])
  const [search, setSearch] = React.useState("")
  const [selectedGroup, setSelectedGroup] = React.useState<string>("all")
  const [isExporting, setIsExporting] = React.useState(false)
  const [exportNotice, setExportNotice] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)

  React.useEffect(() => {
    let isMounted = true
    async function fetchStudents() {
      try {
        const res = await fetch("/api/admin/students")
        const json = await res.json()
        if (isMounted && json.ok && Array.isArray(json.students)) {
          setData(json.students)
        }
      } catch (err) {
        console.warn("Could not fetch students from API:", err)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }
    fetchStudents()
    return () => {
      isMounted = false
    }
  }, [])

  const filteredData = React.useMemo(() => {
    return data.filter((row) => {
      const matchSearch =
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.code.toLowerCase().includes(search.toLowerCase())
      const matchGroup = selectedGroup === "all" || row.group === selectedGroup
      return matchSearch && matchGroup
    })
  }, [data, search, selectedGroup])

  const totalStudents = filteredData.length
  const expGroup = data.filter((s) => s.group === "experimental" && s.delta !== null)
  const avgExpDelta = expGroup.length
    ? (expGroup.reduce((acc, curr) => acc + (curr.delta || 0), 0) / expGroup.length).toFixed(1)
    : "—"

  const ctrlGroup = data.filter((s) => s.group === "control" && s.delta !== null)
  const avgCtrlDelta = ctrlGroup.length
    ? (ctrlGroup.reduce((acc, curr) => acc + (curr.delta || 0), 0) / ctrlGroup.length).toFixed(1)
    : "—"

  const completedCount = data.filter((r) => r.status === "Завершено").length
  const completionRate = data.length > 0 ? Math.round((completedCount / data.length) * 100) : 0

  const handleExportCSV = () => {
    setIsExporting(true)
    try {
      const headers = [
        "Код учня",
        "ПІБ учня",
        "Клас",
        "Дослідницька група",
        "Вхідний тест (%)",
        "Тривалість Pre-test (хв)",
        "Вихідний тест (%)",
        "Тривалість Post-test (хв)",
        "Приріст дельта (%)",
        "Конспект опрацьовано",
        "Розв'язано завдань тренажера",
        "Бали досвіду (XP)",
        "Поточний стрік (дн)",
        "Кращий стрік (дн)",
        "Активних днів у системі",
        "Статус проходження",
        "Опитування: Задоволеність (1-5)",
        "Опитування: Засвоєння матеріалу (1-5)",
        "Опитування: Залученість (1-5)",
        "Опитування: Рекомендація (1-5)",
        "Опитування: Що сподобалось найбільше",
        "Опитування: Оцінка складності",
        "Опитування: Пропозиції",
        "Остання активність",
      ]

      const escapeCSV = (val: unknown) => {
        if (val === null || val === undefined) return '""'
        const str = String(val).replace(/"/g, '""')
        return `"${str}"`
      }

      const rows = filteredData.map((s) => {
        const preDurationMin = s.preDurationMs ? (s.preDurationMs / 60000).toFixed(1) : "—"
        const postDurationMin = s.postDurationMs ? (s.postDurationMs / 60000).toFixed(1) : "—"

        return [
          escapeCSV(s.code),
          escapeCSV(s.name),
          escapeCSV(s.grade),
          s.group === "experimental" ? "Експериментальна" : "Контрольна",
          s.preTestScore !== null ? `${s.preTestScore}%` : "—",
          preDurationMin,
          s.postTestScore !== null ? `${s.postTestScore}%` : "—",
          postDurationMin,
          s.delta !== null ? (s.delta >= 0 ? `+${s.delta}%` : `${s.delta}%`) : "—",
          s.conspectusRead ? "Так" : "Ні",
          s.practiceCount ?? 0,
          s.xp ?? 0,
          s.streakDays ?? 0,
          s.bestStreak ?? 0,
          s.totalActiveDays ?? 0,
          escapeCSV(s.status),
          s.survey ? s.survey.satisfaction : "—",
          s.survey ? s.survey.materialMastery : "—",
          s.survey ? (s.survey.engagement ?? "—") : "—",
          s.survey ? s.survey.recommend : "—",
          escapeCSV(s.survey?.likedMost || "—"),
          escapeCSV(s.survey?.difficultyFeedback || "—"),
          escapeCSV(s.survey?.suggestions || "—"),
          escapeCSV(s.lastActive),
        ]
      })

      const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\r\n")
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.setAttribute("href", url)
      link.setAttribute(
        "download",
        `MAN_Research_Full_Analytics_${new Date().toISOString().slice(0, 10)}.csv`
      )
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      setExportNotice("Розширені наукові дані та результати опитування успішно експортовано в CSV (Excel)")
      setTimeout(() => setExportNotice(null), 4000)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col max-w-6xl w-full mx-auto p-3.5 sm:p-6 md:p-8 space-y-4 sm:space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="subtle" className="text-xs font-mono py-0.5 gap-1.5">
              <IconBook className="size-3.5 text-primary" />
              <span>Панель аналітики</span>
            </Badge>
            <span className="text-xs text-muted-foreground">
              Курс: «Українська революція 1917–1921 рр.»
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Панель викладача / дослідника
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Порівняльний аналіз вхідного та вихідного тестування (експериментальна vs контрольна групи)
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            onClick={handleExportCSV}
            disabled={isExporting || totalStudents === 0}
            className="w-full sm:w-auto rounded-xl gap-2 font-medium shadow-2xs text-xs sm:text-sm h-10 cursor-pointer"
          >
            <IconDownload className="size-4" />
            <span>Експорт у CSV (Excel)</span>
          </Button>
        </div>
      </div>

      {exportNotice && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in duration-200">
          <IconCheck className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{exportNotice}</span>
        </div>
      )}

      <AdminMetricCards
        totalStudents={totalStudents}
        avgExpDelta={avgExpDelta}
        avgCtrlDelta={avgCtrlDelta}
        completionRate={completionRate}
        completedCount={completedCount}
      />

      <AdminStudentsTable
        students={filteredData}
        search={search}
        setSearch={setSearch}
        selectedGroup={selectedGroup}
        setSelectedGroup={setSelectedGroup}
      />
    </div>
  )
}
