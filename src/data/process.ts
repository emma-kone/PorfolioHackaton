import type { LogoId } from "@/lib/logos"
import type { Text } from "@/hooks/use-lang"

export type ProcessStep = {
  id: string
  title: Text
  text: Text
  /** Logos officiels des outils de l'étape, s'il y en a. */
  tools?: LogoId[]
}

/**
 * ✎ Ma façon de travailler, étape par étape. Ce n'est pas un historique de carrière :
 * ajuste les titres et les textes pour qu'ils décrivent exactement ta méthode.
 */
export const processSteps: ProcessStep[] = [
  {
    id: "ecouter",
    title: { fr: "Écouter", en: "Listen" },
    text: { fr: "Comprendre le besoin, le public et le contexte avant de dessiner quoi que ce soit.", en: "Understand the need, the audience and the context before drawing anything." },
  },
  {
    id: "esquisser",
    title: { fr: "Esquisser", en: "Sketch" },
    text: { fr: "Parcours, structure des pages, premiers croquis : l'idée prend forme sur le papier.", en: "User flows, page structure, first sketches: the idea takes shape on paper." },
  },
  {
    id: "designer",
    title: { fr: "Designer", en: "Design" },
    text: { fr: "Typographie, couleurs, composants : la maquette complète, pensée pour tous les écrans.", en: "Typography, colors, components: the complete mockup, designed for every screen." },
    tools: ["figma"],
  },
  {
    id: "construire",
    title: { fr: "Construire", en: "Build" },
    text: { fr: "Intégration en code propre et responsive dès le départ, du composant à la page.", en: "Clean code, responsive from the start, from the component to the page." },
    tools: ["react", "typescript", "tailwind"],
  },
  {
    id: "animer",
    title: { fr: "Animer", en: "Animate" },
    text: { fr: "Un mouvement n'existe que s'il explique quelque chose : une transition, un retour, une hiérarchie.", en: "Motion only exists if it explains something: a transition, a response, a hierarchy." },
  },
  {
    id: "affiner",
    title: { fr: "Affiner", en: "Refine" },
    text: { fr: "Tests sur de vrais écrans, accessibilité, performances, et les petits détails qui font la différence.", en: "Testing on real screens, accessibility, performance, and the small details that make the difference." },
    tools: ["github"],
  },
]
