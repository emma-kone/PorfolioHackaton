import avicoo from "@/assets/images/projects/avicoo.jpg"
import kodjara from "@/assets/images/projects/kodjara.png"
import donDeSoi from "@/assets/images/projects/don-de-soi.webp"
import ons from "@/assets/images/projects/ons.webp"
import yagaz from "@/assets/images/projects/yagaz.jpg"
import airCi from "@/assets/images/projects/air-cote-divoire.webp"
import niala from "@/assets/images/projects/niala.webp"
import meubles from "@/assets/images/projects/meubles.webp"
import airCiSite from "@/assets/images/projects/air-ci-site.png"
import ovation from "@/assets/images/projects/ovation.png"
import type { ArtPreset } from "@/components/ui/glass-folder-cards"

export type Project = {
  id: string
  title: string
  kind: string
  year?: string
  summary: string
  objective: string
  role: string
  tech: string[]
  /** Images importées depuis src/assets. Vide = emplacements « à ajouter ». */
  screenshots: string[]
  url?: string
  /** Texte du bouton du lien (défaut : « Voir le projet »). */
  urlLabel?: string
  github?: string
  /** Mention affichée sur la fiche (ex. « Projet entrepreneurial », « Concept »). */
  status?: string
}

export type ProjectCategory = {
  id: string
  label: string
  description: string
  art: ArtPreset
  seed: number
  projects: Project[]
}

const WEB_TECH = ["Vue.js", "HTML", "CSS", "TypeScript"]
const WEB_ROLE = "Web designer et développeuse frontend."

