import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Film,
  Image as ImageIcon,
  Link2,
  Plus,
  Terminal,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  DemoMediaItem,
  DemoMediaKind,
  InteractiveSandboxId,
  ProjectCategory,
  ProjectItem,
  SiteContent,
} from '../../types/portfolio';
import {
  addDemoToProject,
  removeDemoFromProject,
  reorderDemos,
  updateDemoInProject,
  validateDemoInput,
} from '../../utils/portfolioLogic';
import { compressImageToDataUrl } from '../../utils/siteContentService';
import {
  AdminImageEditor,
  AdminInput,
  AdminSectionCard,
  AdminTextarea,
} from './AdminFieldPrimitives';

interface AdminProjectsTabProps {
  draft: SiteContent;
  initialProjectId?: string;
  onChange: (next: SiteContent) => void;
}

const SANDBOX_OPTIONS: { id: InteractiveSandboxId; label: string }[] = [
  { id: 'autosort', label: 'Pipeline IA NBMP (n8n + Python)' },
  { id: 'discord-bot', label: 'Bot IA Discord / Telegram NBMP' },
  { id: 'vitrine-calc', label: 'Calculateur NBMP temps libéré' },
  { id: 'pathfinder', label: 'Visualiseur A* / Dijkstra' },
  { id: 'orbital', label: 'Simulation orbitale' },
  { id: 'study-timer', label: 'Minuteur Deep Work' },
  { id: 'cipher', label: 'Chiffrement César / XOR' },
];

