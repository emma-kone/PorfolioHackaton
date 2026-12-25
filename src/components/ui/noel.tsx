import { useEffect, useRef } from "react"
import { useReducedMotion } from "framer-motion"
import { runCanvas } from "@/lib/canvas-loop"
import { NOEL_COLORS } from "@/lib/noel"

/* ------------------------------------------------------------------ */
/* Paillettes dorées qui scintillent en fond                           */
/* ------------------------------------------------------------------ */

type Spark = { x: number; y: number; r: number; phase: number; speed: number; color: string }

export function NoelSparkles() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!ref.current) return
    let sparks: Spark[] = []
    const star = (ctx: CanvasRenderingContext2D, s: Spark, a: number) => {
      const r = s.r * (0.55 + 0.45 * a)
      ctx.globalAlpha = a
      ctx.fillStyle = s.color
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4
        const rad = i % 2 === 0 ? r : r * 0.22
        ctx.lineTo(s.x + Math.cos(ang) * rad, s.y + Math.sin(ang) * rad)
      }
      ctx.closePath()
      ctx.fill()
    }
    return runCanvas(
      ref.current,
      {
        resize: (w, h) => {
          sparks = Array.from({ length: w < 640 ? 22 : 46 }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            r: 2 + Math.random() * 4.5,
            phase: Math.random() * Math.PI * 2,
            speed: 0.6 + Math.random() * 1.4,
            color: Math.random() < 0.7 ? "#ffd76a" : "#fff4cf",
          }))
        },
        frame: (ctx, _dt, t) => sparks.forEach((s) => star(ctx, s, reduced ? 0.55 : 0.5 + 0.5 * Math.sin(t * s.speed + s.phase))),
      },
      !reduced,
    )
  }, [reduced])

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}

/* ------------------------------------------------------------------ */
/* Étoiles et flocons qui suivent le curseur                           */
/* ------------------------------------------------------------------ */

export function NoelTrail() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return
    let last = 0
    const glyphs = ["✦", "✧", "❄", "✦"]
    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      if (now - last < 55) return
      last = now
      const el = document.createElement("span")
      el.textContent = glyphs[Math.floor(Math.random() * glyphs.length)]
      el.setAttribute("aria-hidden", "true")
      const size = 9 + Math.random() * 9
      el.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;z-index:90;pointer-events:none;font-size:${size}px;line-height:1;color:${
        NOEL_COLORS[Math.floor(Math.random() * NOEL_COLORS.length)]
      };text-shadow:0 0 8px currentColor;will-change:transform,opacity`
      document.body.appendChild(el)
      const dx = (Math.random() - 0.5) * 36
      el.animate(
        [
          { transform: "translate(-50%,-50%) scale(1) rotate(0deg)", opacity: 0.95 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + 46px)) scale(0.3) rotate(${dx * 4}deg)`, opacity: 0 },
        ],
        { duration: 900 + Math.random() * 500, easing: "ease-out" },
      ).onfinish = () => el.remove()
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [reduced])

  return null
}

/* ------------------------------------------------------------------ */
/* Bonnet de Père Noël sur le logo, nœud doré sur les dossiers         */
/* ------------------------------------------------------------------ */

export function SantaHat({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 56" className={className}>
      <path d="M7 42 C8 20 22 5 40 6 C47 7 52 11 53 17 C45 14 39 19 38 26 C37 33 45 38 58 42 Z" fill="#d6293a" />
      <path d="M7 42 C8 28 15 16 26 10 C20 22 20 34 26 42 Z" fill="#a81c2c" opacity="0.55" />
      <rect x="2" y="36" width="58" height="13" rx="6.5" fill="#fffdf6" />
      <circle cx="53" cy="17" r="6.5" fill="#fffdf6" />
    </svg>
  )
}

export function FolderBow({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 72 60" className={className}>
      <defs>
        <linearGradient id="noel-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b0" />
          <stop offset="0.5" stopColor="#ffd76a" />
          <stop offset="1" stopColor="#d99a1e" />
        </linearGradient>
      </defs>
      <path d="M36 30 C28 8 6 4 6 18 C6 30 24 32 36 30 Z" fill="url(#noel-gold)" stroke="#b9801a" strokeWidth="1" />
      <path d="M36 30 C44 8 66 4 66 18 C66 30 48 32 36 30 Z" fill="url(#noel-gold)" stroke="#b9801a" strokeWidth="1" />
      <path d="M36 30 L24 56 L32 52 L36 58 Z" fill="url(#noel-gold)" stroke="#b9801a" strokeWidth="1" />
      <path d="M36 30 L48 56 L40 52 L36 58 Z" fill="url(#noel-gold)" stroke="#b9801a" strokeWidth="1" />
      <circle cx="36" cy="28" r="6" fill="#ffe28a" stroke="#b9801a" strokeWidth="1" />
    </svg>
  )
}
