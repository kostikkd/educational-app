"use client"

import * as React from "react"
import { useUser } from "@/context/UserContext"
import { IconBookmark } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { ConspectusUniversals } from "@/components/conspectus/ConspectusUniversals"
import { ConspectusChronology } from "@/components/conspectus/ConspectusChronology"
import { ConspectusFigures } from "@/components/conspectus/ConspectusFigures"
import { ConspectusTerms } from "@/components/conspectus/ConspectusTerms"
import { ConspectusConfirmBanner } from "@/components/conspectus/ConspectusConfirmBanner"

export function ConspectusView() {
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

      {activeSection === "universals" && <ConspectusUniversals />}
      {activeSection === "overview" && <ConspectusChronology />}
      {activeSection === "figures" && <ConspectusFigures />}
      {activeSection === "terms" && <ConspectusTerms />}

      <ConspectusConfirmBanner
        userGroup={userGroup}
        conspectusRead={conspectusRead}
        isPostTestUnlocked={isPostTestUnlocked}
        hasPostTest={hasPostTest}
        practiceCount={practiceCount}
        practiceRequired={practiceRequired}
        isSubmitting={isSubmitting}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
