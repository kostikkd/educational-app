import Link from "next/link"
import { Logo } from "@/components/ui/logo"
import { IconArrowLeft, IconHome } from "@tabler/icons-react"

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-12 text-center animate-in fade-in duration-300">
      <div className="max-w-lg w-full flex flex-col items-center space-y-6">
        <Link href="/" className="inline-flex transition-transform active:scale-95">
          <Logo size={52} />
        </Link>

        {/* Великий номер помилки */}
        <div className="relative select-none">
          <span className="text-8xl sm:text-9xl md:text-[10rem] font-black tracking-tighter leading-none bg-gradient-to-b from-primary via-primary/80 to-primary/30 bg-clip-text text-transparent">
            404
          </span>
        </div>

        {/* Заголовок та детальне пояснення */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Сторінку не знайдено
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mx-auto">
            Схоже, що запитувана сторінка була переміщена, видалена або її адреса була введена неправильно.
          </p>
        </div>

        {/* Кнопка повернення додому */}
        <div className="pt-2 w-full max-w-xs">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center h-12 px-8 rounded-2xl font-semibold gap-2.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md shadow-primary/20 active:scale-98"
          >
            <IconHome className="size-5" />
            <span>Повернутися додому</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
