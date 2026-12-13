// ============================================================
//  DONNÉES DU PORTFOLIO — c'est ici que tu modifies le contenu.
//  Chaque réalisation = un objet. "comp" = numéros des compétences
//  E5 mobilisées (voir COMPETENCES ci-dessous, de 0 à 5).
//  Un texte qui commence par "À compléter" s'affiche en jaune.
//  todo:true ajoute l'étiquette "À compléter" sur la fiche.
// ============================================================

const COMPETENCES = [
  "Gérer le patrimoine informatique",
  "Répondre aux incidents et aux demandes d'assistance et d'évolution",
  "Développer la présence en ligne de l'organisation",
  "Travailler en mode projet",
  "Mettre à disposition des utilisateurs un service informatique",
  "Organiser son développement professionnel"
];
const COMP_COURT = ["Patrimoine", "Incidents", "Présence en ligne", "Mode projet", "Service", "Dév. pro"];

const RAPPORT = "docs/rapport-stage-1.pdf";

const REALISATIONS = [
  // ---------------- STAGE 1 : ACT-ON GROUP ----------------
  {
    id: "stage1-parc",
    cadre: "Stage 1",
    titre: "Suivi du parc informatique en leasing",
    lieu: "ACT-ON GROUP – service informatique",
    periode: "18 mai – 26 juin 2026",
    contexte: "Le parc du groupe est composé de portables HP loués en longue durée, répartis entre le siège, les agences (Lille, Lyon, Nantes) et les collaborateurs itinérants. Il n'y a pas d'outil de type GLPI : le suivi repose sur des tableaux de bord partagés.",
    actions: [
      "Mise à jour quotidienne des tableaux de suivi : postes préparés, prêtés, en attente ou restitués",
      "Contrôle de cohérence entre le matériel physique et les données (numéros de série, étiquettes)",
      "Traçabilité de chaque ancien poste récupéré avant la clôture du dossier",
      "Suivi de la transition entre deux générations de matériel (HP G9 vers G1i / G1ah)"
    ],
    technos: ["Tableaux de bord partagés", "HP EliteBook / ProBook / ZBook", "Microsoft Entra ID"],
    productions: [
      { nom: "Extrait du tableau de suivi (données fictives)", lien: RAPPORT + "#page=19" },
      { nom: "Rapport de stage – partie III.1", lien: RAPPORT + "#page=11" }
    ],
    comp: [0]
  },
  {
    id: "stage1-campagne",
    cadre: "Stage 1",
    titre: "Campagne de renouvellement des postes de juin 2026",
    lieu: "ACT-ON GROUP – service informatique",
    periode: "Juin 2026",
    contexte: "Fin de contrat de leasing : 110 collaborateurs devaient réserver un créneau pour recevoir leur nouveau poste et rendre l'ancien. Une partie ne répondait pas au mail de campagne.",
    actions: [
      "Suivi de la colonne « Réponse » du tableau de bord et relances individuelles par Teams puis par mail",
      "Proposition directe de créneaux pour accélérer les réponses",
      "Gestion des cas particuliers : congés, arrêts, départs de l'entreprise, matériel perdu (escalade)",
      "Environ quinze remises de matériel assurées personnellement"
    ],
    technos: ["Tableau de bord de campagne", "Microsoft Teams", "Outlook"],
    productions: [
      { nom: "Schéma du processus de remise (annexe 1)", lien: RAPPORT + "#page=18" },
      { nom: "Bilan chiffré de la campagne", lien: RAPPORT + "#page=13" }
    ],
    comp: [0, 4]
  },
  {
    id: "stage1-deploiement",
    cadre: "Stage 1",
    titre: "Déploiement automatisé des postes par clé USB et script",
    lieu: "ACT-ON GROUP – projet du service informatique",
    periode: "Juin 2026",
    contexte: "Le service voulait réduire le temps de préparation de chaque poste et rendre les configurations identiques. J'ai participé à la construction et aux tests de la nouvelle méthode.",
    actions: [
      "Tests du script d'installation automatisée (système, applications standards)",
      "Préparation des postes avec la clé USB de démarrage",
      "Reformatage des postes restitués (menu de démarrage F9, suppression des partitions, réinstallation)",
      "Diagnostic des erreurs du script avant de solliciter l'équipe",
      "Résultat : environ 30 à 45 min par poste au lieu de 1 h 30 à 2 h"
    ],
    technos: ["Clé USB bootable", "Script d'installation", "Windows 11", "BitLocker"],
    productions: [
      { nom: "Comparatif avant / après", lien: RAPPORT + "#page=12" }
    ],
    comp: [3, 4]
  },
  {
    id: "stage1-remise",
    cadre: "Stage 1",
    titre: "Préparation et remise des postes aux utilisateurs",
    lieu: "ACT-ON GROUP – service informatique",
    periode: "18 mai – 26 juin 2026",
    contexte: "Chaque nouvel arrivant ou renouvellement donne lieu à une remise de poste : matériel, accessoires et configuration du compte, en présentiel ou à distance pour les itinérants.",
    actions: [
      "Préparation des sacoches (souris, chargeur, casque) étiquetées au nom du collaborateur",
      "Configuration avec l'utilisateur selon la procédure interne : compte Microsoft Entra ID, double authentification (Authenticator / Windows Hello)",
      "Initialisation d'Outlook, OneDrive et Teams et accompagnement à la prise en main",
      "Création d'une check-list de remise pour ne rien oublier"
    ],
    technos: ["Microsoft Entra ID", "MFA", "Microsoft 365", "BitLocker"],
    productions: [
      { nom: "Check-list de remise de poste (annexe 6)", lien: RAPPORT + "#page=21" },
      { nom: "Bonnes pratiques d'accueil (annexe 5)", lien: RAPPORT + "#page=20" }
    ],
    comp: [4]
  },
  {
    id: "stage1-support",
    cadre: "Stage 1",
    titre: "Support utilisateur de niveau 1",
    lieu: "ACT-ON GROUP – service informatique",
    periode: "18 mai – 26 juin 2026",
    contexte: "En plus de la gestion du parc, traitement des demandes simples des collaborateurs, avec escalade vers l'équipe pour les cas complexes.",
    actions: [
      "Réinitialisation de mots de passe",
      "Problèmes de connexion à la messagerie ou au Wi-Fi après un changement de poste",
      "Aide à la prise en main d'Outlook, OneDrive et Teams",
      "Plusieurs dizaines de demandes traitées par l'équipe sur la période"
    ],
    technos: ["Microsoft 365", "Microsoft Entra ID", "Windows"],
    productions: [
      { nom: "Rapport de stage – partie III.6", lien: RAPPORT + "#page=13" }
    ],
    comp: [1]
  },

  // ---------------- FORMATION ----------------
  {
    id: "mission3",
    cadre: "Formation",
    titre: "Application mobile TechLine Care",
    lieu: "Atelier de professionnalisation – Mission 3",
    periode: "2026 – 2027",
    contexte: "Développement en équipe de 4 (Product Owner, Scrum Master, deux développeurs) d'une application Android pour TechLine Care, reliée à une API.",
    actions: [
      "Rôle de Scrum Master : organisation des sprints et suivi de l'avancement",
      "Gestion du projet sur OpenProject (backlog, tâches, répartition des lots)",
      "Coordination entre le lot 1 (écrans et navigation) et le lot 2 (connexion à l'API)"
    ],
    technos: ["Kotlin", "Jetpack Compose", "API REST", "OpenProject", "Git"],
    productions: [],
    comp: [3]
  },
  {
    id: "interact",
    cadre: "Formation",
    titre: "InterAct : gestion des interventions techniques",
    lieu: "Projet BTS SIO – entreprise fictive TechLine",
    periode: "Février – avril 2026",
    contexte: "Application web qui permet de suivre les clients, les techniciens et les interventions d'une entreprise de maintenance.",
    actions: [
      "Pages de gestion des clients, des techniciens et des interventions (liste, fiche, création, suppression)",
      "Suivi du statut de chaque intervention : planifiée, en cours, terminée, annulée",
      "Architecture en couches : contrôleurs, services, dépôts JPA et pages Thymeleaf"
    ],
    technos: ["Java", "Kotlin", "Spring Boot", "Thymeleaf", "JPA", "H2"],
    productions: [{ nom: "Code source sur GitHub", lien: "https://github.com/ephraim-anou/interact-etudiants" }],
    comp: [4]
  },
  {
    id: "infra-virtu",
    cadre: "Formation",
    titre: "Infrastructure de serveurs virtualisée",
    lieu: "Travaux pratiques BTS SIO",
    periode: "2025 – 2026",
    contexte: "À compléter : contexte du TP (organisation fictive, besoin).",
    actions: [
      "Installation et configuration de serveurs Windows Server et Linux sur machines virtuelles",
      "Gestion des droits utilisateurs, politiques réseau et sécurisation des accès"
    ],
    technos: ["Windows Server", "Linux", "Virtualisation"],
    productions: [],
    comp: [0, 4],
    todo: true
  },
  {
    id: "app-donnees",
    cadre: "Formation",
    titre: "Application de gestion de données",
    lieu: "Projet BTS SIO",
    periode: "2025 – 2026",
    contexte: "À compléter : à quoi sert l'application et pour qui.",
    actions: [
      "Interfaces utilisateur reliées à une base de données relationnelle",
      "Tests et débogage en conditions réelles d'utilisation"
    ],
    technos: ["Python", "SQL"],
    productions: [],
    comp: [4],
    todo: true
  },
  {
    id: "sites-web",
    cadre: "Formation",
    titre: "Sites web responsives",
    lieu: "Projets BTS SIO",
    periode: "2025 – 2026",
    contexte: "À compléter : quels sites, pour quelle organisation (même fictive).",
    actions: ["Intégration de pages responsives", "Travail en équipe sur GitHub"],
    technos: ["HTML", "CSS", "Git", "GitHub"],
    productions: [],
    comp: [2],
    todo: true
  },
  {
    id: "autoloc",
    cadre: "Formation",
    titre: "Projet AutoLoc – modélisation et architecture N-tiers",
    lieu: "Cours de conception – projet fil rouge",
    periode: "2026",
    contexte: "Projet fil rouge d'une agence de location de véhicules : une API REST, un site web client et une base PostgreSQL, organisés en architecture N-tiers.",
    actions: ["Diagrammes de cas d'utilisation, de séquence et de déploiement", "API REST Spring Boot : véhicules, réservations, comptes clients sécurisés par JWT, API partenaire avec clé", "Base PostgreSQL versionnée avec Flyway : procédures stockées, curseurs et déclencheurs", "Site web Next.js de consultation et de réservation"],
    technos: ["Java", "Spring Boot", "JWT", "Next.js", "PostgreSQL", "Flyway", "UML"],
    productions: [{ nom: "Code source sur GitHub", lien: "https://github.com/ephraim-anou/autoloc" }],
    comp: [3]
  },
  {
    id: "portfolio",
    cadre: "Formation",
    titre: "Création de ce portfolio en ligne",
    lieu: "Projet personnel",
    periode: "2026 – 2027",
    contexte: "Conception et mise en ligne d'un site présentant mon parcours et mes réalisations pour l'épreuve E5.",
    actions: ["Maquette et charte graphique", "Intégration HTML / CSS / JavaScript", "Versionnement avec Git et mise en ligne"],
    technos: ["HTML", "CSS", "JavaScript", "Git"],
    productions: [],
    comp: [2, 5]
  },
  {
    id: "veille-r",
    cadre: "Formation",
    titre: "Veille technologique : l'IA dans le développement",
    lieu: "Toute la formation",
    periode: "2025 – 2027",
    contexte: "Suivi régulier de l'arrivée des assistants et agents de code dans le métier de développeur (voir la section Veille).",
    actions: ["Choix des sources : blogs de recherche, newsletters, enquêtes auprès des développeurs", "Mise en place des outils : flux RSS dans Feedly, alertes Google", "Synthèse des articles marquants, datés et résumés"],
    technos: ["Feedly", "Google Alertes", "Newsletters"],
    productions: [{ nom: "Section Veille du portfolio", lien: "#veille" }],
    comp: [5]
  },

  // ---------------- STAGE 2 ----------------
  {
    id: "stage2",
    cadre: "Stage 2",
    titre: "Stage de 2e année",
    lieu: "Université d'Évry Paris-Saclay",
    periode: "4 janvier – 5 février 2027",
    contexte: "À compléter pendant le stage. Tiens un journal chaque jour : tâches, captures, problèmes résolus.",
    actions: ["À compléter"],
    technos: ["À compléter"],
    productions: [],
    comp: [],
    todo: true
  }
];

