"use client"

import * as React from "react"
import {
  IconDownload,
  IconSearch,
  IconCheck,
  IconChartBar,
  IconUsers,
  IconClock,
  IconTrendingUp,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import { STUDENT_RESULTS, type StudentResult } from "@/data/mockData"

export function AdminScreen() {
  const [data] = React.useState<StudentResult[]>(STUDENT_RESULTS)
  const [search, setSearch] = React.useState("")
  const [selectedGrade, setSelectedGrade] = React.useState<string>("all")
  const [isExporting, setIsExporting] = React.useState(false)
  const [exportNotice, setExportNotice] = React.useState<string | null>(null)

  // Filtered dataset
  const filteredData = React.useMemo(() => {
    return data.filter((row) => {
      const matchSearch =
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.email.toLowerCase().includes(search.toLowerCase())
      const matchGrade = selectedGrade === "all" || row.grade.startsWith(selectedGrade)
      return matchSearch && matchGrade
    })
  }, [data, search, selectedGrade])

  // Statistical calculations
  const totalStudents = filteredData.length
  const avgAccuracy = (
    filteredData.reduce((acc, curr) => acc + curr.accuracy, 0) / (totalStudents || 1)
  ).toFixed(1)
  const totalXP = filteredData.reduce((acc, curr) => acc + curr.xp, 0)
  const activeCount = filteredData.filter((r) => r.status === "Завершив" || r.status === "У процесі").length

  // CSV Export with UTF-8 BOM for Ukrainian Excel support
  const handleExportCSV = () => {
    setIsExporting(true)
    try {
      const headers = ["ID", "Email", "Учень", "Клас", "Пройдено тестів", "Точність (%)", "XP", "Стрік (днів)", "Остання активність", "Статус"]
      const rows = filteredData.map((s) => [
        s.id,
        s.email,
        `"${s.name.replace(/"/g, '""')}"`,
        s.grade,
        s.testsCompleted,
        s.accuracy,
        s.xp,
        s.streakDays,
        `"${s.lastActive}"`,
        s.status,
      ])

      const csvContent =
        "\uFEFF" + // BOM for Excel UTF-8 recognition
        [headers.join(","), ...rows.map((e) => e.join(","))].join("\r\n")

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.setAttribute("href", url)
      link.setAttribute(
        "download",
        `StudyQuest_Results_${new Date().toISOString().slice(0, 10)}.csv`
      )
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      setExportNotice("Файл успішно експортовано (CSV з підтримкою Excel)")
      setTimeout(() => setExportNotice(null), 4000)
    } finally {
      setIsExporting(false)
    }
  }

  return (
    <div className="flex flex-1 flex-col max-w-6xl w-full mx-auto p-4 sm:p-6 md:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Панель викладача
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            Агреговані результати навчання та реєстр проходження тестів
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            onClick={handleExportCSV}
            disabled={isExporting}
            className="w-full sm:w-auto rounded-xl gap-2 font-medium shadow-2xs"
          >
            <IconDownload className="size-4" />
            <span>Експорт у CSV / Excel</span>
          </Button>
        </div>
      </div>

      {exportNotice && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in duration-200">
          <IconCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
          <span>{exportNotice}</span>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <Card className="p-3 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">Кількість учнів</span>
            <IconUsers className="size-3.5 sm:size-4 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{totalStudents}</p>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
            Учні 10-х та 11-х класів
          </p>
        </Card>

        <Card className="p-3 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">Сер. точність</span>
            <IconTrendingUp className="size-3.5 sm:size-4 text-emerald-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{avgAccuracy}%</p>
          <p className="text-[10px] sm:text-[11px] text-emerald-600 dark:text-emerald-400 font-medium truncate">
            Високий рівень знань
          </p>
        </Card>

        <Card className="p-3 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">Загальний XP</span>
            <IconChartBar className="size-3.5 sm:size-4 text-amber-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {totalXP.toLocaleString()}
          </p>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
            Сумарна кількість балів
          </p>
        </Card>

        <Card className="p-3 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">Завершеність</span>
            <IconClock className="size-3.5 sm:size-4 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {Math.round((activeCount / (totalStudents || 1)) * 100)}%
          </p>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
            Активні користувачі
          </p>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
        <div className="relative flex-1">
          <IconSearch className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук за поштою або іменем..."
            className="pl-10 h-10 text-xs sm:text-sm rounded-xl"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            aria-label="Фільтр за класом"
            className="h-10 w-full sm:w-auto px-3 rounded-xl border border-input bg-card text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">Усі класи (10-11)</option>
            <option value="11">Тільки 11 клас</option>
            <option value="10">Тільки 10 клас</option>
          </select>
        </div>
      </div>

      {/* Mobile scroll hint */}
      <p className="md:hidden text-[11px] text-muted-foreground text-center">
        ← Прокручуйте таблицю вбік для перегляду всіх колонок →
      </p>

      {/* Main Results Table */}
      <Card className="border-border shadow-2xs overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Учень</TableHead>
              <TableHead>Клас</TableHead>
              <TableHead className="text-center">Модулі</TableHead>
              <TableHead className="text-right">Точність</TableHead>
              <TableHead className="text-right">XP</TableHead>
              <TableHead className="text-center">Стрік</TableHead>
              <TableHead>Активність</TableHead>
              <TableHead className="text-right">Статус</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-muted-foreground text-xs">
                  За вашим запитом не знайдено жодного запису
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs font-medium text-foreground">
                    {row.email}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {row.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant="subtle" className="text-[11px]">
                      {row.grade}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs">
                    {row.testsCompleted} / 8
                  </TableCell>
                  <TableCell className="text-right font-semibold text-foreground text-xs">
                    {row.accuracy}%
                  </TableCell>
                  <TableCell className="text-right font-bold text-foreground text-xs">
                    {row.xp}
                  </TableCell>
                  <TableCell className="text-center text-amber-600 dark:text-amber-400 font-semibold text-xs">
                    🔥 {row.streakDays}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {row.lastActive}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant={
                        row.status === "Завершив"
                          ? "success"
                          : row.status === "У процесі"
                          ? "default"
                          : "secondary"
                      }
                      className="text-[10px]"
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Footnote */}
      <div className="flex items-center justify-between text-[11px] text-muted-foreground border-t border-border pt-4">
        <span>StudyQuest · Панель адміністрування та аналітики</span>
        <span className="font-mono">Всього записів: {totalStudents}</span>
      </div>
    </div>
  )
}
