import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pencil, Play } from 'lucide-react';
import type { ProjectCategory, ProjectItem, SiteContent } from '../types/portfolio';
import { detectSwipeDirection, filterProjects } from '../utils/portfolioLogic';
import { TiltCard } from './TiltCard';

interface ProjectsSectionProps {
  projectsSection: SiteContent['projectsSection'];
  projects: ProjectItem[];
  isAdmin: boolean;
  onSelectProject: (project: ProjectItem) => void;
  onOpenAdminProject: (projectId?: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Tous',
  'Python & Automatisation',
  'Bots & Gaming',
  'Web & Vitrine',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projectsSection,
  projects,
  isAdmin,
  onSelectProject,
  onOpenAdminProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tous');
  const [mobileIndex, setMobileIndex] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const filtered = filterProjects(projects, activeCategory);
  const clampedMobileIdx = Math.min(mobileIndex, Math.max(0, filtered.length - 1));

  const handleCategoryChange = (cat: ProjectCategory) => {
    setActiveCategory(cat);
    setMobileIndex(0);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    swipeStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!swipeStart.current || filtered.length <= 1) return;
    const t = e.changedTouches[0];
    const dir = detectSwipeDirection(
      swipeStart.current.x,
      swipeStart.current.y,
      t.clientX,
      t.clientY,
      40,
    );
    swipeStart.current = null;
    if (dir === 'left') {
      setMobileIndex((i) => Math.min(filtered.length - 1, i + 1));
    } else if (dir === 'right') {
      setMobileIndex((i) => Math.max(0, i - 1));
    }
  };

  return (
    <section
      id="projets"
      className="py-16 md:py-24 border-b border-slate-200 dark:border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-2">
              {projectsSection.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 text-balance">
              {projectsSection.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-zinc-400 max-w-2xl">
              {projectsSection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filtrer les projets par domaine"
              className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl overflow-x-auto max-w-full"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => onOpenAdminProject()}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-slate-900 dark:bg-zinc-100 dark:text-zinc-950 hover:bg-slate-800 dark:hover:bg-white rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Gérer projets (Admin)</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Touch-Swipeable Deck (< md) */}
        <div
          className="md:hidden space-y-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {filtered.length > 0 && (
            <>
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-300 ease-out"
                  style={{ transform: `translate3d(-${clampedMobileIdx * 100}%, 0, 0)` }}
                >
                  {filtered.map((project) => (
                    <div key={project.id} className="w-full shrink-0">
                      <ProjectCard
                        project={project}
                        isAdmin={isAdmin}
                        onSelect={() => onSelectProject(project)}
                        onManage={() => onOpenAdminProject(project.id)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {filtered.length > 1 && (
                <div className="flex items-center justify-between px-1">
                  <button
                    type="button"
                    disabled={clampedMobileIdx === 0}
                    onClick={() => setMobileIndex((i) => Math.max(0, i - 1))}
                    aria-label="Projet précédent"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 disabled:opacity-40 text-slate-700 dark:text-zinc-200"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                    Glissez gauche / droite · {clampedMobileIdx + 1} / {filtered.length}
                  </span>

                  <button
                    type="button"
                    disabled={clampedMobileIdx === filtered.length - 1}
                    onClick={() => setMobileIndex((i) => Math.min(filtered.length - 1, i + 1))}
                    aria-label="Projet suivant"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 disabled:opacity-40 text-slate-700 dark:text-zinc-200"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Desktop & Tablet 3-Column Bento Grid (>= md) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard maxTilt={4} className="h-full">
                <ProjectCard
                  project={project}
                  isAdmin={isAdmin}
                  onSelect={() => onSelectProject(project)}
                  onManage={() => onOpenAdminProject(project.id)}
                />
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: ProjectItem;
  isAdmin: boolean;
  onSelect: () => void;
  onManage: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isAdmin,
  onSelect,
  onManage,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="h-full flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 transition-shadow duration-200 hover:shadow-lg dark:hover:shadow-black/30">
      {/* Media Preview Area */}
      <div className="relative aspect-[16/10] bg-slate-100 dark:bg-zinc-950 overflow-hidden border-b border-slate-200 dark:border-zinc-800">
        {project.coverImage && !imgError ? (
          <img
            src={project.coverImage}
            alt={`Aperçu du projet ${project.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white">
            <svg viewBox="0 0 240 120" className="w-48 h-24 opacity-80" aria-hidden="true">
              <rect
                x="12"
                y="14"
                width="216"
                height="92"
                rx="8"
                fill="none"
                stroke="rgba(148,163,184,0.35)"
                strokeWidth="1.5"
              />
              <path
                d="M36 60 L72 34 L112 78 L152 44 L204 60"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="72" cy="34" r="4" fill="#93c5fd" />
              <circle cx="112" cy="78" r="4" fill="#93c5fd" />
              <circle cx="152" cy="44" r="4" fill="#93c5fd" />
            </svg>
            <span className="mt-2 font-mono text-xs text-blue-200 tracking-wide">
              {project.stack.slice(0, 3).join(' · ')}
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            {project.category} · {project.year} ·{' '}
            <span className="tabular-nums">
              {project.demos.length} démo{project.demos.length > 1 ? 's' : ''}
            </span>
          </p>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-50 mt-1.5">
            {project.title}
          </h3>
          <p className="mt-2 text-xs sm:text-sm font-medium text-blue-700 dark:text-blue-300 leading-relaxed">
            {project.summary}
          </p>
          <p className="mt-2 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
            {project.framingLine}
          </p>
          <p className="mt-3 text-xs font-mono text-slate-500 dark:text-zinc-400">
            {project.stack.join(' / ')}
          </p>
        </div>

        {/* Card Actions */}
        <div className="pt-4 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onSelect}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Voir les démos ({project.demos.length})</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={onManage}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[42px] text-xs font-medium text-slate-600 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-zinc-700 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Modifier</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
