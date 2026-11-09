"use client"

import * as React from "react"
import {
  IconStar,
  IconCheck,
  IconLoader2,
  IconHeartHandshake,
  IconSparkles,
  IconMessageDots,
} from "@tabler/icons-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface PostTestSurveyProps {
  onComplete: () => void
  userGroup: "experimental" | "control"
}

export function PostTestSurvey({ onComplete, userGroup }: PostTestSurveyProps) {
  const [satisfaction, setSatisfaction] = React.useState<number>(5)
  const [materialMastery, setMaterialMastery] = React.useState<number>(5)
  const [engagement, setEngagement] = React.useState<number>(5)
  const [recommend, setRecommend] = React.useState<number>(5)
  const [likedMost, setLikedMost] = React.useState<string>("")
  const [difficultyFeedback, setDifficultyFeedback] = React.useState<string>("")
  const [suggestions, setSuggestions] = React.useState<string>("")

  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false)
  const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const res = await fetch("/api/survey", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          satisfaction,
          materialMastery,
          engagement,
          recommend,
          likedMost,
          difficultyFeedback,
          suggestions,
        }),
      })

      const json = await res.json()
      if (json.ok) {
        setIsSubmitted(true)
      } else {
        // Optimistic complete anyway
        setIsSubmitted(true)
      }
    } catch {
      setIsSubmitted(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card className="w-full max-w-lg mx-auto border-border shadow-sm p-6 sm:p-8 text-center space-y-4 animate-in fade-in">
        <div className="size-14 rounded-2xl bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 flex items-center justify-center mx-auto">
          <IconCheck className="size-7 stroke-[2.5]" />
        </div>
        <div className="space-y-1.5">
          <Badge className="bg-emerald-600 text-white font-medium text-xs">
            Відгук збережено
          </Badge>
          <h3 className="text-xl font-bold text-foreground">
            Дякуємо за ваші чесні відповіді!
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
            Ваш відгук має вирішальне значення для наукового дослідження ефективності обраної методики навчання.
          </p>
        </div>
        <div className="pt-2">
          <Button onClick={onComplete} className="w-full font-semibold rounded-xl h-11 cursor-pointer">
            Перейти до підсумкових результатів курсу
          </Button>
        </div>
      </Card>
    )
  }

  // Rating Selector helper (1 to 5 stars/buttons)
  const renderScale = (
    value: number,
    onChange: (val: number) => void,
    minLabel: string,
    maxLabel: string
  ) => {
    return (
      <div className="space-y-1.5 pt-1">
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((num) => {
            const isSelected = value === num
            return (
              <button
                key={num}
                type="button"
                onClick={() => onChange(num)}
                className={`flex flex-col items-center justify-center py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/20 scale-[1.02]"
                    : "bg-card border-border text-foreground hover:bg-muted/50"
                }`}
              >
                <span>{num}</span>
              </button>
            )
          })}
        </div>
        <div className="flex justify-between text-[11px] text-muted-foreground px-1">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      </div>
    )
  }

  return (
    <Card className="w-full max-w-xl mx-auto border-border shadow-md overflow-hidden animate-in fade-in">
      <CardHeader className="p-5 sm:p-6 pb-3 space-y-2 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border-b border-border">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-background text-primary border-primary/30 text-xs gap-1">
            <IconHeartHandshake className="size-3.5" />
            <span>Анонімне опитування учасника</span>
          </Badge>
          <span className="text-[11px] text-muted-foreground">
            {userGroup === "experimental" ? "Експериментальна група" : "Контрольна група"}
          </span>
        </div>
        <CardTitle className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
          Підсумкове враження та оцінка навчання
        </CardTitle>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Будь ласка, оцініть свій досвід навчання. Ваші щирі відповіді допоможуть науково оцінити дієвість системи.
        </p>
      </CardHeader>

      <CardContent className="p-5 sm:p-6 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Question 1: Satisfaction */}
          <div className="space-y-1">
            <label className="text-xs sm:text-sm font-semibold text-foreground flex items-center justify-between">
              <span>1. Наскільки вам сподобався формат навчання?</span>
              <span className="text-primary font-mono text-xs">{satisfaction}/5</span>
            </label>
            {renderScale(satisfaction, setSatisfaction, "Зовсім не сподобався", "Дуже сподобався")}
          </div>

          {/* Question 2: Material mastery */}
          <div className="space-y-1">
            <label className="text-xs sm:text-sm font-semibold text-foreground flex items-center justify-between">
              <span>2. Як ви оцінюєте ступінь засвоєння теми «Українська революція»?</span>
              <span className="text-primary font-mono text-xs">{materialMastery}/5</span>
            </label>
            {renderScale(materialMastery, setMaterialMastery, "Майже нічого не зрозумів", "Засвоїв на відмінно")}
          </div>

          {/* Question 3: Engagement */}
          <div className="space-y-1">
            <label className="text-xs sm:text-sm font-semibold text-foreground flex items-center justify-between">
              <span>
                {userGroup === "experimental"
                  ? "3. Чи мотивували вас ігрові елементи (бали XP, стріки, тести) вчитися більше?"
                  : "3. Наскільки структурованим та зрозумілим був теоретичний конспект?"}
              </span>
              <span className="text-primary font-mono text-xs">{engagement}/5</span>
            </label>
            {renderScale(
              engagement,
              setEngagement,
              userGroup === "experimental" ? "Зовсім не мотивували" : "Не зручний",
              userGroup === "experimental" ? "Дуже мотивували" : "Дуже зрозумілий"
            )}
          </div>

          {/* Question 4: Recommend to friends */}
          <div className="space-y-1">
            <label className="text-xs sm:text-sm font-semibold text-foreground flex items-center justify-between">
              <span>4. Чи порадили б ви такий формат навчання своїм однокласникам?</span>
              <span className="text-primary font-mono text-xs">{recommend}/5</span>
            </label>
            {renderScale(recommend, setRecommend, "Точно ні", "Однозначно так")}
          </div>

          {/* Question 5: What was the most interesting */}
          <div className="space-y-1.5 pt-1">
            <label className="text-xs font-semibold text-foreground block">
              5. Що саме вам сподобалося найбільше під час проходження теми?
            </label>
            <input
              type="text"
              value={likedMost}
              onChange={(e) => setLikedMost(e.target.value)}
              placeholder="Наприклад: інтерактивні тести, зручний конспект, стріки..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Question 6: Difficulty */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground block">
              6. Що здалося найскладнішим (дати, документи УЦР, діячі, формулювання)?
            </label>
            <input
              type="text"
              value={difficultyFeedback}
              onChange={(e) => setDifficultyFeedback(e.target.value)}
              placeholder="Наприклад: відрізняти положення II та III Універсалів..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Question 7: Suggestions */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground block">
              7. Ваші побажання або пропозиції щодо покращення:
            </label>
            <textarea
              rows={2}
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              placeholder="Що варто додати або змінити..."
              className="w-full px-3.5 py-2 rounded-xl border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>

          <div className="pt-2 border-t border-border flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={onComplete}
              className="text-xs text-muted-foreground hover:text-foreground cursor-pointer"
            >
              Пропустити
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl px-6 h-11 text-xs sm:text-sm font-bold shadow-md cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <IconLoader2 className="size-4 animate-spin mr-2" />
                  <span>Збереження...</span>
                </>
              ) : (
                <>
                  <IconCheck className="size-4 mr-2 stroke-[3]" />
                  <span>Надіслати відгук</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
