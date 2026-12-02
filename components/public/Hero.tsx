'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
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
    <div className="relative h-2 rounded-full bg-[var(--ds-panel-raised)]" aria-hidden="true">
      {isRange ? (
        <span
          className="meter-grow absolute inset-y-0 left-0 rounded-full bg-[color-mix(in_srgb,var(--ds-signal)_32%,transparent)]"
          style={{ ...delay, width: pct(meter.reference, meter.max) }}
        />
      ) : null}
      <span
        className="meter-grow absolute inset-y-0 left-0 rounded-full bg-[var(--ds-signal)]"
        style={{ ...delay, width: pct(meter.value, meter.max) }}
      />
      {isRange ? null : (
        <span
          className="absolute -inset-y-1.5 w-0.5 rounded-full bg-[var(--ds-panel-ink)]"
          style={{ left: `calc(${pct(meter.reference, meter.max)} - 1px)` }}
        />
      )}
    </div>
  );
}

/**
 * Full-width name set wide, then the thesis beside a readout of real benchmark
 * results. Entrance motion is CSS-only, so the server render is the final frame.
 */
export function Hero({ settings }: HeroProps) {
  const { locale, t } = useLocale();

  const displayName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();
  const contactEmail = settings?.email?.trim();
  const { eyebrow, statement, evidence, current } = PROFILE.hero;
  const facts = [current, ...PROFILE.about.facts];
  const nameWords = displayName.split(/\s+/);
  const idle = useIdle();
  const interactive = useInteractiveField();

  return (
    <section
      id="home"
      className="hero-drench relative isolate scroll-mt-16 overflow-hidden pt-[calc(var(--ds-nav-h)+2.5rem)] pb-10 sm:pt-[calc(var(--ds-nav-h)+4.5rem)] lg:pb-14"
    >
      <div className="graticule" aria-hidden="true" />

      <div
        className="field-mask absolute top-[var(--ds-nav-h)] right-0 -z-10 hidden h-[29rem] w-[56%] lg:block"
        role="img"
        aria-label={t('field.aria')}
      >
        {idle && interactive ? <RetrievalField interactive /> : null}
      </div>
      <p className="type-label absolute top-[calc(var(--ds-nav-h)+1.5rem)] right-[var(--ds-gutter)] -z-10 hidden max-w-[34ch] text-right lg:block">
        {t('field.caption')}
      </p>

      <div className="page-container">
        <p
          className="hero-in type-label flex items-center gap-2.5 text-[0.875rem]"
          style={{ '--d': '0s' } as CSSProperties}
        >
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full rounded-full bg-secondary opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-secondary" />
          </span>
          {pick(eyebrow, locale)}
        </p>

        <h1 className="type-hero mt-6 max-w-[16ch] sm:mt-8" aria-label={displayName}>
          {nameWords.map((word, i) => (
            <span key={`${word}-${i}`} aria-hidden="true">
              <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-top">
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

        <div className="mt-12 grid grid-cols-1 gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col lg:col-span-5">
            <p
              className="hero-in max-w-[34ch] text-[1.25rem] leading-[1.5] text-on-surface text-pretty sm:text-[1.4375rem]"
              style={{ '--d': '0.32s' } as CSSProperties}
            >
              {pick(statement, locale)}
            </p>

            <div
              className="hero-in mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ '--d': '0.42s' } as CSSProperties}
            >
              {cvUrl ? (
                <Magnetic className="flex sm:inline-flex">
                  <a
                    className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-semibold"
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <DownloadSimpleIcon size={18} weight="bold" />
                    {t('common.downloadCv')}
                  </a>
                </Magnetic>
              ) : contactEmail ? (
                <Magnetic className="flex sm:inline-flex">
                  <a
                    className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-semibold"
                    href={`mailto:${contactEmail}`}
                  >
                    <EnvelopeSimpleIcon size={18} weight="bold" />
                    {t('common.emailMe')}
                  </a>
                </Magnetic>
              ) : null}
              <a
                className="btn-secondary group inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-semibold sm:w-auto"
                href="#projects"
              >
                {t('hero.seeWork')}
                <ArrowDownIcon
                  size={17}
                  className="transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <aside
            className="hero-in instrument lg:col-span-7"
            style={{ '--d': '0.24s' } as CSSProperties}
            aria-label={t('hero.evidenceAria')}
          >
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-[var(--ds-panel-rule)] px-5 py-5 sm:px-7">
              <div className="min-w-0">
                <p className="type-card-title text-[1.125rem] text-[var(--ds-signal)]">
                  {evidence.title}
                </p>
                <p className="mt-1 max-w-[48ch] text-[0.9375rem] leading-snug text-[var(--ds-panel-ink-2)]">
                  {pick(evidence.caption, locale)}
                </p>
              </div>
              <ul className="type-label flex shrink-0 items-center gap-4 text-[var(--ds-panel-ink-2)]">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-4 rounded-full bg-[var(--ds-signal)]" aria-hidden="true" />
                  {t('hero.measured')}
                </li>
                <li className="flex items-center gap-2">
                  <span
                    className="h-3 w-0.5 rounded-full bg-[var(--ds-panel-ink)]"
                    aria-hidden="true"
                  />
                  {t('hero.reference')}
                </li>
              </ul>
            </header>

            <ul className="divide-y divide-[var(--ds-panel-rule)]">
              {evidence.figures.map((figure, i) => {
                const value = pick(figure.value, locale);
                return (
                  <li
                    key={figure.label.en}
                    className="grid grid-cols-[5.75rem_1fr] gap-x-5 px-5 py-5 sm:grid-cols-[7.5rem_1fr_auto] sm:items-center sm:gap-x-6 sm:px-7"
                  >
                    <p className="type-figure row-span-2 text-[1.75rem] text-[var(--ds-panel-ink)] sm:row-span-1 sm:text-[2.125rem]">
                      <CountUp value={value} delay={0.55 + i * 0.12} />
                    </p>
                    <div className="min-w-0">
                      <p className="text-[0.9375rem] leading-snug text-[var(--ds-panel-ink)]">
                        {pick(figure.label, locale)}
                      </p>
                      <p className="mt-0.5 text-[0.8125rem] leading-snug text-[var(--ds-panel-ink-2)]">
                        {pick(figure.compare, locale)}
                      </p>
                      <div className="mt-3">
                        <MeterTrack meter={figure.meter} index={i} />
                      </div>
                    </div>
                    <p className="type-label col-start-2 mt-2 text-[var(--ds-panel-ink-2)] sm:col-start-3 sm:mt-0 sm:self-end sm:pb-[0.05rem]">
                      {scaleLabel(figure.meter.max, figure.value.en)}
                    </p>
                  </li>
                );
              })}
            </ul>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ds-panel-rule)] px-5 py-4 sm:px-7">
              <p className="type-label text-[var(--ds-panel-ink-2)]">{t('hero.readoutNote')}</p>
              <Link
                href={`/projects/${evidence.slug}`}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-panel-ink)]"
              >
                {t('projects.viewCaseStudy')}
                <ArrowUpRightIcon
                  size={16}
                  className="text-[var(--ds-signal)] transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </footer>
          </aside>
        </div>

        <dl
          className="hero-in mt-14 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[var(--ds-border-strong)] pt-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5"
          style={{ '--d': '0.5s' } as CSSProperties}
        >
          {facts.map((fact) => (
            <div key={fact.label.en}>
              <dt className="type-label">{pick(fact.label, locale)}</dt>
              <dd className="mt-1 text-[1rem] leading-snug font-medium text-on-surface">
                {pick(fact.value, locale)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
