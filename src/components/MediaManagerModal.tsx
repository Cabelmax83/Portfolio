import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Film,
  Image as ImageIcon,
  Link2,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { DemoMediaItem, DemoMediaKind, ProjectCategory, ProjectItem } from '../types/portfolio';
import {
  addDemoToProject,
  removeDemoFromProject,
  reorderDemos,
  updateDemoInProject,
  validateDemoInput,
} from '../utils/portfolioLogic';
import { deleteMediaBlob, saveMediaBlob } from '../utils/mediaStorage';

interface MediaManagerModalProps {
  isOpen: boolean;
  initialProjectId?: string;
  projects: ProjectItem[];
  onUpdateProjects: (next: ProjectItem[]) => void;
  onResetDefaults: () => void;
  onClose: () => void;
}

export const MediaManagerModal: React.FC<MediaManagerModalProps> = ({
  isOpen,
  initialProjectId,
  projects,
  onUpdateProjects,
  onResetDefaults,
  onClose,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProjectId || projects[0]?.id || '',
  );
  const [kind, setKind] = useState<Exclude<DemoMediaKind, 'interactive'>>('image');
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [url, setUrl] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Quick new project form state
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjCategory, setNewProjCategory] =
    useState<Exclude<ProjectCategory, 'Tous'>>('Web & React');
  const [newProjSummary, setNewProjSummary] = useState('');

  useEffect(() => {
    if (initialProjectId) {
      setSelectedProjectId(initialProjectId);
    } else if (projects.length > 0 && !projects.some((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(projects[0].id);
    }
  }, [initialProjectId, projects, selectedProjectId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    setUploadedFile(file);
    if (file.type.startsWith('video/')) {
      setKind('video');
    } else if (file.type.startsWith('image/')) {
      setKind('image');
    }
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
    setErrorMsg('');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0] || null;
    handleFileChange(file);
  };

  const handleAddDemo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject) return;
    setErrorMsg('');
    setSuccessMsg('');

    const check = validateDemoInput({
      title,
      caption,
      kind,
      url,
      hasUploadedFile: Boolean(uploadedFile),
    });

    if (!check.valid) {
      setErrorMsg(check.error || 'Formulaire invalide.');
      return;
    }

    const demoId = `demo-${Date.now()}`;
    let indexedDbKey: string | undefined;

    if (uploadedFile) {
      indexedDbKey = `media-${demoId}`;
      try {
        await saveMediaBlob(indexedDbKey, uploadedFile);
      } catch {
        setErrorMsg('Impossible d’enregistrer ce fichier localement dans le navigateur.');
        return;
      }
    }

    const newDemo: DemoMediaItem = {
      id: demoId,
      kind,
      title: title.trim(),
      caption: caption.trim() || 'Démonstration multimédia ajoutée par Maxence.',
      url: uploadedFile ? undefined : url.trim(),
      indexedDbKey,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    const next = addDemoToProject(projects, activeProject.id, newDemo);
    onUpdateProjects(next);
    setTitle('');
    setCaption('');
    setUrl('');
    setUploadedFile(null);
    setSuccessMsg('Démonstration ajoutée et sauvegardée dans ce projet.');
  };

  const handleRemoveDemo = async (demo: DemoMediaItem) => {
    if (!activeProject) return;
    if (demo.indexedDbKey) {
      await deleteMediaBlob(demo.indexedDbKey);
    }
    onUpdateProjects(removeDemoFromProject(projects, activeProject.id, demo.id));
  };

  const handleMoveDemo = (from: number, to: number) => {
    if (!activeProject) return;
    const reordered = reorderDemos(activeProject.demos, from, to);
    onUpdateProjects(
      projects.map((p) => (p.id === activeProject.id ? { ...p, demos: reordered } : p)),
    );
  };

  const handleEditCaption = (demoId: string, nextCaption: string) => {
    if (!activeProject) return;
    onUpdateProjects(
      updateDemoInProject(projects, activeProject.id, demoId, { caption: nextCaption }),
    );
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim() || !newProjSummary.trim()) {
      setErrorMsg('Renseignez le titre et la description courte du nouveau projet.');
      return;
    }
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: newProjTitle.trim(),
      category: newProjCategory,
      year: String(new Date().getFullYear()),
      summary: newProjSummary.trim(),
      description: newProjSummary.trim(),
      stack: ['Projet personnel'],
      demos: [],
    };
    onUpdateProjects([...projects, newProj]);
    setSelectedProjectId(newProj.id);
    setNewProjTitle('');
    setNewProjSummary('');
    setShowNewProject(false);
    setErrorMsg('');
    setSuccessMsg('Nouveau projet créé. Vous pouvez maintenant y ajouter des démonstrations.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-manager-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-t-3xl sm:rounded-2xl shadow-2xl"
      >
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-4">
          <div>
            <h2
              id="media-manager-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-50"
            >
              Studio de gestion des démonstrations
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400">
              Ajoutez des captures, vidéos MP4/WebM ou liens interactifs directement sur vos projets.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le gestionnaire multimédia"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Project Selector Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <label
                htmlFor="project-select"
                className="text-xs font-medium text-slate-600 dark:text-zinc-300 shrink-0"
              >
                Projet ciblé :
              </label>
              <select
                id="project-select"
                value={activeProject?.id || ''}
                onChange={(e) => setSelectedProjectId(e.target.value)}
                className="flex-1 px-3 py-2 min-h-[40px] text-sm bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.demos.length} démo{p.demos.length > 1 ? 's' : ''})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowNewProject((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-800 dark:text-zinc-200 hover:bg-slate-200 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Nouveau projet</span>
              </button>

              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-zinc-800 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Réinitialiser</span>
              </button>
            </div>
          </div>

          {showNewProject && (
            <form
              onSubmit={handleCreateProject}
              className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-3"
            >
              <p className="text-xs font-semibold text-slate-800 dark:text-zinc-100">
                Créer un nouvel emplacement de projet
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Titre du projet"
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  className="px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
                />
                <select
                  value={newProjCategory}
                  onChange={(e) =>
                    setNewProjCategory(e.target.value as Exclude<ProjectCategory, 'Tous'>)
                  }
                  className="px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
                >
                  <option value="Web & React">Web & React</option>
                  <option value="Python & Algo">Python & Algo</option>
                  <option value="3D & Graphisme">3D & Graphisme</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Résumé du projet en une phrase"
                value={newProjSummary}
                onChange={(e) => setNewProjSummary(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewProject(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 dark:text-zinc-300 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
                >
                  Créer le projet
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Add New Demo Form */}
            <form
              onSubmit={handleAddDemo}
              noValidate
              className="lg:col-span-6 p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-4"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                Ajouter un média de démonstration
              </h3>

              {/* Type Selector */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-200/70 dark:bg-zinc-800 rounded-lg">
                {[
                  { id: 'image', label: 'Image / GIF', icon: ImageIcon },
                  { id: 'video', label: 'Vidéo MP4', icon: Film },
                  { id: 'embed', label: 'Lien / Embed', icon: Link2 },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = kind === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setKind(opt.id as Exclude<DemoMediaKind, 'interactive'>)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-zinc-950 text-slate-900 dark:text-white shadow-sm'
                          : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor="demo-title-input"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1"
                >
                  Titre de la démonstration
                </label>
                <input
                  id="demo-title-input"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex. Parcours utilisateur sur mobile"
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-caption-input"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1"
                >
                  Légende explicative
                </label>
                <input
                  id="demo-caption-input"
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Ex. Animation 60 FPS enregistrée sous Chrome"
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
                />
              </div>

              {kind !== 'embed' && (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-center space-y-2"
                >
                  <Upload className="w-5 h-5 mx-auto text-blue-600 dark:text-blue-400" />
                  <p className="text-xs text-slate-600 dark:text-zinc-300">
                    {uploadedFile
                      ? `Fichier sélectionné : ${uploadedFile.name}`
                      : 'Glissez-déposez un fichier image/vidéo ici ou sélectionnez-le'}
                  </p>
                  <label className="inline-block px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-200 rounded-lg cursor-pointer">
                    <span>Choisir un fichier local</span>
                    <input
                      type="file"
                      accept={kind === 'video' ? 'video/*' : 'image/*'}
                      onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                      className="sr-only"
                    />
                  </label>
                </div>
              )}

              <div>
                <label
                  htmlFor="demo-url-input"
                  className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1"
                >
                  {kind === 'embed'
                    ? 'URL YouTube, Vimeo, CodePen ou site déployé'
                    : 'Ou URL directe du média (optionnel si fichier importé)'}
                </label>
                <input
                  id="demo-url-input"
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://... ou /src/assets/..."
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-zinc-100"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {errorMsg}
                </p>
              )}
              {successMsg && (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  {successMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-2.5 px-4 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors cursor-pointer"
              >
                Ajouter au projet
              </button>
            </form>

            {/* Right: Existing Demos List for Reordering / Editing / Deleting */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Démonstrations du projet ({activeProject?.demos.length || 0})
                </h3>
                <span className="text-xs text-slate-500 dark:text-zinc-400">
                  Ordre d’affichage
                </span>
              </div>

              {activeProject && activeProject.demos.length > 0 ? (
                <ul className="space-y-2.5">
                  {activeProject.demos.map((demo, idx) => (
                    <li
                      key={demo.id}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-slate-500 dark:text-zinc-400">
                            {demo.kind === 'interactive'
                              ? 'Démo interactive'
                              : demo.kind === 'video'
                                ? 'Vidéo'
                                : demo.kind === 'embed'
                                  ? 'Intégration URL'
                                  : 'Image'}{' '}
                            · {demo.createdAt}
                          </p>
                          <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100 truncate">
                            {demo.title}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveDemo(idx, idx - 1)}
                            aria-label={`Monter ${demo.title}`}
                            className="p-1.5 rounded-md border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 disabled:opacity-35 hover:bg-white dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === activeProject.demos.length - 1}
                            onClick={() => handleMoveDemo(idx, idx + 1)}
                            aria-label={`Descendre ${demo.title}`}
                            className="p-1.5 rounded-md border border-slate-200 dark:border-zinc-700 text-slate-600 dark:text-zinc-300 disabled:opacity-35 hover:bg-white dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveDemo(demo)}
                            aria-label={`Supprimer ${demo.title}`}
                            className="p-1.5 rounded-md border border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        aria-label={`Modifier la légende de ${demo.title}`}
                        value={demo.caption}
                        onChange={(e) => handleEditCaption(demo.id, e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg text-slate-700 dark:text-zinc-300"
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-6 text-center rounded-xl border border-dashed border-slate-300 dark:border-zinc-700 text-xs text-slate-500 dark:text-zinc-400">
                  Ce projet ne contient aucune démonstration pour le moment.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
