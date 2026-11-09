"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useUser } from "@/context/UserContext"
import {
  IconBook,
  IconBookmark,
  IconCalendarEvent,
  IconUser,
  IconFileText,
  IconCheck,
  IconInfoCircle,
  IconArrowRight,
  IconSparkles,
  IconAlertCircle,
} from "@tabler/icons-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function ConspectusView() {
  const router = useRouter()
  const {
    userGroup,
    conspectusRead,
    confirmConspectusRead,
    isPostTestUnlocked,
    practiceCount,
    practiceRequired,
    hasPostTest,
  } = useUser()

  const [activeSection, setActiveSection] = React.useState<"overview" | "universals" | "figures" | "terms">("universals")
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)

  const handleConfirm = async () => {
    setIsSubmitting(true)
    try {
      await confirmConspectusRead()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="rounded-3xl border border-primary/20 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="bg-background text-primary border-primary/30 gap-1.5 py-1 px-3">
            <IconBookmark className="size-3.5" />
            <span>Конспект теми</span>
          </Badge>
          <span className="text-xs text-muted-foreground">Навчальний конспект</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Початок Української революції (1917–1921 рр.)
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-3xl leading-relaxed">
          Систематизований теоретичний матеріал: ключові хронологічні дати, зміст чотирьох Універсалів УЦР, провідні історичні діячі та обов&apos;язкові поняття програми.
        </p>

        {/* Section switcher pills */}
        <div className="flex flex-wrap gap-2 pt-3">
          <button
            type="button"
            onClick={() => setActiveSection("universals")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "universals"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Чотири Універсали УЦР
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("overview")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "overview"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Хронологія подій
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("figures")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "figures"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Історичні постаті
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("terms")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeSection === "terms"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Словник термінів
          </button>
        </div>
      </div>

      {/* SECTION 1: UNIVERSALS */}
      {activeSection === "universals" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* I Universal */}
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

            {/* II Universal */}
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

            {/* III Universal */}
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

            {/* IV Universal */}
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
      )}

      {/* SECTION 2: CHRONOLOGY */}
      {activeSection === "overview" && (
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
      )}

      {/* SECTION 3: FIGURES */}
      {activeSection === "figures" && (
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
      )}

      {/* SECTION 4: TERMS */}
      {activeSection === "terms" && (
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
      )}

      {/* Confirmation Card for Exit Test Access */}
      <Card className={`border-2 transition-all ${
        conspectusRead
          ? "border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-950/15"
          : "border-primary/40 bg-gradient-to-br from-primary/5 via-card to-card shadow-md"
      }`}>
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
                  onClick={handleConfirm}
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
    </div>
  )
}
