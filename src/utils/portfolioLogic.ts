import type {
  ContactFormData,
  DemoMediaItem,
  DemoMediaKind,
  ProjectCategory,
  ProjectItem,
  SiteContent,
  ValidationErrors,
} from '../types/portfolio';

export function isAuthorizedAdminEmail(
  email: string | null | undefined,
  emailVerified: boolean | undefined,
  adminEmail: string,
): boolean {
  if (!email || !emailVerified) return false;
  return email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
}

function clip(value: unknown, maxLen: number, fallback = ''): string {
  const str = typeof value === 'string' ? value : fallback;
  return str.slice(0, maxLen);
}

export function sanitizeSiteContentForFirestore(content: SiteContent): SiteContent {
  return {
    site: {
      brandName: clip(content.site.brandName, 120),
      navLabels: {
        apropos: clip(content.site.navLabels.apropos, 60),
        services: clip(content.site.navLabels.services, 60),
        projets: clip(content.site.navLabels.projets, 60),
        temoignages: clip(content.site.navLabels.temoignages, 60),
        contact: clip(content.site.navLabels.contact, 60),
        contactCta: clip(content.site.navLabels.contactCta, 60),
      },
      marqueeItems: content.site.marqueeItems.slice(0, 24).map((item) => clip(item, 100)),
      footerBio: clip(content.site.footerBio, 400),
      footerLinks: {
        aproposLabel: clip(content.site.footerLinks.aproposLabel, 60),
        servicesLabel: clip(content.site.footerLinks.servicesLabel, 60),
        projetsLabel: clip(content.site.footerLinks.projetsLabel, 60),
        topLabel: clip(content.site.footerLinks.topLabel, 60),
      },
    },
    hero: {
      roleBadge: clip(content.hero.roleBadge, 200),
      eyebrow: clip(content.hero.eyebrow, 200),
      headline: clip(content.hero.headline, 300),
      subtitle: clip(content.hero.subtitle, 240),
      pitch: clip(content.hero.pitch, 600),
      primaryCtaLabel: clip(content.hero.primaryCtaLabel, 80),
      secondaryCtaLabel: clip(content.hero.secondaryCtaLabel, 80),
      canvasLabel: clip(content.hero.canvasLabel, 120),
      canvasHint: clip(content.hero.canvasHint, 120),
      proofStats: content.hero.proofStats.slice(0, 8).map((s) => ({
        value: clip(s.value, 60),
        label: clip(s.label, 240),
      })),
    },
    about: {
      eyebrow: clip(content.about.eyebrow, 160),
      title: clip(content.about.title, 260),
      description: clip(content.about.description, 1600),
      values: content.about.values.slice(0, 8).map((v) => ({
        title: clip(v.title, 120),
        description: clip(v.description, 400),
      })),
      profile: {
        fullName: clip(content.about.profile.fullName, 120),
        portraitImage: clip(content.about.profile.portraitImage, 350000),
        cardSubtitle: clip(content.about.profile.cardSubtitle, 180),
        cardTagline: clip(content.about.profile.cardTagline, 180),
        formationLabel: clip(content.about.profile.formationLabel, 80),
        formationValue: clip(content.about.profile.formationValue, 220),
        approachLabel: clip(content.about.profile.approachLabel, 80),
        approachValue: clip(content.about.profile.approachValue, 220),
        printCvLabel: clip(content.about.profile.printCvLabel, 80),
        downloadCvLabel: clip(content.about.profile.downloadCvLabel, 80),
      },
      skills: content.about.skills.slice(0, 12).map((sk) => ({
        id: clip(sk.id, 128),
        name: clip(sk.name, 140),
        domain: clip(sk.domain, 120),
        context: clip(sk.context, 400),
        highlights: sk.highlights.slice(0, 8).map((h) => clip(h, 80)),
      })),
      devTools: content.about.devTools.slice(0, 12).map((t) => ({
        id: clip(t.id, 128),
        name: clip(t.name, 140),
        role: clip(t.role, 120),
        reason: clip(t.reason, 400),
      })),
    },
    services: {
      eyebrow: clip(content.services.eyebrow, 160),
      title: clip(content.services.title, 260),
      subtitle: clip(content.services.subtitle, 500),
      packages: content.services.packages.slice(0, 8).map((pkg) => ({
        id: clip(pkg.id, 128),
        name: clip(pkg.name, 120),
        price: clip(pkg.price, 80),
        tagline: clip(pkg.tagline, 140),
        content: clip(pkg.content, 400),
        deliverables: pkg.deliverables.slice(0, 10).map((d) => clip(d, 200)),
        highlighted: Boolean(pkg.highlighted),
        ctaLabel: clip(pkg.ctaLabel, 80),
      })),
    },
    projectsSection: {
      eyebrow: clip(content.projectsSection.eyebrow, 160),
      title: clip(content.projectsSection.title, 260),
      subtitle: clip(content.projectsSection.subtitle, 500),
    },
    projects: content.projects.slice(0, 16).map((p) => ({
      id: clip(p.id, 128),
      title: clip(p.title, 200),
      category: p.category,
      year: clip(p.year, 20),
      summary: clip(p.summary, 500),
      framingLine: clip(p.framingLine, 700),
      description: clip(p.description, 2000),
      stack: p.stack.slice(0, 12).map((s) => clip(s, 80)),
      coverImage: p.coverImage ? clip(p.coverImage, 350000) : '',
      featured: Boolean(p.featured),
      demos: p.demos.slice(0, 12).map((d) => ({
        id: clip(d.id, 128),
        kind: d.kind,
        title: clip(d.title, 180),
        caption: clip(d.caption, 400),
        ...(d.url ? { url: clip(d.url, 350000) } : {}),
        ...(d.indexedDbKey ? { indexedDbKey: clip(d.indexedDbKey, 128) } : {}),
        ...(d.sandboxId ? { sandboxId: d.sandboxId } : {}),
        createdAt: clip(d.createdAt, 40),
      })),
    })),
    testimonialsSection: {
      eyebrow: clip(content.testimonialsSection.eyebrow, 160),
      title: clip(content.testimonialsSection.title, 260),
      subtitle: clip(content.testimonialsSection.subtitle, 500),
      transitionLabel: clip(content.testimonialsSection.transitionLabel, 100),
    },
    testimonials: content.testimonials.slice(0, 12).map((t) => ({
      id: clip(t.id, 128),
      author: clip(t.author, 120),
      role: clip(t.role, 140),
      context: clip(t.context, 160),
      before: clip(t.before, 500),
      after: clip(t.after, 500),
      timeSaved: clip(t.timeSaved, 80),
    })),
    contactSection: {
      eyebrow: clip(content.contactSection.eyebrow, 160),
      title: clip(content.contactSection.title, 260),
      subtitle: clip(content.contactSection.subtitle, 500),
      nameLabel: clip(content.contactSection.nameLabel, 120),
      namePlaceholder: clip(content.contactSection.namePlaceholder, 160),
      emailInputLabel: clip(content.contactSection.emailInputLabel, 120),
      emailPlaceholder: clip(content.contactSection.emailPlaceholder, 160),
      subjectLabel: clip(content.contactSection.subjectLabel, 120),
      subjectPlaceholder: clip(content.contactSection.subjectPlaceholder, 200),
      messageLabel: clip(content.contactSection.messageLabel, 160),
      messagePlaceholder: clip(content.contactSection.messagePlaceholder, 240),
      submitLabel: clip(content.contactSection.submitLabel, 80),
      directMailLabel: clip(content.contactSection.directMailLabel, 100),
    },
    contactInfo: {
      email: clip(content.contactInfo.email, 160),
      emailLabel: clip(content.contactInfo.emailLabel, 100),
      discordHandle: clip(content.contactInfo.discordHandle, 100),
      discordUrl: clip(content.contactInfo.discordUrl, 400),
      discordLabel: clip(content.contactInfo.discordLabel, 100),
      locationText: clip(content.contactInfo.locationText, 160),
      locationLabel: clip(content.contactInfo.locationLabel, 100),
      platformsLabel: clip(content.contactInfo.platformsLabel, 120),
      githubUrl: clip(content.contactInfo.githubUrl, 400),
      githubLabel: clip(content.contactInfo.githubLabel, 60),
      linkedinUrl: clip(content.contactInfo.linkedinUrl, 400),
      linkedinLabel: clip(content.contactInfo.linkedinLabel, 60),
      maltUrl: clip(content.contactInfo.maltUrl, 400),
      maltLabel: clip(content.contactInfo.maltLabel, 60),
    },
    cvEducation: content.cvEducation.slice(0, 10),
    cvExperiences: content.cvExperiences.slice(0, 12),
  };
}

