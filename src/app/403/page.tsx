import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { IconLock, IconHome, IconLogin } from "@tabler/icons-react"

export default function ForbiddenPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center min-h-[75vh] px-4 py-12 text-center animate-in fade-in duration-300">
      <div className="max-w-md w-full space-y-6">
        <div className="flex justify-center">
          <Link href="/" className="inline-flex transition-transform active:scale-95">
            <Logo size={56} />
          </Link>
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold border border-amber-500/20">
            <IconLock className="size-3.5" />
            <span>Помилка 403</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Доступ обмежено
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            У вас немає дозволу на перегляд цієї сторінки або розділу. Для доступу необхідно авторизуватися під обліковим записом викладача чи адміністратора.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center h-11 px-6 rounded-xl font-semibold gap-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-xs"
          >
            <IconLogin className="size-4" />
            <span>Увійти в акаунт</span>
          </Link>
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
