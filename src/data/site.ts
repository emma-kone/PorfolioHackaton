import type { LogoId } from "@/lib/logos"
import type { Lang } from "@/hooks/use-lang"
import profilePhoto from "@/assets/images/profile.jpeg"

/**
 * ✎ Tout ce qui est personnel se règle ici.
 * Un texte `{ fr, en }` a une version par langue.
 * Les valeurs marquées « À REMPLACER » sont des emplacements, pas de vraies coordonnées.
 */

export type Social = {
  id: string
  label: string
  /** Texte secondaire affiché au verso de la carte. */
  handle: string
  href: string
  brand: LogoId | "mail"
}

const EMAIL = "kignelemma@gmail.com"

export const site = {
  name: "Manou Dev",
  role: { fr: "Développeuse Web Frontend, Web Designer & UX/UI Designer", en: "Frontend Web Developer, Web Designer & UX/UI Designer" },
  statement: { fr: "Je dessine l'interface, puis je la code — pour que l'idée arrive intacte à l'écran.", en: "I design the interface, then I code it — so the idea reaches the screen intact." },
  /** Mots qui défilent dans « Je transforme une idée en … ». */
  rotating: {
    fr: ["interface", "expérience", "identité visuelle", "interaction"],
    en: ["an interface", "an experience", "a visual identity", "an interaction"],
  } satisfies Record<Lang, string[]>,
  email: EMAIL,
  /** CV en PDF : public/cv-manou-dev.pdf (remplace le fichier pour le mettre à jour). */
  cv: "/cv-manou-dev.pdf",
  /** Photo de profil : src/assets/images/profile.jpeg (remplace le fichier pour la changer). */
  photo: profilePhoto,
  location: { fr: "Abidjan, Côte d'Ivoire", en: "Abidjan, Ivory Coast" },
  photoAlt: { fr: "Portrait de Manou Dev", en: "Portrait of Manou Dev" },
  about: {
    paragraphs: [
      { fr: "Je suis développeuse web frontend, web designer et UX/UI designer. Je conçois les interfaces et je les construis moi-même, du premier croquis au dernier détail d'interaction.", en: "I'm a frontend web developer, web designer and UX/UI designer. I design interfaces and build them myself, from the first sketch to the last interaction detail." },
      { fr: "Ce qui m'intéresse : les écrans qui se comprennent sans mode d'emploi, une typographie qui a une raison d'être, un mouvement qui explique plutôt qu'il ne décore.", en: "What interests me: screens that need no manual, typography that has a reason to exist, motion that explains rather than decorates." },
    ],
    focus: [
      { fr: "Interfaces web", en: "Web interfaces" },
      { fr: "Applications mobiles", en: "Mobile apps" },
      { fr: "Design d'interface", en: "Interface design" },
      { fr: "Identités visuelles", en: "Visual identities" },
    ],
    languages: [
      { id: "fr", name: { fr: "Français", en: "French" }, level: { fr: "langue maternelle", en: "native" } },
      {
        id: "en",
        name: { fr: "Anglais", en: "English" },
        level: { fr: "conversation simple, à l'aise avec les sous-titres anglais", en: "basic conversation, comfortable with English subtitles" },
      },
    ],
    interests: [
      { fr: "Musique & chant", en: "Music & singing" },
      "K-pop",
      "K-dramas",
      { fr: "Culture sud-coréenne", en: "South Korean culture" },
    ],
  },
  socials: [
    { id: "github", label: "GitHub", handle: "@emma-kone", href: "https://github.com/emma-kone", brand: "github" },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Kignelman Grâce Emmanuella Koné",
      href: "https://www.linkedin.com/in/kignelman-gr%C3%A2ce-emmanuella-kon%C3%A9-976b0b37b/",
      brand: "linkedin",
    },
    { id: "whatsapp", label: "WhatsApp", handle: "+225 07 13 77 73 18", href: "https://wa.me/2250713777318", brand: "whatsapp" },
    { id: "email", label: "Email", handle: EMAIL, href: `mailto:${EMAIL}`, brand: "mail" },
  ] satisfies Social[],
} as const

export const nav = [
  { id: "accueil", label: { fr: "Accueil", en: "Home" } },
  { id: "a-propos", label: { fr: "À propos", en: "About" } },
  { id: "experience", label: { fr: "Expérience", en: "Experience" } },
  { id: "projets", label: { fr: "Projets", en: "Projects" } },
  { id: "processus", label: { fr: "Processus", en: "Process" } },
  { id: "competences", label: { fr: "Compétences", en: "Skills" } },
  { id: "contact", label: "Contact" },
] as const

export type SectionId = (typeof nav)[number]["id"]