export function buildSiteGeneralPayload(content: SiteContent, uid: string) {
  const safe = sanitizeSiteContentForFirestore(content);
  return {
    site: safe.site,
    hero: safe.hero,
    about: safe.about,
    services: safe.services,
    testimonialsSection: safe.testimonialsSection,
    testimonials: safe.testimonials,
    contactSection: safe.contactSection,
    contactInfo: safe.contactInfo,
    cvEducation: safe.cvEducation,
    cvExperiences: safe.cvExperiences,
    updatedBy: uid,
  };
}

export function buildSiteProjectsPayload(content: SiteContent, uid: string) {
  const safe = sanitizeSiteContentForFirestore(content);
  return {
    projectsSection: safe.projectsSection,
    projects: safe.projects,
    updatedBy: uid,
  };
}

export function mergeRemoteSiteContent(
  defaults: SiteContent,
  generalData?: Record<string, unknown> | null,
  projectsData?: Record<string, unknown> | null,
): SiteContent {
  const g = generalData || {};
  const p = projectsData || {};
  const gSite = (g.site as Partial<SiteContent['site']>) || {};
  const gHero = (g.hero as Partial<SiteContent['hero']>) || {};
  const gAbout = (g.about as Partial<SiteContent['about']>) || {};
  const gServices = (g.services as Partial<SiteContent['services']>) || {};
  const gTestimonialsSection =
    (g.testimonialsSection as Partial<SiteContent['testimonialsSection']>) || {};
  const gContactSection = (g.contactSection as Partial<SiteContent['contactSection']>) || {};
  const gContactInfo = (g.contactInfo as Partial<SiteContent['contactInfo']>) || {};
  const pSection = (p.projectsSection as Partial<SiteContent['projectsSection']>) || {};

  return {
    site: {
      brandName: gSite.brandName ?? defaults.site.brandName,
      navLabels: { ...defaults.site.navLabels, ...(gSite.navLabels || {}) },
      marqueeItems: Array.isArray(gSite.marqueeItems)
        ? gSite.marqueeItems
        : defaults.site.marqueeItems,
      footerBio: gSite.footerBio ?? defaults.site.footerBio,
      footerLinks: { ...defaults.site.footerLinks, ...(gSite.footerLinks || {}) },
    },
    hero: {
      ...defaults.hero,
      ...gHero,
      proofStats: Array.isArray(gHero.proofStats)
        ? gHero.proofStats
        : defaults.hero.proofStats,
    },
    about: {
      ...defaults.about,
      ...gAbout,
      values: Array.isArray(gAbout.values) ? gAbout.values : defaults.about.values,
      profile: { ...defaults.about.profile, ...(gAbout.profile || {}) },
      skills: Array.isArray(gAbout.skills) ? gAbout.skills : defaults.about.skills,
      devTools: Array.isArray(gAbout.devTools) ? gAbout.devTools : defaults.about.devTools,
    },
    services: {
      ...defaults.services,
      ...gServices,
      packages: Array.isArray(gServices.packages)
        ? gServices.packages
        : defaults.services.packages,
    },
    projectsSection: {
      ...defaults.projectsSection,
      ...pSection,
    },
    projects: Array.isArray(p.projects) ? (p.projects as ProjectItem[]) : defaults.projects,
    testimonialsSection: {
      ...defaults.testimonialsSection,
      ...gTestimonialsSection,
    },
    testimonials: Array.isArray(g.testimonials)
      ? (g.testimonials as SiteContent['testimonials'])
      : defaults.testimonials,
    contactSection: {
      ...defaults.contactSection,
      ...gContactSection,
    },
    contactInfo: {
      ...defaults.contactInfo,
      ...gContactInfo,
    },
    cvEducation: Array.isArray(g.cvEducation)
      ? (g.cvEducation as SiteContent['cvEducation'])
      : defaults.cvEducation,
    cvExperiences: Array.isArray(g.cvExperiences)
      ? (g.cvExperiences as SiteContent['cvExperiences'])
      : defaults.cvExperiences,
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
  searchQuery = '',
): ProjectItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return projects.filter((project) => {
    const matchesCategory = category === 'Tous' || project.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [project.title, project.category, project.summary, ...project.stack]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function reorderDemos(
  demos: DemoMediaItem[],
  fromIndex: number,
  toIndex: number,
): DemoMediaItem[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= demos.length ||
    toIndex >= demos.length
  ) {
    return demos;
  }
  const copy = [...demos];
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}

export function addDemoToProject(
  projects: ProjectItem[],
  projectId: string,
  newDemo: DemoMediaItem,
): ProjectItem[] {
  return projects.map((project) =>
    project.id === projectId ? { ...project, demos: [...project.demos, newDemo] } : project,
  );
}

export function removeDemoFromProject(
  projects: ProjectItem[],
  projectId: string,
  demoId: string,
): ProjectItem[] {
  return projects.map((project) =>
    project.id === projectId
      ? {
          ...project,
          demos: project.demos.filter((demo) => demo.id !== demoId),
        }
      : project,
  );
}

export function updateDemoInProject(
  projects: ProjectItem[],
  projectId: string,
  demoId: string,
  patch: Partial<Pick<DemoMediaItem, 'title' | 'caption' | 'url'>>,
): ProjectItem[] {
  return projects.map((project) =>
    project.id === projectId
      ? {
          ...project,
          demos: project.demos.map((demo) => (demo.id === demoId ? { ...demo, ...patch } : demo)),
        }
      : project,
  );
}

export function isSafeHttpOrDataUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('data:video/')
  ) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatEmbedUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!isSafeHttpOrDataUrl(trimmed)) return '';
  try {
    const parsed = new URL(trimmed);
    if (
      (parsed.hostname === 'www.youtube.com' || parsed.hostname === 'youtube.com') &&
      parsed.pathname === '/watch'
    ) {
      const videoId = parsed.searchParams.get('v');
      if (videoId) {
        return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
      }
    }
    if (parsed.hostname === 'youtu.be') {
      const videoId = parsed.pathname.slice(1);
      if (videoId) {
        return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
      }
    }
    return trimmed;
  } catch {
    return trimmed;
  }
}

