export type ProjectCategory = 'Tous' | 'Web & React' | 'Python & Algo' | '3D & Graphisme';

export type DemoMediaKind = 'interactive' | 'image' | 'video' | 'embed';

export type InteractiveSandboxId = 'pathfinder' | 'orbital' | 'study-timer' | 'cipher';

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
  description: string;
  stack: string[];
  coverImage?: string;
  repoUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  demos: DemoMediaItem[];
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
