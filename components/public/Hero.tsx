'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import {
  ArrowDownIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { Magnetic } from '@/components/motion/Magnetic';
import { StretchName } from '@/components/motion/StretchName';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName, pick, PROFILE } from '@/lib/content/profile';

const RetrievalField = dynamic(() => import('./RetrievalField'), { ssr: false });

/** Mount the WebGL field only once the page is idle, so it never competes with first paint. */
function useIdle() {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const done = () => setIdle(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(done, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(done, 1200);
    return () => clearTimeout(id);
  }, []);
  return idle;
}

/** A mouse steers the field; touch screens get the self-running version. */
function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)');
    const sync = () => setFine(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return fine;
}

/**
 * One axis: the name at full width, one sentence and the way to the CV, with the embedding
 * field running behind them. It ends early enough that the first roles are already in view. Entrance motion is CSS-only, so the server render is
 * already the final frame; on scroll the whole block recedes as the work arrives.
 */
export function Hero({ settings }: { settings: GlobalSettings | null }) {
  const { locale, t } = useLocale();
  const displayName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();
  const contactEmail = settings?.email?.trim();
  const { eyebrow, statement } = PROFILE.hero;
  const idle = useIdle();
  const fine = useFinePointer();
  const profiles = [
    settings?.linkedin
      ? { label: t('common.linkedin'), href: settings.linkedin, icon: LinkedinLogoIcon }
      : null,
    settings?.github
      ? { label: t('common.github'), href: settings.github, icon: GithubLogoIcon }
      : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <section
      id="home"
      data-stretch-area
      className="relative isolate overflow-x-clip pt-[calc(var(--ds-nav-h)+4rem)] pb-6 sm:pt-[calc(var(--ds-nav-h)+clamp(3.5rem,11svh,8rem))] sm:pb-10"
    >
      <div
        className="field-mask hero-recede absolute inset-x-0 -top-[6%] -z-10 h-[118%] opacity-60 lg:left-[26%] lg:opacity-100"
        role="img"
        aria-label={t('field.aria')}
      >
        {idle ? <RetrievalField key={String(fine)} interactive={fine} /> : null}
      </div>

      <div className="page-container hero-recede">
        <p
          className="hero-in flex items-center gap-2.5 text-[0.9375rem] font-medium text-on-surface-variant sm:text-base"
          style={{ '--d': '0s' } as CSSProperties}
        >
          <span className="size-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
          {pick(eyebrow, locale)}
        </p>

        <div className="name-fit mt-5">
          <StretchName text={displayName} className="type-name" />
        </div>

        <div
          className="hero-in mt-7 flex flex-col gap-8 sm:mt-9 lg:flex-row lg:items-end lg:justify-between"
          style={{ '--d': '0.36s' } as CSSProperties}
        >
          <p className="max-w-[44ch] text-[1.1875rem] leading-[1.5] text-on-surface text-pretty sm:text-[1.375rem]">
            {pick(statement, locale)}
          </p>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {cvUrl || contactEmail ? (
              <Magnetic>
                <a
                  className="btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold whitespace-nowrap"
                  href={cvUrl || `mailto:${contactEmail}`}
                  {...(cvUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {cvUrl ? (
                    <DownloadSimpleIcon size={18} weight="bold" />
                  ) : (
                    <EnvelopeSimpleIcon size={18} weight="bold" />
                  )}
                  {cvUrl ? t('common.downloadCv') : t('common.emailMe')}
                </a>
              </Magnetic>
            ) : null}
            {profiles.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="btn-secondary inline-flex size-12 items-center justify-center rounded-full"
              >
                <Icon size={20} />
              </a>
            ))}
            <a
              href="#projects"
              aria-label={t('hero.seeWork')}
              className="btn-secondary group inline-flex size-12 items-center justify-center rounded-full"
            >
              <ArrowDownIcon
                size={19}
                className="transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
