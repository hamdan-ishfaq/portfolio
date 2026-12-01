'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { CountUp } from '@/components/motion/CountUp';
import { Magnetic } from '@/components/motion/Magnetic';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName, pick, PROFILE } from '@/lib/content/profile';

type HeroProps = {
  settings: GlobalSettings | null;
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Split hero: identity and thesis on the left, real benchmark evidence on the right.
 * Text elements are capped at four (eyebrow, name, statement, CTAs).
 */
export function Hero({ settings }: HeroProps) {
  const { locale, t } = useLocale();
  const reduced = Boolean(useReducedMotion());

  const displayName = getDisplayName(settings?.display_name);
  const cvUrl = settings?.cv_file_url?.trim();
  const contactEmail = settings?.email?.trim();
  const { eyebrow, statement, evidence } = PROFILE.hero;
  const nameWords = displayName.split(/\s+/);
  const field = useRef<HTMLDivElement>(null);

  // Writes straight to the field layer's style: no React state, no re-render per move.
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const el = field.current;
    if (!el || reduced || event.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    el.style.setProperty('--field-on', '1');
  }

  function onPointerLeave() {
    field.current?.style.setProperty('--field-on', '0');
  }

  const enter = (delay: number) => ({
    initial: { opacity: 0, transform: 'translateY(14px)', filter: 'blur(6px)' },
    animate: { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative isolate scroll-mt-16 pt-[calc(var(--ds-nav-h)+3rem)] pb-12 sm:pt-[calc(var(--ds-nav-h)+4.5rem)] lg:pb-20"
    >
      <div ref={field} className="hero-field" aria-hidden="true" />
      <div className="page-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p
            className="flex items-center gap-2.5 font-mono text-xs text-on-surface-variant sm:text-[0.8125rem]"
            {...enter(0)}
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full motion-safe:animate-ping motion-reduce:hidden rounded-full bg-secondary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-secondary" />
            </span>
            {pick(eyebrow, locale)}
          </motion.p>

          <h1 className="type-hero mt-6 max-w-[14ch]" aria-label={displayName}>
            {nameWords.map((word, i) => (
              <span key={`${word}-${i}`} aria-hidden="true">
                <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
                  <motion.span
                    className="inline-block"
                    {...{
                      initial: { transform: 'translateY(108%)' },
                      animate: { transform: 'translateY(0%)' },
                      transition: { duration: 1.15, delay: 0.08 + i * 0.09, ease: EASE },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < nameWords.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-[46ch] text-lg leading-relaxed text-on-surface-variant sm:text-xl"
            {...enter(0.38)}
          >
            {pick(statement, locale)}
          </motion.p>

          <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row" {...enter(0.5)}>
            {cvUrl ? (
              <Magnetic className="flex sm:inline-flex">
                <a
                  className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium"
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
                  className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium"
                  href={`mailto:${contactEmail}`}
                >
                  <EnvelopeSimpleIcon size={18} weight="bold" />
                  {t('common.emailMe')}
                </a>
              </Magnetic>
            ) : null}
            <Magnetic className="flex sm:inline-flex">
              <a
                className="btn-secondary group inline-flex h-12 w-full items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium"
                href="#projects"
              >
                {t('hero.seeWork')}
                <ArrowRightIcon
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.aside
          className="lg:col-span-5"
          aria-label={t('hero.evidenceAria')}
          {...{
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 1.1, delay: 0.3, ease: EASE },
          }}
        >
          <div className="panel overflow-hidden shadow-[var(--ds-shadow-md)]">
            <div className="dot-field border-b border-[var(--ds-border)] px-5 py-5 sm:px-6">
              <p className="font-mono text-xs text-primary">{evidence.title}</p>
              <p className="mt-2 text-[0.9375rem] leading-snug text-on-surface">
                {pick(evidence.caption, locale)}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-px bg-[var(--ds-border)]">
              {evidence.figures.map((figure, i) => (
                <motion.div
                  key={figure.label.en}
                  className="flex flex-col bg-surface px-5 py-5 sm:px-6 sm:py-6"
                  {...{
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    transition: { duration: 0.6, delay: 0.6 + i * 0.08, ease: EASE },
                  }}
                >
                  <dd className="order-first font-mono text-[1.75rem] font-medium leading-none tracking-tight text-on-surface tabular-nums sm:text-[2rem]">
                    <CountUp value={pick(figure.value, locale)} delay={0.65 + i * 0.08} />
                  </dd>
                  <dt className="mt-3 text-[0.8125rem] leading-snug text-on-surface">
                    {pick(figure.label, locale)}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-on-surface-variant">
                    {pick(figure.compare, locale)}
                  </dd>
                </motion.div>
              ))}
            </dl>

            <Link
              href={`/projects/${evidence.slug}`}
              className="group flex items-center justify-between border-t border-[var(--ds-border)] px-5 py-4 text-sm font-medium text-on-surface transition-colors hover:bg-[var(--ds-chip-bg)] sm:px-6"
            >
              {t('projects.viewCaseStudy')}
              <ArrowUpRightIcon
                size={16}
                className="text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
