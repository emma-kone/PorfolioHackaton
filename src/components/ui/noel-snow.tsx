import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import { useTheme } from "@/hooks/use-theme"
import { runCanvas } from "@/lib/canvas-loop"

type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; spin: number; crystal: boolean }

/** Cristal à six branches dessiné une seule fois, puis réutilisé pour tous les gros flocons. */
function crystalSprite(color: string) {
  const c = document.createElement("canvas")
  c.width = c.height = 64
  const ctx = c.getContext("2d")!
  ctx.translate(32, 32)
  ctx.strokeStyle = color
  ctx.lineWidth = 3
  ctx.lineCap = "round"
  for (let i = 0; i < 6; i++) {
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -27)
    for (const y of [-12, -20]) {
      ctx.moveTo(-6, y - 6)
      ctx.lineTo(0, y)
      ctx.lineTo(6, y - 6)
    }
    ctx.stroke()
    ctx.rotate(Math.PI / 3)
  }
  return c
}

/** Neige qui tombe sur tout le portfolio, devant les sections et derrière l'en-tête. Aucun clic capté. */
export function NoelSnow() {
  const ref = useRef<HTMLCanvasElement>(null)
  const dark = useTheme() === "dark"
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!ref.current || reduced) return
    // Sur fond clair, des flocons blancs seraient invisibles : ils prennent un bleu glacé.
    const color = dark ? "#ffffff" : "#7fa6cc"
    const sprite = crystalSprite(color)
    let w = 0
    let h = 0
    let flakes: Flake[] = []

    return runCanvas(ref.current, {
      resize: (nw, nh) => {
        w = nw
        h = nh
        flakes = Array.from({ length: w < 640 ? 38 : 90 }, (_, i) => {
          const depth = Math.random()
          const crystal = i % 6 === 0
          return {
            x: Math.random() * w,
            y: Math.random() * h,
            r: crystal ? 5 + depth * 5 : 1 + depth * 2.2,
            vy: 22 + depth * 46,
            sway: 8 + Math.random() * 22,
            phase: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 0.9,
            crystal,
          }
        })
      },
      frame: (ctx, dt, t) => {
        ctx.fillStyle = color
        for (const f of flakes) {
          f.y += f.vy * dt
          if (f.y > h + 12) {
            f.y = -12
            f.x = Math.random() * w
          }
          const x = f.x + Math.sin(t * 0.6 + f.phase) * f.sway
          if (f.crystal) {
            ctx.save()
            ctx.globalAlpha = 0.6
            ctx.translate(x, f.y)
            ctx.rotate(f.phase + t * f.spin)
            ctx.drawImage(sprite, -f.r, -f.r, f.r * 2, f.r * 2)
            ctx.restore()
          } else {
            ctx.globalAlpha = 0.35 + f.r * 0.14
            ctx.beginPath()
            ctx.arc(x, f.y, f.r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      },
    })
  }, [dark, reduced])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[45] h-full w-full" />
}
