'use client';

import { ViewTransition } from 'react';
import Link from 'next/link';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import type { ResolvedCaseStudy } from '@/lib/content/profile';
import { useLocale } from '@/components/providers/LocaleProvider';
import { StudyMedia } from '@/components/public/StudyMedia';

type StudyProps = { project: ResolvedCaseStudy };

/** "Clause review: 83.5% of 1,000…" → a label and the measured statement. */
export function splitMetric(metric: string) {
  const at = metric.indexOf(':');
  if (at < 1 || at > 48) return { label: null, text: metric };
  return { label: metric.slice(0, at), text: metric.slice(at + 1).trim() };
}

/** The study title, named so it morphs into the case-study heading on navigation. */
function StudyTitle({ project }: StudyProps) {
  return (
    <ViewTransition name={`study-title-${project.slug}`} share="morph" default="none">
      <span className="inline-block">{project.title}</span>
    </ViewTransition>
  );
}

/**
 * A featured study: name, one sentence, one result, then the thing itself. The title link
 * covers the whole panel; the recording's own controls sit above it.
 */
export function StudyPanel({ project }: StudyProps) {
  const { t } = useLocale();

  return (
    <article className="glass-solid glass-lit study-panel group relative flex h-full flex-col overflow-hidden rounded-[var(--ds-radius-2xl)]">
      <div className="flex flex-col gap-x-12 gap-y-5 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        <div className="min-w-0">
          <h3 className="type-section text-[clamp(1.875rem,3.4vw,2.75rem)]">
            <Link
              href={`/projects/${project.slug}`}
              prefetch
              className="inline-flex items-center gap-3 after:absolute after:inset-0 after:content-['']"
            >
              <StudyTitle project={project} />
              <ArrowUpRightIcon
                size={26}
                weight="bold"
                aria-label={t('projects.viewCaseStudy')}
                className="shrink-0 text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>
          </h3>
          <p className="mt-3 max-w-[56ch] text-[1.0625rem] leading-relaxed text-on-surface-variant text-pretty">
            {project.line}
          </p>
        </div>
        {project.figure ? (
          <p className="flex shrink-0 items-baseline gap-3 lg:max-w-[21rem] lg:items-end">
            <span className="type-figure text-[2rem] whitespace-nowrap text-primary sm:text-[2.75rem]">
              {project.figure.value}
            </span>
            <span className="text-sm leading-snug text-on-surface-variant">
              {project.figure.label}
            </span>
          </p>
        ) : null}
      </div>
      <div className="study-frame relative overflow-hidden border-t border-[var(--ds-border)] bg-[var(--ds-section-band)]">
        <StudyMedia project={project} fill />
      </div>
    </article>
  );
}

/** The other studies: a ruled line each, name first; the whole row is the link. */
export function StudyRow({ project }: StudyProps) {
  const { t } = useLocale();

  return (
    <Link href={`/projects/${project.slug}`} prefetch className="index-row group">
      <span className="type-card-title lg:w-[38%] lg:shrink-0">
        <StudyTitle project={project} />
      </span>
      <span className="min-w-0 flex-1 text-[1.0625rem] leading-snug text-on-surface-variant text-pretty">
        {project.line}
        {project.is_ongoing ? (
          <span className="ml-2 font-medium whitespace-nowrap text-secondary">
            {t('projects.inProgress')}
          </span>
        ) : null}
      </span>
      <ArrowUpRightIcon
        size={20}
        aria-hidden="true"
        className="hidden shrink-0 text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 lg:block"
      />
    </Link>
  );
}
