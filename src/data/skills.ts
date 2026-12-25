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
