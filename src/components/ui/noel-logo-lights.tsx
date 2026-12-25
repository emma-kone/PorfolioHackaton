import type { ReactNode } from "react"
import { isNoel } from "@/lib/noel"

/** Repère du logo (viewBox de BrandLogo). */
const W = 253
const H = 79
const TURNS = 5
/** Ampoules plus saturées que les paillettes, pour ressortir sur fond clair comme sur fond sombre. */
const COLORS = ["#ffc53d", "#9b6bff", "#ff6fb5", "#45b8ff"]
/** Points calculés par demi-tour, et une ampoule tous les `BULB_EVERY` points. */
const STEPS = 25
const BULB_EVERY = 5

type Point = { x: number; y: number }

/** Spirale autour du logo : elle descend devant les lettres, remonte derrière, et s'élargit à droite pour prendre « Dev ». */
function point(i: number): Point {
  const turn = i / (STEPS * 2)
  const x = 4 + (turn / TURNS) * (W - 8)
  const s = Math.min(1, Math.max(0, (x - 120) / 70))
  const wide = s * s * (3 - 2 * s)
  return { x, y: 25 + 15 * wide - (33 + 11 * wide) * Math.cos(turn * Math.PI * 2) }
}

const HALF_TURNS = Array.from({ length: TURNS * 2 }, (_, k) => Array.from({ length: STEPS + 1 }, (_, j) => point(k * STEPS + j)))
const FRONT = HALF_TURNS.filter((_, k) => k % 2 === 0)
const BACK = HALF_TURNS.filter((_, k) => k % 2 === 1)

const wire = (parts: Point[][]) => parts.map((pts) => "M" + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")).join("")
const bulbs = (parts: Point[][]) => parts.flatMap((pts) => pts.filter((_, j) => j % BULB_EVERY === 2))

function Strand({ parts, back = false }: { parts: Point[][]; back?: boolean }) {
  const lights = bulbs(parts)
  return (
    <svg aria-hidden viewBox={`0 0 ${W} ${H}`} fill="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" opacity={back ? 0.55 : 1}>
      <path d={wire(parts)} stroke="#3b8062" strokeWidth={1.7} strokeLinecap="round" />
      {/* Une couleur par groupe : chaque groupe scintille en décalé. */}
      {COLORS.map((color, c) => (
        <g key={color} className="noel-bulb" style={{ animationDelay: `${c * -0.6}s` }}>
          {lights.map((p, i) =>
            i % COLORS.length === c ? (
              <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`} fill={color}>
                <circle r={8.5} opacity={0.18} />
                <circle r={5.4} opacity={0.35} />
                <circle r={3.1} />
                <circle r={1.2} fill="#fff" />
              </g>
            ) : null,
          )}
        </g>
      ))}
    </svg>
  )
}

/** Enroule une guirlande lumineuse autour du logo passé en enfant. Rien de plus que le logo hors période de Noël. */
export function LogoLights({ children }: { children: ReactNode }) {
  const noel = isNoel()
  return (
    <div className="relative w-fit">
      {noel && <Strand parts={BACK} back />}
      <div className="relative">{children}</div>
      {noel && <Strand parts={FRONT} />}
    </div>
  )
}
