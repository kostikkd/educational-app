"use client"

import * as React from "react"
import Link from "next/link"
import { IconArrowLeft, IconLock } from "@tabler/icons-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface TestLockedStateProps {
  userGroup: string
  conspectusRead: boolean
  practiceCount: number
  practiceRequired: number
}

export function TestLockedState({
  userGroup,
  conspectusRead,
  practiceCount,
  practiceRequired,
}: TestLockedStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 sm:p-8 max-w-lg mx-auto text-center space-y-6 animate-in fade-in duration-200">
      <Card className="p-6 sm:p-8 border-border space-y-5 shadow-xs w-full">
        <div className="size-14 rounded-2xl bg-muted border border-border flex items-center justify-center mx-auto text-muted-foreground">
          <IconLock className="size-7" />
        </div>

        <div className="space-y-2">
          <Badge variant="outline" className="text-muted-foreground border-border text-xs">
            Підсумковий контроль знань
          </Badge>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Вихідне тестування (Post-test) заблоковано
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {userGroup === "control"
              ? "Для відкриття доступу необхідно ознайомитися з теоретичним конспектом та натиснути кнопку підтвердження внизу сторінки конспекту."
              : `Для відкриття доступу необхідно підтвердити опрацювання конспекту та розв'язати щонайменше ${practiceRequired} завдань у тренажері (ваш прогрес: ${practiceCount}/${practiceRequired}).`}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-muted/50 border border-border text-left space-y-2 text-xs">
          <div className="font-semibold text-foreground">Вимоги для розблокування:</div>
          <div className="flex items-center gap-2">
            <span className={conspectusRead ? "text-emerald-600 font-bold" : "text-muted-foreground"}>
              {conspectusRead ? "✓" : "○"}
            </span>
            <span className={conspectusRead ? "line-through text-muted-foreground" : "text-foreground"}>
              Підтвердити опрацювання конспекту
            </span>
          </div>
          {userGroup === "experimental" && (
            <div className="flex items-center gap-2">
              <span className={practiceCount >= practiceRequired ? "text-emerald-600 font-bold" : "text-muted-foreground"}>
                {practiceCount >= practiceRequired ? "✓" : "○"}
              </span>
              <span className={practiceCount >= practiceRequired ? "line-through text-muted-foreground" : "text-foreground"}>
                Розв&apos;язати 20 тренувальних завдань ({practiceCount}/{practiceRequired})
              </span>
            </div>
          )}
        </div>

        <div className="pt-2 flex flex-col gap-2">
          <Link
            href={!conspectusRead ? "/study?tab=conspectus" : "/study?tab=tests"}
            className="inline-flex items-center justify-center w-full h-11 rounded-xl bg-primary text-primary-foreground font-semibold text-xs sm:text-sm gap-2 hover:bg-primary/90 transition-colors shadow-xs"
          >
            <IconArrowLeft className="size-4" />
            <span>{!conspectusRead ? "Перейти до конспекту" : "Перейти до тренувальних завдань"}</span>
          </Link>
        </div>
      </Card>
    </div>
  )
}
