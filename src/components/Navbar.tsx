import React from 'react';
import { Briefcase, FolderKanban, Home, Mail } from 'lucide-react';
import type { SiteContent } from '../types/portfolio';

interface NavbarProps {
  site: SiteContent['site'];
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ site, activeSection, onNavigate }) => {
  const navItems = [
    { id: 'apropos', label: site.navLabels.apropos },
    { id: 'services', label: site.navLabels.services },
    { id: 'projets', label: site.navLabels.projets },
    { id: 'temoignages', label: site.navLabels.temoignages },
    { id: 'contact', label: site.navLabels.contact },
  ];

  return (
    <>
      {/* Desktop & Mobile Top Header — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 h-[52px] md:h-16 bg-white/95 dark:bg-zinc-950/95 border-b border-slate-200/80 dark:border-zinc-800/80 transition-colors duration-200 no-print">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('accueil');
            }}
            className="font-display text-base md:text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            {site.brandName}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600 dark:text-zinc-300"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 font-semibold'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-0.5 bg-blue-600 dark:bg-blue-400 transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2 min-h-[40px] text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 cursor-pointer"
            >
              {site.navLabels.contactCta}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Ergonomic Thumb-Zone Bottom Bar */}
      <nav
        aria-label="Navigation tactile mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 pb-safe bg-white/95 dark:bg-zinc-950/95 border-t border-slate-200 dark:border-zinc-800 no-print"
      >
        <div className="grid grid-cols-4 h-full max-w-md mx-auto">
          {[
            { id: 'accueil', label: 'Accueil', icon: Home },
            { id: 'services', label: site.navLabels.services, icon: Briefcase },
            { id: 'projets', label: site.navLabels.projets, icon: FolderKanban },
            { id: 'contact', label: site.navLabels.contact, icon: Mail },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`flex flex-col items-center justify-center min-h-[44px] transition-colors duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-slate-500 dark:text-zinc-400'
                }`}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.25 : 1.75} aria-hidden="true" />
                <span className="text-[11px] leading-none mt-1 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
