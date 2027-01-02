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
import nicolasKone from "@/assets/images/projects/nicolas-kone.webp"
import valentin from "@/assets/images/projects/valentin.webp"
import gagsAccueil from "@/assets/images/projects/gags-accueil.webp"
import gagsPardon from "@/assets/images/projects/gags-pardon.webp"
import gagsArgent from "@/assets/images/projects/gags-argent.webp"
import cavavinoAccueil from "@/assets/images/projects/cavavino-accueil.webp"
import cavavinoPlats from "@/assets/images/projects/cavavino-plats.webp"
import cavavinoFiche from "@/assets/images/projects/cavavino-fiche.webp"
import mielAccueil from "@/assets/images/projects/miel-zaatar-accueil.webp"
import mielEnvies from "@/assets/images/projects/miel-zaatar-envies.webp"
import mielCarte from "@/assets/images/projects/miel-zaatar-carte.webp"
import type { ArtPreset } from "@/components/ui/glass-folder-cards"
import type { Text } from "@/hooks/use-lang"

export type Project = {
  id: string
  title: Text
  kind: Text
  year?: string
  summary: Text
  objective: Text
  role: Text
  tech: Text[]
  /** Images importées depuis src/assets. Vide = emplacements « à ajouter ». */
  screenshots: string[]
  url?: string
  /** Texte du bouton du lien (défaut : « Voir le projet »). */
  urlLabel?: Text
  github?: string
  /** Mention affichée sur la fiche (ex. « Projet entrepreneurial », « Concept »). */
  status?: Text
}

export type ProjectCategory = {
  id: string
  label: Text
  description: Text
  art: ArtPreset
  seed: number
  projects: Project[]
}

const WEB_TECH = ["Vue.js", "HTML", "CSS", "TypeScript"]
const WEB_ROLE = { fr: "Web designer et développeuse frontend.", en: "Web designer and frontend developer." }
const AI_ROLE = { fr: "Suivi du projet et finitions, réalisation avec l'IA.", en: "Project follow-up and finishing touches, built with AI." }

