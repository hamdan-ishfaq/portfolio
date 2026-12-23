'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { DownloadSimpleIcon, ListIcon, XIcon } from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SiteSearch } from '@/components/public/SiteSearch';
import { getDisplayName } from '@/lib/content/profile';

type NavbarProps = {
  settings: GlobalSettings | null;
};

const SECTION_IDS = ['home', 'experience', 'projects', 'about', 'contact'];

export function Navbar({ settings }: NavbarProps) {
  const { t } = useLocale();
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(onHome ? 'home' : 'about');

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

  /** Sections scroll on the home page and navigate from anywhere else; About is its own page. */
  const section = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const navLinks = [
    { label: t('nav.experience'), id: 'experience', href: section('experience') },
    { label: t('nav.work'), id: 'projects', href: section('projects') },
    { label: t('nav.about'), id: 'about', href: '/about' },
    { label: t('nav.contact'), id: 'contact', href: '#contact' },
  ];

  const brandName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
      <span className="nav-fade" aria-hidden="true" />
      <span className="scroll-progress" aria-hidden="true" />
      <div className="page-container">
        <nav
          className="glass glass-bar flex h-14 items-center justify-between gap-3 rounded-full pr-2 pl-5"
          aria-label={t('a11y.mainNav')}
        >
          <Link
            href={onHome ? '#home' : '/'}
            aria-label={brandName}
            className="min-w-0 truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-on-surface"
          >
            <span className="xl:hidden">{brandName.split(/\s+/).slice(-2).join(' ')}</span>
            <span className="hidden xl:inline">{brandName}</span>
          </Link>

          <ul className="hidden items-center text-sm md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block rounded-full px-3.5 py-2 whitespace-nowrap font-medium transition-colors duration-200 ${
                      isActive ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-[var(--ds-accent-muted)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative">{link.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <SiteSearch settings={settings} />
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="navbar-cv-download"
                aria-label={t('common.downloadCv')}
                className="btn-primary inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold"
              >
                <DownloadSimpleIcon size={16} weight="bold" />
                <span className="xl:hidden">{t('common.cv')}</span>
                <span className="hidden xl:inline">{t('common.downloadCv')}</span>
              </a>
            ) : null}
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="flex size-10 items-center justify-center rounded-full text-on-surface hover:bg-[var(--ds-chip-bg)] md:hidden"
            >
              {mobileOpen ? <XIcon size={20} /> : <ListIcon size={20} />}
            </button>
          </div>
        </nav>

        {mobileOpen ? (
          <nav
            id="mobile-nav"
            className="glass-solid mt-2 animate-slide-up rounded-2xl p-2 md:hidden"
            aria-label={t('a11y.mobileNav')}
          >
            <ul className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-12 items-center rounded-lg px-4 text-base font-medium ${
                      activeSection === link.id
                        ? 'bg-[var(--ds-accent-muted)] text-on-surface'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex items-center justify-between border-t border-[var(--ds-border)] px-2 pt-2 sm:hidden">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
