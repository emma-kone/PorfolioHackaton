import { useCallback, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { X } from "lucide-react"
import { Confetti } from "@/components/ui/confetti"
import { Garland } from "@/components/ui/noel-garland"
import { useLang } from "@/hooks/use-lang"
import { useModal } from "@/hooks/use-modal"
import { ui } from "@/data/ui"
import { NOEL_COLORS, newYear } from "@/lib/noel"

/** Sapin enneigé, pointe en (0, 0). */
function Fir({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-4 88h8v14h-8z" fill="#3a2a4a" />
      {[0, 24, 48].map((dy, i) => (
        <g key={dy} transform={`translate(0 ${dy}) scale(${1 + i * 0.32} 1)`}>
          <path d="M0 0C6 16 16 30 27 40Q0 48-27 40C-16 30-6 16 0 0Z" fill={fill} />
          <path d="M0 0C4 11 9 19 14 25Q8 22 4 27 0 21-4 26-8 22-14 25C-9 19-4 11 0 0Z" fill="#f4fbff" />
        </g>
      ))}
    </g>
  )
}

/** Nuit de Noël : lune, collines enneigées et, au sommet du sapin, un papillon givré à la place de l'étoile. */
function NightScene() {
  const lights = [[-10, 34], [9, 42], [-20, 62], [2, 60], [20, 68], [-26, 86], [-8, 82], [12, 86], [28, 90]]
  return (
    <svg aria-hidden viewBox="0 0 400 210" preserveAspectRatio="xMidYMax slice" className="block h-[clamp(8rem,30svh,14rem)] w-full">
      <defs>
        <linearGradient id="card-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120e3d" />
          <stop offset="0.65" stopColor="#35289a" />
          <stop offset="1" stopColor="#8f7be8" />
        </linearGradient>
        <linearGradient id="card-wing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#a9dcff" />
          <stop offset="1" stopColor="#ffd76a" />
        </linearGradient>
      </defs>
      <path d="M0 0h400v210H0z" fill="url(#card-sky)" />
      <circle cx="84" cy="62" r="36" fill="#fff4cf" opacity="0.12" />
      <circle cx="84" cy="62" r="20" fill="#fff4cf" />
      {Array.from({ length: 34 }, (_, i) => (
        <circle key={i} cx={(i * 83 + 17) % 400} cy={(i * 47 + 11) % 150} r={0.8 + (i % 3) * 0.6} fill="#fff" opacity={0.45 + (i % 4) * 0.15} />
      ))}
      <path d="M0 150Q70 112 150 142T300 132 400 146V210H0Z" fill="#a99bf0" />
      <Fir x={64} y={86} s={0.62} fill="#3c5f8a" />
      <Fir x={338} y={92} s={0.6} fill="#3c5f8a" />
      <path d="M0 172Q90 140 200 164T400 160V210H0Z" fill="#dcd6ff" />
      <Fir x={112} y={82} s={0.86} fill="#2b5a63" />
      <Fir x={288} y={88} s={0.82} fill="#2b5a63" />
      <path d="M0 192Q120 164 220 182T400 180V210H0Z" fill="#f8f4ea" />
      <Fir x={200} y={62} s={1.22} fill="#1f5146" />
      <g transform="translate(200 62) scale(1.22)">
        {lights.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.4" fill={NOEL_COLORS[i % NOEL_COLORS.length]} />
        ))}
      </g>
      <g transform="translate(200 54)">
        <circle r="24" fill="#cfeaff" opacity="0.22" />
        {[1, -1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`} fill="url(#card-wing)">
            <path d="M1 0C5-15 20-19 22-9 23 0 11 3 1 2Z" />
            <path d="M1 2C10 2 17 7 13 13 9 17 3 11 1 4Z" />
          </g>
        ))}
        <path d="M0-6V9M0-6l-4-6M0-6l4-6" stroke="#2a1d7a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  )
}

/** Carte de vœux affichée à chaque chargement du site, devant une pluie de confettis. */
export function NoelCard() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(true)
  const close = useCallback(() => setOpen(false), [])
  useModal(panel, open, close)

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="noel-card"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.35 }}
        >
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-[#0b0922]/75 backdrop-blur-sm"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={close}
          />
          <Confetti colors={NOEL_COLORS} />

          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="noel-card-title"
            tabIndex={-1}
            data-lenis-prevent
            className="relative w-full max-w-[26rem] !outline-none"
            style={{ transformPerspective: 1100, transformOrigin: "50% 0%" }}
            initial={reduced ? false : { opacity: 0, rotateX: -70, y: -30 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 90, damping: 13, delay: 0.15 }}
          >
            <div className="max-h-[calc(100svh-3rem)] overflow-y-auto rounded-[1.75rem] bg-[#f8f4ea] text-[#1a1550] shadow-[0_40px_90px_-20px_rgb(0_0_0/0.7)]">
              <NightScene />
              <div className="px-7 pb-7 pt-3 text-center sm:px-9 sm:pb-9">
                <h2 id="noel-card-title" className="display text-[clamp(2.5rem,11vw,3.5rem)] !leading-[0.95]">
                  {t(ui.merryChristmas)}
                </h2>
                <p className="display mt-2 text-2xl text-[#6d3fe0]">
                  {t(ui.happyNewYear)} {newYear()}
                </p>
                <p className="mx-auto mt-4 max-w-[19rem] text-base leading-relaxed text-[#1a1550]/80">{t(ui.cardMessage)}</p>
                <p className="mt-3 text-sm font-semibold">Manou Dev</p>
                <button
                  type="button"
                  onClick={close}
                  className="tap mt-5 rounded-full bg-[#1a1550] px-7 text-base text-white transition-colors hover:bg-[#6d3fe0]"
                >
                  {t(ui.enterPortfolio)}
                </button>
              </div>
            </div>
            <Garland className="inset-x-2 -top-3" swag={200} sag={18} />
            <button
              type="button"
              onClick={close}
              aria-label={t(ui.closeGreetings)}
              className="tap absolute right-3 top-14 flex items-center justify-center rounded-full bg-[#120e3d]/70 text-white transition-colors hover:bg-[#120e3d]"
            >
              <X className="size-5" aria-hidden />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
