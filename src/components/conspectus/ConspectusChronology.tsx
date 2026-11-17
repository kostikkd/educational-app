"use client"

import * as React from "react"
import { IconCalendarEvent } from "@tabler/icons-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export function ConspectusChronology() {
  return (
    <Card className="border-border shadow-xs">
      <CardHeader className="p-5 pb-3">
        <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
          <IconCalendarEvent className="size-5 text-primary" />
          <span>Хронологічна таблиця періоду (1917 – початок 1918)</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-5 pt-0">
        <div className="space-y-4 border-l-2 border-primary/30 pl-4 ml-2">
          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Березень 1917 р.</span>
            <h4 className="text-sm font-bold text-foreground">Створення Української Центральної Ради (Київ)</h4>
            <p className="text-xs text-muted-foreground">Утворення представницького органу українських політичних партій та організацій під головуванням М. Грушевського.</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Квітень 1917 р.</span>
            <h4 className="text-sm font-bold text-foreground">Всеукраїнський Національний Конгрес</h4>
            <p className="text-xs text-muted-foreground">Легітимізація УЦР, визнання її авторитету всіма верствами українського народу.</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Червень 1917 р.</span>
            <h4 className="text-sm font-bold text-foreground">Перший Універсал та створення Генерального Секретаріату</h4>
            <p className="text-xs text-muted-foreground">Проголошення автономії, виникнення першого національного уряду (голова — В. Винниченко).</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Липень 1917 р.</span>
            <h4 className="text-sm font-bold text-foreground">Другий Універсал та збройний виступ полуботківців</h4>
            <p className="text-xs text-muted-foreground">Компромісна угода з Петроградом. Виступ самостійників з вимогою негайного проголошення незалежності.</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Серпень 1917 р.</span>
            <h4 className="text-sm font-bold text-foreground">«Тимчасова інструкція» Тимчасового уряду</h4>
            <p className="text-xs text-muted-foreground">Звуження повноважень Генерального Секретаріату до 5 губерній замість 9.</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Листопад 1917 р.</span>
            <h4 className="text-sm font-bold text-foreground">Третій Універсал. Проголошення УНР</h4>
            <p className="text-xs text-muted-foreground">Встановлення республіканського устрою в умовах більшовицького заколоту в Росії.</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-mono font-bold text-primary">Січень 1918 р.</span>
            <h4 className="text-sm font-bold text-foreground">Четвертий Універсал та Бій під Крутами</h4>
            <p className="text-xs text-muted-foreground">Проголошення повної незалежності УНР. Героїчний бій київських студентів проти переважаючих військ Муравйова.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
