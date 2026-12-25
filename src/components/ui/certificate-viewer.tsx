import { useCallback, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useLang } from "@/hooks/use-lang"
import { ui } from "@/data/ui"

export type ViewerItem = {
  id: string
  title: string
  period: string
  issuer?: string
  image: string
  /** Lien vers le PDF du certificat. */
  href?: string
  /** Texte du lien (par défaut « Ouvrir le PDF »). */
  hrefLabel?: string
  ongoing?: boolean
}

/**
 * Visionneuse plein écran des certificats, rendue par-dessus la page. On y navigue à gauche et à
 * droite (boutons, flèches du clavier, balayage tactile) sans fermer ; Échap ou un clic à
 * l'extérieur la ferme.
 */
export function CertificateViewer({
  items,
  index,
  open,
  onIndexChange,
  onClose,
}: {
  items: ViewerItem[]
  index: number
  open: boolean
  onIndexChange: (i: number) => void
  onClose: () => void
}) {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)
  const n = items.length
  const item = items[index]

  const step = useCallback((d: number) => onIndexChange(Math.min(n - 1, Math.max(0, index + d))), [index, n, onIndexChange])

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    closeBtn.current?.focus()
    return () => {
      document.documentElement.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose()
      if (e.key === "ArrowLeft") return step(-1)
      if (e.key === "ArrowRight") return step(1)
      if (e.key !== "Tab" || !panel.current) return
      const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose, step])

  const arrow =
    "tap absolute top-1/2 z-10 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition hover:bg-white disabled:pointer-events-none disabled:opacity-30"

  return createPortal(
    <AnimatePresence>
      {open && item && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={`${t(ui.certificate)} : ${item.title}`}
            data-lenis-prevent
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-3 py-16 sm:px-20"
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose()
            }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              touchX.current = null
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1)
            }}
          >
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              className="tap absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white/90 px-5 text-sm font-medium text-black transition hover:bg-white sm:right-6 sm:top-6"
            >
              {t(ui.close)} <X className="size-4" aria-hidden />
            </button>

            <button type="button" aria-label={t(ui.previousCertificate)} className={`${arrow} left-3 sm:left-6`} disabled={index <= 0} onClick={() => step(-1)}>
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button type="button" aria-label={t(ui.nextCertificate)} className={`${arrow} right-3 sm:right-6`} disabled={index >= n - 1} onClick={() => step(1)}>
              <ChevronRight className="size-6" aria-hidden />
            </button>

            <div className="flex min-h-0 w-full flex-1 items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={item.id}
                  src={item.image}
                  alt={`${t(item.ongoing ? ui.ongoingCourse : ui.certificate)} : ${item.title}`}
                  draggable={false}
                  className="max-h-full max-w-full rounded-lg bg-white object-contain shadow-2xl"
                  initial={reduced ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: reduced ? 0 : 0.2 }}
                />
              </AnimatePresence>
            </div>

            <div className="flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 text-white">
              <div>
                <p className="display text-lg sm:text-xl">{item.title}</p>
                <p className="text-sm text-white/70">
                  {item.period}
                  {item.issuer ? ` · ${item.issuer}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="tabular-nums text-white/70" aria-live="polite">
                  {index + 1} / {n}
                </span>
                {item.href && (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="link-draw inline-flex items-center gap-1.5">
                    {item.hrefLabel ?? t(ui.openPdf)} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
