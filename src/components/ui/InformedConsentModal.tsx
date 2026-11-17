"use client"

import * as React from "react"
import { IconShieldLock, IconExternalLink, IconCheck, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"

interface InformedConsentModalProps {
  isOpen: boolean
  onClose: () => void
}

export function InformedConsentModal({ isOpen, onClose }: InformedConsentModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20">
              <IconShieldLock className="size-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                Інформована згода учасника дослідження
              </h2>
              <p className="text-xs text-muted-foreground">
                Наукова робота з дослідження методів гейміфікації в освіті
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <IconX className="size-4" />
          </button>
        </div>

        {/* Legal & Academic Text */}
        <div className="space-y-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <div className="p-3.5 rounded-2xl bg-muted/60 border border-border/80 space-y-1.5 text-foreground">
            <h4 className="font-semibold text-xs text-primary flex items-center gap-1.5">
              <span>Мета наукового проєкту</span>
            </h4>
            <p className="text-xs text-muted-foreground">
              Дослідження спрямоване на оцінку впливу інтерактивних та гейміфікованих цифрових інструментів (стріки, XP, система досягнень) на мотивацію, академічну залученість та приріст знань учнів при підготовці до тестувань (НМТ/ЗНО).
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-foreground text-xs uppercase tracking-wider">
              Ключові положення та гарантії:
            </h4>
            <ul className="space-y-2 list-none pl-0">
              <li className="flex items-start gap-2">
                <span className="size-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <IconCheck className="size-3 stroke-[3]" />
                </span>
                <span>
                  <strong>Повна анонімізація даних:</strong> Усім учасникам автоматично присвоюється унікальний дослідницький шифр (наприклад, <code>SQ-101</code>). Персональні контактні дані (email, ім&apos;я) не публікуються і не передаються третім особам.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="size-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <IconCheck className="size-3 stroke-[3]" />
                </span>
                <span>
                  <strong>Суто наукове використання:</strong> Статистичні результати (бали pre/post тесту, динаміка розв&apos;язання завдань, час реакції та відповіді опитування) аналізуються виключно в узагальненому вигляді для написання наукової роботи МАН.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="size-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <IconCheck className="size-3 stroke-[3]" />
                </span>
                <span>
                  <strong>Добровільність участі:</strong> Участь у дослідженні є добровільною. Результати не впливають негативно на офіційні шкільні семестрові оцінки.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="size-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <IconCheck className="size-3 stroke-[3]" />
                </span>
                <span>
                  <strong>Академічна доброчесність:</strong> Платформа забезпечує рівні умови доступу до навчальних матеріалів і об&apos;єктивне вимірювання динаміки знань.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end">
          <Button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 h-10 rounded-xl text-xs font-semibold"
          >
            Зрозуміло
          </Button>
        </div>
      </div>
    </div>
  )
}
