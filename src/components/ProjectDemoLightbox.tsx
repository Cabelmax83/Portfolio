import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FolderPlus, X } from 'lucide-react';
import type { DemoMediaItem, ProjectItem } from '../types/portfolio';
import { detectSwipeDirection, formatEmbedUrl } from '../utils/portfolioLogic';
import { loadMediaBlobUrl } from '../utils/mediaStorage';
import { InteractiveDemoSandbox } from './InteractiveDemoSandbox';

interface ProjectDemoLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenManagerForProject: (projectId: string) => void;
}

export const ProjectDemoLightbox: React.FC<ProjectDemoLightboxProps> = ({
  project,
  onClose,
  onOpenManagerForProject,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [blobUrls, setBlobUrls] = useState<Record<string, string>>({});
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setSlideIndex(0);
  }, [project?.id]);

  // Hydrate any locally uploaded IndexedDB media blobs
  useEffect(() => {
    if (!project) return;
    let active = true;
    const createdUrls: string[] = [];

    async function hydrate() {
      const nextMap: Record<string, string> = {};
      for (const demo of project!.demos) {
        if (demo.indexedDbKey) {
          const url = await loadMediaBlobUrl(demo.indexedDbKey);
          if (url) {
            createdUrls.push(url);
            nextMap[demo.id] = url;
          }
        }
      }
      if (active) setBlobUrls(nextMap);
    }

    hydrate();
    return () => {
      active = false;
      createdUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && project.demos.length > 1) {
        setSlideIndex((i) => (i + 1) % project.demos.length);
      }
      if (e.key === 'ArrowLeft' && project.demos.length > 1) {
        setSlideIndex((i) => (i - 1 + project.demos.length) % project.demos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const demos = project.demos;
  const safeIndex = Math.min(slideIndex, Math.max(0, demos.length - 1));
  const currentDemo: DemoMediaItem | undefined = demos[safeIndex];

  const goPrev = () => {
    if (demos.length <= 1) return;
    setSlideIndex((i) => (i - 1 + demos.length) % demos.length);
  };

  const goNext = () => {
    if (demos.length <= 1) return;
    setSlideIndex((i) => (i + 1) % demos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dir = detectSwipeDirection(
      touchStart.current.x,
      touchStart.current.y,
      t.clientX,
      t.clientY,
      48,
    );
    touchStart.current = null;
    if (dir === 'left') goNext();
    else if (dir === 'right') goPrev();
    else if (dir === 'down') onClose();
  };

  const resolvedMediaSrc = currentDemo
    ? blobUrls[currentDemo.id] || currentDemo.url || ''
    : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col"
      >
        {/* Mobile Swipe-Down Drag Handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1" aria-hidden="true">
          <div className="w-10 h-1.5 rounded-full bg-slate-300 dark:bg-zinc-700" />
        </div>

        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-zinc-800 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              {project.category} · {project.year} · {demos.length}{' '}
              {demos.length > 1 ? 'démonstrations' : 'démonstration'}
            </p>
            <h2
              id="lightbox-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 mt-0.5 truncate"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenManagerForProject(project.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <FolderPlus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Gérer les démos</span>
              <span className="sm:hidden">Gérer</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre de démonstration"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Demo Stage */}
        <div className="p-5 sm:p-6 space-y-5">
          {currentDemo ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-base text-slate-900 dark:text-zinc-100">
                    {currentDemo.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                    {currentDemo.caption}
                  </p>
                </div>

                {demos.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Démonstration précédente"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono tabular-nums px-1.5 text-slate-600 dark:text-zinc-300">
                      {safeIndex + 1}/{demos.length}
                    </span>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Démonstration suivante"
                      className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-700 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {currentDemo.kind === 'interactive' && currentDemo.sandboxId && (
                <InteractiveDemoSandbox sandboxId={currentDemo.sandboxId} />
              )}

              {currentDemo.kind === 'image' && resolvedMediaSrc && (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900">
                  <img
                    src={resolvedMediaSrc}
                    alt={currentDemo.title}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[440px] object-contain mx-auto"
                  />
                </div>
              )}

              {currentDemo.kind === 'video' && resolvedMediaSrc && (
                <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-black">
                  <video
                    src={resolvedMediaSrc}
                    controls
                    playsInline
                    className="w-full max-h-[440px] mx-auto"
                  />
                </div>
              )}

              {currentDemo.kind === 'embed' && currentDemo.url && (
                <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-slate-100 dark:bg-zinc-900">
                  <iframe
                    src={formatEmbedUrl(currentDemo.url)}
                    title={currentDemo.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}

              {demos.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {demos.map((demo, idx) => (
                    <button
                      key={demo.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      className={`px-3 py-2 min-h-[38px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        idx === safeIndex
                          ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-zinc-950 dark:border-white'
                          : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-300 border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700'
                      }`}
                    >
                      {idx + 1}. {demo.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="py-12 px-6 text-center rounded-xl border border-dashed border-slate-300 dark:border-zinc-700">
              <p className="text-sm font-medium text-slate-800 dark:text-zinc-200">
                Aucune démonstration multimédia n’est encore ajoutée pour ce projet.
              </p>
              <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 mb-4">
                Ajoutez une capture d’écran, une vidéo MP4/WebM ou un lien de démonstration en ligne.
              </p>
              <button
                type="button"
                onClick={() => onOpenManagerForProject(project.id)}
                className="px-4 py-2 min-h-[40px] text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
              >
                Ajouter une démonstration
              </button>
            </div>
          )}

          {/* Project Narrative & Technical Stack */}
          <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 space-y-2">
            <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
              {project.description}
            </p>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Technologies : {project.stack.join(' · ')}
            </p>
            <p className="sm:hidden text-[11px] text-slate-400 dark:text-zinc-500 pt-1">
              Astuce tactile : glissez horizontalement pour changer de démo, ou vers le bas pour fermer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
