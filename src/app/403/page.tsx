import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { IconHome, IconLogin } from "@tabler/icons-react"

export default function ForbiddenPage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-12 text-center animate-in fade-in duration-300">
      <div className="max-w-lg w-full flex flex-col items-center space-y-6">
        <Link href="/" className="inline-flex transition-transform active:scale-95">
          <Logo size={52} />
        </Link>

        {/* Великий номер помилки */}
        <div className="relative select-none">
          <span className="text-8xl sm:text-9xl md:text-[10rem] font-black tracking-tighter leading-none bg-gradient-to-b from-amber-600 via-amber-500/80 to-amber-500/30 bg-clip-text text-transparent">
            403
          </span>
        </div>

        {/* Заголовок та детальне пояснення */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Доступ обмежено
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mx-auto">
            У вас немає дозволу на перегляд цієї сторінки. Для доступу необхідно авторизуватися під обліковим записом викладача або адміністратора.
          </p>
        </div>

        {/* Кнопки переходу */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm">
          <Link
            href="/"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center h-12 px-6 rounded-2xl font-semibold gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md shadow-primary/20 active:scale-98"
          >
            <IconHome className="size-5" />
            <span>На головну</span>
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center h-12 px-6 rounded-2xl font-medium gap-2 border border-border bg-card text-foreground hover:bg-muted transition-colors shadow-xs"
          >
            <IconLogin className="size-5" />
            <span>Увійти</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
