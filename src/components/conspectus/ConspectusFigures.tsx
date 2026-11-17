"use client"

import * as React from "react"
import { IconUser } from "@tabler/icons-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export function ConspectusFigures() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="border-border shadow-xs">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <IconUser className="size-4 text-primary" />
            <span>Михайло Грушевський</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 text-xs sm:text-sm text-muted-foreground space-y-1.5">
          <p>Історик, громадський та політичний діяч. <strong>Голова Української Центральної Ради</strong> (1917–1918 рр.). Лідер Української партії соціалістів-революціонерів (УПСР). Автор фундаментальної праці «Історія України-Руси».</p>
        </CardContent>
      </Card>

      <Card className="border-border shadow-xs">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <IconUser className="size-4 text-primary" />
            <span>Володимир Винниченко</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 text-xs sm:text-sm text-muted-foreground space-y-1.5">
          <p>Письменник і політик, провідний діяч УСДРП. <strong>Голова першого українського уряду — Генерального Секретаріату</strong> (1917 р.), співавтор універсалів УЦР. Згодом — голова Директорії УНР.</p>
        </CardContent>
      </Card>

      <Card className="border-border shadow-xs">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <IconUser className="size-4 text-primary" />
            <span>Симон Петлюра</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 text-xs sm:text-sm text-muted-foreground space-y-1.5">
          <p>Політичний і військовий діяч, публіцист. <strong>Генеральний секретар військових справ</strong> у першому складі Генерального Секретаріату. Організатор українських збройних сил (Гайдамацький кіш Слобідської України).</p>
        </CardContent>
      </Card>

      <Card className="border-border shadow-xs">
        <CardHeader className="p-4 pb-2">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <IconUser className="size-4 text-primary" />
            <span>Микола Міхновський</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 text-xs sm:text-sm text-muted-foreground space-y-1.5">
          <p>Політичний та громадський діяч, ідеолог українського націоналізму та самостійництва. Автор брошури «Самостійна Україна». Ініціатор створення <strong>Першого українського козацького полку ім. Б. Хмельницького</strong>.</p>
        </CardContent>
      </Card>
    </div>
  )
}
