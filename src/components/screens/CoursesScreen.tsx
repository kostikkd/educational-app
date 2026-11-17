"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  IconArrowLeft,
  IconClock,
  IconBook,
  IconArrowRight,
  IconLock,
  IconCheck,
  IconSparkles,
  IconFlask,
  IconFileText,
  IconCheckbox,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useUser } from "@/context/UserContext"
import { StudentGroupGuide } from "@/components/ui/StudentGroupGuide"

export function CoursesScreen() {
  const router = useRouter()
  const {
    hasPreTest,
    preTestScore,
    hasPostTest,
    postTestScore,
    delta,
    conspectusRead,
    isPostTestUnlocked,
    practiceCount,
    practiceRequired,
    userGroup,
    userStreak,
    userXP,
    setCurrentStage,
  } = useUser()
  const isExperimental = userGroup === "experimental"

  const handleStartPreTest = () => {
    setCurrentStage("pre_test")
    router.push("/study")
  }

  const handleStartPostTest = () => {
    setCurrentStage("post_test")
    router.push("/study?tab=post_test")
  }

  const handleOpenConspectus = () => {
    router.push("/study?tab=conspectus")
  }

  const handleOpenPractice = () => {
    router.push("/study?tab=tests")
  }

  return (
    <div className="flex flex-1 flex-col max-w-5xl w-full mx-auto p-4 sm:p-8 space-y-6 animate-in fade-in duration-200">
      {/* Back button */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
        >
          <IconArrowLeft className="size-4" />
          <span>На головну</span>
        </Link>
      </div>

      {/* Main Course Header Card */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 gap-1.5 py-1 px-3">
              <IconBook className="size-3.5" />
              <span>Дослідження гейміфікації</span>
            </Badge>
            <Badge variant="outline" className="text-xs">
              {isExperimental ? "Експериментальна група" : "Контрольна група"}
            </Badge>
          </div>

          <span className="text-xs font-mono text-muted-foreground">
            Статус: {hasPreTest ? "Навчання відкрито" : "Потрібен вхідний тест"}
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Українська революція 1917–1921 рр.
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-3xl">
            Комплексний навчальний модуль з історії України в межах дослідження впливу гейміфікації на результативність навчання. 
            Охоплює створення УЦР, аналіз чотирьох Універсалів, діяльність Генерального Секретаріату, історичні постаті, джерела та картосхеми.
          </p>
        </div>

        {/* 3 meta pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
            <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
              <IconBook className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-muted-foreground block">Предмет</span>
              <span className="text-xs font-bold text-foreground truncate block">Історія України</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
            <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
              <IconCheckbox className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-muted-foreground block">Банк завдань</span>
              <span className="text-xs font-bold text-foreground truncate block">60 завдань курсу</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted border border-border">
            <div className="size-8 rounded-xl bg-card flex items-center justify-center text-primary shrink-0 border border-border">
              <IconClock className="size-4" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-muted-foreground block">Формат</span>
              <span className="text-xs font-bold text-foreground truncate block">Pre-test → Теорія/Тести</span>
            </div>
          </div>
        </div>
      </div>

      {/* STUDENT GROUP ONBOARDING GUIDE & RESEARCH INSTRUCTIONS */}
      <StudentGroupGuide
        group={userGroup}
        hasPreTest={hasPreTest}
        conspectusRead={conspectusRead}
        isPostTestUnlocked={isPostTestUnlocked}
        hasPostTest={hasPostTest}
        practiceCount={practiceCount}
        practiceRequired={practiceRequired}
        currentStreak={userStreak}
        userXP={userXP}
      />

      {/* ROADMAP / STAGES PROGRESSION */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-foreground tracking-tight">
          Етапи проходження курсу:
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* STAGE 1: PRE-TEST */}
          <Card className={`border transition-all ${
            hasPreTest ? "border-emerald-500/40 bg-emerald-500/5" : "border-primary bg-primary/5 shadow-xs"
          }`}>
            <CardHeader className="p-5 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-primary">Етап 1</span>
                {hasPreTest ? (
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 gap-1 text-[11px]">
                    <IconCheck className="size-3" />
                    <span>Пройдено ({preTestScore || 0}%)</span>
                  </Badge>
                ) : (
                  <Badge className="bg-primary text-primary-foreground text-[11px]">
                    Обов&apos;язково
                  </Badge>
                )}
              </div>
              <CardTitle className="text-base font-bold text-foreground">
                Вхідне тестування (Pre-test)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-4 text-xs sm:text-sm text-muted-foreground">
              <p>
                10 базових тестових завдань для об&apos;єктивної фіксації початкового рівня знань до початку навчання.
              </p>

              <div>
                {hasPreTest ? (
                  <Button
                    variant="outline"
                    onClick={handleStartPreTest}
                    className="w-full text-xs font-semibold text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/10"
                  >
                    Переглянути результат ({preTestScore}%)
                  </Button>
                ) : (
                  <Button
                    onClick={handleStartPreTest}
                    className="w-full text-xs font-semibold gap-1.5 shadow-xs"
                  >
                    <span>Розпочати вхідний тест</span>
                    <IconArrowRight className="size-3.5" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* STAGE 2: CONSPECTUS (Unlocked after Pre-test) */}
          <Card className={`border transition-all ${
            hasPreTest
              ? conspectusRead
                ? "border-emerald-500/40 bg-emerald-500/5 shadow-xs"
                : "border-primary/40 bg-primary/5 shadow-xs"
              : "border-border/60 bg-muted/40 opacity-75"
          }`}>
            <CardHeader className="p-5 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-muted-foreground">Етап 2</span>
                {hasPreTest ? (
                  conspectusRead ? (
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 gap-1 text-[11px]">
                      <IconCheck className="size-3" />
                      <span>Опрацьовано</span>
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[11px]">
                      Очікує вивчення
                    </Badge>
                  )
                ) : (
                  <Badge variant="outline" className="text-muted-foreground border-border text-[11px] gap-1">
                    <IconLock className="size-3" />
                    <span>Заблоковано</span>
                  </Badge>
                )}
              </div>
              <CardTitle className="text-base font-bold text-foreground">
                Конспект теми (Теорія)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-4 text-xs sm:text-sm text-muted-foreground">
              <p>
                Систематизований теоретичний конспект: періодизація, таблиця 4-х Універсалів УЦР, діячі та термінологічний словник.
              </p>

              <div>
                {hasPreTest ? (
                  <Button
                    onClick={handleOpenConspectus}
                    variant={conspectusRead ? "outline" : "default"}
                    className={`w-full text-xs font-semibold gap-1.5 ${
                      conspectusRead ? "hover:bg-muted" : "shadow-xs"
                    }`}
                  >
                    <IconFileText className="size-3.5" />
                    <span>{conspectusRead ? "Переглянути конспект ще раз" : "Читати та підтвердити конспект"}</span>
                  </Button>
                ) : (
                  <Button disabled className="w-full text-xs">
                    Відкриється після pre-test
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* STAGE 3: TEST PRACTICE BANK (Experimental only & after Pre-test) */}
          <Card className={`border transition-all ${
            hasPreTest && isExperimental
              ? practiceCount >= practiceRequired
                ? "border-emerald-500/40 bg-emerald-500/5 shadow-xs"
                : "border-border bg-card shadow-xs"
              : "border-border/60 bg-muted/40 opacity-75"
          }`}>
            <CardHeader className="p-5 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-muted-foreground">Етап 3</span>
                {hasPreTest && isExperimental ? (
                  practiceCount >= practiceRequired ? (
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30 gap-1 text-[11px]">
                      <IconCheck className="size-3" />
                      <span>Норму виконано ({practiceCount}/{practiceRequired})</span>
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[11px]">
                      Прогрес: {practiceCount}/{practiceRequired}
                    </Badge>
                  )
                ) : !hasPreTest ? (
                  <Badge variant="outline" className="text-muted-foreground border-border text-[11px] gap-1">
                    <IconLock className="size-3" />
                    <span>Потрібен pre-test</span>
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-amber-600 border-amber-500/30 text-[11px]">
                    Тільки для експ. групи
                  </Badge>
                )}
              </div>
              <CardTitle className="text-base font-bold text-foreground">
                База тестових завдань (Практика)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-4 text-xs sm:text-sm text-muted-foreground">
              <p>
                {isExperimental
                  ? `Інтерактивний тренінг із 60 завдань. Для допуску до Post-test необхідно розв'язати щонайменше ${practiceRequired} завдань.`
                  : "Контрольна група готується виключно за теоретичним конспектом згідно з методикою дослідження."}
              </p>

              <div>
                {hasPreTest && isExperimental ? (
                  <Button
                    onClick={handleOpenPractice}
                    className="w-full text-xs font-semibold gap-1.5 shadow-xs"
                  >
                    <IconSparkles className="size-3.5" />
                    <span>{practiceCount >= practiceRequired ? "Продовжити тренування" : `Тренуватися (${practiceCount}/${practiceRequired})`}</span>
                  </Button>
                ) : !hasPreTest ? (
                  <Button disabled className="w-full text-xs">
                    Пройдіть вхідний тест
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={handleOpenConspectus}
                    className="w-full text-xs"
                  >
                    Перейти до конспекту
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* STAGE 4: POST-TEST */}
          <Card className={`border transition-all ${
            hasPostTest
              ? "border-emerald-500/50 bg-emerald-500/5 shadow-xs"
              : isPostTestUnlocked
                ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary/20"
                : "border-border/60 bg-muted/40 opacity-75"
          }`}>
            <CardHeader className="p-5 pb-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-muted-foreground">Етап 4</span>
                {hasPostTest ? (
                  <Badge className="bg-emerald-600 text-white gap-1 text-[11px]">
                    <IconCheck className="size-3 stroke-[3]" />
                    <span>Складено ({postTestScore}%)</span>
                  </Badge>
                ) : isPostTestUnlocked ? (
                  <Badge className="bg-primary text-primary-foreground text-[11px] animate-pulse">
                    Доступ відкрито!
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-muted-foreground border-border text-[11px] gap-1">
                    <IconLock className="size-3" />
                    <span>Заблоковано</span>
                  </Badge>
                )}
              </div>
              <CardTitle className="text-base font-bold text-foreground">
                Підсумкове тестування (Post-test)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5 pt-0 space-y-4 text-xs sm:text-sm text-muted-foreground">
              {hasPostTest ? (
                <div className="space-y-2">
                  <p>
                    Вихідний тест успішно складено! Дані зафіксовано для наукового порівняння.
                  </p>
                  <div className="p-3 rounded-xl bg-card border border-border flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground block">Приріст знань (Δ):</span>
                      <span className={`text-base font-extrabold ${
                        (delta ?? 0) >= 0 ? "text-emerald-600" : "text-amber-600"
                      }`}>
                        {(delta ?? 0) >= 0 ? `+${delta}%` : `${delta}%`}
                      </span>
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <span>Pre: {preTestScore}% → Post: {postTestScore}%</span>
                    </div>
                  </div>
                </div>
              ) : isPostTestUnlocked ? (
                <div className="space-y-2">
                  <p className="text-foreground font-medium">
                    🎉 Усі умови виконано! Ви можете пройти фінальний вихідний тест для оцінки приросту знань.
                  </p>
                  <div className="text-xs space-y-1 text-emerald-600 dark:text-emerald-400 font-medium">
                    <div>✓ Конспект опрацьовано</div>
                    {isExperimental && (
                      <div>✓ Розв&apos;язано завдань: {practiceCount}/{practiceRequired}</div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <p>
                    {isExperimental
                      ? "Для відкриття Post-test необхідно підтвердити опрацювання конспекту та виконати мінімум 20 тренувальних тестів:"
                      : "Для відкриття Post-test необхідно опрацювати конспект та підтвердити це кнопкою в кінці:"}
                  </p>
                  <div className="text-xs space-y-1 font-medium">
                    <div className={conspectusRead ? "text-emerald-600" : "text-muted-foreground"}>
                      {conspectusRead ? "✓" : "○"} Опрацювати конспект
                    </div>
                    {isExperimental && (
                      <div className={practiceCount >= practiceRequired ? "text-emerald-600" : "text-muted-foreground"}>
                        {practiceCount >= practiceRequired ? "✓" : "○"} Розв&apos;язати 20 завдань ({practiceCount}/{practiceRequired})
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div>
                {hasPostTest ? (
                  <Button
                    onClick={handleStartPostTest}
                    variant="outline"
                    className="w-full text-xs font-semibold border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10"
                  >
                    Переглянути питання Post-test
                  </Button>
                ) : isPostTestUnlocked ? (
                  <Button
                    onClick={handleStartPostTest}
                    className="w-full text-xs font-semibold gap-1.5 shadow-md bg-primary hover:bg-primary/90"
                  >
                    <span>Розпочати вихідний тест (Post-test)</span>
                    <IconArrowRight className="size-3.5" />
                  </Button>
                ) : (
                  <Button
                    onClick={!conspectusRead ? handleOpenConspectus : handleOpenPractice}
                    variant="outline"
                    className="w-full text-xs text-muted-foreground"
                  >
                    <IconLock className="size-3.5 mr-1" />
                    <span>{!conspectusRead ? "Перейти до опрацювання конспекту" : `Розв'язати тести (${practiceCount}/${practiceRequired})`}</span>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
