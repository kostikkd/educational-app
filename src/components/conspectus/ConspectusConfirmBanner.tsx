"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { IconCheck, IconInfoCircle, IconSparkles, IconArrowRight } from "@tabler/icons-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ConspectusConfirmBannerProps {
  userGroup: string
  conspectusRead: boolean
  isPostTestUnlocked: boolean
  hasPostTest: boolean
  practiceCount: number
  practiceRequired: number
  isSubmitting: boolean
  onConfirm: () => void
}

export function ConspectusConfirmBanner({
  userGroup,
  conspectusRead,
  isPostTestUnlocked,
  hasPostTest,
  practiceCount,
  practiceRequired,
  isSubmitting,
  onConfirm,
}: ConspectusConfirmBannerProps) {
  const router = useRouter()

  return (
    <Card
      className={`border-2 transition-all ${
        conspectusRead
          ? "border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/15"
          : "border-primary/40 bg-gradient-to-br from-primary/5 via-card to-card shadow-md"
      }`}
    >
      <CardContent className="p-6 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              {conspectusRead ? (
                <Badge className="bg-emerald-600 text-white gap-1 px-3 py-1 font-semibold">
                  <IconCheck className="size-3.5 stroke-[3]" />
                  Опрацювання підтверджено
                </Badge>
              ) : (
                <Badge variant="outline" className="border-primary/40 text-primary gap-1 px-3 py-1">
                  <IconInfoCircle className="size-3.5" />
                  Крок доступу до вихідного тесту
                </Badge>
              )}
              {userGroup === "experimental" ? (
                <Badge variant="secondary" className="text-xs">Експериментальна група</Badge>
              ) : (
                <Badge variant="secondary" className="text-xs">Контрольна група</Badge>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              {conspectusRead
                ? "Теоретичний матеріал опрацьовано!"
                : "Завершили опрацювання теоретичного матеріалу?"}
            </h3>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {userGroup === "control" ? (
                conspectusRead
                  ? "Ви підтвердили вивчення конспекту. Доступ до вихідного тесту (Post-test) відкрито!"
                  : "Для контрольної групи: натисніть кнопку нижче, щойно завершите читання конспекту, щоб одразу розблокувати вихідний тест (Post-test)."
              ) : (
                conspectusRead
                  ? isPostTestUnlocked
                    ? "Усі вимоги виконано! Конспект опрацьовано та розв'язано необхідну кількість завдань."
                    : `Конспект зараховано! Щоб розблокувати вихідний тест, розв'яжіть ще ${Math.max(0, practiceRequired - practiceCount)} завдань у тренажері (прогрес: ${practiceCount}/${practiceRequired}).`
                  : `Для експериментальної групи: підтвердьте опрацювання конспекту та розв'яжіть щонайменше ${practiceRequired} завдань у тренажері, щоб отримати доступ до вихідного тесту.`
              )}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {!conspectusRead ? (
              <Button
                onClick={onConfirm}
                disabled={isSubmitting}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold shadow-md cursor-pointer"
              >
                {isSubmitting ? (
                  "Збереження..."
                ) : (
                  <>
                    <IconCheck className="size-4 mr-2 stroke-[3]" />
                    Підтвердити опрацювання конспекту
                  </>
                )}
              </Button>
            ) : isPostTestUnlocked && !hasPostTest ? (
              <Button
                onClick={() => router.push("/courses")}
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md cursor-pointer"
              >
                <IconSparkles className="size-4 mr-2" />
                Перейти до вихідного тесту
                <IconArrowRight className="size-4 ml-2" />
              </Button>
            ) : hasPostTest ? (
              <Button
                onClick={() => router.push("/courses")}
                variant="outline"
                size="lg"
                className="cursor-pointer"
              >
                Переглянути результати курсу
              </Button>
            ) : (
              <Button
                onClick={() => router.push("/study?tab=questions")}
                size="lg"
                variant="outline"
                className="border-primary/40 text-primary hover:bg-primary/10 cursor-pointer"
              >
                Розв&apos;язувати тести ({practiceCount}/{practiceRequired})
                <IconArrowRight className="size-4 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
