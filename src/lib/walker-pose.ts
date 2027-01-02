/** Longueur d'une jambe du personnage (hanche → sol), dans le repère de `components/ui/walker.tsx`. */
const LEG = 50
const STRIDE = 26
const KNEE = 42

const rotate = (el: Element | null, angle: number, x: number, y: number) => el?.setAttribute("transform", `rotate(${angle.toFixed(2)} ${x} ${y})`)

/**
 * Pose du personnage pour une phase de marche (radians). `phase = null` : debout, immobile.
 * La phase vient de la distance parcourue et non du temps : les pieds suivent le défilement, dans les deux sens.
 */
export function poseWalker(root: SVGGElement, phase: number | null, facing: 1 | -1) {
  const find = (part: string) => root.querySelector(`[data-part="${part}"]`)
  const swing = phase === null ? 0 : Math.sin(phase)
  ;["near", "far"].forEach((leg, i) => {
    const side = i ? -1 : 1
    rotate(find(leg), -STRIDE * swing * side, 0, -LEG)
    // Le genou ne plie que pendant que la jambe revient vers l'avant.
    rotate(find(`${leg}-shin`), phase === null ? 0 : KNEE * Math.max(0, Math.cos(phase) * side), 0, -LEG / 2)
  })
  // Le corps descend un peu quand les jambes s'écartent : le pied d'appui reste au sol.
  const drop = LEG * (1 - Math.cos((STRIDE * swing * Math.PI) / 180))
  find("body")?.setAttribute("transform", `translate(0 ${drop.toFixed(2)})`)
  rotate(find("braids"), swing * 4, -6, -104)
  find("flip")?.setAttribute("transform", `scale(${facing} 1)`)
}
