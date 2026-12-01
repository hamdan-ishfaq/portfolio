'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
} from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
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

  const enter = (delay: number) =>
    reduced
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      className="page-container scroll-mt-16 pt-[calc(var(--ds-nav-h)+3rem)] pb-12 sm:pt-[calc(var(--ds-nav-h)+4.5rem)] lg:pb-20"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p
            className="flex items-center gap-2.5 font-mono text-xs text-on-surface-variant sm:text-[0.8125rem]"
            {...enter(0)}
          >
            <span className="relative flex size-2" aria-hidden="true">
              {!reduced ? (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-secondary opacity-60" />
              ) : null}
              <span className="relative inline-flex size-2 rounded-full bg-secondary" />
            </span>
            {pick(eyebrow, locale)}
          </motion.p>

          <motion.h1 className="type-hero mt-6 max-w-[14ch]" {...enter(0.06)}>
            {displayName}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-[46ch] text-lg leading-relaxed text-on-surface-variant sm:text-xl"
            {...enter(0.12)}
          >
            {pick(statement, locale)}
          </motion.p>

          <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row" {...enter(0.18)}>
            {cvUrl ? (
              <a
                className="btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium"
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <DownloadSimpleIcon size={18} weight="bold" />
                {t('common.downloadCv')}
              </a>
            ) : contactEmail ? (
              <a
                className="btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium"
                href={`mailto:${contactEmail}`}
              >
                <EnvelopeSimpleIcon size={18} weight="bold" />
                {t('common.emailMe')}
              </a>
            ) : null}
            <a
              className="btn-secondary group inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium"
              href="#projects"
            >
              {t('hero.seeWork')}
              <ArrowRightIcon
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </div>

        <motion.aside
          className="lg:col-span-5"
          aria-label={t('hero.evidenceAria')}
          {...(reduced
            ? { initial: false as const }
            : {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.9, delay: 0.2, ease: EASE },
              })}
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
                  {...(reduced
                    ? { initial: false as const }
                    : {
                        initial: { opacity: 0 },
                        animate: { opacity: 1 },
                        transition: { duration: 0.6, delay: 0.45 + i * 0.08, ease: EASE },
                      })}
                >
                  <dd className="order-first font-mono text-[1.75rem] font-medium leading-none tracking-tight text-on-surface tabular-nums sm:text-[2rem]">
                    {pick(figure.value, locale)}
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
