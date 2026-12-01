import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDemoToProject,
  buildSiteGeneralPayload,
  buildSiteProjectsPayload,
  detectSwipeDirection,
  filterProjects,
  formatEmbedUrl,
  isAuthorizedAdminEmail,
  mergeRemoteSiteContent,
  removeDemoFromProject,
  reorderDemos,
  sanitizeSiteContentForFirestore,
  validateContactForm,
  validateDemoInput,
} from './portfolioLogic';
import { DEFAULT_SITE_CONTENT } from '../data/portfolioData';
import type { DemoMediaItem, ProjectItem } from '../types/portfolio';

const sampleDemos: DemoMediaItem[] = [
  {
    id: 'd1',
    kind: 'interactive',
    title: 'Simulateur A*',
    caption: 'Grille temps réel',
    sandboxId: 'pathfinder',
    createdAt: '2026-10-01',
  },
  {
    id: 'd2',
    kind: 'image',
    title: 'Capture isométrique',
    caption: 'Vue d’ensemble',
    url: '/src/assets/images/sample.jpg',
    createdAt: '2026-10-02',
  },
];

const sampleProjects: ProjectItem[] = [
  {
    id: 'p1',
    title: 'AutoSort Python',
    category: 'Python & Automatisation',
    year: '2026',
    summary: 'Tri automatique de fichiers',
    framingLine: 'Contexte → Problème → Solution → Stack → Résultat',
    description: 'Description complète',
    stack: ['Python', 'pathlib'],
    demos: sampleDemos,
  },
  {
    id: 'p2',
    title: 'Vitrine Pro',
    category: 'Web & Vitrine',
    year: '2026',
    summary: 'Landing page services',
    framingLine: 'Contexte → Problème → Solution → Stack → Résultat',
    description: 'Application web moderne',
    stack: ['React', 'Tailwind CSS'],
    demos: [],
  },
];

test('isAuthorizedAdminEmail verifies exact admin email and emailVerified flag', () => {
  assert.equal(isAuthorizedAdminEmail('maxencecabellan@gmail.com', true, 'maxencecabellan@gmail.com'), true);
  assert.equal(isAuthorizedAdminEmail('MAXENCECABELLAN@gmail.com', true, 'maxencecabellan@gmail.com'), true);
  assert.equal(isAuthorizedAdminEmail('maxencecabellan@gmail.com', false, 'maxencecabellan@gmail.com'), false);
  assert.equal(isAuthorizedAdminEmail('visiteur@gmail.com', true, 'maxencecabellan@gmail.com'), false);
  assert.equal(isAuthorizedAdminEmail(null, true, 'maxencecabellan@gmail.com'), false);
});

test('mergeRemoteSiteContent merges partial Firestore payloads safely over defaults', () => {
  const merged = mergeRemoteSiteContent(
    DEFAULT_SITE_CONTENT,
    {
      hero: { headline: 'Nouveau titre Hero personnalisé' },
      site: { brandName: 'Maxence Studio' },
    },
    {
      projects: sampleProjects,
    },
  );
  assert.equal(merged.hero.headline, 'Nouveau titre Hero personnalisé');
  assert.equal(merged.hero.primaryCtaLabel, DEFAULT_SITE_CONTENT.hero.primaryCtaLabel);
  assert.equal(merged.site.brandName, 'Maxence Studio');
  assert.equal(merged.projects.length, 2);
  assert.equal(merged.services.packages.length, DEFAULT_SITE_CONTENT.services.packages.length);
});

test('buildSiteGeneralPayload and buildSiteProjectsPayload clamp oversized strings and arrays', () => {
  const oversized = structuredClone(DEFAULT_SITE_CONTENT);
  oversized.hero.headline = 'A'.repeat(600);
  const sanitized = sanitizeSiteContentForFirestore(oversized);
  assert.equal(sanitized.hero.headline.length, 300);

  const generalPayload = buildSiteGeneralPayload(oversized, 'uid-admin-123');
  assert.equal(generalPayload.updatedBy, 'uid-admin-123');
  assert.equal(generalPayload.hero.headline.length, 300);

  const projectsPayload = buildSiteProjectsPayload(oversized, 'uid-admin-123');
  assert.equal(projectsPayload.updatedBy, 'uid-admin-123');
  assert.equal(projectsPayload.projects.length, DEFAULT_SITE_CONTENT.projects.length);
});

