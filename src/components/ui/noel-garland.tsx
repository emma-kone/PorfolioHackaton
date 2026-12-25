import { useEffect, useId, useMemo, useRef, useState } from "react"
import { rng } from "@/components/ui/glass-folder-cards"
import { FolderBow } from "@/components/ui/noel"
import { isNoel } from "@/lib/noel"
import { cn } from "@/lib/utils"

/** `fir` = sapin givré, perles dorées, boules de verre et nœuds. `lights` = fil fin, micro-lumières et pendeloques. */
type Variant = "fir" | "lights"
type GarlandProps = { variant?: Variant; className?: string; /** Largeur visée d'une boucle (px). */ swag?: number; /** Creux d'une boucle (px). */ sag?: number }
type Hanging = { x: number; y: number; thread: number; r: number; kind: number }

/** Marge au-dessus du fil, pour les aiguilles et les nœuds. */
const TOP = 10
/** Verre des boules : [reflet, couleur, ombre] — or, violet de la marque, glace. */
const GLASS = [
  ["#fff3c4", "#f0b93a", "#8a5a0c"],
  ["#e6d9ff", "#8c5cf5", "#3b1f8f"],
  ["#ffffff", "#b5dcf3", "#5b8fb5"],
]
const NEEDLES = [
  { stroke: "#1b4a38", width: 2 },
  { stroke: "#3b8062", width: 1.5 },
  { stroke: "#cfe9ee", width: 1.1 },
]

function build(width: number, variant: Variant, swag: number, sag: number) {
  const rand = rng(Math.round(width) + sag)
  const n = Math.max(1, Math.round(width / swag))
  const sw = width / n
  const at = (s: number, t: number) => ({ x: (s + t) * sw, y: TOP + 4 * sag * t * (1 - t) })

  let wire = ""
  let beads = ""
  const needles = NEEDLES.map(() => "")
  const lights: { x: number; y: number }[][] = [[], [], []]
  const hanging: Hanging[] = []

  for (let s = 0; s < n; s++) {
    wire += `M${(s * sw).toFixed(1)} ${TOP}q${(sw / 2).toFixed(1)} ${2 * sag} ${sw.toFixed(1)} 0`

    if (variant === "fir") {
      const steps = Math.round(sw / 2.4)
      for (let i = 0; i <= steps; i++) {
        const t = i / steps
        const p = at(s, t)
        const slope = Math.atan((4 * sag * (1 - 2 * t)) / sw)
        for (const side of [-1, 1]) {
          const r = rand()
          const a = slope + side * (0.45 + rand() * 0.75)
          const len = 7 + rand() * 8
          needles[r < 0.45 ? 0 : r < 0.82 ? 1 : 2] += `M${p.x.toFixed(1)} ${p.y.toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len).toFixed(1)}`
        }
        // Le rang de perles s'enroule autour de la branche.
        beads += `${i ? "L" : "M"}${p.x.toFixed(1)} ${(p.y + Math.sin(t * Math.PI * 8) * 5).toFixed(1)}`
      }
    }

    const count = Math.max(3, Math.round(sw / (variant === "fir" ? 30 : 17)))
    for (let i = 0; i < count; i++) {
      const p = at(s, (i + 0.5) / count)
      const off = variant === "fir" ? (rand() - 0.5) * 10 : 0
      lights[(i + s) % 3].push({ x: p.x, y: p.y + off })
    }

    const slots = variant === "fir" ? [0.24, 0.5, 0.76] : [0.18, 0.34, 0.5, 0.66, 0.82]
    slots.forEach((t, i) => {
      const center = t === 0.5
      hanging.push({
        ...at(s, t),
        thread: variant === "fir" ? (center ? 9 : 5) : center ? 11 : i % 2 ? 4 : 8,
        r: variant === "fir" ? (center ? 7.5 : 5.5) : 3.2,
        kind: i + s,
      })
    })
  }
  const joints = Array.from({ length: n - 1 }, (_, i) => (i + 1) * sw)
  return { wire, beads, needles, lights, hanging, joints }
}

