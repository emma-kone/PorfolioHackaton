import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import { runCanvas } from "@/lib/canvas-loop"
import { cn } from "@/lib/utils"

type Piece = { x: number; y: number; vx: number; vy: number; size: number; angle: number; spin: number; flip: number; round: boolean; color: string }

const GRAVITY = 620

/** Deux gerbes de confettis lancées depuis les coins du bas, qui retombent puis disparaissent. */
export function Confetti({ colors, className }: { colors: readonly string[]; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!ref.current || reduced) return
    let h = 0
    let pieces: Piece[] | null = null

    return runCanvas(ref.current, {
      resize: (w, nh) => {
        h = nh
        // Une seule salve : un redimensionnement ne relance pas les confettis.
        pieces ??= Array.from({ length: w < 640 ? 90 : 200 }, (_, i) => {
          const left = i % 2 === 0
          const angle = (52 + Math.random() * 34) * (Math.PI / 180)
          const power = Math.sqrt(2 * GRAVITY * h) * (0.7 + Math.random() * 0.55)
          return {
            x: left ? -10 : w + 10,
            y: h * 0.95,
            vx: Math.cos(angle) * power * (left ? 1 : -1) * Math.min(1.5, Math.max(0.6, w / h)),
            vy: -Math.sin(angle) * power,
            size: 5 + Math.random() * 7,
            angle: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 8,
            flip: 3 + Math.random() * 6,
            round: Math.random() < 0.3,
            color: colors[i % colors.length],
          }
        })
      },
      frame: (ctx, dt, t) => {
        let alive = false
        for (const p of pieces ?? []) {
          p.vy += GRAVITY * dt
          // L'air freine : vitesse de chute limitée, comme du papier.
          p.vy = Math.min(p.vy, 190 + p.size * 8)
          p.vx *= 1 - 0.55 * dt
          p.x += p.vx * dt
          p.y += p.vy * dt
          p.angle += p.spin * dt
          if (p.y > h + 20) continue
          alive = true
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.angle)
          ctx.scale(1, Math.cos(t * p.flip + p.size))
          ctx.fillStyle = p.color
          if (p.round) {
            ctx.beginPath()
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
            ctx.fill()
          } else ctx.fillRect(-p.size / 2, -p.size / 3.2, p.size, p.size / 1.6)
          ctx.restore()
        }
        return alive
      },
    })
  }, [colors, reduced])

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />
}
