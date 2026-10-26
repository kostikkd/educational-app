"use client"

import * as React from "react"
import Link from "next/link"
import {
  IconArrowRight,
  IconCheck,
  IconPlayerPlay,
  IconBook,
  IconChartBar,
  IconBrandTelegram,
  IconBrandInstagram,
  IconBrandYoutube,
  IconSun,
  IconMoon,
} from "@tabler/icons-react"
import { useUser } from "@/context/UserContext"

export default function LandingPage() {
  const { isDarkMode, toggleTheme, isAuthenticated } = useUser()

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 w-full bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-xs">
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="6" width="20" height="12" rx="4" />
                <path d="M6 12h4m-2-2v4" />
                <line x1="15" y1="11" x2="15.01" y2="11" />
                <line x1="18" y1="13" x2="18.01" y2="13" />
              </svg>
            </div>
            <span className="text-lg font-bold text-foreground tracking-tight">GameLearning</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">
              Про проєкт
            </a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              Як це працює
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="size-9 rounded-full border border-border bg-card text-foreground hover:bg-muted flex items-center justify-center transition-colors"
              aria-label="Змінити тему"
              title={isDarkMode ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
            >
              {isDarkMode ? (
                <IconSun className="size-4 text-amber-400" />
              ) : (
                <IconMoon className="size-4 text-foreground" />
              )}
            </button>

            <Link
              href={isAuthenticated ? "/profile" : "/login"}
              className="inline-flex items-center justify-center h-10 px-5 sm:px-6 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors shadow-xs"
            >
              {isAuthenticated ? "Мій кабінет" : "Почати"}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-8 w-full">
        {/* Subtle decorative circles */}
        <div className="absolute top-1/4 right-1/4 -z-10 size-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-1/3 -z-10 size-80 rounded-full bg-muted/60 blur-2xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border border-border text-xs font-medium text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              Дослідницький проєкт
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
              Новий підхід <br />
              до підготовки <br />
              до НМТ
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl font-normal leading-relaxed">
              Інтерактивне навчання, адаптоване під твій рівень знань та результат.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 h-12 px-7 rounded-full bg-primary text-primary-foreground text-sm sm:text-base font-semibold hover:bg-primary/90 transition-all shadow-md group"
              >
                <span>Почати підготовку</span>
                <IconArrowRight className="size-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Floating Card Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 space-y-5">
                {/* Mini card header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-6 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <rect x="2" y="6" width="20" height="12" rx="4" />
                        <path d="M6 12h4m-2-2v4" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-foreground">GameLearning</span>
                  </div>
                  <span className="size-2 rounded-full bg-primary" />
                </div>

                {/* Progress Card Inside */}
                <div className="p-4 rounded-2xl bg-muted border border-border space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                    <span>Математика</span>
                    <span className="text-primary font-bold">64%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-card overflow-hidden">
                    <div className="h-full bg-primary rounded-full w-[64%]" />
                  </div>
                </div>

                {/* Topic mini detail */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-foreground">Квадратичні рівняння</span>
                    <Link
                      href="/courses"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                    >
                      <span>Продовжити</span>
                      <IconArrowRight className="size-3" />
                    </Link>
                  </div>

                  {/* 3 mini stats */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="p-2.5 rounded-xl bg-card border border-border">
                      <div className="text-base font-bold text-foreground">82%</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Точність</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-card border border-border">
                      <div className="text-base font-bold text-foreground">48</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Завдань</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-card border border-border">
                      <div className="text-base font-bold text-foreground">2г 14х</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Час</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works section */}
      <section id="how-it-works" className="py-16 md:py-24 border-t border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Як це працює?
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Простий шлях від початку до результату.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {/* Step 1 */}
            <div className="rounded-3xl border border-border bg-background p-8 relative flex flex-col justify-between hover:shadow-lg hover:border-primary/40 transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="size-8 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center">
                    1
                  </div>
                  <div className="size-9 rounded-xl bg-muted flex items-center justify-center text-primary">
                    <IconBook className="size-5" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <h3 className="text-lg font-bold text-foreground">Вивчай</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Короткі та зрозумілі теоретичні матеріали.
                  </p>
                </div>
              </div>

              <div className="hidden md:flex justify-end pt-4 text-muted-foreground group-hover:text-primary transition-colors">
                <IconArrowRight className="size-4" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="rounded-3xl border border-border bg-background p-8 relative flex flex-col justify-between hover:shadow-lg hover:border-primary/40 transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="size-8 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center">
                    2
                  </div>
                  <div className="size-9 rounded-xl bg-muted flex items-center justify-center text-primary">
                    <IconPlayerPlay className="size-5" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <h3 className="text-lg font-bold text-foreground">Практикуйся</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Завдання, схожі на реальний формат НМТ.
                  </p>
                </div>
              </div>

              <div className="hidden md:flex justify-end pt-4 text-muted-foreground group-hover:text-primary transition-colors">
                <IconArrowRight className="size-4" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="rounded-3xl border border-border bg-background p-8 relative flex flex-col justify-between hover:shadow-lg hover:border-primary/40 transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="size-8 rounded-full bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center">
                    3
                  </div>
                  <div className="size-9 rounded-xl bg-muted flex items-center justify-center text-primary">
                    <IconChartBar className="size-5" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-2">
                  <h3 className="text-lg font-bold text-foreground">Аналізуй</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Дізнавайся, що вже добре, а над чим ще працювати.
                  </p>
                </div>
              </div>

              <div className="hidden md:flex justify-end pt-4 text-muted-foreground group-hover:text-primary transition-colors">
                <IconCheck className="size-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Col 1 */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="2" y="6" width="20" height="12" rx="4" />
                    <path d="M6 12h4m-2-2v4" />
                  </svg>
                </div>
                <span className="font-bold text-foreground text-base">GameLearning</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
                Навчальна платформа для підготовки до НМТ з елементами гейміфікації.
              </p>
              <div className="flex items-center gap-3 pt-2 text-muted-foreground">
                <a href="#" className="hover:text-primary transition-colors">
                  <IconBrandTelegram className="size-4" />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <IconBrandInstagram className="size-4" />
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  <IconBrandYoutube className="size-4" />
                </a>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-foreground">Про проєкт</h4>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Як це працює</a></li>
                <li><a href="#" className="hover:text-foreground">FAQ</a></li>
                <li><a href="#" className="hover:text-foreground">Контакти</a></li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-foreground">Підтримка</h4>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Питання та відповіді</a></li>
                <li><a href="#" className="hover:text-foreground">Технічна підтримка</a></li>
                <li><a href="#" className="hover:text-foreground">Політика конфіденційності</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted-foreground gap-2">
            <span>© 2026 GameLearning. Всі права захищені.</span>
            <span>Створи своє майбутнє.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