/** ✎ Un dossier affiche au maximum ses 8 derniers projets (MAX_VISIBLE dans glass-folder-cards). */
export const categories: ProjectCategory[] = [
  {
    id: "web",
    label: "Sites web",
    description: "Plateformes et sites institutionnels, du design à l'intégration.",
    art: "ember",
    seed: 11,
    projects: [
      {
        id: "avicoo",
        title: "Avicoo",
        kind: "Plateforme e-commerce",
        status: "Projet entrepreneurial",
        summary:
          "Plateforme destinée aux fermiers qui possèdent des poulaillers : ils vendent leurs œufs au prix d'usine, directement à des grossistes, semi-grossistes ou à des clients particuliers qui souhaitent commander quelques plaquettes.",
        objective:
          "Supprimer les intermédiaires entre producteurs et acheteurs : des prix justes pour les fermiers, et une commande simple quelle que soit la quantité.",
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [avicoo],
      },
      {
        id: "kodjara",
        title: "Kodjara",
        kind: "Plateforme de dématérialisation",
        summary:
          "Plateforme dédiée à la simplification des démarches administratives en Côte d'Ivoire. Pour chaque procédure, le citoyen retrouve toutes les étapes à suivre et la liste des documents requis.",
        objective:
          "Rendre les services administratifs plus accessibles : informer clairement, au même endroit, sans avoir à se déplacer pour savoir comment faire.",
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [kodjara],
        url: "https://kodjara.com/",
      },
      {
        id: "don-de-soi",
        title: "ONG Le Don de Soi",
        kind: "Site institutionnel",
        summary:
          "Site de l'ONG Le Don de Soi, organisation humanitaire et sociale en Côte d'Ivoire qui vient en aide aux personnes vulnérables : familles démunies, enfants, personnes ayant des difficultés d'accès aux soins.",
        objective:
          "Présenter l'organisation et ses missions, faciliter la collecte de dons et le recrutement de bénévoles, communiquer sur ses activités et renforcer sa crédibilité auprès du public et des partenaires.",
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [donDeSoi],
        url: "https://ledondesoi.org/",
      },
      {
        id: "ons",
        title: "Office National des Sports",
        kind: "Site institutionnel",
        summary:
          "Site de l'Office National des Sports (ONS), dédié à la promotion et à la gestion des activités sportives en Côte d'Ivoire : institution, missions, infrastructures, actualités et réservation d'espaces.",
        objective:
          "Faciliter l'accès du public aux informations et aux services de l'ONS, et présenter ses infrastructures sportives de façon claire.",
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [ons],
        url: "https://ons.ms-sigs.org/",
      },
      {
        id: "niala",
        title: "Niala",
        kind: "Plateforme d'apprentissage",
        summary:
          "Plateforme d'apprentissage pour étudiants, assistée par IA : on y range et lit ses cours, on prend des notes, on s'exerce (exercices générés à partir d'un cours, laboratoires de code et de SQL) avec indices et corrections, et on suit sa progression notion par notion.",
        objective:
          "Réunir au même endroit tout ce dont un étudiant a besoin pour réviser, et l'aider à mesurer honnêtement ce qu'il maîtrise vraiment.",
        role: "Conception et développement de la plateforme.",
        tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "IA"],
        screenshots: [niala],
        url: "https://niala.vercel.app/",
      },
      {
        id: "meubles",
        title: "Site web de meubles",
        kind: "Site e-commerce de meubles",
        status: "Projet personnel",
        summary:
          "Site de vente de meubles : catalogue par catégories (canapés, chambre…), carrousel d'accueil, favoris, panier et mise en avant des garanties (paiement sécurisé, livraison, retours).",
        objective:
          "Un projet personnel, fait comme ça : il n'était destiné à personne. Je l'ai conçu et développé pour m'entraîner à construire une vraie boutique en ligne, du design à l'intégration.",
        role: "Conception, web design et développement frontend.",
        tech: ["React", "Vite", "JavaScript", "UI Design"],
        screenshots: [meubles],
        url: "https://galerie-edi.vercel.app",
      },
      {
        id: "ovation",
        title: "Ovation",
        kind: "Plateforme de réservation d'événements",
        summary:
          "Plateforme qui réunit au même endroit les prestataires d'événements en Côte d'Ivoire (salles de réception, traiteurs, décoration, sonorisation, vaisselle, tenues, mobilier). On compare les offres avec leurs prix affichés, on réserve des packs complets prêts à l'emploi, ou on publie une demande pour recevoir des devis.",
        objective:
          "Simplifier l'organisation d'un événement : comparer les prestataires en toute transparence, composer un pack selon son budget et laisser les entreprises venir avec leurs devis.",
        role: "Web design et développement frontend.",
        tech: ["React", "TypeScript", "UI Design"],
        screenshots: [ovation],
        url: "https://ovation-ten.vercel.app/",
      },
      {
        id: "air-ci-site",
        title: "Air Côte d'Ivoire",
        kind: "Site web de compagnie aérienne",
        status: "Concept — site réalisé",
        summary:
          "Site web imaginé pour Air Côte d'Ivoire, développé à partir de ma maquette : page d'accueil immersive, moteur de réservation de vol (aller-retour ou aller simple, enregistrement, réservations, statut de vol) et navigation claire entre la compagnie, les destinations, l'expérience à bord, le programme Smiles et le fret.",
        objective:
          "Un exercice, pas une commande : transformer ma maquette en site fonctionnel et repenser l'expérience de réservation pour qu'elle soit simple et à l'image de la compagnie.",
        role: "Web design et développement frontend.",
        tech: ["Vue.js", "HTML", "CSS", "TypeScript"],
        screenshots: [airCiSite],
        url: "https://air-cote-divoire.vercel.app/",
      },
    ],
  },
  {
    id: "mobile",
    label: "Applications mobiles",
    description: "Applications Android, de la conception au développement.",
    art: "dusk",
    seed: 5,
    projects: [
      {
        id: "yagaz",
        title: "YaGaz",
        kind: "Application Android",
        status: "Réalisée avec l'IA",
        summary:
          "Application mobile de recherche de dépôts de gaz en Côte d'Ivoire : localiser les vendeurs à proximité, voir les types de bouteilles disponibles et leurs prix, vérifier la disponibilité et contacter directement les commerçants.",
        objective:
          "Simplifier l'approvisionnement en gaz domestique : trouver vite un dépôt ouvert près de soi, avec la bouteille voulue en stock.",
        role: "Conception de l'application, réalisée avec l'aide de l'IA.",
        tech: ["Android", "IA"],
        screenshots: [yagaz],
      },
    ],
  },
  {
    id: "design",
    label: "Design",
    description: "Maquettes et idées de design.",
    art: "verdant",
    seed: 7,
    projects: [
      {
        id: "air-ci",
        title: "Air Côte d'Ivoire",
        kind: "Concept de site web",
        status: "Concept — idée imaginée",
        summary:
          "Design imaginé pour le site web d'Air Côte d'Ivoire : une page d'accueil immersive, un moteur de réservation de vol intégré et une navigation claire.",
        objective:
          "Un exercice de design, pas une commande : repenser l'expérience de réservation pour qu'elle soit simple et à l'image de la compagnie.",
        role: "Web design.",
        tech: ["UI Design"],
        screenshots: [airCi],
        urlLabel: "Voir la maquette Figma",
        url: "https://www.figma.com/design/mJUCPZv9Jznh68GzAzRdKv/Untitled?node-id=0-1&t=CarAV5663eYdGrIU-1",
      },
    ],
  },
]
