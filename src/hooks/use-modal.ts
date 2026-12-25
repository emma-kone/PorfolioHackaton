import { useEffect, type RefObject } from "react"

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Comportement d'une fenêtre modale : focus gardé à l'intérieur, Échap pour fermer, défilement de la page bloqué. */
export function useModal(panel: RefObject<HTMLElement | null>, open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    panel.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose()
      if (e.key !== "Tab" || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      const edge = e.shiftKey ? items[0] : items.at(-1)
      if (document.activeElement !== edge && document.activeElement !== panel.current) return
      e.preventDefault()
      ;(e.shiftKey ? items.at(-1) : items[0])?.focus()
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = prevOverflow
      opener?.focus?.({ preventScroll: true })
    }
  }, [panel, open, onClose])
}
