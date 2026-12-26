import { useEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, ChevronDown, X } from "lucide-react"
import TumbleDeckShowcase, { type TumbleCard } from "@/components/ui/tumble-deck-showcase"
import type { Project, ProjectCategory } from "@/data/projects"
import { useLang } from "@/hooks/use-lang"
import { useMediaQuery } from "@/hooks/use-media-query"
import { ui } from "@/data/ui"

/**
 * Page d'un dossier : tous ses projets en pile qui bascule (TumbleDeckShowcase).
 * Molette, glisser ou flèches font défiler ; le projet du premier plan est
 * nommé en bas. Au survol de sa carte (toujours visible au tactile), un bouton
 * « Découvrir » invite à ouvrir sa fiche ; toute la carte est cliquable. Un indice de défilement reste sous la pile
 * jusqu'au premier changement de projet.
 * `covered` = une fiche est ouverte par-dessus : Échap et Tab lui reviennent.
 */
export function FolderShowcase({
  category,
  covered = false,
  onOpenProject,
  onClose,
}: {
  category: ProjectCategory
  covered?: boolean
  onOpenProject: (project: Project) => void
  onClose: () => void
}) {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [index, setIndex] = useState(0)
  const [browsed, setBrowsed] = useState(false)
  const touch = useMediaQuery("(hover: none)")

  const cards = useMemo<TumbleCard[]>(
    () =>
      category.projects.map((p) => ({
        // Sans capture : une page neutre du site (jamais d'image cassée).
        src: p.screenshots[0] ?? "/images/manou-placeholder.svg",
        alt: `${t(p.title)}, ${t(p.kind)}`,
      })),
    [category, t],
  )
  const project = category.projects[index] ?? category.projects[0]
  const total = category.projects.length

  const coveredRef = useRef(covered)
  coveredRef.current = covered

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (coveredRef.current) return
      if (e.key === "Escape") return onClose()
      if (e.key !== "Tab" || !panel.current) return
      const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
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
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = prevOverflow
      opener?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-[65]">
      <motion.div
        className="absolute inset-0 bg-black/55"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        data-lenis-prevent
        aria-labelledby="folder-title"
        className="absolute inset-x-0 bottom-0 top-0 flex flex-col overflow-hidden bg-background md:top-10 md:rounded-t-[2rem]"
        initial={reduced ? false : { y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: reduced ? 0 : 0.7, ease: [0.76, 0, 0.24, 1] }}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 md:px-10">
          <span className="label">
            {t(ui.folder)} · {total} {t(total > 1 ? ui.projects : ui.project)}
          </span>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="tap flex items-center gap-2 rounded-full bg-muted px-5 text-sm transition-colors hover:bg-foreground hover:text-background"
          >
            {t(ui.close)} <X className="size-4" aria-hidden />
          </button>
        </div>

        <div className="px-5 md:px-10">
          <h3 id="folder-title" className="display text-[clamp(2rem,4.5vw,3.75rem)]">
            {t(category.label)}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{t(category.description)}</p>
        </div>

        <div className="relative min-h-0 flex-1">
          <TumbleDeckShowcase
            cards={cards}
            height="100%"
            aspect={1.6}
            depth={Math.min(5, Math.max(1, total - 1))}
            background="transparent"
            ariaLabel={`${t(ui.folderContents)} ${t(category.label)}`}
            onIndexChange={(i) => {
              setIndex(i)
              if (i > 0) setBrowsed(true)
            }}
            onFrontClick={() => onOpenProject(project)}
            frontOverlay={
              <>
                <div
                  className="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-has-focus-visible:opacity-100"
                  aria-hidden
                />
                <button
                  type="button"
                  aria-label={`${t(ui.discover)} ${t(project.title)}`}
                  className="tap absolute left-1/2 top-1/2 inline-flex -translate-1/2 items-center gap-2 rounded-full bg-[#f4efe6] px-6 font-medium text-[#14120f] opacity-0 shadow-lg transition duration-300 hover:bg-accent hover:text-accent-foreground focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                >
                  {t(ui.discover)} <ArrowUpRight className="size-4" aria-hidden />
                </button>
              </>
            }
          />
          <AnimatePresence>
            {total > 1 && !browsed && (
              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center px-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: reduced ? 0 : 0.8 } }}
                exit={{ opacity: 0 }}
                aria-hidden
              >
                <span className="flex items-center gap-3 rounded-full border border-border bg-background px-4 py-2 text-sm">
                  {touch ? (
                    <motion.span
                      animate={reduced ? undefined : { y: [3, -3, 3] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <ChevronDown className="size-4 rotate-180 text-accent" />
                    </motion.span>
                  ) : (
                    <span className="flex h-6 w-4 justify-center rounded-full border-[1.5px] border-foreground pt-1">
                      <motion.span
                        className="h-1.5 w-0.5 rounded-full bg-accent"
                        animate={reduced ? undefined : { y: [0, 7, 0], opacity: [1, 0.2, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </span>
                  )}
                  {t(touch ? ui.swipeCue : ui.scrollCue)}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-4 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <div aria-live="polite">
            <p className="label">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} · {t(project.kind)}
            </p>
            <p className="display mt-1 text-2xl">{t(project.title)}</p>
          </div>
          {total > 1 && <p className="text-sm text-muted-foreground">{t(ui.deckHint)}</p>}
        </div>
      </motion.div>
    </div>,
    document.body,
  )
}
