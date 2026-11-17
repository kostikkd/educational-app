"use client"

import * as React from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function ConspectusUniversals() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="border-border shadow-xs hover:border-primary/40 transition-colors">
          <CardHeader className="p-5 pb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-primary">10 (23) червня 1917 р.</span>
              <Badge variant="outline" className="text-[10px]">Автономія</Badge>
            </div>
            <CardTitle className="text-lg font-bold text-foreground">
              Перший Універсал УЦР
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-3 text-xs sm:text-sm text-muted-foreground">
            <p className="font-serif italic bg-muted/60 p-2.5 rounded-xl border border-border text-foreground">
              «Хай буде Україна вільною. Не одділяючись від всієї Росії... хай народ український має право сам порядкувати своїм життям».
            </p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>Проголошення <strong>автономії України</strong> у складі Росії.</li>
              <li>УЦР — вищий законодавчий орган в Україні.</li>
              <li>Заклик до населення збирати кошти («податок на рідну справу»).</li>
              <li>Створення <strong>Генерального Секретаріату</strong> (уряду) на чолі з В. Винниченком.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border shadow-xs hover:border-primary/40 transition-colors">
          <CardHeader className="p-5 pb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-amber-500">3 (16) липня 1917 р.</span>
              <Badge variant="outline" className="text-[10px]">Компроміс</Badge>
            </div>
            <CardTitle className="text-lg font-bold text-foreground">
              Другий Універсал УЦР
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-3 text-xs sm:text-sm text-muted-foreground">
            <p className="font-serif italic bg-muted/60 p-2.5 rounded-xl border border-border text-foreground">
              Результат переговорів між лідерами УЦР та делегацією Тимчасового уряду (Керенський, Терещенко, Церетелі).
            </p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li><strong>Крок назад:</strong> відмова від самочинного проголошення автономії до Всеросійських Установчих зборів.</li>
              <li>Визнання Тимчасовим урядом УЦР та Генерального Секретаріату як крайового органу.</li>
              <li>Поповнення Центральної Ради представниками національних меншин.</li>
              <li>Викликав збройний виступ <strong>полуботківців</strong> (самостійників).</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border shadow-xs hover:border-primary/40 transition-colors">
          <CardHeader className="p-5 pb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-primary">7 (20) листопада 1917 р.</span>
              <Badge variant="outline" className="text-[10px]">Проголошення УНР</Badge>
            </div>
            <CardTitle className="text-lg font-bold text-foreground">
              Третій Універсал УЦР
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-3 text-xs sm:text-sm text-muted-foreground">
            <p className="font-serif italic bg-muted/60 p-2.5 rounded-xl border border-border text-foreground">
              Відповідь на жовтневий переворот більшовиків у Петрограді та повалення Тимчасового уряду.
            </p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li><strong>Проголошення Української Народної Республіки (УНР)</strong> у федеративному зв&apos;язку з Росією.</li>
              <li>Територія УНР охоплювала 9 українських губерній.</li>
              <li>Скасування приватної власності на поміщицькі землі.</li>
              <li>Введення <strong>8-годинного робочого дня</strong>.</li>
              <li>Скасування смертної кари та амністія політв&apos;язням.</li>
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border shadow-xs hover:border-primary/40 transition-colors">
          <CardHeader className="p-5 pb-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-emerald-500">9 (22) січня 1918 р.</span>
              <Badge variant="outline" className="text-[10px] bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                Незалежність
              </Badge>
            </div>
            <CardTitle className="text-lg font-bold text-foreground">
              Четвертий Універсал УЦР
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5 pt-0 space-y-3 text-xs sm:text-sm text-muted-foreground">
            <p className="font-serif italic bg-muted/60 p-2.5 rounded-xl border border-border text-foreground">
              «Однині Українська Народна Республіка стає самостійною, ні від кого незалежною, вільною, суверенною державою українського народу».
            </p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li><strong>Повна державна незалежність УНР</strong> від більшовицької Росії.</li>
              <li>Генеральний Секретаріат перейменовано на <strong>Раду Народних Міністрів</strong>.</li>
              <li>Необхідність підписання мирного договору в Брест-Литовську.</li>
              <li>Оборона від більшовицької агресії (бій під Крутами 29 січня 1918 р.).</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
