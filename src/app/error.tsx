"use client"

import * as React from "react"
import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { IconHome, IconRotateClockwise } from "@tabler/icons-react"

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
    <div className="flex flex-1 flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-12 text-center animate-in fade-in duration-300">
      <div className="max-w-lg w-full flex flex-col items-center space-y-6">
        <Link href="/" className="inline-flex transition-transform active:scale-95">
          <Logo size={52} />
        </Link>

        {/* Великий номер помилки */}
        <div className="relative select-none">
          <span className="text-8xl sm:text-9xl md:text-[10rem] font-black tracking-tighter leading-none bg-gradient-to-b from-destructive via-destructive/80 to-destructive/30 bg-clip-text text-transparent">
            500
          </span>
        </div>

        {/* Заголовок та детальне пояснення */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Щось пішло не так
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mx-auto">
            На сервері або під час виконання сталася непередбачувана помилка. Спробуйте оновити стан або поверніться на головну.
          </p>
        </div>

        {error?.digest && (
          <div className="p-2.5 rounded-xl bg-muted/60 border border-border text-[11px] font-mono text-muted-foreground select-all">
            Код події (Digest): {error.digest}
          </div>
        )}

        {/* Кнопки */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm">
          <Link
            href="/"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center h-12 px-6 rounded-2xl font-semibold gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md shadow-primary/20 active:scale-98"
          >
            <IconHome className="size-5" />
            <span>На головну</span>
          </Link>
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center h-12 px-6 rounded-2xl font-medium gap-2 border border-border bg-card text-foreground hover:bg-muted transition-colors shadow-xs cursor-pointer active:scale-98"
          >
            <IconRotateClockwise className="size-5" />
            <span>Спробувати знову</span>
          </button>
        </div>
      </div>
    </div>
  )
}