test('filterProjects filters by category and search query', () => {
  assert.equal(filterProjects(sampleProjects, 'Tous').length, 2);
  assert.equal(filterProjects(sampleProjects, 'Web & Vitrine').length, 1);
  assert.equal(filterProjects(sampleProjects, 'Tous', 'python').length, 1);
  assert.equal(filterProjects(sampleProjects, 'Bots & Gaming').length, 0);
});

test('addDemoToProject and removeDemoFromProject mutate immutably', () => {
  const extra: DemoMediaItem = {
    id: 'd3',
    kind: 'video',
    title: 'Vidéo démo',
    caption: 'Parcours complet',
    url: 'https://example.com/demo.mp4',
    createdAt: '2026-11-01',
  };
  const added = addDemoToProject(sampleProjects, 'p2', extra);
  assert.equal(added[1].demos.length, 1);
  assert.equal(sampleProjects[1].demos.length, 0);

  const removed = removeDemoFromProject(added, 'p2', 'd3');
  assert.equal(removed[1].demos.length, 0);
});

test('reorderDemos moves items safely', () => {
  const reordered = reorderDemos(sampleDemos, 0, 1);
  assert.equal(reordered[0].id, 'd2');
  assert.equal(reordered[1].id, 'd1');
  assert.equal(reorderDemos(sampleDemos, -1, 1)[0].id, 'd1');
});

test('formatEmbedUrl transforms YouTube URLs and blocks unsafe schemes', () => {
  assert.equal(
    formatEmbedUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'),
    'https://www.youtube.com/embed/dQw4w9WgXcQ',
  );
  assert.equal(
    formatEmbedUrl('https://youtu.be/abc123'),
    'https://www.youtube.com/embed/abc123',
  );
  assert.equal(formatEmbedUrl('javascript:alert(1)'), '');
});

test('validateDemoInput validates title and source requirements', () => {
  assert.equal(
    validateDemoInput({ title: '', caption: '', kind: 'image', url: '' }).valid,
    false,
  );
  assert.equal(
    validateDemoInput({
      title: 'Capture UI',
      caption: 'Mode sombre',
      kind: 'image',
      url: 'javascript:bad()',
    }).valid,
    false,
  );
  assert.equal(
    validateDemoInput({
      title: 'Capture UI',
      caption: 'Mode sombre',
      kind: 'image',
      hasUploadedFile: true,
    }).valid,
    true,
  );
});

test('validateContactForm detects empty or invalid fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'M',
    email: 'not-an-email',
    subject: '',
    message: 'Court',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Camille Dupont',
    email: 'camille@entreprise.fr',
    subject: 'Stage découverte informatique',
    message: 'Bonjour Maxence, votre portfolio est très soigné. Seriez-vous disponible ?',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('detectSwipeDirection recognizes left, right, down, and ignores small jitter', () => {
  assert.equal(detectSwipeDirection(200, 100, 120, 105), 'left');
  assert.equal(detectSwipeDirection(100, 100, 185, 110), 'right');
  assert.equal(detectSwipeDirection(100, 100, 105, 190), 'down');
  assert.equal(detectSwipeDirection(100, 100, 115, 110), null);
});

test('DEFAULT_SITE_CONTENT stays within Firestore bounds and is dedicated to NBMP + CV', () => {
  assert.equal(DEFAULT_SITE_CONTENT.hero.roleBadge, 'Business Management Program — NEXUS');
  assert.equal(
    DEFAULT_SITE_CONTENT.hero.headline,
    'Construire le système business qui libère le temps.',
  );
  assert.ok(DEFAULT_SITE_CONTENT.about.description.includes('NBMP'));
  assert.ok(DEFAULT_SITE_CONTENT.about.description.includes('Polytechnique'));
  assert.ok(DEFAULT_SITE_CONTENT.about.skills.some((s) => s.highlights.includes('n8n')));
  assert.ok(DEFAULT_SITE_CONTENT.about.skills.some((s) => s.highlights.includes('Love2D')));

  const sanitized = sanitizeSiteContentForFirestore(DEFAULT_SITE_CONTENT);
  assert.deepEqual(sanitized, DEFAULT_SITE_CONTENT);
});
