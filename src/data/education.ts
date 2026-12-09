import basesIa from "@/assets/images/certificats/les-bases-de-l-ia.webp"
import iaPourTous from "@/assets/images/certificats/l-ia-pour-tous.webp"
import copilot from "@/assets/images/certificats/boostez-votre-productivite-copilot.webp"
import uxFoundations from "@/assets/images/certificats/ux-foundations.webp"
import gestionProjet from "@/assets/images/certificats/gestion-projet.webp"

export type Diploma = {
  id: string
  period: string
  title: string
  short: string
  /** Nom (ou sigle) de l'école, mis en avant sur la carte. */
  school?: string
  /** Nom complet de l'école, affiché sous le sigle. */
  schoolFull?: string
  place?: string
  /** true = formation en cours. */
  current?: boolean
}

/** ✎ Diplômes et certifications. Ajoute une entrée dès qu'un nouveau titre est obtenu. */
export const diplomas: Diploma[] = [
  {
    id: "formatrice-club-info",
    period: "En cours",
    title: "Formatrice frontend & web design",
    short: "Club informatique · Développement web",
    school: "ESATIC",
    schoolFull: "École Supérieure Africaine des Technologies de l'Information et de la Communication",
    place: "Abidjan, Côte d'Ivoire",
    current: true,
  },
  {
    id: "dasi",
    period: "En cours",
    title: "Licence 3 — Développement d'Applications et Systèmes d'Information",
    short: "DASI",
    school: "ESATIC",
    schoolFull: "École Supérieure Africaine des Technologies de l'Information et de la Communication",
    place: "Abidjan, Côte d'Ivoire",
    current: true,
  },
  {
    id: "bts-ida",
    period: "2023 – 2025",
    title: "BTS Informatique, Développeur d'Application",
    short: "IDA",
    school: "Pigier",
    place: "Yamoussoukro, Côte d'Ivoire",
  },
]

export type Certification = {
  id: string
  period: string
  title: string
  issuer?: string
  /** Lien vers le certificat (ex. un PDF dans public/certificats). */
  href?: string
  /** Aperçu du certificat affiché sur la feuille du dossier (src/assets/images/certificats). */
  image: string
}

/** ✎ Ajoute ici tes certifications (ex. { id: "x", period: "2026", title: "…", issuer: "…" }). */
export const certifications: Certification[] = [
  {
    id: "bases-ia",
    period: "Août 2026",
    title: "Les bases de l'IA",
    issuer: "MTN Skills Academy · Microsoft Learn",
    href: "/certificats/les-bases-de-l-ia.pdf",
    image: basesIa,
  },
  {
    id: "ia-pour-tous",
    period: "Novembre 2026",
    title: "L'IA pour tous",
    issuer: "MTN Skills Academy · Microsoft Learn",
    href: "/certificats/l-ia-pour-tous.pdf",
    image: iaPourTous,
  },
  {
    id: "copilot",
    period: "Novembre 2026",
    title: "Boostez votre productivité avec Copilot",
    issuer: "MTN Skills Academy · Microsoft Learn",
    href: "/certificats/boostez-votre-productivite-copilot.pdf",
    image: copilot,
  },
]

export type OngoingCourse = {
  id: string
  title: string
  provider: string
  /** Lien vers le cours. */
  href: string
  /** Visuel affiché sur la feuille du dossier. */
  image: string
}

/** ✎ Formations suivies en ce moment : déplace-les dans `certifications` une fois le certificat obtenu. */
export const ongoingCourses: OngoingCourse[] = [
  {
    id: "ux-foundations",
    title: "Foundations of User Experience (UX) Design",
    provider: "Google · Coursera",
    href: "https://www.coursera.org/learn/foundations-user-experience-design/home/module/1",
    image: uxFoundations,
  },
  {
    id: "gestion-projet",
    title: "Project Management Foundations",
    provider: "Google · Coursera",
    href: "https://coursera.org/share/493a0921e1e3e69371260ad476774a8b",
    image: gestionProjet,
  },
]
