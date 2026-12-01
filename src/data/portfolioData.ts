import type {
  CvEntry,
  DevToolItem,
  ProjectItem,
  ServicePackage,
  SiteContent,
  SkillItem,
  TestimonialItem,
} from '../types/portfolio';

export const ADMIN_EMAIL = 'maxencecabellan@gmail.com';

export const PROFILE_INFO = {
  fullName: 'Maxence Cabellan',
  role: 'Maxence Cabellan — Élève de Première · Spécialité NSI (Top 3) — Automatisation IA & NBMP',
  pitch:
    'Dans le cadre du [NEXUS] Business Management Program (NBMP), Maxence Cabellan confronte sa vision liberté / temps via l’automatisation IA (n8n + Python) : valider avant de coder, coder avant de scaler, scaler avant de dépenser.',
  location: 'France · Pilotage NBMP à distance (10h15 / sem)',
  email: 'maxencecabellan@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  maltUrl: 'https://www.malt.fr',
  discordHandle: '@maxencecabellan',
  discordUrl: 'https://discord.com',
  portraitImage: '/src/assets/images/portrait_maxence_dev_1795980163702.jpg',
  availability: 'NBMP Actif — Phase 1 (Automatisation IA / n8n + Python)',
};

export const HERO_PROOF_STATS = [
  {
    value: 'Liberté / Temps',
    label: 'Objectif ultime du NBMP : revenu récurrent via l’automatisation IA (n8n + Python)',
  },
  {
    value: '≥ 2 × 500 €/mois',
    label: 'North Star Metric (NSM) : retainers & missions récurrentes à horizon 6 mois',
  },
  {
    value: '10h15 / sem',
    label: 'Temps business dédié (calendrier MAIN) : 5h n8n/IA, 2h Web, 1h15 Game Dev',
  },
  {
    value: 'Top 3 · NSI → X',
    label: 'Première NSI (Math/Physique), double diplôme US — cap MPSI puis Polytechnique',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Valider avant de coder',
    description:
      'Principe directeur du NBMP : cadrer une offre claire (Bot IA, Pipeline IA, Agent) et valider le besoin réel avant d’investir temps ou budget (50–200 €).',
  },
  {
    title: 'Coder avant de scaler',
    description:
      'S’appuyer sur les compétences réellement maîtrisées — n8n (confirmé), Python (confirmé), HTML/CSS, Love2D/Pygame — avant toute productisation SaaS.',
  },
  {
    title: 'Scaler avant de dépenser',
    description:
      'Discipline hebdomadaire stricte (10h15/sem, weekly review du dimanche) : livrer les premières missions puis convertir vers des retainers mensuels.',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'pack-bot-ia',
    name: 'Bot IA Discord / Telegram',
    price: '150–300 €',
    tagline: 'Service NBMP #1 · Pack Auto',
    content: 'Bot IA pour serveurs gamer/échecs, communautés étudiantes, streamers ou associations.',
    deliverables: [
      'FAQ automatisée et onboarding intelligent des nouveaux membres',
      'Quiz interactifs, défis algorithmiques ou tactiques et classement',
      'Modération assistée et commandes slash sur mesure',
      'Pipeline Python / n8n documenté et prêt à tourner en continu',
    ],
    highlighted: false,
    ctaLabel: 'Lancer un Bot IA',
  },
  {
    id: 'pack-pipeline-ia',
    name: 'Pipeline IA (n8n + Python)',
    price: '150–300 €',
    tagline: 'Recommandé · Cœur du NBMP',
    content: 'Workflow complet (intake → LLM → action) pour automatiser emails, leads et suivi.',
    deliverables: [
      'Orchestration n8n connectée à OpenAI, Discord/Telegram et Google Sheets',
      'Tri automatique de leads, extraction, résumés et génération de contenu',
      'Scripts Python fiables pour le traitement et la logique métier',
      'Base modulable pensée pour passer en retainer mensuel (≥ 250 €/mois)',
    ],
    highlighted: true,
    ctaLabel: 'Déployer un Pipeline IA',
  },
  {
    id: 'pack-agent-retainer',
    name: 'Agent IA & Retainer',
    price: '≥ 250–500 €/mois',
    tagline: 'Service NBMP #3 · Productisation',
    content: 'Agent IA sur mesure (coach, école, association) avec maintenance et templates réutilisables.',
    deliverables: [
      'Agent autonome adapté aux flux d’organisation ou de suivi client',
      'Landing page statique HTML/CSS (zéro JS) sur GitHub Pages si nécessaire',
      'Suivi récurrent, ajustements et templates d’agents n8n productisés',
      'Trajectoire directe vers la North Star Metric du NBMP',
    ],
    highlighted: false,
    ctaLabel: 'Discuter d’un accompagnement',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'pipeline-ia-n8n',
    title: 'Pipeline IA n8n — Intake → LLM → Action (Cœur NBMP)',
    category: 'Python & Automatisation',
    year: '2026',
    summary:
      'Phase 1 NBMP → Flux manuels répétitifs → Workflow n8n + Python/OpenAI → Base réplicable pour retainer mensuel.',
    framingLine:
      'Contexte : offre cœur NBMP (Pack Auto 150–300 €) → Problème : tri d’emails, leads et fichiers dispersés → Solution : pipeline n8n + Python (intake → LLM → Google Sheets) → Stack : n8n, Python, OpenAI API → Résultat : traitement instantané et template réutilisable.',
    description:
      'Travaux principaux du [NEXUS] Business Management Program : automatisation de bout en bout reliant capture de données, traitement par modèle OpenAI, scripts Python et mise à jour automatique vers Google Sheets, emails ou dossiers structurés.',
    stack: ['n8n', 'Python', 'OpenAI API', 'Google Sheets'],
    coverImage: '/src/assets/images/project_python_autosort_1796155439512.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-autosort-live',
        kind: 'interactive',
        sandboxId: 'autosort',
        title: 'Simulateur NBMP — Pipeline Python & n8n',
        caption:
          'Observez l’exécution d’un pipeline automatisé : tri, renommage et routage des entrées sans intervention manuelle.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-autosort-img',
        kind: 'image',
        url: '/src/assets/images/project_python_autosort_1796155439512.jpg',
        title: 'Architecture workflow n8n + Python',
        caption: 'Socle technique du dépôt nbmp-automation pour les missions clients et retainers.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: 'bot-ia-discord-nbmp',
    title: 'Bot IA Discord / Telegram — Réseau Échecs, Gaming & Étudiants',
    category: 'Bots & Gaming',
    year: '2026',
    summary:
      'Phase 2 NBMP → Communautés & étudiants → Bot IA FAQ, quiz et onboarding → Premier levier de témoignage client.',
    framingLine:
      'Contexte : prospection NBMP (réseau gamer/échecs & étudiants) → Problème : FAQ répétitive et animation manuelle → Solution : bot IA Discord/Telegram avec quiz et modération → Stack : Python, Discord/Telegram API, n8n, OpenAI → Résultat : engagement continu et cas productisable.',
    description:
      'Service d’acquisition prioritaire du NBMP : conception d’un bot IA autonome capable de gérer l’onboarding, les questions fréquentes, les quiz tactiques ou de révision NSI et la passerelle avec l’univers game dev (Love2D / Pygame / pytmx).',
    stack: ['Python', 'Discord / Telegram API', 'n8n', 'OpenAI'],
    coverImage: '/src/assets/images/project_discord_chess_bot_1796155440081.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-discord-live',
        kind: 'interactive',
        sandboxId: 'discord-bot',
        title: 'Console NBMP — Commandes Bot IA & Quiz',
        caption:
          'Testez l’agent Discord/Telegram imaginé pour les communautés gamer/échecs et étudiants.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-discord-img',
        kind: 'image',
        url: '/src/assets/images/project_discord_chess_bot_1796155440081.jpg',
        title: 'Passerelle Bots IA & Game Dev',
        caption: 'Complémentarité entre automatisation IA (Phase 1–2) et contenus Love2D / Pygame (Phase 3).',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: 'landing-nbmp-productisation',
    title: 'Landing NBMP & Productisation — HTML/CSS pur vers Retainers',
    category: 'Web & Vitrine',
    year: '2026',
    summary:
      'Phase 1 à 3 NBMP → Offre à structurer → Landing statique HTML/CSS (zéro JS) + templates → Cap MRR 1 000 €/mois.',
    framingLine:
      'Contexte : repo nbmp-automation & crédibilité → Problème : présenter l’offre sans complexité SaaS → Solution : vitrine HTML/CSS minimaliste + simulateur de gains → Stack : HTML/CSS, GitHub Pages, Stripe → Résultat : offre claire prête à convertir en retainers.',
    description:
      'Socle de distribution et de productisation du NBMP : page vitrine minimaliste sans dépendance lourde, cadrage des 3 offres d’automatisation IA et transformation progressive des missions ponctuelles (150–300 €) en abonnements récurrents.',
    stack: ['HTML / CSS pur', 'GitHub Pages', 'Stripe', 'Templates n8n'],
    coverImage: '/src/assets/images/project_nsi_collab_web_1795980164871.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-vitrine-live',
        kind: 'interactive',
        sandboxId: 'vitrine-calc',
        title: 'Simulateur NBMP — Temps libéré & Projection MRR',
        caption:
          'Évaluez les heures libérées par mois pour structurer la proposition de valeur d’un retainer IA.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-vitrine-img',
        kind: 'image',
        url: '/src/assets/images/project_nsi_collab_web_1795980164871.jpg',
        title: 'Productisation & Templates réutilisables',
        caption: 'Passage méthodique des premières missions n8n vers des agents IA productisés.',
        createdAt: '2026-12-01',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'tem-1',
    author: 'Communautés Gamer & Échecs',
    role: 'Cible Phase 2 NBMP · Réseau direct',
    context: 'Bot IA Discord / Telegram',
    before:
      'Avant : Animation manuelle des quiz, réponses répétitives en FAQ et accueil chronophage des nouveaux membres.',
    after:
      'Après : Bot IA autonome (quiz, FAQ, onboarding) — communauté dynamisée et preuve terrain pour le NBMP.',
    timeSaved: 'Pack Auto · 150–300 €',
  },
  {
    id: 'tem-2',
    author: 'Petites Structures & Coachs',
    role: 'Cible Phase 2–3 NBMP · Retainer',
    context: 'Pipeline IA (intake → LLM → action)',
    before:
      'Avant : Tri manuel des leads, rédaction d’emails répétitifs et saisie dispersée entre plusieurs outils.',
    after:
      'Après : Workflow n8n + Python connecté à OpenAI et Google Sheets — conversion naturelle en retainer mensuel.',
    timeSaved: 'Retainer · ≥ 250 €/mois',
  },
  {
    id: 'tem-3',
    author: 'Étudiants & Associations',
    role: 'Cible Phase 2–3 NBMP · Productisation',
    context: 'Agent IA sur mesure & templates',
    before:
      'Avant : Synthèses documentaires, organisation hebdomadaire et suivi des demandes gérés à la main.',
    after:
      'Après : Agent IA dédié basé sur des templates n8n réutilisables, aligné avec l’objectif NSM (2 × 500 €/mois).',
    timeSaved: 'Cap NSM · 500 €/mois',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'auto-ia-n8n',
    name: 'Automatisation IA & n8n',
    domain: 'Cœur NBMP · Confirmé',
    context:
      'Conception de workflows n8n, agents IA et pipelines (intake → LLM → action) reliés à OpenAI, Discord, Telegram et Google Sheets.',
    highlights: ['n8n', 'OpenAI API', 'Agents & Pipelines'],
  },
  {
    id: 'python-bots',
    name: 'Python & Bots IA',
    domain: 'Logique · Confirmé',
    context:
      'Scripts d’automatisation, logique backend, traitement de données et bots IA Discord/Telegram (FAQ, quiz, modération, onboarding).',
    highlights: ['Python 3', 'Bots Discord / Telegram', 'Algorithmique NSI'],
  },
  {
    id: 'game-dev',
    name: 'Game Dev (Love2D / Pygame / pytmx)',
    domain: 'Axe Phase 3 & Contenu',
    context:
      'Logique de jeu, gestion de scènes et de cartes (pytmx), défis algorithmiques sur graphes et optimisation en temps limité.',
    highlights: ['Love2D', 'Pygame & pytmx', 'Graphes & Optimisation'],
  },
  {
    id: 'web-academique',
    name: 'Web HTML/CSS & Socle Académique',
    domain: 'Top 3 NSI · Double diplôme',
    context:
      'Sites statiques responsives en HTML/CSS (zéro JS), Mathématiques, Physique-Chimie et NSI — Français natif, Anglais B2.',
    highlights: ['HTML / CSS pur', 'Math · Physique · NSI', 'FR natif · EN B2'],
  },
];

