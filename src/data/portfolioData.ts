import type { CvEntry, DevToolItem, ProjectItem, SkillItem } from '../types/portfolio';

export const PROFILE_INFO = {
  fullName: 'Maxence Cabellan',
  role: 'Élève de Première · Spécialité Informatique (NSI)',
  location: 'France',
  email: 'maxencecabellan@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  portraitImage: '/src/assets/images/portrait_maxence_dev_1795980163702.jpg',
  availability: 'Disponible pour stages d’observation, projets collaboratifs et défis algorithmiques',
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'pathfinder-astar',
    title: 'Pathfinder A* — Graphes & Labyrinthes',
    category: 'Python & Algo',
    year: '2026',
    summary:
      'Visualiseur interactif d’algorithmes de plus court chemin (A*, Dijkstra, BFS) avec génération procédurale d’obstacles.',
    description:
      'Conçu dans le cadre de la spécialité NSI pour rendre tangibles la complexité algorithmique et les structures de files de priorité. Le moteur calcule les nœuds explorés étape par étape tout en maintenant 60 images par seconde sur grille dense.',
    stack: ['Python', 'TypeScript', 'Canvas 2D', 'Structures de graphes'],
    coverImage: '/src/assets/images/project_pathfinder_algo_1795980162392.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-astar-live',
        kind: 'interactive',
        sandboxId: 'pathfinder',
        title: 'Démonstration interactive — Grille A*',
        caption: 'Cliquez sur les cellules pour placer des murs puis lancez la recherche du chemin optimal.',
        createdAt: '2026-10-14',
      },
      {
        id: 'demo-astar-img',
        kind: 'image',
        url: '/src/assets/images/project_pathfinder_algo_1795980162392.jpg',
        title: 'Rendu isométrique de recherche de graphe',
        caption: 'Modélisation des coûts heuristiques et chemins actifs entre les nœuds A et B.',
        createdAt: '2026-10-15',
      },
    ],
  },
  {
    id: 'orbital-studio-3d',
    title: 'Orbital Studio 3D — Moteur WebGL',
    category: '3D & Graphisme',
    year: '2026',
    summary:
      'Simulation de mécanique orbitale et rendu PBR temps réel sous Three.js avec contrôle tactile et caméra amortie.',
    description:
      'Exploration de la géométrie procédurale 3D, des matériaux métalliques PBR et du rendu adaptatif sans latence sur mobile comme sur ordinateur. Chaque corps suit une intégration gravitationnelle stable.',
    stack: ['Three.js', 'WebGL', 'React', 'TypeScript'],
    coverImage: '/src/assets/images/project_3d_solar_engine_1795980163134.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-orbital-live',
        kind: 'interactive',
        sandboxId: 'orbital',
        title: 'Simulateur orbital interactif',
        caption: 'Ajustez la vitesse orbitale et observez les trajectoires gravitationnelles en direct.',
        createdAt: '2026-11-02',
      },
      {
        id: 'demo-orbital-img',
        kind: 'image',
        url: '/src/assets/images/project_3d_solar_engine_1795980163134.jpg',
        title: 'Anneaux de titane et cœur polyédrique',
        caption: 'Rendu haute précision avec réflexion studio et éclairage directionnel.',
        createdAt: '2026-11-03',
      },
    ],
  },
  {
    id: 'nsi-flow-planner',
    title: 'NSI Flow — Espace de Révision',
    category: 'Web & React',
    year: '2026',
    summary:
      'Interface web réactive pour planifier les séances de révision, suivre la progression par chapitre et chronométrer les sessions.',
    description:
      'Application développée avec React, Tailwind CSS et persistance locale. L’interface privilégie la lisibilité en mode sombre, une ergonomie tactile fluide et des micro-interactions rapides.',
    stack: ['React', 'Tailwind CSS', 'TypeScript', 'LocalStorage'],
    coverImage: '/src/assets/images/project_nsi_collab_web_1795980164871.jpg',
    demos: [
      {
        id: 'demo-study-live',
        kind: 'interactive',
        sandboxId: 'study-timer',
        title: 'Prototype fonctionnel — Minuteur & Objectifs NSI',
        caption: 'Testez directement le suivi de chapitre et le minuteur de session intégré.',
        createdAt: '2026-09-20',
      },
      {
        id: 'demo-study-img',
        kind: 'image',
        url: '/src/assets/images/project_nsi_collab_web_1795980164871.jpg',
        title: 'Interface principale sur poste de travail',
        caption: 'Vue d’ensemble du tableau de bord hebdomadaire et des fiches de code.',
        createdAt: '2026-09-21',
      },
    ],
  },
  {
    id: 'cryptolab-nsi',
    title: 'CryptoLab — Chiffrement & Bits',
    category: 'Python & Algo',
    year: '2025',
    summary:
      'Boîte à outils pédagogique dédiée à la représentation binaire, au chiffrement XOR, César et Vigenère.',
    description:
      'Conçu pour expérimenter les opérations bit à bit, le codage ASCII/UTF-8 et l’analyse fréquentielle étudiés en première NSI, avec retour immédiat caractère par caractère.',
    stack: ['Python', 'UTF-8 / Binaire', 'TypeScript', 'Algorithmes'],
    demos: [
      {
        id: 'demo-cipher-live',
        kind: 'interactive',
        sandboxId: 'cipher',
        title: 'Encodeur César & XOR en temps réel',
        caption: 'Saisissez un texte et modifiez la clé pour visualiser la transformation binaire et chiffrée.',
        createdAt: '2025-12-10',
      },
    ],
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'react-ts',
    name: 'React & TypeScript',
    domain: 'Développement Front-end',
    context: 'Architecture modulaire, hooks personnalisés et typage strict',
    highlights: ['Composants réutilisables', 'Gestion d’état', 'Accessibilité ARIA'],
  },
  {
    id: 'tailwind-ui',
    name: 'Tailwind CSS & Responsive Design',
    domain: 'Intégration & Ergonomie',
    context: 'Interfaces adaptatives mobile-first, mode sombre et gestes tactiles',
    highlights: ['Grilles Bento & Flexbox', 'Thème clair/sombre', 'Zéro latence CSS'],
  },
  {
    id: 'python-nsi',
    name: 'Python & Algorithmique NSI',
    domain: 'Informatique Fondamentale',
    context: 'Programme de Première NSI : structures de données, tris et graphes',
    highlights: ['Listes, dictionnaires, tuples', 'Complexité temporelle', 'Tests unitaires'],
  },
  {
    id: 'threejs-motion',
    name: 'Three.js, WebGL & Animation 2D/3D',
    domain: 'Graphisme Temps Réel',
    context: 'Scènes 3D interactives, éclairage PBR et transitions à 60 FPS',
    highlights: ['Matériaux & géométries', 'Framerate adaptatif', 'Transformations GPU'],
  },
  {
    id: 'web-data',
    name: 'HTML5, SQL & Persistance Web',
    domain: 'Web & Données',
    context: 'Modélisation relationnelle, référencement SEO et stockage navigateur',
    highlights: ['SEO & Schema.org', 'IndexedDB / LocalStorage', 'Requêtes SQL'],
  },
  {
    id: 'architecture-git',
    name: 'Architecture Logicielle & Git',
    domain: 'Méthode & Qualité',
    context: 'Versionnage propre, découplage logique/interface et débogage',
    highlights: ['Workflow Git', 'Code lisible et typé', 'Tests automatisés'],
  },
];

