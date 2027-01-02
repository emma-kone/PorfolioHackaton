/**
 * Tracé du chemin d'expérience, calculé en pixels d'après la place disponible : il occupe toute la scène.
 * `slots` donne les positions (fraction de la longueur) des emplacements de texte, sur les lignes droites ;
 * au-delà, la répartition est automatique.
 */
export type Road = {
  d: string
  /** Prolongements vers les bords de l'écran : la route arrive d'un côté et repart de l'autre. */
  before: string
  after: string
  /** Ligne centrale, d'un seul tenant pour que les pointillés restent réguliers. */
  line: string
  /** Largeur du chemin. */
  size: number
  /** Échelle du personnage (haut de 124 unités à l'échelle 1). */
  walker: number
  slots: number[]
  /** Bord gauche de la colonne de texte, à droite d'un chemin vertical. Absent : texte sous le chemin. */
  labelX?: number
}

const WALKER_HEIGHT = 124
/** Place réservée à un texte sous une ligne. */
const LABEL_HEIGHT = 120
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Grand écran : trois lignes d'un bord à l'autre, reliées par des demi-tours ; deux si l'écran est trop bas. */
function wideRoad(W: number, H: number): Road {
  const person = clamp(H * 0.15, 68, 120)
  const size = clamp(person * 0.46, 34, 54)
  const top = person
  const room = H - top - size / 2 - 16
  const turns = room / 2 >= size / 2 + LABEL_HEIGHT + person * 0.85 ? 2 : 1
  const gap = Math.min(room / turns, 330)
  const r = gap / 2
  const k = r * 0.5523
  const edge = clamp(W * 0.04, 24, 90)
  const [left, right] = [edge + size / 2 + r, W - edge - size / 2 - r]

  let d = `H${right}`
  for (let i = 0; i < turns; i++) {
    const [x, s, y] = i % 2 ? [left, -1, top + i * gap] : [right, 1, top + i * gap]
    d += `C${x + s * k} ${y} ${x + s * r} ${y + r - k} ${x + s * r} ${y + r}S${x + s * k} ${y + gap} ${x} ${y + gap}`
    d += `H${i < turns - 1 ? left : i % 2 ? W - edge : edge}`
  }
  const end = top + turns * gap
  const [first, arc, middle, last] = [right - edge, Math.PI * r, right - left, right - edge]
  const total = turns === 2 ? first + arc + middle + arc + last : first + arc + last
  // La première étape se pose au début de la ligne, le texte part du point.
  const start = left + size / 2 - edge
  const stops = turns === 2 ? [start, first + arc + middle / 2, total - last / 2] : [start, total - last / 2]
  const exit = turns === 2 ? W * 2 : -W
  return {
    d: `M${edge} ${top}${d}`,
    before: `M${-W} ${top}H${edge + 1}`,
    after: `M${turns === 2 ? W - edge - 1 : edge + 1} ${end}H${exit}`,
    line: `M${-W} ${top}${d}H${exit}`,
    size,
    walker: person / WALKER_HEIGHT,
    slots: stops.map((s) => s / total),
  }
}

/** Téléphone : la route descend le long du bord gauche en ondulant ; le texte occupe tout le reste. */
function tallRoad(H: number): Road {
  const waves = 4
  const step = H / waves
  const person = clamp(step * 0.6, 56, 84)
  const size = 34
  const [mid, amp] = [46, 12]
  const x = (i: number) => mid + (i % 2 ? amp : -amp)
  const y = (i: number) => step * (i + 0.5)
  const [top, bottom] = [Math.min(person, y(0)), H - 8]
  let d = `V${y(0)}`
  for (let i = 1; i < waves; i++) d += `C${x(i - 1)} ${y(i) - step / 2} ${x(i)} ${y(i) - step / 2} ${x(i)} ${y(i)}`
  d += `V${bottom}`
  return {
    d: `M${x(0)} ${top}${d}`,
    before: `M${x(0)} 0V${top + 1}`,
    after: `M${x(waves - 1)} ${bottom - 1}V${H * 2}`,
    line: `M${x(0)} 0${d}V${H * 2}`,
    size,
    walker: person / WALKER_HEIGHT,
    slots: [0, 1.5, 3].map((i) => (y(i) + 12 - top) / (bottom - top)),
    labelX: mid + amp + size / 2 + 20,
  }
}

export const buildRoad = (W: number, H: number, mobile: boolean): Road => (mobile ? tallRoad(H) : wideRoad(W, H))

/** Position d'une étape : valeur imposée, sinon créneau prévu, sinon répartition régulière. */
export function slotAt(road: Road, index: number, total: number, override?: number): number {
  if (override !== undefined) return override
  if (total === 1) return road.slots[0] // une seule étape : la première, en haut du parcours
  if (total === road.slots.length) return road.slots[index]
  return 0.12 + (index * 0.76) / (total - 1)
}
