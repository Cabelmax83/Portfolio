import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDemoToProject,
  detectSwipeDirection,
  filterProjects,
  formatEmbedUrl,
  removeDemoFromProject,
  reorderDemos,
  validateContactForm,
  validateDemoInput,
} from './portfolioLogic';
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
    title: 'Pathfinder A*',
    category: 'Python & Algo',
    year: '2026',
    summary: 'Visualiseur de graphes',
    description: 'Description complète',
    stack: ['Python', 'TypeScript', 'Canvas'],
    demos: sampleDemos,
  },
  {
    id: 'p2',
    title: 'NSI Flow',
    category: 'Web & React',
    year: '2026',
    summary: 'Planner de révisions',
    description: 'Application web moderne',
    stack: ['React', 'Tailwind CSS'],
    demos: [],
  },
];

test('filterProjects filters by category and search query', () => {
  assert.equal(filterProjects(sampleProjects, 'Tous').length, 2);
  assert.equal(filterProjects(sampleProjects, 'Web & React').length, 1);
  assert.equal(filterProjects(sampleProjects, 'Tous', 'python').length, 1);
  assert.equal(filterProjects(sampleProjects, '3D & Graphisme').length, 0);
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