export const DEV_TOOLS: DevToolItem[] = [
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    role: 'Éditeur principal',
    reason: 'Auto-complétion TypeScript, débogage Python intégré et raccourcis productifs.',
  },
  {
    id: 'vite',
    name: 'Vite',
    role: 'Outil de build',
    reason: 'Démarrage quasi instantané et bundling optimisé pour des chargements ultra rapides.',
  },
  {
    id: 'github',
    name: 'Git & GitHub',
    role: 'Contrôle de version',
    reason: 'Suivi rigoureux des branches, historique clair et partage de code source.',
  },
  {
    id: 'figma',
    name: 'Figma',
    role: 'Maquettage UI',
    reason: 'Prototypage des grilles responsives, hiérarchies typographiques et contrastes.',
  },
  {
    id: 'linux',
    name: 'Terminal Linux / Bash',
    role: 'Environnement système',
    reason: 'Commandes réseau, scripts Python, automatisation et compréhension système NSI.',
  },
  {
    id: 'devtools',
    name: 'Chrome DevTools & Playwright',
    role: 'Audit & Performance',
    reason: 'Profilage 60 FPS, simulation tactile mobile et vérification d’accessibilité.',
  },
];

export const CV_EDUCATION: CvEntry[] = [
  {
    id: 'edu-1ere',
    period: '2026 — En cours',
    title: 'Première Générale · Spécialité NSI (Numérique et Sciences Informatiques)',
    organization: 'Lycée Général — France',
    details: [
      'Spécialités suivies : NSI, Mathématiques, Physique-Chimie.',
      'Approfondissement en algorithmique Python, architectures matérielles, réseaux et développement web.',
      'Réalisation de projets personnels full-front en React, TypeScript et Three.js.',
    ],
  },
  {
    id: 'edu-seconde',
    period: '2025 — 2026',
    title: 'Classe de Seconde Générale & Option SNT',
    organization: 'Lycée Général — France',
    details: [
      'Découverte des protocoles Web, du traitement de données structurées et de la programmation Python.',
      'Premiers sites web responsives optimisés pour mobile et référencement naturel.',
    ],
  },
];

export const CV_EXPERIENCES: CvEntry[] = [
  {
    id: 'exp-portfolio',
    period: '2026',
    title: 'Concepteur & Développeur Web Indépendant (Projets Personnels)',
    organization: 'Réalisations Open Source & Personnelles',
    details: [
      'Développement d’applications interactives avec React 19, Tailwind CSS v4 et moteurs 3D Three.js.',
      'Conception d’un gestionnaire multimédia client-side (IndexedDB) et navigation par gestes tactiles.',
    ],
  },
  {
    id: 'exp-entraide',
    period: '2025 — 2026',
    title: 'Participation à des défis algorithmiques & entraide NSI',
    organization: 'Clubs informatiques & Concours lycéens',
    details: [
      'Résolution de problèmes de graphes, chiffrement et optimisation en temps limité.',
      'Partage de fiches méthodologiques et revue de code entre pairs.',
    ],
  },
];

export const CV_LANGUAGES_AND_STRENGTHS = {
  languages: [
    { label: 'Français', level: 'Langue maternelle' },
    { label: 'Anglais', level: 'Niveau B2 — Lecture courante de documentation technique' },
  ],
  strengths: [
    'Curiosité technique et autonomie d’apprentissage',
    'Souci du détail visuel et de l’ergonomie mobile',
    'Rigueur algorithmique et code structuré',
    'Esprit d’équipe et communication claire',
  ],
};