export interface DemoDraftInput {
  title: string;
  caption: string;
  kind: DemoMediaKind;
  url?: string;
  hasUploadedFile?: boolean;
}

export function validateDemoInput(input: DemoDraftInput): {
  valid: boolean;
  error?: string;
} {
  if (!input.title.trim() || input.title.trim().length < 2) {
    return {
      valid: false,
      error: 'Veuillez saisir un titre de démonstration (au moins 2 caractères).',
    };
  }
  if (input.kind !== 'interactive') {
    const hasUrl = Boolean(input.url && input.url.trim().length > 0);
    if (!hasUrl && !input.hasUploadedFile) {
      return {
        valid: false,
        error: 'Ajoutez un fichier multimédia ou une URL valide (https://...).',
      };
    }
    if (hasUrl && !isSafeHttpOrDataUrl(input.url!)) {
      return {
        valid: false,
        error: 'L’URL fournie doit utiliser un protocole valide (https:// ou http://).',
      };
    }
  }
  return { valid: true };
}

export function validateContactForm(data: ContactFormData): {
  valid: boolean;
  errors: ValidationErrors;
} {
  const errors: ValidationErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Veuillez indiquer votre nom (minimum 2 caractères).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
    errors.email = 'Veuillez saisir une adresse e-mail valide.';
  }
  if (!data.subject.trim() || data.subject.trim().length < 3) {
    errors.subject = 'Indiquez un objet pour votre message.';
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = 'Votre message doit contenir au moins 10 caractères.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type SwipeDirection = 'left' | 'right' | 'up' | 'down' | null;

export function detectSwipeDirection(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  threshold = 42,
): SwipeDirection {
  const dx = endX - startX;
  const dy = endY - startY;
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);

  if (absX < threshold && absY < threshold) {
    return null;
  }

  if (absX > absY * 1.15) {
    return dx < 0 ? 'left' : 'right';
  }
  if (absY > absX * 1.15) {
    return dy < 0 ? 'up' : 'down';
  }
  return null;
}
