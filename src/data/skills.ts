import type { LogoId } from "@/lib/logos"
import type { Text } from "@/hooks/use-lang"

export type LucideKey = "pen" | "layout" | "responsive" | "prototype"

/**
 * Une compétence est soit un logo officiel (couleurs lues dans `lib/logos.ts`),
 * soit un concept sans marque (UI, UX…) avec une icône Lucide et sa propre couleur.
 */
export type Skill = {
  id: string
  name: Text
} & ({ logo: LogoId } | { lucide: LucideKey; color: string })

export type SkillGroup = { id: string; label: Text; note: Text; skills: Skill[] }

/** ✎ Retire ou ajoute ici uniquement ce que tu maîtrises vraiment. */
export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    note: { fr: "Ce que j'écris", en: "What I write" },
    skills: [
      { id: "html", name: "HTML", logo: "html" },
      { id: "css", name: "CSS", logo: "css" },
      { id: "js", name: "JavaScript", logo: "javascript" },
      { id: "ts", name: "TypeScript", logo: "typescript" },
      { id: "react", name: "React", logo: "react" },
      { id: "vue", name: "Vue.js", logo: "vue" },
      { id: "next", name: "Next.js", logo: "nextjs" },
      { id: "tailwind", name: "Tailwind CSS", logo: "tailwind" },
    ],
  },
  {
    id: "design",
    label: "Design",
    note: { fr: "Ce que je dessine", en: "What I design" },
    skills: [
      { id: "figma", name: "Figma", logo: "figma" },
      { id: "canva", name: "Canva", logo: "canva" },
      { id: "ui", name: "UI Design", lucide: "pen", color: "#6D3FE0" },
      { id: "ux", name: "UX Design", lucide: "layout", color: "#B8741A" },
      { id: "responsive", name: "Responsive Design", lucide: "responsive", color: "#2F7D6B" },
      { id: "proto", name: { fr: "Prototypage", en: "Prototyping" }, lucide: "prototype", color: "#3D5A9E" },
    ],
  },
  {
    id: "outils",
    label: { fr: "Outils", en: "Tools" },
    note: { fr: "Où je travaille", en: "Where I work" },
    skills: [
      { id: "github", name: "GitHub", logo: "github" },
      { id: "cursor", name: "Cursor", logo: "cursor" },
      { id: "antigravity", name: "Antigravity", logo: "antigravity" },
    ],
  },
  {
    id: "ia",
    label: { fr: "IA", en: "AI" },
    note: { fr: "Mes copilotes", en: "My copilots" },
    skills: [
      { id: "claude", name: "Claude", logo: "claude" },
      { id: "glm", name: "Z.ai (GLM)", logo: "glm" },
      { id: "chatgpt", name: "ChatGPT", logo: "chatgpt" },
    ],
  },
]

export type AiWork = { id: string; title: Text; text: Text; tech: Text[]; seenIn: Text }

/** ✎ Ce que l'IA me permet de réaliser : uniquement des technologies présentes dans le code de mes projets. */
export const aiWork: AiWork[] = [
  {
    id: "apps",
    title: { fr: "Des applications complètes", en: "Full applications" },
    text: { fr: "Interface, comptes, base de données et mise en ligne.", en: "Interface, accounts, database and deployment." },
    tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "TanStack Query", "Zustand", "Zod"],
    seenIn: { fr: "Niala, Le dossier des gags", en: "Niala, The Gag Folder" },
  },
  {
    id: "ai-features",
    title: { fr: "De l'IA dans mes produits", en: "AI inside my products" },
    text: { fr: "Des exercices générés à partir d'un cours, des répliques écrites sur mesure.", en: "Exercises generated from a course, lines written on the fly." },
    tech: ["Gemini"],
    seenIn: { fr: "Niala, Le dossier des gags", en: "Niala, The Gag Folder" },
  },
  {
    id: "motion",
    title: { fr: "Des sites animés", en: "Animated websites" },
    text: { fr: "Transitions, défilement fluide, papillons et effets dessinés en direct.", en: "Transitions, smooth scrolling, butterflies and effects drawn live." },
    tech: ["Motion", "GSAP", "Lenis", "Tailwind CSS", "Canvas", "WebGL", "Vite"],
    seenIn: { fr: "Ce portfolio, Nicolas Kone", en: "This portfolio, Nicolas Kone" },
  },
  {
    id: "3d",
    title: { fr: "Des images et des films en 3D", en: "3D images and films" },
    text: { fr: "Un gâteau, une pizza ou une bouteille qui s'animent au défilement.", en: "A cake, a pizza or a bottle that come to life as you scroll." },
    tech: ["Blender", "Three.js"],
    seenIn: "Miel & Zaatar, Cavavino",
  },
  {
    id: "video",
    title: { fr: "Des mascottes et des vidéos", en: "Mascots and videos" },
    text: { fr: "Personnages qui réagissent et vidéos de présentation écrites en code.", en: "Characters that react and presentation videos written in code." },
    tech: ["Rive", "Remotion"],
    seenIn: { fr: "Le dossier des gags, Air Côte d'Ivoire", en: "The Gag Folder, Air Côte d'Ivoire" },
  },
  {
    id: "mobile",
    title: { fr: "Une application mobile", en: "A mobile app" },
    text: { fr: "De l'idée à une application pour téléphones Android.", en: "From the idea to an app for Android phones." },
    tech: ["Android"],
    seenIn: "YaGaz",
  },
]
