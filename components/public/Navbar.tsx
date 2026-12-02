'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DownloadSimpleIcon, ListIcon, MoonIcon, SunIcon, XIcon } from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { persistTheme, type ThemePreference } from '@/lib/preferences';
import { getDisplayName } from '@/lib/content/profile';

type NavbarProps = {
  settings: GlobalSettings | null;
};

const SECTION_IDS = [
  'home',
  'about',
  'projects',
  'experience',
  'skills',
  'certifications',
  'contact',
];

export function Navbar({ settings }: NavbarProps) {
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const syncTheme = () => setIsDark(document.documentElement.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActiveSection(hit.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  function toggleTheme() {
    const nextDark = !document.documentElement.classList.contains('dark');
    const theme: ThemePreference = nextDark ? 'dark' : 'light';
    persistTheme(theme);
    setIsDark(nextDark);
  }

  const navLinks = [
    { label: t('nav.about'), id: 'about' },
    { label: t('nav.work'), id: 'projects' },
    { label: t('nav.experience'), id: 'experience' },
    { label: t('nav.skills'), id: 'skills' },
    { label: t('nav.certifications'), id: 'certifications' },
    { label: t('nav.contact'), id: 'contact' },
  ];

  const brandName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--ds-border)] bg-[var(--ds-nav-bg)] backdrop-blur-md supports-[padding:max(0px)]:pt-[env(safe-area-inset-top)]">
      <span className="scroll-progress" aria-hidden="true" />
      <nav
        className="page-container flex h-16 items-center justify-between gap-4"
        aria-label={t('a11y.mainNav')}
      >
        <a
          href="#home"
          className="group flex min-w-0 items-center gap-2.5 text-[0.9375rem] font-bold tracking-[-0.01em] text-on-surface [font-stretch:112%]"
        >
          <span
            className="size-2 shrink-0 rounded-[1px] bg-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:rotate-45"
            aria-hidden="true"
          />
          <span className="truncate">{brandName}</span>
        </a>

        <ul className="hidden lg:flex items-center gap-0.5 text-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block px-3 py-2 font-medium transition-colors duration-200 ${
                    isActive ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {link.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden sm:block">
            <LanguageToggle />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t('common.switchToLight') : t('common.switchToDark')}
            className="flex size-10 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-[var(--ds-chip-bg)] hover:text-on-surface"
          >
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>

          {cvUrl ? (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="navbar-cv-download"
              className="btn-primary hidden md:inline-flex h-9 items-center gap-2 rounded-md px-3.5 text-sm font-semibold"
            >
              <DownloadSimpleIcon size={16} weight="bold" />
              {t('common.downloadCv')}
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="lg:hidden flex size-10 items-center justify-center rounded-md text-on-surface hover:bg-[var(--ds-chip-bg)]"
          >
            {mobileOpen ? <XIcon size={20} /> : <ListIcon size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          className="lg:hidden border-t border-[var(--ds-border)] bg-background"
          aria-label={t('a11y.mobileNav')}
        >
          <ul className="page-container flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-12 items-center text-base ${
                    activeSection === link.id
                      ? 'text-on-surface font-medium'
                      : 'text-on-surface-variant'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="page-container flex items-center gap-3 border-t border-[var(--ds-border)] py-4">
            <div className="sm:hidden">
              <LanguageToggle />
            </div>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium"
              >
                <DownloadSimpleIcon size={16} weight="bold" />
                {t('common.downloadCv')}
              </a>
            ) : null}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
