"use client"

import * as React from "react"
import {
  IconInfoCircle,
  IconCheck,
  IconFlame,
  IconTrophy,
  IconAward,
  IconBook,
  IconFileText,
  IconSparkles,
  IconCalendar,
  IconArrowRight,
  IconShieldLock,
} from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface StudentGroupGuideProps {
  group: "experimental" | "control"
  hasPreTest: boolean
  conspectusRead: boolean
  isPostTestUnlocked: boolean
  hasPostTest: boolean
  practiceCount: number
  practiceRequired: number
  currentStreak?: number
  userXP?: number
  onDismiss?: () => void
}

export function StudentGroupGuide({
  group,
  hasPreTest,
  conspectusRead,
  isPostTestUnlocked,
  hasPostTest,
  practiceCount,
  practiceRequired,
  currentStreak = 0,
  userXP = 0,
}: StudentGroupGuideProps) {
  const isExperimental = group === "experimental"
  const [isExpanded, setIsExpanded] = React.useState(true)

  if (hasPostTest) {
    // If student has already completed the course
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400">
              <IconCheck className="size-4 stroke-[3]" />
            </span>
            <h3 className="text-sm sm:text-base font-bold text-foreground">
              Навчальний курс успішно пройдено!
            </h3>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Ви завершили всі етапи дослідження: вхідний тест, опрацювання матеріалу та вихідний Post-test. Дякуємо за ваш внесок у наукову роботу!
          </p>
        </div>
        <Link
          href="/courses"
          className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-xl bg-card border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors shrink-0"
        >
          <span>Переглянути курс</span>
          <IconArrowRight className="size-3.5" />
        </Link>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-border/80 bg-card/80 backdrop-blur-xs p-5 sm:p-6 shadow-sm space-y-4 animate-in fade-in duration-300">
      {/* Header with Group Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className={
                isExperimental
                  ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 gap-1.5 py-1 px-3"
                  : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30 gap-1.5 py-1 px-3"
              }
            >
              {isExperimental ? (
                <>
                  <IconSparkles className="size-3.5" />
                  <span>Експериментальна група (Гейміфікація)</span>
                </>
              ) : (
                <>
                  <IconBook className="size-3.5" />
                  <span>Контрольна група (Класичний формат)</span>
                </>
              )}
            </Badge>
          </div>
          <h2 className="text-base sm:text-lg font-extrabold text-foreground tracking-tight">
            {isExperimental
              ? "Ваша дорожня карта інтерактивного навчання"
              : "Ваша інструкція проходження навчального модуля"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="text-xs text-muted-foreground hover:text-foreground font-medium underline self-start sm:self-auto cursor-pointer"
        >
          {isExpanded ? "Згорнути інструкцію" : "Розгорнути інструкцію"}
        </button>
      </div>

      {isExpanded && (
        <div className="space-y-4 text-xs sm:text-sm">
          {/* CONTROL GROUP INSTRUCTIONS */}
          {!isExperimental && (
            <div className="space-y-3">
              <p className="text-muted-foreground text-xs leading-relaxed">
                Ви берете участь у дослідженні в складі <strong>контрольної групи</strong> (традиційний формат самостійного опрацювання матеріалу). Для успішного завершення модуля виконайте 3 послідовні кроки:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                {/* Step 1 */}
                <div
                  className={`p-3.5 rounded-2xl border transition-all ${
                    hasPreTest
                      ? "bg-emerald-500/5 border-emerald-500/30"
                      : "bg-primary/5 border-primary/30 shadow-2xs"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-primary">Крок 1</span>
                    {hasPreTest ? (
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <IconCheck className="size-3.5 stroke-[3]" /> Пройдено
                      </span>
                    ) : (
                      <Badge className="text-[10px] bg-primary text-primary-foreground py-0.5">
                        Поточний
                      </Badge>
                    )}
                  </div>
                  <h4 className="font-bold text-foreground text-xs sm:text-sm">Вхідний тест (Pre-test)</h4>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Складіть обов&apos;язковий вхідний контроль (10 завдань) для фіксації базового рівня знань до вивчення теми.
                  </p>
                </div>

                {/* Step 2 */}
                <div
                  className={`p-3.5 rounded-2xl border transition-all ${
                    conspectusRead
                      ? "bg-emerald-500/5 border-emerald-500/30"
                      : hasPreTest
                      ? "bg-primary/5 border-primary/30 shadow-2xs"
                      : "bg-muted/40 border-border opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-muted-foreground">Крок 2</span>
                    {conspectusRead ? (
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <IconCheck className="size-3.5 stroke-[3]" /> Опрацьовано
                      </span>
                    ) : hasPreTest ? (
                      <Badge className="text-[10px] bg-primary text-primary-foreground py-0.5">
                        Поточний
                      </Badge>
                    ) : (
                      <span className="text-[10px] text-muted-foreground">Очікує</span>
                    )}
                  </div>
                  <h4 className="font-bold text-foreground text-xs sm:text-sm">Опрацювання конспекту</h4>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Уважно вивчіть теоретичний конспект, дати та першоджерела, після чого натисніть кнопку підтвердження опрацювання.
                  </p>
                </div>

                {/* Step 3 */}
                <div
                  className={`p-3.5 rounded-2xl border transition-all ${
                    hasPostTest
                      ? "bg-emerald-500/5 border-emerald-500/30"
                      : isPostTestUnlocked
                      ? "bg-emerald-500/10 border-emerald-500/40 shadow-xs"
                      : "bg-muted/40 border-border opacity-70"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-muted-foreground">Крок 3</span>
                    {hasPostTest ? (
                      <span className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <IconCheck className="size-3.5 stroke-[3]" /> Складено
                      </span>
                    ) : isPostTestUnlocked ? (
                      <Badge className="text-[10px] bg-emerald-600 text-white py-0.5">
                        Відкрито!
                      </Badge>
                    ) : (
                      <span className="text-[10px] text-muted-foreground">Заблоковано</span>
                    )}
                  </div>
                  <h4 className="font-bold text-foreground text-xs sm:text-sm">Вихідний тест (Post-test)</h4>
                  <p className="text-[11px] text-muted-foreground mt-1">
                    Складіть фінальний тест (10 завдань) для фіксації приросту знань та заповніть коротке опитування.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* EXPERIMENTAL (GAMIFIED) GROUP INSTRUCTIONS */}
          {isExperimental && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
                <div className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400 text-xs sm:text-sm">
                  <IconFlame className="size-4 shrink-0" />
                  <span>Рекомендація дослідника: навчайтеся регулярно протягом кількох днів!</span>
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  Для чистоти наукового дослідження вам відкриті спеціальні ігрові механіки. 
                  Найкращий результат дає <strong>щоденне повернення на платформу (3–7 днів)</strong> для розв&apos;язання тренувальних тестів перед фінальним іспитом.
                </p>
              </div>

              {/* Gamification Features Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Feature 1: Streak */}
                <div className="p-3.5 rounded-2xl bg-card border border-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="size-7 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                      <IconFlame className="size-4" />
                    </span>
                    <span className="text-[11px] font-bold text-amber-600 font-mono">
                      {currentStreak} дн. стрік
                    </span>
                  </div>
                  <h4 className="font-bold text-foreground text-xs">Щоденні стріки (Вогник)</h4>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    Заходьте щодня та розв&apos;язуйте мінімум 5 завдань, щоб нарощувати стрік без перерв.
                  </p>
                </div>

                {/* Feature 2: 60 Tests Bank */}
                <div className="p-3.5 rounded-2xl bg-card border border-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="size-7 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                      <IconFileText className="size-4" />
                    </span>
                    <span className="text-[11px] font-bold text-primary font-mono">
                      {practiceCount} / {practiceRequired}
                    </span>
                  </div>
                  <h4 className="font-bold text-foreground text-xs">База з 60 завдань</h4>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    Пройдіть <strong>щонайменше 60 тренувальних завдань</strong> (відповідності, цитати, портрети), щоб отримати допуск до Post-test.
                  </p>
                </div>

                {/* Feature 3: XP & Levels */}
                <div className="p-3.5 rounded-2xl bg-card border border-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="size-7 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <IconSparkles className="size-4" />
                    </span>
                    <span className="text-[11px] font-bold text-indigo-600 font-mono">
                      {userXP} XP
                    </span>
                  </div>
                  <h4 className="font-bold text-foreground text-xs">Досвід (XP) та Рівні</h4>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    Отримуйте бали досвіду за кожну правильну відповідь. Складніші завдання дають до 30 XP!
                  </p>
                </div>

                {/* Feature 4: Badges & Leaderboard */}
                <div className="p-3.5 rounded-2xl bg-card border border-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="size-7 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <IconAward className="size-4" />
                    </span>
                    <Link
                      href="/leaderboard"
                      className="text-[11px] font-bold text-primary hover:underline"
                    >
                      Рейтинг →
                    </Link>
                  </div>
                  <h4 className="font-bold text-foreground text-xs">Бейджі та Рейтинг</h4>
                  <p className="text-[11px] text-muted-foreground leading-snug">
                    Відкривайте досягнення (серія 3/7 днів, 50 завдань тощо) та змагайтеся за 1 місце в класі.
                  </p>
                </div>
              </div>

              {/* Progress towards Post-Test */}
              <div className="p-4 rounded-2xl bg-muted/60 border border-border space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                  <span className="font-semibold text-foreground">
                    Допуск до вихідного тесту (Post-test):
                  </span>
                  <span className="text-muted-foreground font-mono">
                    Опрацьовано {practiceCount} із 60 завдань ({Math.min(100, Math.round((practiceCount / practiceRequired) * 100))}%)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-border overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      practiceCount >= practiceRequired ? "bg-emerald-500" : "bg-primary"
                    }`}
                    style={{
                      width: `${Math.min(100, Math.round((practiceCount / practiceRequired) * 100))}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
                  <span>1. Вхідний тест: {hasPreTest ? "✓ Складено" : "○ Потрібно скласти"}</span>
                  <span>2. Конспект: {conspectusRead ? "✓ Опрацьовано" : "○ Потрібно підтвердити"}</span>
                  <span>3. 60 тестів: {practiceCount >= practiceRequired ? "✓ Готово" : `${practiceCount}/60`}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
