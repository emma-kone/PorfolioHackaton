import * as React from "react"
import { ChevronLeft, ChevronRight, Expand } from "lucide-react"
import { useLang } from "@/hooks/use-lang"
import { ui } from "@/data/ui"

/* Carnet de certificats : adapté du « Journal Spread Carousel ». Chaque double page montre un
   certificat épinglé sur la page de droite et sa fiche (titre, date, organisme) à gauche. On
   feuillette par glisser, clavier, trackpad ou boutons ; cliquer la double page centrale appelle
   `onOpen` (le portfolio y branche la visionneuse plein écran). Sans lecture automatique. */

export type JournalCertificate = {
  id: string
  title: string
  period: string
  issuer?: string
  image: string
  alt?: string
  /** Formation en cours (pas encore de certificat). */
  ongoing?: boolean
}

export interface CertificateJournalProps {
  items: JournalCertificate[]
  /** Index affiché, piloté de l'extérieur (ex. quand la visionneuse change de certificat). */
  index?: number
  onIndexChange?: (index: number) => void
  /** Clic sur la double page centrale ou sur « Voir en grand ». */
  onOpen?: (index: number) => void
  height?: string
  label?: string
  openLabel?: string
  cursorLabel?: string
  className?: string
}

// #region pose
const OPEN = 5
const SIDE = 80
const FOLD = 174

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v)
const aspect = (sw: number, sh: number) => (sw < 640 && sh > sw ? 0.86 : 1.25)
const spreadWidth = (sw: number, sh: number) =>
  sw <= 0 || sh <= 0 ? 0 : Math.round(Math.min(sw * (sw < 640 ? 0.84 : 0.6), sh * 0.9 * aspect(sw, sh), 980))

function poseFor(p: number, w: number) {
  const d = Math.abs(p)
  const a = d < 1 ? d : 1
  const s = p < 0 ? -1 : 1
  const out = d > 1 ? d - 1 : 0
  const x = s * (a * (w * 0.5 + w * 0.03) + out * w * 0.055)
  const z = -(a * w * 0.42 + out * w * 0.06)
  const fold = a * a
  const left = p > 0 ? OPEN + (FOLD - OPEN) * fold : OPEN + (SIDE - OPEN) * a
  const right = p < 0 ? -(OPEN + (FOLD - OPEN) * fold) : -(OPEN + (SIDE - OPEN) * a)
  const shade = (deg: number) => clamp((Math.abs(deg) - OPEN) / 95, 0, 0.62)
  return { x, z, left, right, shadeLeft: shade(left), shadeRight: shade(right), opacity: clamp(7.2 - d, 0, 1), hidden: d > 7.2 }
}

const settle = (pos: number, v: number, n: number) => clamp(Math.round(pos + clamp(v * 0.18, -1.5, 1.5)), 0, Math.max(0, n - 1))
const durationFor = (steps: number) => (steps <= 0 ? 0 : Math.round(560 * Math.sqrt(Math.min(steps, 12))))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
// #endregion

