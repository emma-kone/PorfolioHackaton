import basesIa from "@/assets/images/certificats/les-bases-de-l-ia.webp"
import iaPourTous from "@/assets/images/certificats/l-ia-pour-tous.webp"
import copilot from "@/assets/images/certificats/boostez-votre-productivite-copilot.webp"
import uxFoundations from "@/assets/images/certificats/ux-foundations.webp"
import gestionProjet from "@/assets/images/certificats/gestion-projet.webp"

import type { Text } from "@/hooks/use-lang"

export type Diploma = {
  id: string
  period: Text
  title: Text
  short: Text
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
    period: { fr: "En cours", en: "Ongoing" },
    title: { fr: "Formatrice frontend & web design", en: "Frontend & web design trainer" },
    short: { fr: "Club informatique · Développement web", en: "Computer club · Web development" },
    school: "ESATIC",
    schoolFull: "École Supérieure Africaine des Technologies de l'Information et de la Communication",
    place: "Abidjan, Côte d'Ivoire",
    current: true,
  },
  {
    id: "dasi",
    period: { fr: "En cours", en: "Ongoing" },
    title: { fr: "Licence 3 — Développement d'Applications et Systèmes d'Information", en: "Bachelor's degree, 3rd year — Application and Information Systems Development" },
    short: "DASI",
    school: "ESATIC",
    schoolFull: "École Supérieure Africaine des Technologies de l'Information et de la Communication",
    place: "Abidjan, Côte d'Ivoire",
    current: true,
  },
  {
    id: "bts-ida",
    period: "2023 – 2025",
    title: { fr: "BTS Informatique, Développeur d'Application", en: "BTS (two-year higher diploma) in IT, Application Developer" },
    short: "IDA",
    school: "Pigier",
    place: "Yamoussoukro, Côte d'Ivoire",
  },
]

export type Certification = {
  id: string
  period: Text
  title: Text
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
    period: { fr: "Août 2026", en: "August 2026" },
    title: { fr: "Les bases de l'IA", en: "AI basics" },
    issuer: "MTN Skills Academy · Microsoft Learn",
    href: "/certificats/les-bases-de-l-ia.pdf",
    image: basesIa,
  },
  {
    id: "ia-pour-tous",
    period: { fr: "Novembre 2026", en: "November 2026" },
    title: { fr: "L'IA pour tous", en: "AI for everyone" },
    issuer: "MTN Skills Academy · Microsoft Learn",
    href: "/certificats/l-ia-pour-tous.pdf",
    image: iaPourTous,
  },
  {
    id: "copilot",
    period: { fr: "Novembre 2026", en: "November 2026" },
    title: { fr: "Boostez votre productivité avec Copilot", en: "Boost your productivity with Copilot" },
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
