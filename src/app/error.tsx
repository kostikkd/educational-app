"use client"

import * as React from "react"
import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { IconRotateClockwise, IconHome, IconAlertTriangle } from "@tabler/icons-react"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    console.error("500 Server/Client execution error:", error)
  }, [error])

  return (
    <div className="flex flex-1 flex-col items-center justify-center min-h-[75vh] px-4 py-12 text-center animate-in fade-in duration-300">
      <div className="max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <Link href="/" className="inline-flex transition-transform active:scale-95">
            <Logo size={56} />
          </Link>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-semibold border border-destructive/20">
            <IconAlertTriangle className="size-3.5" />
            <span>Помилка 500</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Щось пішло не так
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            На сервері або під час виконання виникла непередбачувана помилка. Ми вже працюємо над її вирішенням.
          </p>
        </div>

        {error?.digest && (
          <div className="p-3 rounded-xl bg-muted/60 border border-border text-[11px] font-mono text-muted-foreground select-all">
            Код події (Digest): {error.digest}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 rounded-xl font-semibold gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs cursor-pointer"
          >
            <IconRotateClockwise className="size-4" />
            <span>Спробувати знову</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 rounded-xl font-medium gap-2 border border-border bg-card text-foreground hover:bg-muted transition-colors shadow-xs"
          >
            <IconHome className="size-4" />
            <span>На головну</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
