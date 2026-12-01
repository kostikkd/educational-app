"use client"

import * as React from "react"
import {
  IconArrowRight,
  IconLock,
  IconCheck,
  IconFileText,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

interface CourseStagesGridProps {
  hasPreTest: boolean
  preTestScore: number | null
  conspectusRead: boolean
  isPostTestUnlocked: boolean
  hasPostTest: boolean
  postTestScore: number | null
  delta: number | null
  practiceCount: number
  practiceRequired: number
  isExperimental: boolean
  onStartPreTest: () => void
  onStartPostTest: () => void
  onOpenConspectus: () => void
  onOpenPractice: () => void
}

export function CourseStagesGrid({
  hasPreTest,
  preTestScore,
  conspectusRead,
  isPostTestUnlocked,
  hasPostTest,
  postTestScore,
  delta,
  practiceCount,
  practiceRequired,
  isExperimental,
  onStartPreTest,
  onStartPostTest,
  onOpenConspectus,
  onOpenPractice,
}: CourseStagesGridProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-foreground tracking-tight">
        Етапи проходження курсу:
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  onClick={onStartPreTest}
                  className="w-full text-xs font-semibold text-emerald-600 border-emerald-500/30 hover:bg-emerald-500/10 cursor-pointer"
                >
                  Переглянути результат ({preTestScore}%)
                </Button>
              ) : (
                <Button
                  onClick={onStartPreTest}
                  className="w-full text-xs font-semibold gap-1.5 shadow-xs cursor-pointer"
                >
                  <span>Розпочати вхідний тест</span>
                  <IconArrowRight className="size-3.5" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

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
                  onClick={onOpenConspectus}
                  variant={conspectusRead ? "outline" : "default"}
                  className={`w-full text-xs font-semibold gap-1.5 cursor-pointer ${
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

        <Card className={`border transition-all ${
          hasPreTest
            ? isExperimental && practiceCount >= practiceRequired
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
              ) : hasPreTest ? (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-[11px]">
                  Доступно ({practiceCount} пройдено)
                </Badge>
              ) : (
                <Badge variant="outline" className="text-muted-foreground border-border text-[11px] gap-1">
                  <IconLock className="size-3" />
                  <span>Потрібен pre-test</span>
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
                : "База із 60 тренувальних завдань для самоперевірки та закріплення матеріалу (без балів XP та стріків)."}
            </p>

            <div>
              {hasPreTest ? (
                <Button
                  onClick={onOpenPractice}
                  variant="outline"
                  className="w-full text-xs font-semibold gap-1.5 cursor-pointer"
                >
                  <span>
                    {isExperimental
                      ? practiceCount >= practiceRequired
                        ? "Продовжити тренування"
                        : `Тренуватися (${practiceCount}/${practiceRequired})`
                      : "Відкрити базу завдань"}
                  </span>
                  <IconArrowRight className="size-3.5" />
                </Button>
              ) : (
                <Button disabled variant="outline" className="w-full text-xs">
                  Відкриється після pre-test
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className={`border transition-all ${
          hasPostTest
            ? "border-emerald-500/50 bg-emerald-500/10 shadow-sm"
            : isPostTestUnlocked
            ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/30"
            : "border-border/60 bg-muted/40 opacity-75"
        }`}>
          <CardHeader className="p-5 pb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-muted-foreground">Етап 4</span>
              {hasPostTest ? (
                <Badge className="bg-emerald-600 text-white gap-1 text-[11px]">
                  <IconCheck className="size-3" />
                  <span>Завершено ({postTestScore}%)</span>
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
              Вихідне тестування (Post-test)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-4 text-xs sm:text-sm text-muted-foreground">
            {hasPostTest ? (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-card border border-border flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-muted-foreground block">Приріст знань (Δ):</span>
                    <span className={`text-base font-extrabold ${
                      (delta ?? 0) >= 0 ? "text-emerald-600" : "text-destructive"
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
                  onClick={onStartPostTest}
                  variant="outline"
                  className="w-full text-xs font-semibold border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 cursor-pointer"
                >
                  Переглянути питання Post-test
                </Button>
              ) : isPostTestUnlocked ? (
                <Button
                  onClick={onStartPostTest}
                  className="w-full text-xs font-semibold gap-1.5 shadow-md bg-primary hover:bg-primary/90 cursor-pointer"
                >
                  <span>Розпочати вихідний тест (Post-test)</span>
                  <IconArrowRight className="size-3.5" />
                </Button>
              ) : (
                <Button
                  onClick={!conspectusRead ? onOpenConspectus : onOpenPractice}
                  variant="outline"
                  className="w-full text-xs text-muted-foreground cursor-pointer"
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
  )
}