function Ornament({ h, variant, id }: { h: Hanging; variant: Variant; id: string }) {
  const fill = `url(#${id}-${h.kind % GLASS.length})`
  const pendant = variant === "lights" ? h.kind % 3 : -1
  return (
    <g transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)})`}>
      <path d={`M0 0V${h.thread}`} stroke="#d9a93c" strokeWidth={0.8} />
      <g transform={`translate(0 ${h.thread})`}>
        {pendant === 1 ? (
          <path d="M0 0l1.5 4.2 4.2 1.3-4.2 1.4L0 11l-1.5-4.1-4.2-1.4 4.2-1.3z" fill="#ffd76a" />
        ) : pendant === 2 ? (
          <>
            <path d="M0 0l3.4 5L0 13l-3.4-8z" fill={fill} />
            <path d="M0 0v13l-3.4-8z" fill="#fff" opacity={0.45} />
          </>
        ) : (
          <>
            <rect x={-h.r * 0.3} y={0} width={h.r * 0.6} height={h.r * 0.4} rx={0.6} fill="#d9a93c" />
            <circle cy={h.r * 1.3} r={h.r} fill={fill} />
            <ellipse cx={-h.r * 0.35} cy={h.r * 0.9} rx={h.r * 0.28} ry={h.r * 0.18} fill="#fff" opacity={0.85} transform={`rotate(-35 ${-h.r * 0.35} ${h.r * 0.9})`} />
          </>
        )}
      </g>
    </g>
  )
}

function GarlandSvg({ variant = "fir", className, swag = 280, sag = 24 }: GarlandProps) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])

  const g = useMemo(() => (width ? build(width, variant, swag, sag) : null), [width, variant, swag, sag])

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute", className)}>
      {g && (
        <>
          <svg width={width} height={sag + 40} fill="none" className="block overflow-visible">
            <defs>
              {GLASS.map(([light, mid, shade], i) => (
                <radialGradient key={i} id={`${id}-${i}`} cx="0.35" cy="0.3" r="0.8">
                  <stop offset="0" stopColor={light} />
                  <stop offset="0.45" stopColor={mid} />
                  <stop offset="1" stopColor={shade} />
                </radialGradient>
              ))}
            </defs>
            <path d={g.wire} stroke={variant === "fir" ? "#1b3a2d" : "currentColor"} strokeOpacity={variant === "fir" ? 1 : 0.45} strokeWidth={variant === "fir" ? 4 : 1} />
            {variant === "fir" && (
              <>
                {NEEDLES.map((s, i) => (
                  <path key={s.stroke} d={g.needles[i]} stroke={s.stroke} strokeWidth={s.width} strokeLinecap="round" />
                ))}
                <path d={g.beads} stroke="#f3c552" strokeWidth={2.6} strokeLinecap="round" strokeDasharray="0.1 5" />
              </>
            )}
            {g.hanging.map((h, i) => (
              <Ornament key={i} h={h} variant={variant} id={id} />
            ))}
            {/* Trois groupes de lumières qui scintillent en décalé (une animation par groupe, pas par ampoule). */}
            {g.lights.map((group, i) => (
              <g key={i} className="noel-bulb" style={{ animationDelay: `${i * -1.1}s` }}>
                {group.map((p, j) => (
                  <g key={j} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
                    <circle r={6} fill="#ffca55" opacity={0.22} />
                    <circle r={1.9} fill="#fff0c2" />
                  </g>
                ))}
              </g>
            ))}
          </svg>
          {variant === "fir" &&
            g.joints.map((x) => (
              <span key={x} className="absolute -top-1.5 -translate-x-1/2" style={{ left: x }}>
                <FolderBow className="w-9 drop-shadow-sm" />
              </span>
            ))}
        </>
      )}
    </div>
  )
}

/** Guirlande décorative posée sur le bord d'une section ou d'un composant (parent en `relative`). Rien hors période de Noël. */
export function Garland(props: GarlandProps) {
  return isNoel() ? <GarlandSvg {...props} /> : null
}