const CSS =
  ".cj-root{position:relative;width:100%;display:grid;grid-template-rows:minmax(0,1fr) auto;overflow:hidden;" +
  "background:transparent;color:inherit;font-family:inherit;outline:none;" +
  "user-select:none;-webkit-user-select:none;container-type:inline-size}" +
  ".cj-root:focus-visible{box-shadow:inset 0 0 0 2px rgba(255,255,255,.55)}" +
  ".cj-stage{position:relative;touch-action:pan-y;cursor:grab;min-height:15rem}" +
  ".cj-stage[data-drag]{cursor:grabbing}" +
  ".cj-floor{position:absolute;left:50%;top:50%;width:calc(var(--cj-w) * 1.55);height:calc(var(--cj-h) * .62);transform:translate(-50%,calc(var(--cj-h) * .2));" +
  "background:#000;opacity:.28;filter:blur(calc(var(--cj-w) * .03));border-radius:calc(var(--cj-w) * .04);pointer-events:none}" +
  ".cj-view{position:absolute;inset:0;perspective:calc(var(--cj-w) * 2.3);perspective-origin:50% 46%}" +
  ".cj-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}" +
  ".cj-item{position:absolute;left:0;top:0;transform-style:preserve-3d;visibility:hidden}" +
  ".cj-page{position:absolute;top:calc(var(--cj-h) * -.5);width:calc(var(--cj-w) * .5);height:var(--cj-h);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:#efebe3}" +
  ".cj-page[data-side=l]{left:calc(var(--cj-w) * -.5);transform-origin:100% 50%;border-radius:calc(var(--cj-w) * .034) 0 0 calc(var(--cj-w) * .034)}" +
  ".cj-page[data-side=r]{left:0;transform-origin:0 50%;border-radius:0 calc(var(--cj-w) * .034) calc(var(--cj-w) * .034) 0}" +
  ".cj-sheet{position:absolute;top:0;width:var(--cj-w);height:var(--cj-h);pointer-events:none;background:#efe8da}" +
  ".cj-page[data-side=l]>.cj-sheet{left:0}" +
  ".cj-page[data-side=r]>.cj-sheet{left:calc(var(--cj-w) * -.5)}" +
  ".cj-gutter{position:absolute;inset:0}" +
  ".cj-page[data-side=l] .cj-gutter{background:linear-gradient(90deg,rgba(255,255,255,0) 82%,rgba(20,18,30,.08) 93%,rgba(20,18,30,.26))}" +
  ".cj-page[data-side=r] .cj-gutter{background:linear-gradient(270deg,rgba(255,255,255,0) 82%,rgba(20,18,30,.08) 93%,rgba(20,18,30,.26))}" +
  ".cj-shade{position:absolute;inset:0;background:#141729;opacity:var(--cj-s,0)}" +
  ".cj-print{position:absolute;margin:0;background:#fbfaf6;padding:2.2%;box-shadow:0 .4em 1em rgba(18,16,30,.28),0 .1em .2em rgba(18,16,30,.2)}" +
  ".cj-print img{display:block;width:100%;height:auto;max-width:none;aspect-ratio:1.414;object-fit:cover}" +
  ".cj-print:before{content:'';position:absolute;left:50%;top:-5%;width:30%;height:9%;transform:translateX(-50%) rotate(-3deg);background:rgba(236,226,196,.82);box-shadow:0 1px 2px rgba(0,0,0,.12)}" +
  ".cj-note{position:absolute;color:#2a2438;line-height:1.1}" +
  ".cj-note small{display:block;font-size:calc(var(--cj-w) * .016);letter-spacing:.22em;text-transform:uppercase;color:#8C52FF;font-weight:700}" +
  ".cj-note b{display:block;margin-top:.5em;font-weight:700;font-size:calc(var(--cj-w) * .042);letter-spacing:-.01em}" +
  ".cj-note span{display:block;margin-top:.7em;font-size:calc(var(--cj-w) * .02);line-height:1.35;color:#5b5370}" +
  ".cj-bar{display:flex;align-items:center;justify-content:center;gap:clamp(10px,1.4cqi,18px);padding:clamp(12px,1.6cqi,22px) 12px clamp(16px,2.2cqi,28px);position:relative;z-index:2}" +
  ".cj-btn{display:inline-flex;align-items:center;justify-content:center;gap:.5em;min-width:44px;height:44px;border-radius:999px;border:0;padding:0 14px;cursor:pointer;color:#262a40;background:#fff;font:inherit;font-size:.875rem;font-weight:600;" +
  "box-shadow:0 4px 14px rgba(10,12,28,.28);transition:transform .2s cubic-bezier(.2,.7,.2,1),opacity .2s}" +
  ".cj-btn:hover:not(:disabled){transform:translateY(-2px)}" +
  ".cj-btn:active:not(:disabled){transform:scale(.95)}" +
  ".cj-btn:disabled{opacity:.4;cursor:default}" +
  ".cj-btn svg{width:1.15em;height:1.15em}" +
  ".cj-count{min-width:3.2em;text-align:center;font-size:.8rem;font-weight:600;letter-spacing:.08em;opacity:.8;font-variant-numeric:tabular-nums}" +
  ".cj-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}" +
  ".cj-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}" +
  "@media (prefers-reduced-motion:reduce){.cj-btn{transition:none}}"

function Sheet({ c, n, i }: { c: JournalCertificate; n: number; i: number }) {
  const { t } = useLang()
  return (
    <div className="cj-sheet">
      <div className="cj-note" style={{ left: "7%", top: "30%", width: "37%" }}>
        <small>
          {t(c.ongoing ? ui.ongoingCourse : ui.certificate)} {i + 1} / {n}
        </small>
        <b>{c.title}</b>
        <span>
          {c.period}
          {c.issuer ? <><br />{c.issuer}</> : null}
        </span>
      </div>
      <figure className="cj-print" style={{ left: "52%", top: "27%", width: "42%", transform: "rotate(2deg)" }}>
        <img src={c.image} alt="" draggable={false} decoding="async" loading="lazy" />
      </figure>
    </div>
  )
}

