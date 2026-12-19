import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { X } from "lucide-react"
import { NOEL_COLORS, newYear } from "@/lib/noel"

/* ------------------------------------------------------------------ */
/* Guirlande lumineuse accrochée en haut de la page                    */
/* ------------------------------------------------------------------ */

const SEG = 150

export function NoelGarland() {
  const [count, setCount] = useState(() => Math.ceil((typeof window === "undefined" ? 1440 : window.innerWidth) / SEG) + 1)

  useEffect(() => {
    const onResize = () => setCount(Math.ceil(window.innerWidth / SEG) + 1)
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return (
    <div aria-hidden className="noel-garland pointer-events-none fixed inset-x-0 top-0 z-[55] flex h-10 overflow-hidden">
      {Array.from({ length: count }, (_, s) => (
        <svg key={s} width={SEG} height={40} viewBox={`0 0 ${SEG} 40`} className="shrink-0 overflow-visible">
          <path d={`M0 0 Q${SEG / 2} 34 ${SEG} 0`} fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.4" className="text-foreground" />
          {[0.18, 0.5, 0.82].map((t, i) => {
            const x = SEG * t
            const y = 2 * (1 - t) * t * 34
            const idx = s * 3 + i
            const color = NOEL_COLORS[idx % NOEL_COLORS.length]
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect x="-2" y="-1" width="4" height="4.5" rx="1" fill="#6b6256" />
                <circle
                  cy="8"
                  r="5"
                  fill={color}
                  className="noel-bulb"
                  style={{ color, animationDelay: `${(idx % 5) * 0.45}s` }}
                />
              </g>
            )
          })}
        </svg>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Paillettes dorées qui scintillent en fond                           */
/* ------------------------------------------------------------------ */

type Spark = { x: number; y: number; r: number; phase: number; speed: number; color: string }

export function NoelSparkles() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    let w = 0
    let h = 0
    let sparks: Spark[] = []
    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = w < 640 ? 22 : 46
      sparks = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 4.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.4,
        color: Math.random() < 0.7 ? "#ffd76a" : "#fff4cf",
      }))
    }
    const star = (s: Spark, a: number) => {
      const r = s.r * (0.55 + 0.45 * a)
      ctx.globalAlpha = a
      ctx.fillStyle = s.color
      ctx.beginPath()
      for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4
        const rad = i % 2 === 0 ? r : r * 0.22
        const px = s.x + Math.cos(ang) * rad
        const py = s.y + Math.sin(ang) * rad
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.fill()
    }
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const s of sparks) star(s, reduced ? 0.55 : 0.5 + 0.5 * Math.sin(t / 1000 * s.speed + s.phase))
    }
    build()
    let raf = 0
    if (reduced) draw(0)
    else {
      const loop = (t: number) => {
        draw(t)
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener("resize", build)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", build)
    }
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
/* Bandeau de vœux (fermable)                                          */
/* ------------------------------------------------------------------ */

export function NoelBanner() {
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem("manou-noel-banner") !== "closed"
    } catch {
      return true
    }
  })
  if (!open) return null
  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 z-[60] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-[#ffd76a]/40 bg-background/85 py-2 pl-5 pr-2 text-sm shadow-[0_8px_30px_-10px_rgb(0_0_0/0.4)] backdrop-blur-md"
    >
      <span aria-hidden className="text-[#ffd76a]">✦</span>
      <span>
        Joyeux Noël et bonne année <strong className="font-semibold tabular-nums">{newYear()}</strong> !
      </span>
      <span aria-hidden>🎄</span>
      <button
        type="button"
        aria-label="Fermer le message de vœux"
        className="flex size-7 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:text-foreground"
        onClick={() => {
          setOpen(false)
          try {
            sessionStorage.setItem("manou-noel-banner", "closed")
          } catch {
            /* ignore */
          }
        }}
      >
        <X className="size-3.5" />
      </button>
    </div>
  )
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
