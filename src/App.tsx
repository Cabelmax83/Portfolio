import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_PROJECTS } from './data/portfolioData';
import type { ProjectItem } from './types/portfolio';
import {
  loadStoredProjects,
  resetStoredProjects,
  saveStoredProjects,
} from './utils/mediaStorage';
import { detectSwipeDirection } from './utils/portfolioLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsAndToolsSection } from './components/SkillsAndToolsSection';
import { CvSection } from './components/CvSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDemoLightbox } from './components/ProjectDemoLightbox';
import { MediaManagerModal } from './components/MediaManagerModal';

const SECTION_ORDER = ['accueil', 'projets', 'competences', 'cv', 'contact'];

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadStoredProjects(INITIAL_PROJECTS),
  );
  const [activeSection, setActiveSection] = useState<string>('accueil');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [managerState, setManagerState] = useState<{
    open: boolean;
    projectId?: string;
  }>({ open: false });

  const gestureStart = useRef<{ x: number; y: number } | null>(null);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('mc_portfolio_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('mc_portfolio_theme', 'light');
      }
      return next;
    });
  }, []);

  const handleUpdateProjects = useCallback((next: ProjectItem[]) => {
    setProjects(next);
    saveStoredProjects(next);
  }, []);

  const handleResetDefaults = useCallback(() => {
    resetStoredProjects();
    setProjects(INITIAL_PROJECTS);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    SECTION_ORDER.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Global touch-edge horizontal gesture navigation between major portfolio sections (when no modal is open)
  const handleGlobalTouchStart = (e: React.TouchEvent) => {
    if (selectedProjectId || managerState.open) return;
    const t = e.touches[0];
    // Trigger section-level swipe only if touch originates near screen edges or non-carousel areas
    if (t.clientX < 44 || t.clientX > window.innerWidth - 44) {
      gestureStart.current = { x: t.clientX, y: t.clientY };
    } else {
      gestureStart.current = null;
    }
  };

  const handleGlobalTouchEnd = (e: React.TouchEvent) => {
    if (!gestureStart.current) return;
    const t = e.changedTouches[0];
    const dir = detectSwipeDirection(
      gestureStart.current.x,
      gestureStart.current.y,
      t.clientX,
      t.clientY,
      55,
    );
    gestureStart.current = null;
    const currentIdx = SECTION_ORDER.indexOf(activeSection);
    if (dir === 'left' && currentIdx < SECTION_ORDER.length - 1) {
      navigateToSection(SECTION_ORDER[currentIdx + 1]);
    } else if (dir === 'right' && currentIdx > 0) {
      navigateToSection(SECTION_ORDER[currentIdx - 1]);
    }
  };

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) || null,
    [projects, selectedProjectId],
  );

  const totalDemoCount = useMemo(
    () => projects.reduce((sum, p) => sum + p.demos.length, 0),
    [projects],
  );

  return (
    <div
      onTouchStart={handleGlobalTouchStart}
      onTouchEnd={handleGlobalTouchEnd}
      className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-200"
    >
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      <main>
        <HeroSection
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onNavigate={navigateToSection}
          onOpenMediaManager={() => setManagerState({ open: true })}
          projectCount={projects.length}
          demoCount={totalDemoCount}
        />

        <MarqueeDivider />

        <ProjectsSection
          projects={projects}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
          onOpenManager={(projectId) => setManagerState({ open: true, projectId })}
        />

        <SkillsAndToolsSection />

        <CvSection />

        <ContactSection />
      </main>

      <Footer onNavigate={navigateToSection} />

      <ProjectDemoLightbox
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onOpenManagerForProject={(projectId) => {
          setSelectedProjectId(null);
          setManagerState({ open: true, projectId });
        }}
      />

      <MediaManagerModal
        isOpen={managerState.open}
        initialProjectId={managerState.projectId}
        projects={projects}
        onUpdateProjects={handleUpdateProjects}
        onResetDefaults={handleResetDefaults}
        onClose={() => setManagerState({ open: false })}
      />
    </div>
  );
}