export const DEV_TOOLS: DevToolItem[] = [
  {
    id: 'n8n-openai',
    name: 'n8n & OpenAI API',
    role: 'Cœur Automatisation IA',
    reason: 'Orchestration des workflows, agents IA sur mesure et templates productisables (nbmp-automation).',
  },
  {
    id: 'python-gamedev',
    name: 'Python, Love2D, Pygame & pytmx',
    role: 'Code & Game Dev',
    reason: 'Pipelines IA, bots Discord/Telegram, logique de jeu et défis algorithmiques NSI.',
  },
  {
    id: 'html-ghpages',
    name: 'HTML/CSS, GitHub Pages & Stripe',
    role: 'Distribution & Paiement',
    reason: 'Landings statiques zéro JS déployées rapidement et facturation test pour les missions NBMP.',
  },
  {
    id: 'discipline-nexus',
    name: 'Calendrier 10h15/sem & Deep Work',
    role: 'Savoir-être & Méthode',
    reason: 'Rigueur algorithmique, autonomie d’apprentissage, esprit d’équipe et weekly review du dimanche.',
  },
];

export const CV_EDUCATION: CvEntry[] = [
  {
    id: 'edu-1ere-nsi',
    period: '2026 — En cours',
    title: 'Première Générale · Spécialité NSI (Top 3) & Double Diplôme',
    organization: 'Lycée Général — France',
    details: [
      'Spécialités suivies : NSI (programmation, algorithmique, architecture, réseaux, web), Mathématiques, Physique-Chimie.',
      'Classement dans le top 3 de la classe ; acquisition du double diplôme (Bac américain ⇒ double diplôme).',
      'Objectif académique et long terme : classe préparatoire MPSI → Polytechnique (l’X) et intersection Code × IA × Automatisation.',
    ],
  },
  {
    id: 'edu-seconde-snt',
    period: '2025 — 2026',
    title: 'Classe de Seconde Générale & Option SNT',
    organization: 'Lycée Général — France',
    details: [
      'Découverte des protocoles Web, du traitement de données structurées et de la programmation Python.',
      'Premiers sites web statiques responsives en HTML/CSS.',
    ],
  },
];