const PARCOURS = [
  { annees: "2025 – 2027", titre: "BTS SIO, option SLAM", lieu: "Lycée Auguste Blanqui, Saint-Ouen-sur-Seine" },
  { annees: "2027", titre: "Stage de 2e année (5 semaines)", lieu: "Université d'Évry Paris-Saclay" },
  { annees: "2026", titre: "Stage de 1re année – parc et support informatique (5 semaines)", lieu: "ACT-ON GROUP, Neuilly-sur-Seine" },
  { annees: "2024", titre: "Formation monteur vidéo (3 mois)", lieu: "Sirius Productions, Paris" },
  { annees: "2024", titre: "Stages communication et montage", lieu: "Association CRI International, Agence Réactive" },
  { annees: "2023", titre: "Stage création graphique", lieu: "Havas Play / Event" },
  { annees: "2021 – 2024", titre: "Bac Pro Communication visuelle, mention Bien", lieu: "Lycée Corvisart Tolbiac, Paris" }
];

const PHOTOS_STAGE1 = [
  { src: "img/logo.jpg", legende: "Locaux d'ACT-ON GROUP à Neuilly-sur-Seine", large: true },
  { src: "img/preparation-postes.jpg", legende: "Préparation de plusieurs postes en parallèle" },
  { src: "img/poste-actongroup.jpg", legende: "Nouveau HP ProBook étiqueté, prêt à être remis" },
  { src: "img/configuration-poste.jpg", legende: "Configuration du compte local avant la remise", large: true }
];

