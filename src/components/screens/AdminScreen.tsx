"use client"

import * as React from "react"
import {
  IconDownload,
  IconSearch,
  IconCheck,
  IconUsers,
  IconClock,
  IconTrendingUp,
  IconBook,
  IconArrowUpRight,
  IconMail,
  IconLoader2,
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
import { MOCK_STUDENTS, type StudentResult } from "@/data/mockData"

export function AdminScreen() {
  const [data, setData] = React.useState<StudentResult[]>(MOCK_STUDENTS)
  const [search, setSearch] = React.useState("")
  const [selectedGroup, setSelectedGroup] = React.useState<string>("all")
  const [isExporting, setIsExporting] = React.useState(false)
  const [exportNotice, setExportNotice] = React.useState<string | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [isSendingTestMail, setIsSendingTestMail] = React.useState(false)
  const [testMailNotice, setTestMailNotice] = React.useState<{ text: string; error?: boolean } | null>(null)
  const [customTestEmail, setCustomTestEmail] = React.useState("")
  const [showEmailInput, setShowEmailInput] = React.useState(false)

  const handleSendTestMail = async () => {
    setIsSendingTestMail(true)
    setTestMailNotice(null)
    try {
      const res = await fetch("/api/admin/send-test-reminder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toEmail: customTestEmail.trim() || undefined,
        }),
      })
      const json = await res.json()
      if (json.ok) {
        setTestMailNotice({
          text: `${json.message} (Використано фразу: "${json.quoteUsed}")`,
        })
      } else {
        setTestMailNotice({
          text: `Помилка: ${json.error || "Не вдалося надіслати"}`,
          error: true,
        })
      }
    } catch (err) {
      setTestMailNotice({
        text: `Помилка запиту: ${err instanceof Error ? err.message : String(err)}`,
        error: true,
      })
    } finally {
      setIsSendingTestMail(false)
    }
  }

  // Fetch real students from DB
  React.useEffect(() => {
    let isMounted = true
    async function fetchStudents() {
      try {
        const res = await fetch("/api/admin/students")
        const json = await res.json()
        if (isMounted && json.ok && Array.isArray(json.students) && json.students.length > 0) {
          setData(json.students)
        }
      } catch (err) {
        console.warn("Could not fetch students from API, using fallback data:", err)
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }
    fetchStudents()
    return () => {
      isMounted = false
    }
  }, [])

  // Filtered dataset
  const filteredData = React.useMemo(() => {
    return data.filter((row) => {
      const matchSearch =
        row.name.toLowerCase().includes(search.toLowerCase()) ||
        row.code.toLowerCase().includes(search.toLowerCase())
      const matchGroup = selectedGroup === "all" || row.group === selectedGroup
      return matchSearch && matchGroup
    })
  }, [data, search, selectedGroup])

  // MAN Research Calculations: Delta comparisons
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
  const completionRate = Math.round((completedCount / (data.length || 1)) * 100)

  // CSV Export with UTF-8 BOM for Ukrainian Excel support
  const handleExportCSV = () => {
    setIsExporting(true)
    try {
      const headers = [
        "Код учня",
        "ПІБ учня",
        "Клас",
        "Дослідницька група",
        "Вхідний тест (Pre-test %)",
        "Час Pre-test (хв)",
        "Вихідний тест (Post-test %)",
        "Час Post-test (хв)",
        "Приріст знань (Delta %)",
        "Опрацював конспект (теорія)",
        "Розв'язано завдань із бази",
        "XP (гейміфікація)",
        "Поточний стрік (днів)",
        "Рекордний стрік (днів)",
        "Загалом активних днів",
        "Статус проходження",
        "Опитування: Задоволеність форматом (1-5)",
        "Опитування: Засвоєння матеріалу (1-5)",
        "Опитування: Мотивація / Зрозумілість (1-5)",
        "Опитування: Чи порадить однокласникам (1-5)",
        "Опитування: Що сподобалося найбільше",
        "Опитування: Що було найскладнішим",
        "Опитування: Пропозиції та побажання",
        "Остання активність",
      ]

      const escapeCSV = (str?: string | number | null) => {
        if (str === null || str === undefined) return '""'
        const clean = String(str).replace(/"/g, '""')
        return `"${clean}"`
      }

      const rows = filteredData.map((s) => {
        const preDurationMin = s.preDurationMs
          ? (s.preDurationMs / 60000).toFixed(1)
          : "—"
        const postDurationMin = s.postDurationMs
          ? (s.postDurationMs / 60000).toFixed(1)
          : "—"

        return [
          escapeCSV(s.code),
          escapeCSV(s.name),
          escapeCSV(s.grade),
          escapeCSV(
            s.group === "experimental"
              ? "Експериментальна (гейміфікація)"
              : "Контрольна (без гейміфікації)"
          ),
          s.preTestScore !== null ? s.preTestScore : "—",
          preDurationMin,
          s.postTestScore !== null ? s.postTestScore : "—",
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

      const csvContent =
        "\uFEFF" + // BOM for Excel UTF-8 recognition
        [headers.map((h) => `"${h}"`).join(";"), ...rows.map((e) => e.join(";"))].join("\r\n")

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
      {/* Top Header */}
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

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 bg-card border border-border p-1 rounded-xl">
            <Input
              type="email"
              value={customTestEmail}
              onChange={(e) => setCustomTestEmail(e.target.value)}
              placeholder="Введіть email (або залиште пустим)"
              className="h-8 text-xs border-0 bg-transparent focus-visible:ring-0 w-full sm:w-56"
            />
            <Button
              onClick={handleSendTestMail}
              disabled={isSendingTestMail}
              size="sm"
              className="h-8 rounded-lg gap-1.5 text-xs font-semibold cursor-pointer shrink-0"
            >
              {isSendingTestMail ? (
                <IconLoader2 className="size-3.5 animate-spin" />
              ) : (
                <IconMail className="size-3.5" />
              )}
              <span>Надіслати</span>
            </Button>
          </div>

          <Button
            onClick={handleExportCSV}
            disabled={isExporting}
            className="w-full sm:w-auto rounded-xl gap-2 font-medium shadow-2xs text-xs sm:text-sm h-10 cursor-pointer"
          >
            <IconDownload className="size-4" />
            <span>Експорт у CSV (Excel)</span>
          </Button>
        </div>
      </div>

      {testMailNotice && (
        <div
          className={`rounded-xl border p-3.5 text-xs flex items-center justify-between gap-2 animate-in fade-in duration-200 ${
            testMailNotice.error
              ? "border-destructive/30 bg-destructive/10 text-destructive"
              : "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
          }`}
        >
          <div className="flex items-center gap-2">
            <IconMail className="size-4 shrink-0" />
            <span>{testMailNotice.text}</span>
          </div>
          <button
            type="button"
            onClick={() => setTestMailNotice(null)}
            className="text-[11px] font-semibold underline shrink-0 cursor-pointer"
          >
            Закрити
          </button>
        </div>
      )}

      {exportNotice && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in duration-200">
          <IconCheck className="size-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>{exportNotice}</span>
        </div>
      )}

      {/* MAN Scientific Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        <Card className="p-3.5 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">Усього респондентів</span>
            <IconUsers className="size-3.5 sm:size-4 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {totalStudents}
          </p>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
            Учні 10-х класів
          </p>
        </Card>

        <Card className="p-3.5 sm:p-4 space-y-1 border-primary/30 bg-primary/5">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium text-primary">
              Експ. група (Δ приріст)
            </span>
            <IconTrendingUp className="size-3.5 sm:size-4 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-primary">
            +{avgExpDelta}%
          </p>
          <p className="text-[10px] sm:text-[11px] text-primary/80 truncate">
            Гейміфіковане навчання
          </p>
        </Card>

        <Card className="p-3.5 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">
              Контр. група (Δ приріст)
            </span>
            <IconArrowUpRight className="size-3.5 sm:size-4 text-muted-foreground" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            +{avgCtrlDelta}%
          </p>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
            Традиційне навчання
          </p>
        </Card>

        <Card className="p-3.5 sm:p-4 space-y-1 border-border">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-medium">Завершеність</span>
            <IconClock className="size-3.5 sm:size-4 text-primary" />
          </div>
          <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {completionRate}%
          </p>
          <p className="text-[10px] sm:text-[11px] text-muted-foreground truncate">
            Пройшли обидва тести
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
            placeholder="Пошук за іменем або кодом учня..."
            className="pl-10 h-10 text-xs sm:text-sm rounded-xl"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            aria-label="Фільтр за групою"
            className="h-10 w-full sm:w-auto px-3 rounded-xl border border-input bg-card text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">Усі групи (Експ. + Контр.)</option>
            <option value="experimental">Тільки Експериментальна</option>
            <option value="control">Тільки Контрольна</option>
          </select>
        </div>
      </div>

      <p className="md:hidden text-[11px] text-muted-foreground text-center">
        ← Прокручуйте таблицю вбік для перегляду всіх колонок →
      </p>

      {/* Main Results Table */}
      <Card className="border-border shadow-2xs overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Код</TableHead>
              <TableHead>Учень</TableHead>
              <TableHead>Клас</TableHead>
              <TableHead>Дослідницька група</TableHead>
              <TableHead className="text-center">Pre-test</TableHead>
              <TableHead className="text-center">Post-test</TableHead>
              <TableHead className="text-center">Приріст (Δ)</TableHead>
              <TableHead className="text-center">Опитування</TableHead>
              <TableHead className="text-center">Статус</TableHead>
              <TableHead className="text-right">Активність</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="text-center py-8 text-muted-foreground text-xs">
                  За вашим запитом не знайдено жодного запису
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs font-semibold text-foreground">
                    {row.code}
                  </TableCell>
                  <TableCell className="font-medium text-foreground text-xs sm:text-sm">
                    {row.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant="subtle" className="text-[11px]">
                      {row.grade}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {row.group === "experimental" ? (
                      <Badge variant="default" className="text-[10px] py-0 px-1.5 font-medium">
                        🎮 Експериментальна
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="text-[10px] py-0 px-1.5 font-medium">
                        📚 Контрольна
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs">
                    {row.preTestScore !== null ? `${row.preTestScore}%` : "—"}
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs font-medium">
                    {row.postTestScore !== null ? `${row.postTestScore}%` : "—"}
                  </TableCell>
                  <TableCell className="text-center font-mono text-xs font-bold">
                    {row.delta !== null ? (
                      <span className="text-emerald-600 dark:text-emerald-400">
                        {row.delta >= 0 ? `+${row.delta}%` : `${row.delta}%`}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    {row.survey ? (
                      <Badge
                        variant="outline"
                        className="text-[10px] border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 cursor-help"
                        title={`Задоволеність: ${row.survey.satisfaction}/5 | Засвоєння: ${row.survey.materialMastery}/5 | Рекомендація: ${row.survey.recommend}/5${row.survey.likedMost ? " | Сподобалось: " + row.survey.likedMost : ""}`}
                      >
                        ✓ {row.survey.satisfaction}/5 ★
                      </Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={
                        row.status === "Завершено"
                          ? "success"
                          : row.status === "Навчання"
                          ? "warning"
                          : "subtle"
                      }
                      className="text-[10px]"
                    >
                      {row.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-[11px] text-muted-foreground font-mono">
                    {row.lastActive}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
