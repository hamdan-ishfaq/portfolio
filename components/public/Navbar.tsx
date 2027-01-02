'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ListIcon, XIcon } from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SiteSearch } from '@/components/public/SiteSearch';
import { useGlide } from '@/lib/hooks/use-glide';
import { getDisplayName } from '@/lib/content/profile';

type NavbarProps = {
  settings: GlobalSettings | null;
};

const SECTION_IDS = ['home', 'experience', 'projects', 'about', 'contact'];

export function Navbar({ settings }: NavbarProps) {
  const { t } = useLocale();
  const pathname = usePathname();
  const onHome = pathname === '/';
  const hasContact = onHome || pathname === '/about';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    onHome ? 'home' : pathname === '/about' ? 'about' : 'projects'
  );

  const pill = useGlide<HTMLUListElement>('[aria-current]');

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

  // The hero has its own CV button, so on a wide screen this one waits until that is out of view.
  const [heroCv, setHeroCv] = useState(onHome);
  useEffect(() => {
    const el = document.getElementById('hero-cv');
    const observer = new IntersectionObserver(([entry]) => setHeroCv(entry.isIntersecting), {
      rootMargin: '-64px 0px 0px 0px',
    });
    if (el) observer.observe(el);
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

  /** Sections scroll on the home page and navigate from anywhere else. */
  const section = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const navLinks = [
    { label: t('nav.experience'), id: 'experience', href: section('experience') },
    { label: t('nav.work'), id: 'projects', href: section('projects') },
    { label: t('nav.about'), id: 'about', href: section('about') },
    { label: t('nav.contact'), id: 'contact', href: hasContact ? '#contact' : '/#contact' },
  ];

  const brandName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();

  return (
    <header className="site-header sticky top-0 z-50 pt-[calc(env(safe-area-inset-top)+0.5rem)]">
      <div className="page-container">
        <div className="top-bar">
          <nav
            className="flex h-15 items-center justify-between gap-3"
            aria-label={t('a11y.mainNav')}
          >
            <Link
              href={onHome ? '#home' : '/'}
              aria-label={brandName}
              className="min-w-0 truncate font-semibold text-on-surface"
            >
              <span className="xl:hidden">{brandName.split(/\s+/).slice(-2).join(' ')}</span>
              <span className="hidden xl:inline">{brandName}</span>
            </Link>

            <ul ref={pill} className="glide hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block rounded-full px-4 py-2 font-medium whitespace-nowrap transition-colors duration-200 hover:bg-[var(--ds-chip-bg)] ${
                        isActive ? 'glide-rest bg-[var(--ds-chip-bg)]' : ''
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
              {cvUrl ? (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="navbar-cv-download"
                  aria-label={t('common.downloadCv')}
                  className={`btn-primary mr-1 inline-flex h-11 items-center rounded-lg px-4 font-semibold ${
                    heroCv ? 'md:invisible' : ''
                  }`}
                >
                  <span className="xl:hidden">{t('common.cv')}</span>
                  <span className="hidden xl:inline">{t('common.downloadCv')}</span>
                </a>
              ) : null}
              <SiteSearch settings={settings} />
              <div className="hidden sm:block">
                <LanguageToggle />
              </div>
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? t('common.closeMenu') : t('common.openMenu')}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                className="press flex size-11 items-center justify-center rounded-lg text-on-surface hover:bg-[var(--ds-chip-bg)] md:hidden"
              >
                {mobileOpen ? <XIcon size={20} /> : <ListIcon size={20} />}
              </button>
            </div>
          </nav>

          {mobileOpen ? (
            <nav
              id="mobile-nav"
              className="menu-grow border-t border-[var(--ds-border)] py-2 md:hidden"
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
              <div className="mt-2 flex items-center justify-between border-t border-[var(--ds-border)] pt-2 sm:hidden">
                <LanguageToggle />
                <ThemeToggle />
              </div>
            </nav>
          ) : null}
        </div>
      </div>
    </header>
  );
}
