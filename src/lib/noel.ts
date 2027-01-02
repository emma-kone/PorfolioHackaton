/**
 * ✎ Ambiance de Noël.
 * Elle revient toute seule chaque année le 23 décembre et se retire le 10 janvier
 * (dernier jour affiché : le 9). Pour la couper : `NOEL_FORCE = false`.
 * Pour la garder toute l'année : `NOEL_FORCE = true`. Laisser `null` = automatique.
 */
const NOEL_FORCE: boolean | null = null

export function isNoel(now = new Date()): boolean {
  if (NOEL_FORCE !== null) return NOEL_FORCE
  const m = now.getMonth() // 0 = janvier
  const d = now.getDate()
  return (m === 11 && d >= 23) || (m === 0 && d < 10)
}

/** Année de la « bonne année » : celle qui arrive à partir de décembre, l'année en cours en janvier. */
export function newYear(now = new Date()): number {
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear()
}

/** Couleurs des lumières et des paillettes (or, violet de la marque, rose, glace). */
export const NOEL_COLORS = ["#ffd76a", "#a78bfa", "#f0abfc", "#9ad7ff"] as const
