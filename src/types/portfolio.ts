export type ProjectCategory =
  | 'Tous'
  | 'Python & Automatisation'
  | 'Bots & Gaming'
  | 'Web & Vitrine';

export type DemoMediaKind = 'interactive' | 'image' | 'video' | 'embed';

export type InteractiveSandboxId =
  | 'autosort'
  | 'discord-bot'
  | 'vitrine-calc'
  | 'pathfinder'
  | 'orbital'
  | 'study-timer'
  | 'cipher';

export interface DemoMediaItem {
  id: string;
  kind: DemoMediaKind;
  title: string;
  caption: string;
  url?: string;
  indexedDbKey?: string;
  sandboxId?: InteractiveSandboxId;
  createdAt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'Tous'>;
  year: string;
  summary: string;
  framingLine: string;
  description: string;
  stack: string[];
  coverImage?: string;
  featured?: boolean;
  demos: DemoMediaItem[];
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  tagline: string;
  content: string;
  deliverables: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  context: string;
  before: string;
  after: string;
  timeSaved: string;
}

export interface SkillItem {
  id: string;
  name: string;
  domain: string;
  context: string;
  highlights: string[];
}

export interface DevToolItem {
  id: string;
  name: string;
  role: string;
  reason: string;
}

export interface CvEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  details: string[];
}

export interface ProofStat {
  value: string;
  label: string;
}

export interface AboutValueItem {
  title: string;
  description: string;
}

export interface SiteContent {
  site: {
    brandName: string;
    navLabels: {
      apropos: string;
      services: string;
      projets: string;
      temoignages: string;
      contact: string;
      contactCta: string;
    };
    marqueeItems: string[];
    footerBio: string;
    footerLinks: {
      aproposLabel: string;
      servicesLabel: string;
      projetsLabel: string;
      topLabel: string;
    };
  };
  hero: {
    roleBadge: string;
    eyebrow: string;
    headline: string;
    subtitle: string;
    pitch: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    canvasLabel: string;
    canvasHint: string;
    proofStats: ProofStat[];
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    values: AboutValueItem[];
    profile: {
      fullName: string;
      portraitImage: string;
      cardSubtitle: string;
      cardTagline: string;
      formationLabel: string;
      formationValue: string;
      approachLabel: string;
      approachValue: string;
      printCvLabel: string;
      downloadCvLabel: string;
    };
    skills: SkillItem[];
    devTools: DevToolItem[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    packages: ServicePackage[];
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  projects: ProjectItem[];
  testimonialsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    transitionLabel: string;
  };
  testimonials: TestimonialItem[];
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailInputLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    directMailLabel: string;
  };
  contactInfo: {
    email: string;
    emailLabel: string;
    discordHandle: string;
    discordUrl: string;
    discordLabel: string;
    locationText: string;
    locationLabel: string;
    platformsLabel: string;
    githubUrl: string;
    githubLabel: string;
    linkedinUrl: string;
    linkedinLabel: string;
    maltUrl: string;
    maltLabel: string;
  };
  cvEducation: CvEntry[];
  cvExperiences: CvEntry[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
