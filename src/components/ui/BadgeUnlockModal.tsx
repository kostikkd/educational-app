"use client"

import * as React from "react"
import Image from "next/image"
import { IconAward, IconCheck, IconX, IconSparkles } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import type { BadgeDefinition } from "@/data/badges"

interface BadgeUnlockModalProps {
  badge: BadgeDefinition | null
  onClose: () => void
}

export function BadgeUnlockModal({ badge, onClose }: BadgeUnlockModalProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  // Canvas confetti animation effect when modal opens
  React.useEffect(() => {
    if (!badge || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      color: string
      size: number
      rotation: number
      rotSpeed: number
      alpha: number
    }> = []

    const colors = ["#2ECC71", "#F1C40F", "#E67E22", "#3498DB", "#9B59B6", "#1ABC9C", "#FF6B6B"]
    const count = 55

    for (let i = 0; i < count; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height * 0.45,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 10 - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 5 + Math.random() * 6,
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        alpha: 1,
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      let active = false

      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.35 // gravity
        p.vx *= 0.98
        p.rotation += p.rotSpeed
        p.alpha -= 0.009

        if (p.alpha > 0) {
          active = true
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate((p.rotation * Math.PI) / 180)
          ctx.globalAlpha = Math.max(0, p.alpha)
          ctx.fillStyle = p.color
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
          ctx.restore()
        }
      }

      if (active) {
        animationFrameId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [badge])

  if (!badge) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm rounded-3xl border-2 border-emerald-500/40 bg-card p-6 sm:p-7 text-center shadow-2xl space-y-4 animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* Background Confetti Canvas */}
        <canvas
          ref={canvasRef}
          width={380}
          height={400}
          className="pointer-events-none absolute inset-0 z-0 size-full"
        />

        {/* Close button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Закрити"
          className="absolute top-4 right-4 size-8 rounded-full bg-muted/80 text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors cursor-pointer z-10"
        >
          <IconX className="size-4" />
        </button>

        {/* Header Tag */}
        <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold animate-bounce">
          <IconSparkles className="size-3.5 fill-current" />
          <span>Новий бейдж розблоковано!</span>
        </div>

        {/* Big Animated Badge Icon */}
        <div className="relative z-10 size-36 sm:size-40 mx-auto py-2 filter drop-shadow-[0_10px_20px_rgba(46,204,113,0.35)] transition-transform duration-300 hover:scale-105">
          <Image
            src={badge.image}
            alt={badge.title}
            fill
            sizes="160px"
            className="object-contain"
            priority
          />
        </div>

        {/* Badge Info */}
        <div className="relative z-10 space-y-1.5">
          <h3 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            «{badge.title}»
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {badge.description}
          </p>
        </div>

        {/* Unlock Reason Box */}
        <div className="relative z-10 p-3 rounded-2xl bg-muted/60 border border-border text-xs text-foreground font-medium text-left">
          <div className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mb-0.5">
            Умова виконання:
          </div>
          <div>{badge.howToEarn}</div>
        </div>

        {/* Action Button */}
        <div className="relative z-10 pt-2">
          <Button
            onClick={onClose}
            className="w-full h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md cursor-pointer"
          >
            <IconCheck className="size-4 mr-2 stroke-[3]" />
            Чудово, забрати нагороду!
          </Button>
        </div>
      </div>
    </div>
  )
}
