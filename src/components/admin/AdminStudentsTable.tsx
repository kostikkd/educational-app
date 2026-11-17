"use client"

import * as React from "react"
import { IconSearch } from "@tabler/icons-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import type { StudentResult } from "@/data/mockData"

interface AdminStudentsTableProps {
  students: StudentResult[]
  search: string
  setSearch: (val: string) => void
  selectedGroup: string
  setSelectedGroup: (val: string) => void
}

export function AdminStudentsTable({
  students,
  search,
  setSearch,
  selectedGroup,
  setSelectedGroup,
}: AdminStudentsTableProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <IconSearch className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук за ПІБ або кодом..."
            className="pl-9 h-9 text-xs rounded-xl"
          />
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-muted/80 border border-border text-xs self-start sm:self-auto">
          {[
            { id: "all", label: "Усі учні" },
            { id: "experimental", label: "Експериментальна" },
            { id: "control", label: "Контрольна" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedGroup(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedGroup === tab.id
                  ? "bg-card text-foreground shadow-2xs font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow className="border-border">
                <TableHead className="text-xs font-bold text-foreground">Код / Учень</TableHead>
                <TableHead className="text-xs font-bold text-foreground">Група</TableHead>
                <TableHead className="text-xs font-bold text-foreground text-center">Pre-test</TableHead>
                <TableHead className="text-xs font-bold text-foreground text-center">Конспект</TableHead>
                <TableHead className="text-xs font-bold text-foreground text-center">Завдання</TableHead>
                <TableHead className="text-xs font-bold text-foreground text-center">Post-test</TableHead>
                <TableHead className="text-xs font-bold text-foreground text-center">Δ Приріст</TableHead>
                <TableHead className="text-xs font-bold text-foreground text-right">Статус</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                    <div className="flex flex-col items-center justify-center space-y-1.5">
                      <p className="text-sm font-semibold text-foreground">Немає зареєстрованих учнів</p>
                      <p className="text-xs text-muted-foreground max-w-sm">
                        Учні з&apos;являться тут одразу після проходження реєстрації та складання вхідного тестування.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                students.map((st) => (
                  <TableRow key={st.id || st.code} className="border-border/60 hover:bg-muted/30">
                    <TableCell className="py-3">
                      <div className="font-semibold text-xs text-foreground">{st.name}</div>
                      <div className="text-[10px] font-mono text-muted-foreground">{st.code} • {st.grade}</div>
                    </TableCell>

                    <TableCell className="py-3">
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          st.group === "experimental"
                            ? "border-amber-500/30 text-amber-600 bg-amber-500/5 font-semibold"
                            : "border-border text-muted-foreground bg-muted/40"
                        }`}
                      >
                        {st.group === "experimental" ? "Експериментальна" : "Контрольна"}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-center py-3 text-xs font-mono font-semibold">
                      {st.preTestScore !== null ? `${st.preTestScore}%` : "—"}
                    </TableCell>

                    <TableCell className="text-center py-3 text-xs">
                      {st.conspectusRead ? (
                        <span className="text-emerald-600 font-bold">✓</span>
                      ) : (
                        <span className="text-muted-foreground">○</span>
                      )}
                    </TableCell>

                    <TableCell className="text-center py-3 text-xs font-mono">
                      {st.practiceCount ?? 0}
                    </TableCell>

                    <TableCell className="text-center py-3 text-xs font-mono font-semibold">
                      {st.postTestScore !== null ? `${st.postTestScore}%` : "—"}
                    </TableCell>

                    <TableCell className="text-center py-3 text-xs font-mono font-bold">
                      {st.delta !== null ? (
                        <span className={st.delta >= 0 ? "text-emerald-600" : "text-destructive"}>
                          {st.delta >= 0 ? `+${st.delta}%` : `${st.delta}%`}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>

                    <TableCell className="text-right py-3">
                      <Badge
                        variant="outline"
                        className={`text-[10px] ${
                          st.status === "Завершено"
                            ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/30"
                            : "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        {st.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}