// Veille technologique : ajoute les nouveaux articles en haut de la liste.
const VEILLE = [
  { date: "26/08/2026", source: "JetBrains Research", titre: "How much code do developers really let agents write?", lien: "https://blog.jetbrains.com/research/2026/08/how-much-code-do-developers-really-let-agents-write/", resume: "Environ 22 % des développeurs font écrire plus de 80 % de leur code par des agents ; la plupart restent entre les deux." },
  { date: "18/08/2026", source: "JetBrains Research", titre: "AI Coding Agents: Adoption Trends", lien: "https://blog.jetbrains.com/research/2026/08/ai-coding-agent-adoption-2026/", resume: "Enquête auprès de plus de 15 000 développeurs : 90 % utilisent des agents de code chaque semaine, 68 % chaque jour." },
  { date: "Février 2026", source: "The Pragmatic Engineer", titre: "AI Tooling for Software Engineers in 2026", lien: "https://newsletter.pragmaticengineer.com/p/ai-tooling-2026", resume: "55 % des développeurs interrogés utilisent régulièrement des agents d'IA." },
  { date: "Janvier 2026", source: "Sonar", titre: "State of Code Developer Survey", lien: "https://www.sonarsource.com/blog/state-of-code-developer-survey-report-the-current-reality-of-ai-coding/", resume: "L'IA représente 42 % du code validé, mais 96 % des développeurs ne font pas entièrement confiance au code qu'elle génère." }
];
