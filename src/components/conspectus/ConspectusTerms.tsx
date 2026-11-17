"use client"

import * as React from "react"
import { IconFileText } from "@tabler/icons-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export function ConspectusTerms() {
  return (
    <Card className="border-border shadow-xs">
      <CardHeader className="p-5 pb-3">
        <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
          <IconFileText className="size-5 text-primary" />
          <span>Словник ключових понять теми</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3 rounded-xl bg-muted/60 border border-border">
            <span className="font-bold text-foreground block mb-0.5">Українська Центральна Рада (УЦР)</span>
            <span className="text-muted-foreground">Загальноукраїнський представницький орган, створений у березні 1917 р., який виконував функції парламенту під час революції.</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/60 border border-border">
            <span className="font-bold text-foreground block mb-0.5">Генеральний Секретаріат</span>
            <span className="text-muted-foreground">Вищий виконавчий орган державної влади (уряд) УНР, сформований УЦР у червні 1917 р.</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/60 border border-border">
            <span className="font-bold text-foreground block mb-0.5">Універсал</span>
            <span className="text-muted-foreground">Державно-правовий акт, урочисте звернення-маніфест УЦР до українського народу.</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/60 border border-border">
            <span className="font-bold text-foreground block mb-0.5">Автономія</span>
            <span className="text-muted-foreground">Право певної території самостійно вирішувати внутрішні справи в межах єдиної федеративної держави.</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/60 border border-border">
            <span className="font-bold text-foreground block mb-0.5">Самостійники</span>
            <span className="text-muted-foreground">Прихильники негайного проголошення повної незалежності України на противагу федералістам-автономістам.</span>
          </div>
          <div className="p-3 rounded-xl bg-muted/60 border border-border">
            <span className="font-bold text-foreground block mb-0.5">Вільне козацтво</span>
            <span className="text-muted-foreground">Добровільні мілітарні формування самооборони, створені селянами для захисту правопорядку навесні 1917 р.</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
