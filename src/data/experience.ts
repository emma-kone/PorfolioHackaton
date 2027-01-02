import { Code2, type LucideIcon } from "lucide-react"
import type { Text } from "@/hooks/use-lang"

export type Experience = {
  id: string
  /** Icône posée sur le chemin, à choisir sur lucide.dev. */
  icon: LucideIcon
  /** Année ou période. */
  period: Text
  role: Text
  company: string
  /** Nom complet de l'entreprise, affiché sous son sigle sur grand écran. */
  companyFull?: string
  description?: Text
  /** Position sur le parcours (0 = départ, 1 = arrivée). Par défaut : répartition automatique. */
  at?: number
  /** Côté du chemin où s'affiche le texte. Par défaut : sous le chemin. */
  side?: "above" | "below"
  /** true = exemple à remplacer par une vraie expérience. */
  demo?: boolean
}

/** Image du personnage (ex. "/images/avatar.png"). Sans valeur, le personnage dessiné (components/ui/walker.tsx) est utilisé. */
export const avatarSrc: string | undefined = undefined

/**
 * ✎ Ajoute, modifie ou supprime des entrées : le parcours se répartit tout seul.
 * Pour une date précise, change `period` (ex. "2024 – 2025").
 */
export const experiences: Experience[] = [
  {
    id: "ciacems",
    icon: Code2,
    period: { fr: "Stage · 10 mois", en: "Internship · 10 months" },
    role: { fr: "Développement web frontend", en: "Frontend web development" },
    company: "CIACEMS",
    companyFull: "Cabinet d'Ingénierie Avancée et de Conception d'Environnements Multiservices Sécurisés",
  },
]
