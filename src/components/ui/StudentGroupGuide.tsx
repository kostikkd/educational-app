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
  IconX,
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
  const [isOpen, setIsOpen] = React.useState(false)

  // Auto-open modal on first visit for this student (using localStorage key)
  React.useEffect(() => {
    try {
      const storageKey = `gamelearning_guide_seen_${group}`
      const hasSeen = localStorage.getItem(storageKey)
      if (!hasSeen) {
        setIsOpen(true)
      }
    } catch {
      // ignore
    }
  }, [group])

  const handleClose = () => {
    try {
      const storageKey = `gamelearning_guide_seen_${group}`
      localStorage.setItem(storageKey, "true")
    } catch {}
    setIsOpen(false)
  }

  const handleOpenManually = () => {
    setIsOpen(true)
  }

  return (
    <>
      {/* Subtle trigger banner / button in place of big block */}
      <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xs p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3">
          <div
            className={`size-9 rounded-xl flex items-center justify-center shrink-0 border ${
              isExperimental
                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20"
            }`}
          >
            {isExperimental ? (
              <IconSparkles className="size-4.5" />
            ) : (
              <IconBook className="size-4.5" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-foreground">
                {isExperimental
                  ? "Інтерактивний режим з гейміфікацією"
                  : "Стандартний режим підготовки"}
              </span>
              <Badge
                variant="outline"
                className={`text-[10px] px-2 py-0.5 ${
                  isExperimental
                    ? "bg-amber-500/10 text-amber-600 border-amber-500/30"
                    : "bg-blue-500/10 text-blue-600 border-blue-500/30"
                }`}
              >
                {isExperimental ? "Експериментальна група" : "Контрольна група"}
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground mt-0.5">
              {isExperimental
                ? `Норматив допуску до Post-test: конспект + 20 завдань (${practiceCount}/${practiceRequired}).`
                : "Обов'язкові кроки: вхідний тест → конспект → вихідний тест."}
            </p>
          </div>
        </div>

        <Button
          type="button"
          onClick={handleOpenManually}
          variant="outline"
          className="text-xs h-8 px-3 rounded-xl gap-1.5 shrink-0 self-start sm:self-auto cursor-pointer border-border hover:bg-muted"
        >
          <IconInfoCircle className="size-3.5 text-primary" />
          <span>Інструкція та правила</span>
        </Button>
      </div>

      {/* MODAL POP-UP */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-3xl border border-border bg-card p-5 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={
                      isExperimental
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30 gap-1.5 py-1 px-3 text-xs"
                        : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30 gap-1.5 py-1 px-3 text-xs"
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
                    : "Інструкція участі в дослідженні (Контрольна група)"}
                </h2>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="size-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
              >
                <IconX className="size-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-4 text-xs sm:text-sm">
              {/* CONTROL GROUP CONTENT */}
              {!isExperimental && (
                <div className="space-y-3">
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Ви берете участь у дослідженні в складі <strong>контрольної групи</strong> (традиційний формат самостійного опрацювання матеріалу). Для завершення дослідження виконайте 3 послідовні кроки:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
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
                        Складіть фінальний тест (10 завдань) для оцінки приросту знань та заповніть коротке опитування.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* EXPERIMENTAL GROUP CONTENT */}
              {isExperimental && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400 text-xs sm:text-sm">
                      <IconFlame className="size-4 shrink-0" />
                      <span>Порада дослідника: навчайтеся регулярно протягом кількох днів!</span>
                    </div>
                    <p className="text-xs text-foreground/80 leading-relaxed">
                      Для досягнення максимального ефекту гейміфікації рекомендується <strong>заходити на платформу щодня протягом 3–7 днів</strong> та виконувати щоденну норму вправ перед підсумковим Post-тестом.
                    </p>
                  </div>

                  {/* 4 Gamification Blocks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Feature 1: Streak */}
                    <div className="p-3.5 rounded-2xl bg-muted/50 border border-border space-y-1.5">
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

                    {/* Feature 2: 20 Practice Questions */}
                    <div className="p-3.5 rounded-2xl bg-muted/50 border border-border space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="size-7 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                          <IconFileText className="size-4" />
                        </span>
                        <span className="text-[11px] font-bold text-primary font-mono">
                          {practiceCount} / {practiceRequired}
                        </span>
                      </div>
                      <h4 className="font-bold text-foreground text-xs">Тренажер завдань (мінімум 20)</h4>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        Розв&apos;яжіть <strong>щонайменше 20 завдань</strong> у тренажері для допуску до підсумкового Post-тесту.
                      </p>
                    </div>

                    {/* Feature 3: XP & Levels */}
                    <div className="p-3.5 rounded-2xl bg-muted/50 border border-border space-y-1.5">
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
                        Отримуйте бали досвіду за кожну правильну відповідь. Складніші завдання дають більше XP!
                      </p>
                    </div>

                    {/* Feature 4: Badges & Leaderboard */}
                    <div className="p-3.5 rounded-2xl bg-muted/50 border border-border space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="size-7 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                          <IconAward className="size-4" />
                        </span>
                        <Link
                          href="/leaderboard"
                          onClick={handleClose}
                          className="text-[11px] font-bold text-primary hover:underline"
                        >
                          Рейтинг →
                        </Link>
                      </div>
                      <h4 className="font-bold text-foreground text-xs">Бейджі та Таблиця лідерів</h4>
                      <p className="text-[11px] text-muted-foreground leading-snug">
                        Відкривайте нагороди за активність (серії днів, кількість тестів) та змагайтеся за топ-місця.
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
                        Розв&apos;язано {practiceCount} із {practiceRequired} завдань ({Math.min(100, Math.round((practiceCount / practiceRequired) * 100))}%)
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
                      <span>1. Pre-test: {hasPreTest ? "✓ Складено" : "○ Потрібно скласти"}</span>
                      <span>2. Конспект: {conspectusRead ? "✓ Опрацьовано" : "○ Потрібно підтвердити"}</span>
                      <span>3. 20 завдань: {practiceCount >= practiceRequired ? "✓ Готово" : `${practiceCount}/20`}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-end">
              <Button
                type="button"
                onClick={handleClose}
                className="w-full sm:w-auto px-6 h-10 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Зрозуміло, до навчання
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
