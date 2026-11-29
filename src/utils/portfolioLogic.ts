import type {
  ContactFormData,
  DemoMediaItem,
  DemoMediaKind,
  ProjectCategory,
  ProjectItem,
  ValidationErrors,
} from '../types/portfolio';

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
    const haystack = [
      project.title,
      project.category,
      project.summary,
      ...project.stack,
    ]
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
    project.id === projectId
      ? { ...project, demos: [...project.demos, newDemo] }
      : project,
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
          demos: project.demos.map((demo) =>
            demo.id === demoId ? { ...demo, ...patch } : demo,
          ),
        }
      : project,
  );
}

export function isSafeHttpOrDataUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (trimmed.startsWith('blob:') || trimmed.startsWith('data:image/') || trimmed.startsWith('data:video/')) {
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
