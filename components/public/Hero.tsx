'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { CountUp } from '@/components/motion/CountUp';
import { Magnetic } from '@/components/motion/Magnetic';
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

/** Fine pointer and a wide screen: the field takes the cursor as its query. */
function useInteractiveField() {
  const [interactive, setInteractive] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const sync = () => setInteractive(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return interactive;
}

type HeroProps = {
  settings: GlobalSettings | null;
};

type Meter = { value: number; reference: number; max: number; better: string };

const pct = (n: number, max: number) => `${Math.min((n / max) * 100, 100)}%`;

/** "0–100 %", "0–25 %", "0–20 s": the scale each bar is drawn against. */
function scaleLabel(max: number, display: string) {
  const unit = display.trim().endsWith('s') ? ' s' : '%';
  return `0–${max}${unit}`;
}

/**
 * One measured result drawn against its reference: the solid bar is the measured
 * value, the tick is the reference. For latency the bar runs from typical to the
 * slow end instead.
 */
function MeterTrack({ meter, index }: { meter: Meter; index: number }) {
  const delay = { '--d': `${0.55 + index * 0.12}s` } as CSSProperties;
  const isRange = meter.better === 'range';

  return (
    <div className="relative h-2 rounded-full bg-[var(--ds-border)]" aria-hidden="true">
      {isRange ? (
        <span
          className="meter-grow absolute inset-y-0 left-0 rounded-full bg-[color-mix(in_srgb,var(--color-primary)_32%,transparent)]"
          style={{ ...delay, width: pct(meter.reference, meter.max) }}
        />
      ) : null}
      <span
        className="meter-grow absolute inset-y-0 left-0 rounded-full bg-[var(--color-primary)]"
        style={{ ...delay, width: pct(meter.value, meter.max) }}
      />
      {isRange ? null : (
        <span
          className="absolute -inset-y-1.5 w-0.5 rounded-full bg-[var(--color-on-surface)]"
          style={{ left: `calc(${pct(meter.reference, meter.max)} - 1px)` }}
        />
      )}
    </div>
  );
}

/**
 * Who, what and how to get the CV on the left; measured results on a pane of glass on the
 * right, with the embedding field running behind it. Entrance motion is CSS-only, so the
 * server render is the final frame.
 */
export function Hero({ settings }: HeroProps) {
  const { locale, t } = useLocale();

  const displayName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();
  const contactEmail = settings?.email?.trim();
  const { eyebrow, statement, evidence } = PROFILE.hero;
  const nameWords = displayName.split(/\s+/);
  const idle = useIdle();
  const interactive = useInteractiveField();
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
      className="relative isolate scroll-mt-24 overflow-x-clip pt-[calc(var(--ds-nav-h)+2rem)] pb-8 lg:pt-[calc(var(--ds-nav-h)+3.5rem)]"
    >
      <div
        className="field-mask absolute top-0 right-[-6%] -z-10 hidden h-[50rem] w-[72%] lg:block"
        role="img"
        aria-label={t('field.aria')}
      >
        {idle && interactive ? <RetrievalField interactive /> : null}
      </div>

      <div className="page-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <p
              className="hero-in flex items-center gap-2.5 text-[0.9375rem] font-medium text-on-surface-variant"
              style={{ '--d': '0s' } as CSSProperties}
            >
              <span className="size-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
              {pick(eyebrow, locale)}
            </p>

            <h1 className="type-hero mt-6" aria-label={displayName}>
              {nameWords.map((word, i) => (
                <span key={`${word}-${i}`} aria-hidden="true">
                  <span className="-mb-[0.14em] inline-block overflow-hidden pr-[0.04em] pb-[0.14em] align-top">
                    <span
                      className="hero-word inline-block"
                      style={{ '--d': `${0.06 + i * 0.08}s` } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                  {i < nameWords.length - 1 ? ' ' : null}
                </span>
              ))}
            </h1>

            <p
              className="hero-in mt-7 max-w-[40ch] text-[1.1875rem] leading-[1.5] text-on-surface text-pretty sm:text-[1.375rem]"
              style={{ '--d': '0.32s' } as CSSProperties}
            >
              {pick(statement, locale)}
            </p>

            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-3"
              style={{ '--d': '0.42s' } as CSSProperties}
            >
              {cvUrl || contactEmail ? (
                <Magnetic className="flex flex-1 sm:inline-flex sm:flex-none">
                  <a
                    className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold whitespace-nowrap"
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
              <a
                className="btn-secondary group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold whitespace-nowrap sm:flex-none"
                href="#projects"
              >
                {t('hero.seeWork')}
                <ArrowDownIcon
                  size={17}
                  className="transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:translate-y-0.5"
                />
              </a>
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
            </div>
          </div>

          <aside
            className="hero-in glass glass-lit lg:col-span-6"
            style={{ '--d': '0.24s' } as CSSProperties}
            aria-label={t('hero.evidenceAria')}
          >
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-5 pt-6 pb-4 sm:px-8">
              <div className="min-w-0">
                <h2 className="type-card-title">{evidence.title}</h2>
                <p className="mt-1.5 max-w-[48ch] text-[0.9375rem] leading-snug text-on-surface-variant">
                  {pick(evidence.caption, locale)}
                </p>
              </div>
              <ul className="type-label flex shrink-0 items-center gap-4">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-4 rounded-full bg-primary" aria-hidden="true" />
                  {t('hero.measured')}
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-3 w-0.5 rounded-full bg-on-surface" aria-hidden="true" />
                  {t('hero.reference')}
                </li>
              </ul>
            </header>

            <ul className="px-5 sm:px-8">
              {evidence.figures.map((figure, i) => (
                <li
                  key={figure.label.en}
                  className="grid grid-cols-[5.5rem_1fr] gap-x-4 border-t border-[var(--ds-border)] py-4 sm:grid-cols-[7.25rem_1fr] sm:items-center"
                >
                  <p className="type-figure text-[1.75rem] text-on-surface sm:text-[2.25rem]">
                    <CountUp value={pick(figure.value, locale)} delay={0.55 + i * 0.12} />
                  </p>
                  <div className="min-w-0">
                    <p className="text-[0.9375rem] leading-snug font-medium text-on-surface">
                      {pick(figure.label, locale)}
                    </p>
                    <p className="mt-0.5 text-sm leading-snug text-on-surface-variant">
                      {pick(figure.compare, locale)}
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex-1">
                        <MeterTrack meter={figure.meter} index={i} />
                      </div>
                      <span className="type-label w-16 text-right">
                        {scaleLabel(figure.meter.max, figure.value.en)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ds-border)] px-5 py-4 sm:px-8">
              <p className="type-label">{t('hero.readoutNote')}</p>
              <Link
                href={`/projects/${evidence.slug}`}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
              >
                {t('projects.viewCaseStudy')}
                <ArrowUpRightIcon
                  size={16}
                  className="transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </footer>
          </aside>
        </div>

        <dl
          className="hero-in mt-12 grid grid-cols-2 gap-x-8 gap-y-5 lg:mt-14 lg:grid-cols-[1.1fr_0.7fr_0.9fr_1.4fr]"
          style={{ '--d': '0.5s' } as CSSProperties}
        >
          {PROFILE.about.facts.map((fact) => (
            <div key={fact.label.en}>
              <dt className="type-label">{pick(fact.label, locale)}</dt>
              <dd className="mt-1 text-[1rem] leading-snug font-medium text-on-surface">
                {pick(fact.value, locale)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="type-label mt-6 hidden max-w-[72ch] lg:block">{t('field.caption')}</p>
      </div>
    </section>
  );
}