export const AdminProjectsTab: React.FC<AdminProjectsTabProps> = ({
  draft,
  initialProjectId,
  onChange,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialProjectId || draft.projects[0]?.id || '',
  );
  const [demoKind, setDemoKind] = useState<DemoMediaKind>('image');
  const [demoTitle, setDemoTitle] = useState('');
  const [demoCaption, setDemoCaption] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [demoSandboxId, setDemoSandboxId] = useState<InteractiveSandboxId>('autosort');
  const [demoError, setDemoError] = useState('');
  const [demoCompressing, setDemoCompressing] = useState(false);

  useEffect(() => {
    if (initialProjectId && draft.projects.some((p) => p.id === initialProjectId)) {
      setSelectedId(initialProjectId);
    } else if (draft.projects.length > 0 && !draft.projects.some((p) => p.id === selectedId)) {
      setSelectedId(draft.projects[0].id);
    }
  }, [initialProjectId, draft.projects, selectedId]);

  const activeProject = draft.projects.find((p) => p.id === selectedId) || draft.projects[0];

  const updateSectionHeader = (patch: Partial<SiteContent['projectsSection']>) => {
    onChange({
      ...draft,
      projectsSection: { ...draft.projectsSection, ...patch },
    });
  };

  const updateProject = (projectId: string, patch: Partial<ProjectItem>) => {
    onChange({
      ...draft,
      projects: draft.projects.map((p) => (p.id === projectId ? { ...p, ...patch } : p)),
    });
  };

  const handleAddProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'Nouveau travail NBMP',
      category: 'Python & Automatisation',
      year: String(new Date().getFullYear()),
      summary: 'Phase NBMP → Problème terrain → Workflow n8n/Python → Résultat & productisation.',
      framingLine:
        'Contexte : ... → Problème : ... → Solution : ... → Stack : n8n, Python → Résultat : ...',
      description: 'Description détaillée de la mission NBMP et de son potentiel retainer.',
      stack: ['n8n', 'Python', 'OpenAI API'],
      coverImage: '',
      featured: true,
      demos: [],
    };
    onChange({ ...draft, projects: [...draft.projects, newProj] });
    setSelectedId(newProj.id);
  };

  const handleDeleteProject = (projectId: string) => {
    const nextProjects = draft.projects.filter((p) => p.id !== projectId);
    onChange({ ...draft, projects: nextProjects });
    if (nextProjects[0]) setSelectedId(nextProjects[0].id);
  };

  const handleMoveProject = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= draft.projects.length) return;
    const copy = [...draft.projects];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onChange({ ...draft, projects: copy });
  };

  const handleDemoImageUpload = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setDemoError('Sélectionnez une image (JPG, PNG, WebP) ou indiquez une URL.');
      return;
    }
    setDemoError('');
    setDemoCompressing(true);
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setDemoUrl(dataUrl);
      if (!demoTitle.trim()) {
        setDemoTitle(file.name.replace(/\.[^/.]+$/, ''));
      }
    } catch (error) {
      setDemoError(error instanceof Error ? error.message : 'Erreur lors de la compression.');
    } finally {
      setDemoCompressing(false);
    }
  };

  const handleAddDemo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return;
    setDemoError('');

    const check = validateDemoInput({
      title: demoTitle,
      caption: demoCaption,
      kind: demoKind,
      url: demoUrl,
      hasUploadedFile: false,
    });
    if (!check.valid) {
      setDemoError(check.error || 'Champs de démonstration invalides.');
      return;
    }

    const newDemo: DemoMediaItem = {
      id: `demo-${Date.now()}`,
      kind: demoKind,
      title: demoTitle.trim(),
      caption: demoCaption.trim() || 'Démonstration ajoutée depuis le Studio Admin.',
      ...(demoKind === 'interactive'
        ? { sandboxId: demoSandboxId }
        : { url: demoUrl.trim() }),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onChange({
      ...draft,
      projects: addDemoToProject(draft.projects, activeProject.id, newDemo),
    });
    setDemoTitle('');
    setDemoCaption('');
    setDemoUrl('');
  };

  const activeIdx = draft.projects.findIndex((p) => p.id === activeProject?.id);

  return (
    <div className="space-y-6">
      <AdminSectionCard title="En-tête de la section Projets">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AdminInput
            label="Surtitre (eyebrow)"
            value={draft.projectsSection.eyebrow}
            onChange={(v) => updateSectionHeader({ eyebrow: v })}
          />
          <AdminInput
            label="Titre principal"
            value={draft.projectsSection.title}
            onChange={(v) => updateSectionHeader({ title: v })}
          />
        </div>
        <AdminTextarea
          label="Sous-titre descriptif"
          value={draft.projectsSection.subtitle}
          onChange={(v) => updateSectionHeader({ subtitle: v })}
          rows={2}
        />
      </AdminSectionCard>

      <AdminSectionCard
        title="Gestion des projets"
        subtitle="Sélectionnez un projet pour modifier ses textes, son image de couverture et ses démonstrations."
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
            <select
              aria-label="Sélectionner un projet à modifier"
              value={activeProject?.id || ''}
              onChange={(e) => setSelectedId(e.target.value)}
              className="flex-1 min-w-[220px] px-3 py-2 min-h-[40px] text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
            >
              {draft.projects.map((p, i) => (
                <option key={p.id} value={p.id}>
                  {i + 1}. {p.title} ({p.demos.length} démos)
                </option>
              ))}
            </select>

            {activeProject && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={() => handleMoveProject(activeIdx, -1)}
                  aria-label="Monter le projet"
                  className="p-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={activeIdx === draft.projects.length - 1}
                  onClick={() => handleMoveProject(activeIdx, 1)}
                  aria-label="Descendre le projet"
                  className="p-2 rounded-lg border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={draft.projects.length <= 1}
                  onClick={() => handleDeleteProject(activeProject.id)}
                  aria-label="Supprimer ce projet"
                  className="p-2 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 bg-white dark:bg-zinc-950 disabled:opacity-35 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ajouter un projet</span>
          </button>
        </div>

        {activeProject && (
          <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <AdminInput
                  label="Titre du projet"
                  value={activeProject.title}
                  onChange={(v) => updateProject(activeProject.id, { title: v })}
                />
              </div>
              <label className="block space-y-1">
                <span className="block text-xs font-medium text-slate-700 dark:text-zinc-300">
                  Catégorie
                </span>
                <select
                  value={activeProject.category}
                  onChange={(e) =>
                    updateProject(activeProject.id, {
                      category: e.target.value as Exclude<ProjectCategory, 'Tous'>,
                    })
                  }
                  className="w-full px-3 py-2 min-h-[40px] text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
                >
                  <option value="Python & Automatisation">Python & Automatisation</option>
                  <option value="Bots & Gaming">Bots & Gaming</option>
                  <option value="Web & Vitrine">Web & Vitrine</option>
                </select>
              </label>
              <AdminInput
                label="Année"
                value={activeProject.year}
                onChange={(v) => updateProject(activeProject.id, { year: v })}
              />
            </div>

            <AdminImageEditor
              label="Image de couverture du projet"
              value={activeProject.coverImage || ''}
              onChange={(v) => updateProject(activeProject.id, { coverImage: v })}
            />

            <AdminInput
              label="Accroche de transformation (résumé court)"
              value={activeProject.summary}
              onChange={(v) => updateProject(activeProject.id, { summary: v })}
            />

            <AdminTextarea
              label="Ligne de cadrage (contexte → problème → solution → stack → résultat)"
              value={activeProject.framingLine}
              onChange={(v) => updateProject(activeProject.id, { framingLine: v })}
              rows={2}
            />

            <AdminTextarea
              label="Description détaillée (modale de démo)"
              value={activeProject.description}
              onChange={(v) => updateProject(activeProject.id, { description: v })}
              rows={3}
            />

            <AdminInput
              label="Technologies (séparées par des virgules)"
              value={activeProject.stack.join(', ')}
              onChange={(v) =>
                updateProject(activeProject.id, {
                  stack: v
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />

            {/* Multimedia Demos Studio for Selected Project */}
            <div className="pt-4 border-t border-slate-200 dark:border-zinc-800 grid grid-cols-1 lg:grid-cols-12 gap-5">
              <form
                onSubmit={handleAddDemo}
                className="lg:col-span-6 p-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-3"
              >
                <h4 className="text-sm font-bold text-slate-900 dark:text-zinc-50">
                  Ajouter une démonstration au projet
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-slate-100 dark:bg-zinc-900 rounded-lg">
                  {[
                    { id: 'image', label: 'Image', icon: ImageIcon },
                    { id: 'video', label: 'Vidéo', icon: Film },
                    { id: 'embed', label: 'Embed', icon: Link2 },
                    { id: 'interactive', label: 'Simulateur', icon: Terminal },
                  ].map((opt) => {
                    const Icon = opt.icon;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDemoKind(opt.id as DemoMediaKind)}
                        className={`flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded-md cursor-pointer ${
                          demoKind === opt.id
                            ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-white shadow-sm'
                            : 'text-slate-600 dark:text-zinc-400'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AdminInput
                  label="Titre de la démo"
                  value={demoTitle}
                  onChange={setDemoTitle}
                  placeholder="Ex. Capture du tableau de bord"
                />

                <AdminInput
                  label="Légende"
                  value={demoCaption}
                  onChange={setDemoCaption}
                  placeholder="Ex. Vue temps réel de l'automatisation"
                />

                {demoKind === 'interactive' ? (
                  <label className="block space-y-1">
                    <span className="block text-xs font-medium text-slate-700 dark:text-zinc-300">
                      Simulateur interactif
                    </span>
                    <select
                      value={demoSandboxId}
                      onChange={(e) =>
                        setDemoSandboxId(e.target.value as InteractiveSandboxId)
                      }
                      className="w-full px-3 py-2 min-h-[40px] text-sm bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg"
                    >
                      {SANDBOX_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <div className="space-y-2">
                    {demoKind === 'image' && (
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 rounded-lg cursor-pointer">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {demoCompressing ? 'Compression...' : 'Importer une image locale'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            void handleDemoImageUpload(e.target.files?.[0] || null)
                          }
                          className="sr-only"
                        />
                      </label>
                    )}

                    <AdminInput
                      label={
                        demoKind === 'embed'
                          ? 'URL YouTube / Vimeo / Démo web'
                          : 'URL directe du média (https://...)'
                      }
                      value={demoUrl}
                      onChange={setDemoUrl}
                      placeholder="https://... ou /src/assets/..."
                    />
                  </div>
                )}

                {demoError && (
                  <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                    {demoError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                >
                  Ajouter la démonstration
                </button>
              </form>

              <div className="lg:col-span-6 space-y-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-zinc-50">
                  Démonstrations publiées ({activeProject.demos.length})
                </h4>

                {activeProject.demos.length > 0 ? (
                  <ul className="space-y-2.5">
                    {activeProject.demos.map((demo, idx) => (
                      <li
                        key={demo.id}
                        className="p-3 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <input
                            type="text"
                            value={demo.title}
                            aria-label={`Titre de la démo ${idx + 1}`}
                            onChange={(e) =>
                              onChange({
                                ...draft,
                                projects: updateDemoInProject(
                                  draft.projects,
                                  activeProject.id,
                                  demo.id,
                                  { title: e.target.value },
                                ),
                              })
                            }
                            className="flex-1 px-2.5 py-1 text-xs font-semibold bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-md"
                          />
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() =>
                                updateProject(activeProject.id, {
                                  demos: reorderDemos(activeProject.demos, idx, idx - 1),
                                })
                              }
                              aria-label="Monter la démo"
                              className="p-1.5 rounded border border-slate-200 dark:border-zinc-700 disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === activeProject.demos.length - 1}
                              onClick={() =>
                                updateProject(activeProject.id, {
                                  demos: reorderDemos(activeProject.demos, idx, idx + 1),
                                })
                              }
                              aria-label="Descendre la démo"
                              className="p-1.5 rounded border border-slate-200 dark:border-zinc-700 disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onChange({
                                  ...draft,
                                  projects: removeDemoFromProject(
                                    draft.projects,
                                    activeProject.id,
                                    demo.id,
                                  ),
                                })
                              }
                              aria-label="Supprimer la démo"
                              className="p-1.5 rounded border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <input
                          type="text"
                          value={demo.caption}
                          aria-label={`Légende de ${demo.title}`}
                          onChange={(e) =>
                            onChange({
                              ...draft,
                              projects: updateDemoInProject(
                                draft.projects,
                                activeProject.id,
                                demo.id,
                                { caption: e.target.value },
                              ),
                            })
                          }
                          className="w-full px-2.5 py-1 text-xs bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-md"
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="p-4 text-xs text-slate-500 dark:text-zinc-400 rounded-xl border border-dashed border-slate-300 dark:border-zinc-700">
                    Aucune démo sur ce projet.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </AdminSectionCard>
    </div>
  );
};
