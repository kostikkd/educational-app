"use client"

import * as React from "react"
import { IconFlame, IconBook } from "@tabler/icons-react"
import { useUser } from "@/context/UserContext"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseRadius: number
  colorIndex: number
  pulseSpeed: number
  pulseOffset: number
}

export function HeroCanvasAnimation() {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const { isDarkMode } = useUser()

  const mousePos = React.useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  })

  React.useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = 0
    let height = 0

    const handleResize = () => {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height

      const dpr = window.devicePixelRatio || 1
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
    }

    handleResize()
    const resizeObserver = new ResizeObserver(handleResize)
    resizeObserver.observe(container)

    const colorsLight = [
      "rgba(13, 148, 115, ",
      "rgba(217, 119, 6, ",
      "rgba(14, 165, 233, ",
      "rgba(124, 58, 237, ",
    ]

    const colorsDark = [
      "rgba(52, 211, 153, ",
      "rgba(251, 191, 36, ",
      "rgba(56, 189, 248, ",
      "rgba(167, 139, 250, ",
    ]

    const particleCount = 42
    const particles: Particle[] = []

    for (let i = 0; i < particleCount; i++) {
      const baseRadius = 2 + Math.random() * 3.5
      particles.push({
        x: Math.random() * (width || 400),
        y: Math.random() * (height || 400),
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: baseRadius,
        baseRadius,
        colorIndex: Math.floor(Math.random() * 4),
        pulseSpeed: 0.02 + Math.random() * 0.03,
        pulseOffset: Math.random() * Math.PI * 2,
      })
    }

    let centralAngle = 0
    let tick = 0

    const render = () => {
      tick++
      centralAngle += 0.015

      ctx.clearRect(0, 0, width, height)

      const colors = isDarkMode ? colorsDark : colorsLight
      const maxConnectDistance = 115
      const mouseConnectDistance = 140

      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        10,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.6
      )
      if (isDarkMode) {
        bgGrad.addColorStop(0, "rgba(16, 185, 129, 0.09)")
        bgGrad.addColorStop(0.5, "rgba(245, 158, 11, 0.03)")
        bgGrad.addColorStop(1, "rgba(0, 0, 0, 0)")
      } else {
        bgGrad.addColorStop(0, "rgba(16, 185, 129, 0.07)")
        bgGrad.addColorStop(0.6, "rgba(245, 158, 11, 0.02)")
        bgGrad.addColorStop(1, "rgba(255, 255, 255, 0)")
      }
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, width, height)

      const centerX = width * 0.5
      const centerY = height * 0.48
      const ringRadius = 55 + Math.sin(tick * 0.03) * 4

      ctx.save()
      ctx.beginPath()
      ctx.arc(centerX, centerY, ringRadius, 0, Math.PI * 2)
      ctx.strokeStyle = isDarkMode ? "rgba(52, 211, 153, 0.15)" : "rgba(16, 149, 116, 0.12)"
      ctx.lineWidth = 1.5
      ctx.setLineDash([6, 8])
      ctx.stroke()

      ctx.beginPath()
      ctx.arc(centerX, centerY, ringRadius * 1.5, centralAngle, centralAngle + Math.PI * 1.5)
      ctx.strokeStyle = isDarkMode ? "rgba(251, 191, 36, 0.12)" : "rgba(217, 119, 6, 0.09)"
      ctx.lineWidth = 1
      ctx.setLineDash([4, 10])
      ctx.stroke()
      ctx.restore()

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i]

        p1.x += p1.vx
        p1.y += p1.vy

        if (p1.x < 15) {
          p1.x = 15
          p1.vx *= -1
        } else if (p1.x > width - 15) {
          p1.x = width - 15
          p1.vx *= -1
        }
        if (p1.y < 15) {
          p1.y = 15
          p1.vy *= -1
        } else if (p1.y > height - 15) {
          p1.y = height - 15
          p1.vy *= -1
        }

        if (mousePos.current.active) {
          const dxMouse = mousePos.current.x - p1.x
          const dyMouse = mousePos.current.y - p1.y
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse)

          if (distMouse < mouseConnectDistance) {
            const alpha = 1 - distMouse / mouseConnectDistance
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(mousePos.current.x, mousePos.current.y)
            ctx.strokeStyle = `${colors[0]}${alpha * 0.55})`
            ctx.lineWidth = 1.2
            ctx.stroke()

            p1.x += (dxMouse / distMouse) * 0.4
            p1.y += (dyMouse / distMouse) * 0.4
          }
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p2.x - p1.x
          const dy = p2.y - p1.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < maxConnectDistance) {
            const alpha = (1 - dist / maxConnectDistance) * (isDarkMode ? 0.35 : 0.22)
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `${colors[p1.colorIndex]}${alpha})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        const currentRadius =
          p1.baseRadius + Math.sin(tick * p1.pulseSpeed + p1.pulseOffset) * 1.2

        const glow = ctx.createRadialGradient(
          p1.x,
          p1.y,
          0,
          p1.x,
          p1.y,
          currentRadius * 2.5
        )
        glow.addColorStop(0, `${colors[p1.colorIndex]}${isDarkMode ? 0.4 : 0.25})`)
        glow.addColorStop(1, `${colors[p1.colorIndex]}0)`)
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(p1.x, p1.y, currentRadius * 2.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p1.x, p1.y, currentRadius, 0, Math.PI * 2)
        ctx.fillStyle = `${colors[p1.colorIndex]}${isDarkMode ? 0.95 : 0.85})`
        ctx.fill()
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      }
    }

    const onMouseLeave = () => {
      mousePos.current.active = false
    }

    container.addEventListener("mousemove", onMouseMove)
    container.addEventListener("mouseleave", onMouseLeave)

    return () => {
      cancelAnimationFrame(animationFrameId)
      resizeObserver.disconnect()
      container.removeEventListener("mousemove", onMouseMove)
      container.removeEventListener("mouseleave", onMouseLeave)
    }
  }, [isDarkMode])

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-lg aspect-square sm:aspect-[4/3] lg:aspect-[5/4] rounded-3xl border border-border/80 bg-gradient-to-b from-card/80 to-card/40 p-4 shadow-xl backdrop-blur-md overflow-hidden select-none group"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full pointer-events-auto"
      />

      <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 border border-border/70 backdrop-blur-md shadow-xs pointer-events-auto hover:border-primary/40 transition-colors">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full size-2 bg-primary" />
            </span>
            <span className="text-[11px] font-semibold text-foreground font-mono">
              Дослідження гейміфікації
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-[10px] font-bold backdrop-blur-md">
            <IconFlame className="size-3.5 fill-amber-500" />
            <span>Щоденні стріки</span>
          </div>
        </div>

        <div className="flex justify-center my-auto">
          <div className="p-4 rounded-2xl bg-card/85 border border-border/90 shadow-lg backdrop-blur-lg text-center space-y-1.5 max-w-[260px] pointer-events-auto hover:scale-105 transition-transform duration-200">
            <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 text-primary mx-auto flex items-center justify-center">
              <IconBook className="size-5" />
            </div>
            <div className="text-xs font-extrabold text-foreground tracking-tight">
              Українська революція
            </div>
            <p className="text-[10px] text-muted-foreground leading-snug">
              60 завдань • джерела • карти • персоналії
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pointer-events-auto">
          <div className="p-2.5 rounded-xl bg-background/80 border border-border/80 backdrop-blur-md text-center shadow-xs hover:border-primary/40 transition-colors">
            <div className="text-xs sm:text-sm font-extrabold text-foreground font-mono">60</div>
            <div className="text-[9px] uppercase font-bold text-muted-foreground tracking-wider">Тестів</div>
          </div>

          <div className="p-2.5 rounded-xl bg-background/80 border border-border/80 backdrop-blur-md text-center shadow-xs hover:border-primary/40 transition-colors">
            <div className="text-xs sm:text-sm font-extrabold text-amber-500 font-mono">5/5</div>
            <div className="text-[9px] uppercase font-bold text-muted-foreground tracking-wider">Стрік дня</div>
          </div>

          <div className="p-2.5 rounded-xl bg-background/80 border border-border/80 backdrop-blur-md text-center shadow-xs hover:border-primary/40 transition-colors">
            <div className="text-xs sm:text-sm font-extrabold text-primary font-mono">+35 XP</div>
            <div className="text-[9px] uppercase font-bold text-muted-foreground tracking-wider">Складність</div>
          </div>
        </div>
      </div>
    </div>
  )
}
