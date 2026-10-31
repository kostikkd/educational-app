import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { IconArrowLeft, IconHome, IconSearch } from "@tabler/icons-react"

export default function NotFound() {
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
            <span>Помилка 404</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Сторінку не знайдено
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Можливо, адресу було введено з помилкою, сторінку переміщено або її більше не існує.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-xs text-xs text-muted-foreground flex items-center justify-center gap-2">
          <IconSearch className="size-4 shrink-0 text-muted-foreground" />
          <span>Перевірте правильність URL-адреси у браузері</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 rounded-xl font-semibold gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
          >
            <IconHome className="size-4" />
            <span>На головну</span>
          </Link>
          <Link
            href="/courses"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 rounded-xl font-medium gap-2 border border-border bg-card text-foreground hover:bg-muted transition-colors shadow-xs"
          >
            <IconArrowLeft className="size-4" />
            <span>До матеріалів</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
