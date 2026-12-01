import React, { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { signInWithPopup, signOut } from 'firebase/auth';
import {
  CheckCircle2,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { ADMIN_EMAIL, DEFAULT_SITE_CONTENT } from '../data/portfolioData';
import { auth, googleProvider } from '../firebase';
import type { SiteContent } from '../types/portfolio';
import { savePublishedSiteContent } from '../utils/siteContentService';
import {
  AdminImageEditor,
  AdminInput,
  AdminSectionCard,
  AdminTextarea,
} from './admin/AdminFieldPrimitives';
import { AdminProjectsTab } from './admin/AdminProjectsTab';

export type AdminTabId =
  | 'general'
  | 'hero'
  | 'about'
  | 'services'
  | 'projects'
  | 'testimonials'
  | 'contact';

interface AdminStudioModalProps {
  isOpen: boolean;
  initialTab?: AdminTabId;
  initialProjectId?: string;
  user: User | null;
  isAdmin: boolean;
  content: SiteContent;
  onContentPublished: (next: SiteContent) => void;
  onClose: () => void;
}

const TABS: { id: AdminTabId; label: string }[] = [
  { id: 'general', label: 'Général & Nav' },
  { id: 'hero', label: 'Hero & Stats' },
  { id: 'about', label: 'À propos & CV' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projets & Démos' },
  { id: 'testimonials', label: 'Témoignages' },
  { id: 'contact', label: 'Contact & Réseaux' },
];

export const AdminStudioModal: React.FC<AdminStudioModalProps> = ({
  isOpen,
  initialTab = 'projects',
  initialProjectId,
  user,
  isAdmin,
  content,
  onContentPublished,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTabId>(initialTab);
  const [draft, setDraft] = useState<SiteContent>(content);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(content);
      setActiveTab(initialTab);
      setStatusMessage('');
      setErrorMsg('');
      setConfirmReset(false);
    }
  }, [isOpen, content, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Connexion Google annulée ou bloquée par le navigateur.',
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    await signOut(auth);
  };

  const handlePublish = async () => {
    if (!user || !isAdmin) return;
    setSaving(true);
    setErrorMsg('');
    setStatusMessage('');
    try {
      await savePublishedSiteContent(draft, user.uid);
      onContentPublished(draft);
      setStatusMessage('Modifications enregistrées et publiées pour tous les visiteurs.');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Erreur lors de la sauvegarde dans Firestore.',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    if (!user || !isAdmin) return;
    setSaving(true);
    setErrorMsg('');
    try {
      const fresh = structuredClone(DEFAULT_SITE_CONTENT);
      await savePublishedSiteContent(fresh, user.uid);
      setDraft(fresh);
      onContentPublished(fresh);
      setConfirmReset(false);
      setStatusMessage('Contenu du site réinitialisé avec les textes et projets par défaut.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Impossible de réinitialiser.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-studio-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${
          isAdmin ? 'max-w-6xl' : 'max-w-md'
        } max-h-[94vh] flex flex-col bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden`}
      >
        {/* Top Modal Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Lock className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="admin-studio-title"
                className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-50 truncate"
              >
                Administration du portfolio
              </h2>
              {user && (
                <p className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                  Connecté : {user.email}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Réinitialiser</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => void handleResetDefaults()}
                      className="px-2.5 py-1.5 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer"
                    >
                      Confirmer
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1.5 text-xs text-slate-600 dark:text-zinc-300 cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-medium text-slate-600 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700 rounded-lg hover:bg-slate-50 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Déconnexion</span>
                </button>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handlePublish()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-lg cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{saving ? 'Publication...' : 'Enregistrer & Publier'}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le studio d'administration"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate when NOT Admin */}
        {!isAdmin ? (
          <div className="p-6 space-y-5">
            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              Cet espace est strictement réservé à Maxence Cabellan ({ADMIN_EMAIL}). Connectez-vous
              avec votre compte Google administrateur pour modifier chaque texte, image, service et
              projet du site.
            </p>

            {user && !isAdmin && (
              <div
                role="alert"
                className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 space-y-2 text-xs text-rose-800 dark:text-rose-200"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Accès refusé pour {user.email}</span>
                </div>
                <p>
                  Seul le compte propriétaire vérifié ({ADMIN_EMAIL}) dispose des droits de
                  modification.
                </p>
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="underline font-semibold cursor-pointer"
                >
                  Se déconnecter et choisir un autre compte
                </button>
              </div>
            )}

            {authError && (
              <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                {authError}
              </p>
            )}

            <button
              type="button"
              disabled={authBusy}
              onClick={() => void handleGoogleSignIn()}
              className="w-full py-3 px-4 min-h-[44px] text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl transition-colors cursor-pointer"
            >
              {authBusy ? 'Connexion en cours...' : 'Se connecter avec Google (Admin)'}
            </button>
          </div>
        ) : (
          <>
            {/* Status Banner */}
            {(statusMessage || errorMsg) && (
              <div
                className={`px-5 sm:px-6 py-2.5 text-xs font-medium flex items-center gap-2 border-b ${
                  errorMsg
                    ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-200 border-rose-200 dark:border-rose-900'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-900'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="truncate">{errorMsg || statusMessage}</span>
              </div>
            )}

            {/* Studio Tabs */}
            <div
              role="tablist"
              aria-label="Sections modifiables du portfolio"
              className="px-5 sm:px-6 py-2.5 border-b border-slate-200 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto shrink-0 bg-slate-50/70 dark:bg-zinc-900/50"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'text-slate-600 dark:text-zinc-300 hover:bg-slate-200/70 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Area */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <AdminSectionCard title="Identité & Barre de navigation">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      <AdminInput
                        label="Nom / Marque (Header)"
                        value={draft.site.brandName}
                        onChange={(v) =>
                          setDraft({ ...draft, site: { ...draft.site, brandName: v } })
                        }
                      />
                      <AdminInput
                        label="Lien À propos"
                        value={draft.site.navLabels.apropos}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              navLabels: { ...draft.site.navLabels, apropos: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien Services"
                        value={draft.site.navLabels.services}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              navLabels: { ...draft.site.navLabels, services: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien Projets"
                        value={draft.site.navLabels.projets}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              navLabels: { ...draft.site.navLabels, projets: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien Témoignages"
                        value={draft.site.navLabels.temoignages}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              navLabels: { ...draft.site.navLabels, temoignages: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien Contact"
                        value={draft.site.navLabels.contact}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              navLabels: { ...draft.site.navLabels, contact: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Bouton CTA Header"
                        value={draft.site.navLabels.contactCta}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              navLabels: { ...draft.site.navLabels, contactCta: v },
                            },
                          })
                        }
                      />
                    </div>
                  </AdminSectionCard>

                  <AdminSectionCard title="Bandeau défilant (mots-clés SEO)">
                    <AdminTextarea
                      label="Éléments du bandeau (un par ligne)"
                      value={draft.site.marqueeItems.join('\n')}
                      rows={5}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          site: {
                            ...draft.site,
                            marqueeItems: v
                              .split('\n')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          },
                        })
                      }
                    />
                  </AdminSectionCard>

                  <AdminSectionCard title="Pied de page (Footer)">
                    <AdminInput
                      label="Bio courte du pied de page"
                      value={draft.site.footerBio}
                      onChange={(v) =>
                        setDraft({ ...draft, site: { ...draft.site, footerBio: v } })
                      }
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <AdminInput
                        label="Lien 1"
                        value={draft.site.footerLinks.aproposLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              footerLinks: { ...draft.site.footerLinks, aproposLabel: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien 2"
                        value={draft.site.footerLinks.servicesLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              footerLinks: { ...draft.site.footerLinks, servicesLabel: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien 3"
                        value={draft.site.footerLinks.projetsLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              footerLinks: { ...draft.site.footerLinks, projetsLabel: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Bouton Haut"
                        value={draft.site.footerLinks.topLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            site: {
                              ...draft.site,
                              footerLinks: { ...draft.site.footerLinks, topLabel: v },
                            },
                          })
                        }
                      />
                    </div>
                  </AdminSectionCard>
                </div>
              )}

              {activeTab === 'hero' && (
                <div className="space-y-6">
                  <AdminSectionCard title="Accroche Hero & Boutons d’action">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AdminInput
                        label="Bandeau haut (rôle)"
                        value={draft.hero.roleBadge}
                        onChange={(v) =>
                          setDraft({ ...draft, hero: { ...draft.hero, roleBadge: v } })
                        }
                      />
                      <AdminInput
                        label="Surtitre bleu"
                        value={draft.hero.eyebrow}
                        onChange={(v) =>
                          setDraft({ ...draft, hero: { ...draft.hero, eyebrow: v } })
                        }
                      />
                    </div>
                    <AdminTextarea
                      label="Titre principal (H1)"
                      value={draft.hero.headline}
                      rows={2}
                      onChange={(v) =>
                        setDraft({ ...draft, hero: { ...draft.hero, headline: v } })
                      }
                    />
                    <AdminInput
                      label="Sous-titre"
                      value={draft.hero.subtitle}
                      onChange={(v) =>
                        setDraft({ ...draft, hero: { ...draft.hero, subtitle: v } })
                      }
                    />
                    <AdminTextarea
                      label="Pitch de valeur"
                      value={draft.hero.pitch}
                      rows={3}
                      onChange={(v) => setDraft({ ...draft, hero: { ...draft.hero, pitch: v } })}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <AdminInput
                        label="CTA principal"
                        value={draft.hero.primaryCtaLabel}
                        onChange={(v) =>
                          setDraft({ ...draft, hero: { ...draft.hero, primaryCtaLabel: v } })
                        }
                      />
                      <AdminInput
                        label="CTA secondaire"
                        value={draft.hero.secondaryCtaLabel}
                        onChange={(v) =>
                          setDraft({ ...draft, hero: { ...draft.hero, secondaryCtaLabel: v } })
                        }
                      />
                      <AdminInput
                        label="Légende scène 3D (gauche)"
                        value={draft.hero.canvasLabel}
                        onChange={(v) =>
                          setDraft({ ...draft, hero: { ...draft.hero, canvasLabel: v } })
                        }
                      />
                      <AdminInput
                        label="Indication scène 3D (droite)"
                        value={draft.hero.canvasHint}
                        onChange={(v) =>
                          setDraft({ ...draft, hero: { ...draft.hero, canvasHint: v } })
                        }
                      />
                    </div>
                  </AdminSectionCard>

                  <AdminSectionCard title="Bandeau de preuves sociales (4 chiffres)">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {draft.hero.proofStats.map((stat, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-500">
                              Statistique #{idx + 1}
                            </span>
                            {draft.hero.proofStats.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDraft({
                                    ...draft,
                                    hero: {
                                      ...draft.hero,
                                      proofStats: draft.hero.proofStats.filter((_, i) => i !== idx),
                                    },
                                  })
                                }
                                aria-label="Supprimer statistique"
                                className="text-rose-500 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <AdminInput
                            label="Valeur clé"
                            value={stat.value}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                hero: {
                                  ...draft.hero,
                                  proofStats: draft.hero.proofStats.map((s, i) =>
                                    i === idx ? { ...s, value: v } : s,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminTextarea
                            label="Description"
                            value={stat.label}
                            rows={2}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                hero: {
                                  ...draft.hero,
                                  proofStats: draft.hero.proofStats.map((s, i) =>
                                    i === idx ? { ...s, label: v } : s,
                                  ),
                                },
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </AdminSectionCard>
                </div>
              )}

              {activeTab === 'about' && (
                <div className="space-y-6">
                  <AdminSectionCard title="Section À propos & Portrait">
                    <AdminImageEditor
                      label="Photo de portrait"
                      value={draft.about.profile.portraitImage}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          about: {
                            ...draft.about,
                            profile: { ...draft.about.profile, portraitImage: v },
                          },
                        })
                      }
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AdminInput
                        label="Surtitre"
                        value={draft.about.eyebrow}
                        onChange={(v) =>
                          setDraft({ ...draft, about: { ...draft.about, eyebrow: v } })
                        }
                      />
                      <AdminInput
                        label="Nom affiché sur la carte"
                        value={draft.about.profile.fullName}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              profile: { ...draft.about.profile, fullName: v },
                            },
                          })
                        }
                      />
                    </div>
                    <AdminInput
                      label="Titre principal"
                      value={draft.about.title}
                      onChange={(v) =>
                        setDraft({ ...draft, about: { ...draft.about, title: v } })
                      }
                    />
                    <AdminTextarea
                      label="Paragraphe de présentation"
                      value={draft.about.description}
                      rows={3}
                      onChange={(v) =>
                        setDraft({ ...draft, about: { ...draft.about, description: v } })
                      }
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <AdminInput
                        label="Sous-titre carte profil"
                        value={draft.about.profile.cardSubtitle}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              profile: { ...draft.about.profile, cardSubtitle: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Signature deep work"
                        value={draft.about.profile.cardTagline}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              profile: { ...draft.about.profile, cardTagline: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Détail formation"
                        value={draft.about.profile.formationValue}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              profile: { ...draft.about.profile, formationValue: v },
                            },
                          })
                        }
                      />
                      <AdminInput
                        label="Approche produit"
                        value={draft.about.profile.approachValue}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            about: {
                              ...draft.about,
                              profile: { ...draft.about.profile, approachValue: v },
                            },
                          })
                        }
                      />
                    </div>
                  </AdminSectionCard>

                  <AdminSectionCard title="Valeurs (3 blocs)">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {draft.about.values.map((val, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2"
                        >
                          <AdminInput
                            label={`Titre valeur #${idx + 1}`}
                            value={val.title}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                about: {
                                  ...draft.about,
                                  values: draft.about.values.map((item, i) =>
                                    i === idx ? { ...item, title: v } : item,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminTextarea
                            label="Description"
                            value={val.description}
                            rows={3}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                about: {
                                  ...draft.about,
                                  values: draft.about.values.map((item, i) =>
                                    i === idx ? { ...item, description: v } : item,
                                  ),
                                },
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </AdminSectionCard>

                  <AdminSectionCard title="Compétences clés & Outils favoris">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {draft.about.skills.map((skill, idx) => (
                        <div
                          key={skill.id || idx}
                          className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            <AdminInput
                              label="Domaine"
                              value={skill.domain}
                              onChange={(v) =>
                                setDraft({
                                  ...draft,
                                  about: {
                                    ...draft.about,
                                    skills: draft.about.skills.map((s, i) =>
                                      i === idx ? { ...s, domain: v } : s,
                                    ),
                                  },
                                })
                              }
                            />
                            <AdminInput
                              label="Compétence"
                              value={skill.name}
                              onChange={(v) =>
                                setDraft({
                                  ...draft,
                                  about: {
                                    ...draft.about,
                                    skills: draft.about.skills.map((s, i) =>
                                      i === idx ? { ...s, name: v } : s,
                                    ),
                                  },
                                })
                              }
                            />
                          </div>
                          <AdminInput
                            label="Détail"
                            value={skill.context}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                about: {
                                  ...draft.about,
                                  skills: draft.about.skills.map((s, i) =>
                                    i === idx ? { ...s, context: v } : s,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminInput
                            label="Points forts (séparés par · )"
                            value={skill.highlights.join(' · ')}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                about: {
                                  ...draft.about,
                                  skills: draft.about.skills.map((s, i) =>
                                    i === idx
                                      ? {
                                          ...s,
                                          highlights: v
                                            .split('·')
                                            .map((x) => x.trim())
                                            .filter(Boolean),
                                        }
                                      : s,
                                  ),
                                },
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {draft.about.devTools.map((tool, idx) => (
                        <div
                          key={tool.id || idx}
                          className="p-3.5 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-2"
                        >
                          <div className="grid grid-cols-2 gap-2">
                            <AdminInput
                              label="Rôle"
                              value={tool.role}
                              onChange={(v) =>
                                setDraft({
                                  ...draft,
                                  about: {
                                    ...draft.about,
                                    devTools: draft.about.devTools.map((t, i) =>
                                      i === idx ? { ...t, role: v } : t,
                                    ),
                                  },
                                })
                              }
                            />
                            <AdminInput
                              label="Outil"
                              value={tool.name}
                              onChange={(v) =>
                                setDraft({
                                  ...draft,
                                  about: {
                                    ...draft.about,
                                    devTools: draft.about.devTools.map((t, i) =>
                                      i === idx ? { ...t, name: v } : t,
                                    ),
                                  },
                                })
                              }
                            />
                          </div>
                          <AdminInput
                            label="Raison"
                            value={tool.reason}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                about: {
                                  ...draft.about,
                                  devTools: draft.about.devTools.map((t, i) =>
                                    i === idx ? { ...t, reason: v } : t,
                                  ),
                                },
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </AdminSectionCard>
                </div>
              )}

              {activeTab === 'services' && (
                <div className="space-y-6">
                  <AdminSectionCard title="En-tête des Services">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AdminInput
                        label="Surtitre"
                        value={draft.services.eyebrow}
                        onChange={(v) =>
                          setDraft({ ...draft, services: { ...draft.services, eyebrow: v } })
                        }
                      />
                      <AdminInput
                        label="Titre principal"
                        value={draft.services.title}
                        onChange={(v) =>
                          setDraft({ ...draft, services: { ...draft.services, title: v } })
                        }
                      />
                    </div>
                    <AdminTextarea
                      label="Sous-titre"
                      value={draft.services.subtitle}
                      rows={2}
                      onChange={(v) =>
                        setDraft({ ...draft, services: { ...draft.services, subtitle: v } })
                      }
                    />
                  </AdminSectionCard>

                  <AdminSectionCard title="Formules & Tarifs">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {draft.services.packages.map((pkg, idx) => (
                        <div
                          key={pkg.id || idx}
                          className="p-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500">
                              Pack #{idx + 1}
                            </span>
                            <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-zinc-300 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={Boolean(pkg.highlighted)}
                                onChange={(e) =>
                                  setDraft({
                                    ...draft,
                                    services: {
                                      ...draft.services,
                                      packages: draft.services.packages.map((p, i) =>
                                        i === idx ? { ...p, highlighted: e.target.checked } : p,
                                      ),
                                    },
                                  })
                                }
                              />
                              <span>Mettre en avant</span>
                            </label>
                          </div>
                          <AdminInput
                            label="Nom du pack"
                            value={pkg.name}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  packages: draft.services.packages.map((p, i) =>
                                    i === idx ? { ...p, name: v } : p,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminInput
                            label="Prix"
                            value={pkg.price}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  packages: draft.services.packages.map((p, i) =>
                                    i === idx ? { ...p, price: v } : p,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminInput
                            label="Tagline"
                            value={pkg.tagline}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  packages: draft.services.packages.map((p, i) =>
                                    i === idx ? { ...p, tagline: v } : p,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminTextarea
                            label="Contenu principal"
                            value={pkg.content}
                            rows={2}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  packages: draft.services.packages.map((p, i) =>
                                    i === idx ? { ...p, content: v } : p,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminTextarea
                            label="Livrables (1 par ligne)"
                            value={pkg.deliverables.join('\n')}
                            rows={4}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  packages: draft.services.packages.map((p, i) =>
                                    i === idx
                                      ? {
                                          ...p,
                                          deliverables: v
                                            .split('\n')
                                            .map((x) => x.trim())
                                            .filter(Boolean),
                                        }
                                      : p,
                                  ),
                                },
                              })
                            }
                          />
                          <AdminInput
                            label="Texte du bouton CTA"
                            value={pkg.ctaLabel}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                services: {
                                  ...draft.services,
                                  packages: draft.services.packages.map((p, i) =>
                                    i === idx ? { ...p, ctaLabel: v } : p,
                                  ),
                                },
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </AdminSectionCard>
                </div>
              )}

              {activeTab === 'projects' && (
                <AdminProjectsTab
                  draft={draft}
                  initialProjectId={initialProjectId}
                  onChange={setDraft}
                />
              )}

              {activeTab === 'testimonials' && (
                <div className="space-y-6">
                  <AdminSectionCard title="En-tête des Témoignages">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AdminInput
                        label="Surtitre"
                        value={draft.testimonialsSection.eyebrow}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            testimonialsSection: { ...draft.testimonialsSection, eyebrow: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Libellé de transition (flèche)"
                        value={draft.testimonialsSection.transitionLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            testimonialsSection: {
                              ...draft.testimonialsSection,
                              transitionLabel: v,
                            },
                          })
                        }
                      />
                    </div>
                    <AdminInput
                      label="Titre principal"
                      value={draft.testimonialsSection.title}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          testimonialsSection: { ...draft.testimonialsSection, title: v },
                        })
                      }
                    />
                    <AdminInput
                      label="Sous-titre"
                      value={draft.testimonialsSection.subtitle}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          testimonialsSection: { ...draft.testimonialsSection, subtitle: v },
                        })
                      }
                    />
                  </AdminSectionCard>

                  <AdminSectionCard title="Cartes Avant → Après">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            testimonials: [
                              ...draft.testimonials,
                              {
                                id: `tem-${Date.now()}`,
                                author: 'Nouveau client',
                                role: 'Activité / Entreprise',
                                context: 'Automatisation Python',
                                timeSaved: '3h / semaine gagnées',
                                before: 'Avant : Tâches manuelles répétitives.',
                                after: 'Après : Processus automatisé et fiable.',
                              },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ajouter un témoignage</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                      {draft.testimonials.map((t, idx) => (
                        <div
                          key={t.id || idx}
                          className="p-4 rounded-xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-500">
                              Témoignage #{idx + 1}
                            </span>
                            {draft.testimonials.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setDraft({
                                    ...draft,
                                    testimonials: draft.testimonials.filter((_, i) => i !== idx),
                                  })
                                }
                                aria-label="Supprimer le témoignage"
                                className="text-rose-500 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                          <AdminInput
                            label="Nom / Auteur"
                            value={t.author}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                testimonials: draft.testimonials.map((item, i) =>
                                  i === idx ? { ...item, author: v } : item,
                                ),
                              })
                            }
                          />
                          <AdminInput
                            label="Rôle / Structure"
                            value={t.role}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                testimonials: draft.testimonials.map((item, i) =>
                                  i === idx ? { ...item, role: v } : item,
                                ),
                              })
                            }
                          />
                          <AdminInput
                            label="Contexte mission"
                            value={t.context}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                testimonials: draft.testimonials.map((item, i) =>
                                  i === idx ? { ...item, context: v } : item,
                                ),
                              })
                            }
                          />
                          <AdminInput
                            label="Temps gagné"
                            value={t.timeSaved}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                testimonials: draft.testimonials.map((item, i) =>
                                  i === idx ? { ...item, timeSaved: v } : item,
                                ),
                              })
                            }
                          />
                          <AdminTextarea
                            label="Avant"
                            value={t.before}
                            rows={2}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                testimonials: draft.testimonials.map((item, i) =>
                                  i === idx ? { ...item, before: v } : item,
                                ),
                              })
                            }
                          />
                          <AdminTextarea
                            label="Après"
                            value={t.after}
                            rows={2}
                            onChange={(v) =>
                              setDraft({
                                ...draft,
                                testimonials: draft.testimonials.map((item, i) =>
                                  i === idx ? { ...item, after: v } : item,
                                ),
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </AdminSectionCard>
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="space-y-6">
                  <AdminSectionCard title="En-tête & CTA de la section Contact">
                    <AdminInput
                      label="Surtitre"
                      value={draft.contactSection.eyebrow}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          contactSection: { ...draft.contactSection, eyebrow: v },
                        })
                      }
                    />
                    <AdminInput
                      label="Titre CTA principal"
                      value={draft.contactSection.title}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          contactSection: { ...draft.contactSection, title: v },
                        })
                      }
                    />
                    <AdminTextarea
                      label="Sous-titre"
                      value={draft.contactSection.subtitle}
                      rows={2}
                      onChange={(v) =>
                        setDraft({
                          ...draft,
                          contactSection: { ...draft.contactSection, subtitle: v },
                        })
                      }
                    />
                  </AdminSectionCard>

                  <AdminSectionCard title="Canaux de contact & Liens freelance">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <AdminInput
                        label="Adresse e-mail affichée"
                        value={draft.contactInfo.email}
                        onChange={(v) =>
                          setDraft({ ...draft, contactInfo: { ...draft.contactInfo, email: v } })
                        }
                      />
                      <AdminInput
                        label="Identifiant Discord"
                        value={draft.contactInfo.discordHandle}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, discordHandle: v },
                          })
                        }
                      />
                      <AdminInput
                        label="URL Discord"
                        value={draft.contactInfo.discordUrl}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, discordUrl: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Localisation affichée"
                        value={draft.contactInfo.locationText}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, locationText: v },
                          })
                        }
                      />
                      <AdminInput
                        label="URL GitHub"
                        value={draft.contactInfo.githubUrl}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, githubUrl: v },
                          })
                        }
                      />
                      <AdminInput
                        label="URL LinkedIn"
                        value={draft.contactInfo.linkedinUrl}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, linkedinUrl: v },
                          })
                        }
                      />
                      <AdminInput
                        label="URL Malt"
                        value={draft.contactInfo.maltUrl}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactInfo: { ...draft.contactInfo, maltUrl: v },
                          })
                        }
                      />
                    </div>
                  </AdminSectionCard>

                  <AdminSectionCard title="Textes du formulaire de contact">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <AdminInput
                        label="Libellé Nom"
                        value={draft.contactSection.nameLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactSection: { ...draft.contactSection, nameLabel: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Libellé E-mail"
                        value={draft.contactSection.emailInputLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactSection: { ...draft.contactSection, emailInputLabel: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Libellé Objet / Pack"
                        value={draft.contactSection.subjectLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactSection: { ...draft.contactSection, subjectLabel: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Libellé Message"
                        value={draft.contactSection.messageLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactSection: { ...draft.contactSection, messageLabel: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Bouton Envoi"
                        value={draft.contactSection.submitLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactSection: { ...draft.contactSection, submitLabel: v },
                          })
                        }
                      />
                      <AdminInput
                        label="Lien e-mail direct"
                        value={draft.contactSection.directMailLabel}
                        onChange={(v) =>
                          setDraft({
                            ...draft,
                            contactSection: { ...draft.contactSection, directMailLabel: v },
                          })
                        }
                      />
                    </div>
                  </AdminSectionCard>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