export const CV_EXPERIENCES: CvEntry[] = [
  {
    id: 'exp-nbmp-n8n',
    period: 'Actuelle · Phase 1 NBMP',
    title: 'Automatisation IA / n8n — Owner du [NEXUS] Business Management Program',
    organization: 'NBMP · Automatisation IA & Missions clients',
    details: [
      'Conception de workflows n8n, scripts Python + OpenAI et agents IA (bots Discord/Telegram, emails, Google Sheets, contenu).',
      'Exécution cadrée à 10h15/semaine vers la NSM (retainers ≥ 2 clients × 500 €/mois) selon le principe : valider avant de coder.',
    ],
  },
  {
    id: 'exp-gamedev',
    period: '2025 — 2026',
    title: 'Game Dev — Love2D, Pygame & pytmx',
    organization: 'Projets personnels & Défis algorithmiques',
    details: [
      'Développement de jeux : logique de jeu, architecture de scènes et gestion de cartes avec pytmx.',
      'Défis algorithmiques (graphes, optimisation, résolution en temps limité) préparant l’axe Phase 3 du NBMP.',
    ],
  },
  {
    id: 'exp-web-nsi',
    period: '2025 — 2026',
    title: 'Développement Web HTML/CSS & Défis NSI',
    organization: 'Spécialité NSI & Projets collaboratifs',
    details: [
      'Réalisation de sites statiques responsives HTML/CSS (zéro framework / zéro JS) adaptés au déploiement GitHub Pages.',
      'Projets NSI : graphes, chiffrement, optimisation et concours informatiques lycéens.',
    ],
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  site: {
    brandName: 'Maxence Cabellan',
    navLabels: {
      apropos: 'À propos & CV',
      services: 'Offres NBMP',
      projets: 'Travaux',
      temoignages: 'Retours',
      contact: 'Contact',
      contactCta: 'Démarrer',
    },
    marqueeItems: [
      'NBMP · Business Management Program',
      'Automatisation IA (n8n + Python)',
      'Agents & Pipelines OpenAI',
      'Bots IA Discord / Telegram',
      'Première NSI (Top 3) & Double diplôme',
      'Game Dev (Love2D / Pygame / pytmx)',
      'HTML / CSS statique (zéro JS)',
      'Objectif MPSI → Polytechnique X',
    ],
    footerBio:
      'Owner du [NEXUS] Business Management Program (NBMP) — Automatisation IA (n8n + Python), Première NSI (Top 3) & Double diplôme.',
    footerLinks: {
      aproposLabel: 'À propos & CV',
      servicesLabel: 'Offres NBMP',
      projetsLabel: 'Travaux',
      topLabel: 'Haut de page',
    },
  },
  hero: {
    roleBadge: 'Business Management Program — NEXUS',
    eyebrow: 'NBMP · Phase 1 — Automatisation IA (n8n + Python) · 10h15 / semaine',
    headline: 'Construire le système business qui libère le temps.',
    subtitle: PROFILE_INFO.role,
    pitch: PROFILE_INFO.pitch,
    primaryCtaLabel: 'Échanger sur un besoin IA',
    secondaryCtaLabel: 'Voir les offres NBMP',
    canvasLabel: 'Modèle 3D interactif · Système NBMP',
    canvasHint: 'Glisser avec la souris ou le doigt',
    proofStats: HERO_PROOF_STATS,
  },
  about: {
    eyebrow: '01. À propos du NBMP & CV fondateur',
    title: 'Maxence Cabellan, owner du NBMP : automatisation IA, game dev et web pour la liberté.',
    description:
      'Élève de Première Générale en spécialité NSI (Mathématiques / Physique-Chimie, top 3 de sa classe) et en cursus double diplôme (Bac américain ⇒ double diplôme), je pilote le [NEXUS] Business Management Program (NBMP). Au croisement de l’automatisation IA (n8n, Python, OpenAI), du game dev (Love2D, Pygame, pytmx) et du web statique (HTML/CSS), je construis un système générateur de liberté/temps avec un cap académique clair : MPSI puis Polytechnique (l’X).',
    values: ABOUT_VALUES,
    profile: {
      fullName: PROFILE_INFO.fullName,
      portraitImage: PROFILE_INFO.portraitImage,
      cardSubtitle: 'Owner du NBMP · Automatisation IA / n8n',
      cardTagline: 'Première NSI (Top 3) · Double diplôme · Cap MPSI → X',
      formationLabel: 'Formation & Objectif :',
      formationValue:
        'Première NSI, Math & Physique (Top 3) · Double diplôme US · Seconde SNT · Cap MPSI → Polytechnique (l’X)',
      approachLabel: 'CV & Atouts NBMP :',
      approachValue:
        'Langues : FR natif, EN B2 · Rigueur algorithmique, autonomie, esprit d’équipe · NSM ≥ 2 × 500 €/mois',
      printCvLabel: 'Imprimer le CV NBMP',
      downloadCvLabel: 'Télécharger CV (.txt)',
    },
    skills: SKILLS_LIST,
    devTools: DEV_TOOLS,
  },
  services: {
    eyebrow: '02. Offres du NBMP — Phase 1 à 3',
    title: 'Trois services d’automatisation IA cadrés pour libérer du temps.',
    subtitle:
      'Issus du plan d’action NBMP v2 : transformer n8n, Python et OpenAI en livrables concrets puis en retainers mensuels productisés.',
    packages: SERVICE_PACKAGES,
  },
  projectsSection: {
    eyebrow: '03. Travaux & Démonstrations du NBMP',
    title: 'Missions d’automatisation IA, retours terrain et productisation.',
    subtitle:
      'Chaque travail du NBMP applique la règle « valider avant de coder » : pipeline n8n/Python, bot IA communautaire et socle HTML/CSS vers le retainer.',
  },
  projects: INITIAL_PROJECTS,
  testimonialsSection: {
    eyebrow: '04. Retours & Projections NBMP (Avant → Après)',
    title: 'Passer des tâches manuelles aux workflows IA autonomes.',
    subtitle:
      'Cas d’usage ciblés par le NBMP (réseau gaming/échecs, étudiants, petites structures) pour bâtir la crédibilité et convertir en retainers.',
    transitionLabel: 'Workflow NBMP activé',
  },
  testimonials: TESTIMONIALS,
  contactSection: {
    eyebrow: '05. Accompagnement & Service NBMP',
    title: 'Le NBMP propose un accompagnement sur mesure pour automatiser votre activité.',
    subtitle:
      'Vous souhaitez déployer un bot IA Discord/Telegram, un pipeline n8n + Python ou un agent IA dédié ? Décrivez votre flux actuel pour cadrer une première mission.',
    nameLabel: 'Nom complet ou structure',
    namePlaceholder: 'Ex. Coach, association, communauté gaming...',
    emailInputLabel: 'Adresse e-mail',
    emailPlaceholder: 'contact@structure.fr',
    subjectLabel: 'Service NBMP souhaité',
    subjectPlaceholder: 'Ex. Bot IA Discord, Pipeline IA n8n ou Agent sur mesure',
    messageLabel: 'Décrivez le processus manuel à automatiser',
    messagePlaceholder:
      'Ex. Outils actuels (Discord, Telegram, Google Sheets, emails...), volume de tâches et objectif de temps libéré...',
    submitLabel: 'Envoyer la demande NBMP',
    directMailLabel: 'Écrire directement par e-mail',
  },
  contactInfo: {
    email: PROFILE_INFO.email,
    emailLabel: 'Contact direct NBMP',
    discordHandle: PROFILE_INFO.discordHandle,
    discordUrl: PROFILE_INFO.discordUrl,
    discordLabel: 'Discord (Réseau & Bots IA)',
    locationText: PROFILE_INFO.location,
    locationLabel: 'Base & Cadence NBMP',
    platformsLabel: 'Profils & Ressources',
    githubUrl: PROFILE_INFO.githubUrl,
    githubLabel: 'GitHub',
    linkedinUrl: PROFILE_INFO.linkedinUrl,
    linkedinLabel: 'LinkedIn',
    maltUrl: PROFILE_INFO.maltUrl,
    maltLabel: 'Malt',
  },
  cvEducation: CV_EDUCATION,
  cvExperiences: CV_EXPERIENCES,
};
