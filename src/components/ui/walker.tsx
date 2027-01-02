const SKIN = "#8a5638"
const SKIN_SHADE = "#6f4229"
const HAIR = "#241a22"
const TWIST = "#57424f"
const SWEAT = "#5b36d6"
const SWEAT_SHADE = "#4526ad"
const JEANS = "#39538c"
const JEANS_SHADE = "#2b3f6e"

function Leg({ part, back }: { part: "near" | "far"; back?: boolean }) {
  const jeans = { stroke: back ? JEANS_SHADE : JEANS, strokeWidth: 11, strokeLinecap: "round" } as const
  return (
    <g data-part={part}>
      <g data-part={`${part}-shin`}>
        <path d="M0-25V-9" {...jeans} />
        <path d="M-5.5-1Q-6.5-9 0-8.5L7-4.5Q10-3 9 0H-5Z" fill="#fff" stroke="#2a1d3a" strokeWidth={1.2} strokeLinejoin="round" />
        <path d="M-5.5-1H9" stroke="#a78bfa" strokeWidth={2} strokeLinecap="round" />
      </g>
      <path d="M0-50V-25" {...jeans} />
    </g>
  )
}

/** Une vanille : un trait épais et sombre, puis des pointillés clairs qui dessinent la torsade. */
function Braid({ d, width = 5 }: { d: string; width?: number }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={HAIR} strokeWidth={width} />
      <path d={d} stroke={TWIST} strokeWidth={width * 0.5} strokeDasharray="0.1 4.5" />
    </g>
  )
}

/**
 * Le personnage du chemin d'expérience : Manou, ses vanilles, ses lunettes et son ordinateur.
 * Repère : les pieds sont en (0, 0), la taille est d'environ 124 unités, le regard va à droite.
 * Les `data-part` sont articulés par `lib/walker-pose.ts`.
 */
export function Walker() {
  return (
    <g fill="none">
      <ellipse cy={1} rx={22} ry={4.5} fill="#14120f" opacity={0.28} />
      {/* Fin contour clair : la silhouette se détache du chemin comme du fond, en clair et en sombre. */}
      <g data-part="flip" style={{ filter: "drop-shadow(0 0 0.8px #f7f3ff) drop-shadow(0 0 0.8px #f7f3ff)" }}>
        <g data-part="body">
          <Leg part="far" back />
          <g data-part="braids">
            <Braid d="M-7-108Q-17-96-15-62" />
            <Braid d="M-4-106Q-11-92-9-58" />
          </g>
          <Leg part="near" />

          {/* Sweat violet */}
          <path d="M-11-80Q-10-87-2-88H6Q13-87 13-79L12-50Q0-45-11-50Z" fill={SWEAT} />
          <path d="M-11-53Q0-48 12-53V-49Q0-44-11-49Z" fill={SWEAT_SHADE} />

          {/* Tête */}
          <path d="M-2-94H7V-86Q3-82-2-86Z" fill={SKIN_SHADE} />
          <path d="M-11-106Q-11-121 4-121 18-121 18-106 18-90 5-89-10-90-11-106Z" fill={SKIN} />
          <path d="M-12-100Q-17-123 4-124 19-124 18.5-110 12-118 3-116-6-113-6-101Z" fill={HAIR} />
          <path d="M-4-118Q2-122 9-121M-9-112Q-6-118 0-120" stroke={TWIST} strokeWidth={1.3} strokeLinecap="round" />
          <circle cx={-6} cy={-101} r={2.8} fill={SKIN} />
          <circle cx={-6} cy={-97.5} r={1.1} fill="#e9c27a" />
          {/* Lunettes papillon aux reflets violets */}
          <path d="M-5-106L1-105.5M10.5-105H12.5" stroke="#d8b39a" strokeWidth={1.3} />
          <circle cx={6} cy={-103} r={1.5} fill={HAIR} />
          <circle cx={15} cy={-103} r={1.4} fill={HAIR} />
          <path d="M0-107.5L10.5-106.5Q11-98.5 6-98.3 0-98.5 0-107.5ZM12.5-106.5L20-107.5Q19.5-98.5 15.5-98.3 12-98.8 12.5-106.5Z" fill="#8c7bff" fillOpacity={0.28} stroke="#e6c4ab" strokeWidth={1.3} strokeLinejoin="round" />
          <path d="M7.5-93.5Q11-91 14-94" stroke="#4d2416" strokeWidth={1.5} strokeLinecap="round" />
          <Braid d="M-8-111Q-11-96-5-84-3-76-5-64" width={5.5} />

          {/* Ordinateur ouvert, tenu devant elle : on voit le dos de l'écran et son papillon. */}
          <circle cx={38} cy={-66} r={3.6} fill={SKIN_SHADE} />
          <path d="M9-65.5L37-67.5 40-64.5 12-62.5Z" fill="#8f89a3" />
          <path d="M9.5-87Q9-89 11-89.2L38.5-91Q40.5-91 40.3-89L38.3-67.5 11-65.5Z" fill="#d9d3ea" stroke="#2a1d3a" strokeWidth={1.2} strokeLinejoin="round" />
          <g transform="translate(25 -78) rotate(-4) scale(.34)" fill={SWEAT}>
            {[1, -1].map((side) => (
              <path key={side} transform={`scale(${side} 1)`} d="M1 0C5-15 20-19 22-9 23 0 11 3 1 2ZM1 2C10 2 17 7 13 13 9 17 3 11 1 4Z" />
            ))}
          </g>
          <path d="M-3-80Q-7-68-2-62.5L10-62" stroke={SWEAT_SHADE} strokeWidth={9.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-3-80Q-7-68-2-62.5L10-62" stroke={SWEAT} strokeWidth={7.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13-65.5Q18-67 20-64.5 20-60.5 14-59.5Z" fill={SKIN} stroke={SKIN} strokeWidth={2} strokeLinejoin="round" />
        </g>
      </g>
    </g>
  )
}