/** ✎ Un dossier affiche au maximum ses 8 derniers projets (MAX_VISIBLE dans glass-folder-cards). */
export const categories: ProjectCategory[] = [
  {
    id: "web",
    label: { fr: "Sites web", en: "Websites" },
    description: { fr: "Plateformes et sites institutionnels, du design à l'intégration.", en: "Platforms and institutional websites, from design to development." },
    art: "ember",
    seed: 11,
    projects: [
      {
        id: "avicoo",
        title: "Avicoo",
        kind: { fr: "Plateforme e-commerce", en: "E-commerce platform" },
        status: { fr: "Projet entrepreneurial", en: "Entrepreneurial project" },
        summary:
          { fr: "Plateforme destinée aux fermiers qui possèdent des poulaillers : ils vendent leurs œufs au prix d'usine, directement à des grossistes, semi-grossistes ou à des clients particuliers qui souhaitent commander quelques plaquettes.", en: "A platform for farmers who own henhouses: they sell their eggs at factory price, directly to wholesalers, semi-wholesalers or individual customers who want to order a few trays." },
        objective:
          { fr: "Supprimer les intermédiaires entre producteurs et acheteurs : des prix justes pour les fermiers, et une commande simple quelle que soit la quantité.", en: "Remove the middlemen between producers and buyers: fair prices for farmers, and simple ordering whatever the quantity." },
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [avicoo],
      },
      {
        id: "kodjara",
        title: "Kodjara",
        kind: { fr: "Plateforme de dématérialisation", en: "Digital public services platform" },
        summary:
          { fr: "Plateforme dédiée à la simplification des démarches administratives en Côte d'Ivoire. Pour chaque procédure, le citoyen retrouve toutes les étapes à suivre et la liste des documents requis.", en: "A platform dedicated to simplifying administrative procedures in Côte d'Ivoire. For each procedure, citizens find every step to follow and the list of required documents." },
        objective:
          { fr: "Rendre les services administratifs plus accessibles : informer clairement, au même endroit, sans avoir à se déplacer pour savoir comment faire.", en: "Make administrative services more accessible: clear information in one place, without having to travel to find out what to do." },
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [kodjara],
        url: "https://kodjara.com/",
      },
      {
        id: "don-de-soi",
        title: { fr: "ONG Le Don de Soi", en: "Le Don de Soi (NGO)" },
        kind: { fr: "Site institutionnel", en: "Institutional website" },
        summary:
          { fr: "Site de l'ONG Le Don de Soi, organisation humanitaire et sociale en Côte d'Ivoire qui vient en aide aux personnes vulnérables : familles démunies, enfants, personnes ayant des difficultés d'accès aux soins.", en: "Website of the NGO Le Don de Soi, a humanitarian and social organization in Côte d'Ivoire that helps vulnerable people: families in need, children, people who struggle to access healthcare." },
        objective:
          { fr: "Présenter l'organisation et ses missions, faciliter la collecte de dons et le recrutement de bénévoles, communiquer sur ses activités et renforcer sa crédibilité auprès du public et des partenaires.", en: "Present the organization and its missions, make fundraising and volunteer recruitment easier, share its activities and strengthen its credibility with the public and partners." },
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [donDeSoi],
        url: "https://ledondesoi.org/",
      },
      {
        id: "ons",
        title: "Office National des Sports",
        kind: { fr: "Site institutionnel", en: "Institutional website" },
        summary:
          { fr: "Site de l'Office National des Sports (ONS), dédié à la promotion et à la gestion des activités sportives en Côte d'Ivoire : institution, missions, infrastructures, actualités et réservation d'espaces.", en: "Website of the Office National des Sports (ONS, the National Sports Office), dedicated to promoting and managing sports activities in Côte d'Ivoire: institution, missions, facilities, news and venue booking." },
        objective:
          { fr: "Faciliter l'accès du public aux informations et aux services de l'ONS, et présenter ses infrastructures sportives de façon claire.", en: "Give the public easier access to the ONS's information and services, and present its sports facilities clearly." },
        role: WEB_ROLE,
        tech: WEB_TECH,
        screenshots: [ons],
        url: "https://ons.ms-sigs.org/",
      },
      {
        id: "niala",
        title: "Niala",
        kind: { fr: "Plateforme d'apprentissage", en: "Learning platform" },
        summary:
          { fr: "Plateforme d'apprentissage pour étudiants, assistée par IA : on y range et lit ses cours, on prend des notes, on s'exerce (exercices générés à partir d'un cours, laboratoires de code et de SQL) avec indices et corrections, et on suit sa progression notion par notion.", en: "An AI-assisted learning platform for students: store and read your courses, take notes, practice (exercises generated from a course, code and SQL labs) with hints and corrections, and track your progress concept by concept." },
        objective:
          { fr: "Réunir au même endroit tout ce dont un étudiant a besoin pour réviser, et l'aider à mesurer honnêtement ce qu'il maîtrise vraiment.", en: "Bring together everything a student needs to study, and help them honestly measure what they have really mastered." },
        role: { fr: "Conception et développement de la plateforme.", en: "Design and development of the platform." },
        tech: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", { fr: "IA", en: "AI" }],
        screenshots: [niala],
        url: "https://niala.vercel.app/",
      },
      {
        id: "meubles",
        title: { fr: "Site web de meubles", en: "Furniture website" },
        kind: { fr: "Site e-commerce de meubles", en: "Furniture e-commerce website" },
        status: { fr: "Projet personnel", en: "Personal project" },
        summary:
          { fr: "Site de vente de meubles : catalogue par catégories (canapés, chambre…), carrousel d'accueil, favoris, panier et mise en avant des garanties (paiement sécurisé, livraison, retours).", en: "An online furniture store: catalog by category (sofas, bedroom…), home carousel, favorites, cart and highlighted guarantees (secure payment, delivery, returns)." },
        objective:
          { fr: "Un projet personnel, fait comme ça : il n'était destiné à personne. Je l'ai conçu et développé pour m'entraîner à construire une vraie boutique en ligne, du design à l'intégration.", en: "A personal project, made just because: it wasn't meant for anyone. I designed and developed it to practice building a real online store, from design to development." },
        role: { fr: "Conception, web design et développement frontend.", en: "Concept, web design and frontend development." },
        tech: ["React", "Vite", "JavaScript", "UI Design"],
        screenshots: [meubles],
        url: "https://galerie-edi.vercel.app",
      },
      {
        id: "ovation",
        title: "Ovation",
        kind: { fr: "Plateforme de réservation d'événements", en: "Event booking platform" },
        summary:
          { fr: "Plateforme qui réunit au même endroit les prestataires d'événements en Côte d'Ivoire (salles de réception, traiteurs, décoration, sonorisation, vaisselle, tenues, mobilier). On compare les offres avec leurs prix affichés, on réserve des packs complets prêts à l'emploi, ou on publie une demande pour recevoir des devis.", en: "A platform that brings together event providers in Côte d'Ivoire (reception venues, caterers, decoration, sound systems, tableware, outfits, furniture). Compare offers with their prices displayed, book complete ready-made packages, or post a request to receive quotes." },
        objective:
          { fr: "Simplifier l'organisation d'un événement : comparer les prestataires en toute transparence, composer un pack selon son budget et laisser les entreprises venir avec leurs devis.", en: "Make organizing an event simpler: compare providers transparently, build a package to fit your budget and let companies come to you with their quotes." },
        role: { fr: "Web design et développement frontend.", en: "Web design and frontend development." },
        tech: ["React", "TypeScript", "UI Design"],
        screenshots: [ovation],
        url: "https://ovation-ten.vercel.app/",
      },
      {
        id: "air-ci-site",
        title: "Air Côte d'Ivoire",
        kind: { fr: "Site web de compagnie aérienne", en: "Airline website" },
        status: { fr: "Concept — site réalisé", en: "Concept — website built" },
        summary:
          { fr: "Site web imaginé pour Air Côte d'Ivoire, développé à partir de ma maquette : page d'accueil immersive, moteur de réservation de vol (aller-retour ou aller simple, enregistrement, réservations, statut de vol) et navigation claire entre la compagnie, les destinations, l'expérience à bord, le programme Smiles et le fret.", en: "A website imagined for Air Côte d'Ivoire, developed from my own mockup: immersive home page, flight booking engine (round trip or one way, check-in, bookings, flight status) and clear navigation between the airline, destinations, the onboard experience, the Smiles program and cargo." },
        objective:
          { fr: "Un exercice, pas une commande : transformer ma maquette en site fonctionnel et repenser l'expérience de réservation pour qu'elle soit simple et à l'image de la compagnie.", en: "An exercise, not a commission: turn my mockup into a working website and rethink the booking experience so that it is simple and true to the airline's image." },
        role: { fr: "Web design et développement frontend.", en: "Web design and frontend development." },
        tech: ["Vue.js", "HTML", "CSS", "TypeScript"],
        screenshots: [airCiSite],
        url: "https://air-cote-divoire.vercel.app/",
      },
      {
        id: "nicolas-kone",
        title: "Nicolas Kone",
        kind: { fr: "Portfolio d'un professionnel de santé", en: "Healthcare professional's portfolio" },
        summary: {
          fr: "Portfolio de Nicolas Kone, infirmier-nutritionniste et spécialiste de santé publique en Côte d'Ivoire : expertises, parcours de terrain, diplômes, certificats et CV à télécharger.",
          en: "Portfolio of Nicolas Kone, a nurse-nutritionist and public health specialist in Côte d'Ivoire: areas of expertise, field experience, degrees, certificates and a downloadable CV.",
        },
        objective: {
          fr: "Donner à un parcours de santé dense une lecture claire et une identité propre : un tracé cardiaque au préchargement, puis une route qui déroule les étapes de sa carrière.",
          en: "Give a dense healthcare career a clear reading and an identity of its own: a heartbeat trace on loading, then a road that unfolds each step of the journey.",
        },
        role: WEB_ROLE,
        tech: ["React", "TypeScript", "Vite", "Motion"],
        screenshots: [nicolasKone],
        url: "https://portfolio-kone-nicolas.vercel.app/",
      },
      {
        id: "cavavino",
        title: "Cavavino",
        kind: { fr: "Boutique de vins et champagnes", en: "Wine and champagne store" },
        status: { fr: "Réalisé avec l'IA", en: "Made with AI" },
        summary: {
          fr: "Boutique en ligne de vins et champagnes pour la Côte d'Ivoire. On choisit sa bouteille par température de service ou par plat (attiéké, garba, kedjenou…), on calcule les quantités pour une fête, puis on commande sur WhatsApp.",
          en: "An online wine and champagne store for Côte d'Ivoire. Choose a bottle by serving temperature or by dish (attiéké, garba, kedjenou…), work out the quantities for a party, then order on WhatsApp.",
        },
        objective: {
          fr: "Rendre le choix d'un vin évident, même sans s'y connaître : partir de ce qu'on mange et de la chaleur qu'il fait, avec des bouteilles en 3D à faire tourner et des prix en FCFA.",
          en: "Make choosing a wine obvious, even for beginners: start from what you are eating and how hot it is, with 3D bottles to spin around and prices in CFA francs.",
        },
        role: AI_ROLE,
        tech: ["Next.js", "React", "TypeScript", "Three.js", "CSS Modules", "Blender"],
        screenshots: [cavavinoAccueil, cavavinoPlats, cavavinoFiche],
        url: "https://cavavino.vercel.app/",
      },
      {
        id: "miel-zaatar",
        title: "Miel & Zaatar",
        kind: { fr: "Site de restaurant", en: "Restaurant website" },
        status: { fr: "Restaurant fictif — réalisé avec l'IA", en: "Fictional restaurant — made with AI" },
        summary: {
          fr: "Site d'un restaurant libanais et pâtissier imaginé à Yamoussoukro. Un gâteau et une pizza se préparent en 3D au fil du défilement, puis on parcourt la carte, on compose sa pizza, sa crêpe ou son burger, et on prépare sa commande.",
          en: "Website for an imagined Lebanese restaurant and pastry shop in Yamoussoukro. A cake and a pizza are made in 3D as you scroll, then you browse the menu, build your own pizza, crêpe or burger, and prepare your order.",
        },
        objective: {
          fr: "Un exercice, pas une commande : donner faim dès la première seconde, et faire de la commande un moment aussi plaisant que le repas.",
          en: "An exercise, not a commission: make visitors hungry from the very first second, and make ordering as enjoyable as the meal.",
        },
        role: AI_ROLE,
        tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Blender"],
        screenshots: [mielAccueil, mielEnvies, mielCarte],
        url: "https://miel-zaatar.vercel.app/",
        github: "https://github.com/emma-kone/miel-zaatar",
      },
    ],
  },
  {
    id: "mobile",
    label: { fr: "Applications mobiles", en: "Mobile apps" },
    description: { fr: "Applications Android, de la conception au développement.", en: "Android apps, from design to development." },
    art: "dusk",
    seed: 5,
    projects: [
      {
        id: "yagaz",
        title: "YaGaz",
        kind: { fr: "Application Android", en: "Android app" },
        status: { fr: "Réalisée avec l'IA", en: "Made with AI" },
        summary:
          { fr: "Application mobile de recherche de dépôts de gaz en Côte d'Ivoire : localiser les vendeurs à proximité, voir les types de bouteilles disponibles et leurs prix, vérifier la disponibilité et contacter directement les commerçants.", en: "A mobile app for finding cooking gas retailers in Côte d'Ivoire: locate nearby sellers, see the available cylinder types and their prices, check availability and contact shopkeepers directly." },
        objective:
          { fr: "Simplifier l'approvisionnement en gaz domestique : trouver vite un dépôt ouvert près de soi, avec la bouteille voulue en stock.", en: "Make buying household gas easier: quickly find an open retailer nearby with the right cylinder in stock." },
        role: { fr: "Conception de l'application, réalisée avec l'aide de l'IA.", en: "App design, made with the help of AI." },
        tech: ["Android", { fr: "IA", en: "AI" }],
        screenshots: [yagaz],
      },
    ],
  },
  {
    id: "design",
    label: "Design",
    description: { fr: "Maquettes et idées de design.", en: "Mockups and design ideas." },
    art: "verdant",
    seed: 7,
    projects: [
      {
        id: "air-ci",
        title: "Air Côte d'Ivoire",
        kind: { fr: "Concept de site web", en: "Website concept" },
        status: { fr: "Concept — idée imaginée", en: "Concept — imagined idea" },
        summary:
          { fr: "Design imaginé pour le site web d'Air Côte d'Ivoire : une page d'accueil immersive, un moteur de réservation de vol intégré et une navigation claire.", en: "A design imagined for the Air Côte d'Ivoire website: an immersive home page, a built-in flight booking engine and clear navigation." },
        objective:
          { fr: "Un exercice de design, pas une commande : repenser l'expérience de réservation pour qu'elle soit simple et à l'image de la compagnie.", en: "A design exercise, not a commission: rethink the booking experience so that it is simple and true to the airline's image." },
        role: "Web design.",
        tech: ["UI Design"],
        screenshots: [airCi],
        urlLabel: { fr: "Voir la maquette Figma", en: "View the Figma mockup" },
        url: "https://www.figma.com/design/mJUCPZv9Jznh68GzAzRdKv/Untitled?node-id=0-1&t=CarAV5663eYdGrIU-1",
      },
    ],
  },
  {
    // ✎ Un gag = un petit site dans public/gags/<nom>/index.html, puis une entrée ici.
    id: "gags",
    label: { fr: "Gags", en: "Gags" },
    description: { fr: "Des petits sites pour rire, à envoyer à qui tu veux.", en: "Little joke websites, to send to whoever you like." },
    art: "aurora",
    seed: 3,
    projects: [
      {
        id: "valentin",
        title: { fr: "Veux-tu être ma Saint-Valentin ?", en: "Will you be my Valentine?" },
        kind: { fr: "Gag de Saint-Valentin", en: "Valentine's Day gag" },
        status: { fr: "Réalisé avec l'IA", en: "Made with AI" },
        summary: {
          fr: "Une question toute simple, deux boutons… mais le « Non » s'enfuit dès qu'on l'approche, et le « Oui » grossit à chaque tentative.",
          en: "A very simple question, two buttons… but the “No” runs away as soon as you get close, and the “Yes” grows with every attempt.",
        },
        objective: {
          fr: "Faire sourire quelqu'un avec un lien. Ajoute ?pour=Prénom à la fin de l'adresse pour personnaliser la question.",
          en: "Make someone smile with a link. Add ?pour=Name at the end of the address to personalize the question.",
        },
        role: WEB_ROLE,
        tech: ["HTML", "CSS", "JavaScript"],
        screenshots: [valentin],
        url: "/gags/valentin/index.html",
        urlLabel: { fr: "Lancer le gag", en: "Play the gag" },
      },
      {
        id: "dossier-des-gags",
        title: { fr: "Le dossier des gags", en: "The Gag Folder" },
        kind: { fr: "Gags à envoyer par lien", en: "Gags to send by link" },
        status: { fr: "Réalisé avec l'IA", en: "Made with AI" },
        summary: {
          fr: "Oups, le fantôme, s'excuse à ta place. Fauché, la tirelire, réclame ton argent sans te fâcher. À chaque « Non », la mascotte réagit avec une réplique écrite par une IA à partir de ton histoire.",
          en: "Oups, the ghost, apologizes for you. Fauché, the piggy bank, asks for your money back without any drama. With every “No”, the mascot reacts with a line written by an AI from your own story.",
        },
        objective: {
          fr: "Dire avec humour ce qu'on n'ose pas dire. On envoie un lien, sans créer de compte, et on reçoit une notification quand la personne répond. Le site s'installe aussi comme une appli.",
          en: "Say with humor what is hard to say. You send a link, with no account needed, and get a notification when the person replies. The site can also be installed as an app. It is in French.",
        },
        role: WEB_ROLE,
        tech: ["React", "TypeScript", "Rive", "Supabase", "Gemini"],
        screenshots: [gagsAccueil, gagsPardon, gagsArgent],
        url: "https://gags-liart.vercel.app/",
        urlLabel: { fr: "Ouvrir les gags", en: "Open the gags" },
      },
    ],
  },
]