export function CertificateJournal({
  items,
  index: indexProp,
  onIndexChange,
  onOpen,
  height = "32rem",
  label,
  openLabel,
  cursorLabel,
  className,
}: CertificateJournalProps) {
  const { t } = useLang()
  const n = items.length
  const start = clamp(indexProp ?? 0, 0, Math.max(0, n - 1))
  const [index, setIndex] = React.useState(start)
  const [dragging, setDragging] = React.useState(false)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const itemEls = React.useRef<(HTMLDivElement | null)[]>([])
  const pageEls = React.useRef<(HTMLDivElement | null)[]>([])
  const width = React.useRef(0)
  const pos = React.useRef(start)
  const target = React.useRef(start)
  const tween = React.useRef<null | { from: number; to: number; t0: number; dur: number; ease: (t: number) => number }>(null)
  const raf = React.useRef(0)
  const drag = React.useRef<null | { id: number; x: number; from: number; lastX: number; lastT: number; v: number; moved: boolean }>(null)
  const reduced = React.useRef(false)
  const onIndexRef = React.useRef(onIndexChange)
  onIndexRef.current = onIndexChange

  const paint = React.useCallback(() => {
    const w = width.current
    if (!w) return
    for (let i = 0; i < itemEls.current.length; i++) {
      const el = itemEls.current[i]
      if (!el) continue
      const q = poseFor(i - pos.current, w)
      if (q.hidden) {
        el.style.visibility = "hidden"
        continue
      }
      el.style.visibility = "visible"
      el.style.opacity = String(q.opacity)
      el.style.transform = "translate3d(" + q.x.toFixed(2) + "px,0," + q.z.toFixed(2) + "px)"
      const l = pageEls.current[i * 2]
      const r = pageEls.current[i * 2 + 1]
      if (l) {
        l.style.transform = "rotateY(" + q.left.toFixed(2) + "deg)"
        l.style.setProperty("--cj-s", q.shadeLeft.toFixed(3))
      }
      if (r) {
        r.style.transform = "rotateY(" + q.right.toFixed(2) + "deg)"
        r.style.setProperty("--cj-s", q.shadeRight.toFixed(3))
      }
    }
  }, [])

  const frame = React.useCallback(
    (t: number) => {
      raf.current = 0
      const tw = tween.current
      if (tw) {
        const k = tw.dur > 0 ? clamp((t - tw.t0) / tw.dur, 0, 1) : 1
        pos.current = tw.from + (tw.to - tw.from) * tw.ease(k)
        if (k >= 1) tween.current = null
      }
      paint()
      if (tween.current) raf.current = requestAnimationFrame(frame)
    },
    [paint],
  )

  const kick = React.useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(frame)
  }, [frame])

  const go = React.useCallback(
    (to: number, ease = easeInOut, notify = true) => {
      const next = clamp(to, 0, Math.max(0, n - 1))
      if (next !== target.current) {
        target.current = next
        setIndex(next)
        if (notify) onIndexRef.current?.(next)
      }
      const dur = reduced.current ? 0 : durationFor(Math.abs(next - pos.current))
      tween.current = { from: pos.current, to: next, t0: performance.now(), dur, ease }
      kick()
    },
    [n, kick],
  )

  // Synchronisation avec l'index piloté de l'extérieur (sans re-notifier).
  React.useEffect(() => {
    if (indexProp !== undefined && indexProp !== target.current) go(indexProp, easeInOut, false)
  }, [indexProp, go])

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => {
      reduced.current = mq.matches
    }
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  React.useEffect(() => {
    const stage = stageRef.current
    const root = rootRef.current
    if (!stage || !root) return
    const ro = new ResizeObserver(([entry]) => {
      const { width: sw, height: sh } = entry.contentRect
      const w = spreadWidth(sw, sh)
      width.current = w
      root.style.setProperty("--cj-w", w + "px")
      root.style.setProperty("--cj-h", Math.round(w / aspect(sw, sh)) + "px")
      paint()
    })
    ro.observe(stage)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(raf.current)
      raf.current = 0
    }
  }, [paint])

  React.useEffect(() => {
    if (pos.current > n - 1) go(n - 1)
    else paint()
  }, [n, go, paint])

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || n < 1) return
    tween.current = null
    drag.current = { id: e.pointerId, x: e.clientX, from: pos.current, lastX: e.clientX, lastT: e.timeStamp, v: 0, moved: false }
  }

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    const w = width.current
    if (!d || d.id !== e.pointerId || !w) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      setDragging(true)
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    if (!d.moved) return
    const dt = Math.max(1, e.timeStamp - d.lastT)
    d.v = d.v * 0.6 + (-(e.clientX - d.lastX) / (w * 0.42) / (dt / 1000)) * 0.4
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    pos.current = clamp(d.from - dx / (w * 0.42), -0.3, n - 0.7)
    kick()
  }

  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    setDragging(false)
    if (d.moved) {
      go(settle(pos.current, d.v, n), easeOut)
      return
    }
    if (e.type === "pointercancel") return
    const hit = (e.target as HTMLElement).closest("[data-i]")
    const i = hit ? Number(hit.getAttribute("data-i")) : target.current
    if (i === target.current) onOpen?.(i)
    else go(i)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.target !== e.currentTarget) return
    const map: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }
    if (e.key in map) go(target.current + map[e.key])
    else if (e.key === "Home") go(0)
    else if (e.key === "End") go(n - 1)
    else if (e.key === "Enter" || e.key === " ") onOpen?.(target.current)
    else return
    e.preventDefault()
  }

  // Trackpad : un balayage horizontal tourne la page ; le défilement vertical reste à la page.
  const wheel = React.useRef({ acc: 0, at: 0 })
  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      const w = wheel.current
      w.acc += e.deltaX
      if (Math.abs(w.acc) < 40 || e.timeStamp - w.at < 320) return
      w.at = e.timeStamp
      go(target.current + (w.acc > 0 ? 1 : -1))
      w.acc = 0
    }
    stage.addEventListener("wheel", onWheel, { passive: true })
    return () => stage.removeEventListener("wheel", onWheel)
  }, [go])

  const current = items[index]

  return (
    <div
      ref={rootRef}
      className={"cj-root" + (className ? " " + className : "")}
      style={{ height }}
      tabIndex={0}
      role="region"
      aria-roledescription="carrousel"
      aria-label={label ?? t(ui.certificateJournal)}
      onKeyDown={onKeyDown}
    >
      <style>{CSS}</style>

      <div
        ref={stageRef}
        className="cj-stage"
        data-drag={dragging ? "" : undefined}
        data-cursor-label={cursorLabel ?? t(ui.viewLarger)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="cj-floor" aria-hidden="true" />
        <div className="cj-view">
          <div className="cj-scene">
            {items.map((c, i) => (
              <div
                key={c.id}
                ref={(el) => {
                  itemEls.current[i] = el
                }}
                className="cj-item"
                data-i={i}
                role="group"
                aria-roledescription="double page"
                aria-label={`${c.title}${c.ongoing ? ` (${t(ui.ongoing)})` : ""}, ${i + 1} ${t(ui.of)} ${n}`}
                aria-hidden={i !== index}
              >
                <span className="cj-sr">{c.alt ?? `${t(ui.certificate)} : ${c.title}`}</span>
                {(["l", "r"] as const).map((side, k) => (
                  <div
                    key={side}
                    ref={(el) => {
                      pageEls.current[i * 2 + k] = el
                    }}
                    className="cj-page"
                    data-side={side}
                  >
                    <Sheet c={c} n={n} i={i} />
                    <div className="cj-gutter" />
                    <div className="cj-shade" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="cj-bar">
        <button type="button" className="cj-btn" aria-label={t(ui.previousCertificate)} disabled={index <= 0} onClick={() => go(target.current - 1)}>
          <ChevronLeft aria-hidden />
        </button>
        <span className="cj-count" aria-hidden="true">
          {index + 1} / {n}
        </span>
        <button type="button" className="cj-btn" aria-label={t(ui.nextCertificate)} disabled={index >= n - 1} onClick={() => go(target.current + 1)}>
          <ChevronRight aria-hidden />
        </button>
        <button type="button" className="cj-btn" onClick={() => onOpen?.(target.current)}>
          <Expand aria-hidden /> {openLabel ?? t(ui.viewLarger)}
        </button>
      </div>

      <p className="cj-sr" aria-live="polite">
        {current ? `${current.title}, ${index + 1} ${t(ui.of)} ${n}` : ""}
      </p>
    </div>
  )
}
