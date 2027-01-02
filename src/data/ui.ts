import type { Text } from "@/hooks/use-lang"

/**
 * ✎ Textes de l'interface (titres de sections, boutons, messages), en français et en anglais.
 * Le contenu personnel (projets, parcours, compétences…) est dans les autres fichiers de `data/`.
 */
export const ui = {
  // Page
  metaTitle: {
    fr: "Manou Dev — Développeuse Web Frontend, Web Designer & UX/UI Designer",
    en: "Manou Dev — Frontend Web Developer, Web Designer & UX/UI Designer",
  },
  metaDescription: {
    fr: "Portfolio de Manou Dev, développeuse web frontend et web designer : interfaces, sites, applications mobiles et design.",
    en: "Portfolio of Manou Dev, frontend web developer and web designer: interfaces, websites, mobile apps and design.",
  },
  skipToContent: { fr: "Aller au contenu", en: "Skip to content" },
  loading: { fr: "Chargement du portfolio", en: "Loading the portfolio" },

  // Commun
  close: { fr: "Fermer", en: "Close" },
  ongoing: { fr: "En cours", en: "Ongoing" },
  clickMe: { fr: "Clique moi", en: "Click me" },
  project: { fr: "projet", en: "project" },
  projects: { fr: "projets", en: "projects" },
  of: { fr: "sur", en: "of" },

  // En-tête et pied de page
  switchLang: { fr: "Passer le site en anglais (EN)", en: "Switch the site to French (FR)" },
  toLight: { fr: "Passer au thème clair", en: "Switch to light theme" },
  toDark: { fr: "Passer au thème sombre", en: "Switch to dark theme" },
  backHome: { fr: "retour à l'accueil", en: "back to home" },
  mainNav: { fr: "Navigation principale", en: "Main navigation" },
  mobileNav: { fr: "Navigation mobile", en: "Mobile navigation" },
  openMenu: { fr: "Ouvrir le menu", en: "Open menu" },
  closeMenu: { fr: "Fermer le menu", en: "Close menu" },
  backToTop: { fr: "Haut de page", en: "Back to top" },

  // Noël
  seasonGreetings: { fr: "Joyeuses fêtes · bonne année", en: "Happy holidays · happy new year" },
  merryChristmas: { fr: "Joyeux Noël", en: "Merry Christmas" },
  happyNewYear: { fr: "et bonne année", en: "and happy new year" },
  cardMessage: {
    fr: "Merci de ta visite. Que cette nouvelle année t'apporte de belles idées, et l'envie de leur donner vie.",
    en: "Thank you for stopping by. May the new year bring you beautiful ideas, and the drive to bring them to life.",
  },
  enterPortfolio: { fr: "Découvrir le portfolio", en: "Explore the portfolio" },
  closeGreetings: { fr: "Fermer la carte de vœux", en: "Close the greeting card" },

  // Accueil
  heroLead: { fr: "Je transforme une idée en", en: "I turn an idea into" },
  seeProjects: { fr: "Voir mes projets", en: "See my projects" },
  contactMe: { fr: "Me contacter", en: "Contact me" },
  seeCv: { fr: "Voir mon CV", en: "View my CV (in French)" },
  scroll: { fr: "Défiler ↓", en: "Scroll ↓" },

  // À propos
  about: { fr: "À propos", en: "About" },
  aboutTitle1: { fr: "Une designer qui", en: "A designer who" },
  aboutTitle2: { fr: "code, ou l'inverse.", en: "codes, or vice versa." },
  whatIDo: { fr: "Ce que je fais", en: "What I do" },
  languages: { fr: "Langues", en: "Languages" },
  awayFromCode: { fr: "En dehors du code", en: "Away from the code" },
  flipToLinks: { fr: "Retourner la carte pour voir mes liens.", en: "Flip the card to see my links." },
  myLinks: { fr: "Mes liens", en: "My links" },
  findMe: { fr: "Retrouve-moi", en: "Find me" },
  links: { fr: "liens", en: "links" },
  flipBack: { fr: "Retourner la carte", en: "Flip the card back" },

  // Parcours et expérience
  journey: { fr: "Parcours", en: "Background" },
  my: { fr: "Mon", en: "My" },
  journeyTitle: { fr: "parcours.", en: "background." },
  education: { fr: "Formation", en: "Education" },
  educationList: { fr: "Formations", en: "Education" },
  noCertificates: { fr: "Mes premières certifications arrivent bientôt.", en: "My first certifications are coming soon." },
  openCourse: { fr: "Ouvrir la formation", en: "Open the course" },
  experience: { fr: "Expérience", en: "Experience" },
  experienceTitle: { fr: "expérience.", en: "experience." },
  example: { fr: "Exemple", en: "Example" },

  // Certificats
  certificateJournal: { fr: "Carnet de certificats", en: "Certificate notebook" },
  viewLarger: { fr: "Voir en grand", en: "View larger" },
  certificate: { fr: "Certificat", en: "Certificate" },
  ongoingCourse: { fr: "Formation en cours", en: "Course in progress" },
  previousCertificate: { fr: "Certificat précédent", en: "Previous certificate" },
  nextCertificate: { fr: "Certificat suivant", en: "Next certificate" },
  openPdf: { fr: "Ouvrir le PDF", en: "Open the PDF" },

  // Projets
  projectsSection: { fr: "Projets", en: "Projects" },
  projectsTitle1: { fr: "Quatre dossiers,", en: "Four folders," },
  projectsTitle2: { fr: "ouvre-les.", en: "open them." },
  projectsIntro: {
    fr: "Survole un dossier pour l'ouvrir, clique dessus pour parcourir tous ses projets, ou choisis directement un projet pour lire sa fiche.",
    en: "Hover over a folder to open it, click it to browse all its projects, or pick a project directly to read its details.",
  },
  folder: { fr: "Dossier", en: "Folder" },
  folderContents: { fr: "Contenu du dossier", en: "Contents of the folder" },
  deckHelp: {
    fr: "Défile, glisse ou utilise les flèches du clavier pour les parcourir.",
    en: "Scroll, drag or press the arrow keys to flip through them.",
  },
  deckHint: { fr: "Fais défiler la pile, clique sur la carte pour l'ouvrir.", en: "Scroll through the stack, click the card to open it." },
  scrollCue: { fr: "Défile pour voir les autres projets", en: "Scroll to see the other projects" },
  swipeCue: { fr: "Glisse vers le haut pour voir la suite", en: "Swipe up to see more" },
  discover: { fr: "Découvrir", en: "Discover" },
  role: { fr: "Rôle", en: "Role" },
  technologies: { fr: "Technologies", en: "Technologies" },
  year: { fr: "Année", en: "Year" },
  seeProject: { fr: "Voir le projet", en: "View the project" },
  codeOnGithub: { fr: "Code sur GitHub", en: "Code on GitHub" },
  theProject: { fr: "Le projet", en: "The project" },
  objective: { fr: "Problématique & objectif", en: "Problem & goal" },
  screenshots: { fr: "Captures d'écran", en: "Screenshots" },
  screenshot: { fr: "capture", en: "screenshot" },
  screenshotMissing: { fr: "Capture à ajouter", en: "Screenshot to come" },

  // Processus
  process: { fr: "Processus", en: "Process" },
  processTitle1: { fr: "De l'idée", en: "From idea" },
  processTitle2: { fr: "à l'écran.", en: "to screen." },
  processIntro: {
    fr: "Six étapes, dans l'ordre où je les vis. Fais défiler : le chemin se dessine avec toi.",
    en: "Six steps, in the order I live them. Scroll down: the path draws itself with you.",
  },
  step: { fr: "Étape", en: "Step" },
  tools: { fr: "Outils", en: "Tools" },

  // Compétences
  skills: { fr: "Compétences", en: "Skills" },
  skillsTitle1: { fr: "La boîte", en: "The" },
  skillsTitle2: { fr: "à outils.", en: "toolbox." },
  skillsIntro: {
    fr: "Survole une icône : sa couleur de marque éclaire le fond, le logo, lui, ne change jamais.",
    en: "Hover over an icon: its brand color lights up the background, while the logo itself never changes.",
  },
  aiTitle: { fr: "Ce que je peux faire avec l'IA", en: "What I can do with AI" },
  aiHonestyLabel: { fr: "En toute franchise", en: "To be honest" },
  aiHonesty: {
    fr: "Certains de mes projets ont été entièrement réalisés avec l'IA. Mon rôle : suivre le travail de près et peaufiner le résultat. Sans elle, je n'aurais pas touché à toutes ces technologies, et je ne prétends pas les maîtriser seule.",
    en: "Some of my projects were made entirely with AI. My role: following the work closely and polishing the result. Without it, I wouldn't have worked with all these technologies, and I don't claim to master them on my own.",
  },
  seenIn: { fr: "Dans", en: "In" },

  // Contact
  contactTitle1: { fr: "Une idée, un projet ?", en: "An idea, a project?" },
  contactTitle2: { fr: "Écrivons-le ensemble.", en: "Let's write it together." },
  contactIntro: {
    fr: "Parle-moi de ton site, de ton application ou de ton identité. Dis-moi où tu en es, on voit ensemble par où commencer.",
    en: "Tell me about your website, your app or your brand identity. Let me know where you are, and we'll work out together where to start.",
  },
  writeMessage: { fr: "Écrire un message", en: "Write a message" },
  copyEmail: { fr: "Copier l'adresse email", en: "Copy email address" },
  emailCopied: { fr: "Adresse copiée", en: "Address copied" },
  elsewhere: { fr: "Ailleurs", en: "Elsewhere" },
  name: { fr: "Nom", en: "Name" },
  namePlaceholder: { fr: "Ton nom", en: "Your name" },
  emailPlaceholder: { fr: "toi@exemple.com", en: "you@example.com" },
  messagePlaceholder: { fr: "Parle-moi de ton projet", en: "Tell me about your project" },
  send: { fr: "Envoyer", en: "Send" },
  sending: { fr: "Envoi…", en: "Sending…" },
  sendingStatus: { fr: "Envoi en cours…", en: "Sending your message…" },
  sendError: { fr: "L'envoi a échoué. Réessaie dans un instant.", en: "Sending failed. Please try again in a moment." },
  sentTitle: { fr: "Message envoyé !", en: "Message sent!" },
  sentText: {
    fr: "Merci, j'ai bien reçu ton message. Je te réponds très vite, et un e-mail de confirmation vient de t'être envoyé.",
    en: "Thank you, I've received your message. I'll reply very soon, and a confirmation email has just been sent to you.",
  },
  sendAnother: { fr: "Envoyer un autre message", en: "Send another message" },
} satisfies Record<string, Text>
