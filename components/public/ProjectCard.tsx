'use client';

import { ViewTransition } from 'react';
import Link from 'next/link';
import type { ResolvedCaseStudy } from '@/lib/content/profile';
import { useLocale } from '@/components/providers/LocaleProvider';
import { StudyMedia } from '@/components/public/StudyMedia';
import { useRankFollower } from '@/components/public/RankFollower';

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

function StudyText({ project }: StudyProps) {
  return (
    <div className="max-w-[38rem] space-y-4 text-[1.125rem] leading-[1.55] text-on-surface-variant text-pretty">
      <p>{project.line}</p>
      {project.aside ? <p>{project.aside}</p> : null}
    </div>
  );
}

function StudyLinks({ project }: StudyProps) {
  const { t } = useLocale();
  return (
    <p className="mt-3 flex flex-wrap gap-x-7">
      {project.live_demo_url ? (
        <a
          href={project.live_demo_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          {t('projects.liveDemo')}
        </a>
      ) : null}
      <Link
        href={`/projects/${project.slug}`}
        prefetch
        className="text-link"
        aria-label={`${t('projects.viewCaseStudy')}: ${project.title}`}
      >
        {t('projects.viewCaseStudy')}
      </Link>
      {project.github_repo ? (
        <a
          href={project.github_repo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
          aria-label={`${t('projects.code')}: ${project.title}`}
        >
          {t('projects.code')}
        </a>
      ) : null}
    </p>
  );
}

function StudyPicture({ project, className }: StudyProps & { className: string }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch
      aria-hidden="true"
      tabIndex={-1}
      className={`study-picture block overflow-hidden rounded-lg ${className}`}
    >
      <StudyMedia project={{ ...project, video: undefined }} fill />
    </Link>
  );
}

/** Text beside the picture. */
export function StudySide({ project }: StudyProps) {
  return (
    <article className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-2">
      <div>
        <h3 className="type-study mb-4">
          <StudyTitle project={project} />
        </h3>
        <StudyText project={project} />
        <StudyLinks project={project} />
      </div>
      <StudyPicture project={project} className="aspect-[3/2]" />
    </article>
  );
}

/** The working screen at full width, close enough to read. */
export function StudyClose({ project }: StudyProps) {
  return (
    <article>
      <StudyPicture project={project} className="aspect-[4/3] sm:aspect-[12/5]" />
      <div className="mt-7 grid gap-x-16 gap-y-3 lg:grid-cols-2">
        <h3 className="type-study">
          <StudyTitle project={project} />
        </h3>
        <div>
          <StudyText project={project} />
          <StudyLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** A project shown as something to try. */
export function StudyTool({ project }: StudyProps) {
  const { note, lists } = useRankFollower();
  return (
    <article className="grid items-center gap-x-16 gap-y-9 rounded-lg bg-panel p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
      <div>
        <h3 className="type-study mb-4">
          <StudyTitle project={project} />
        </h3>
        <StudyText project={project} />
        <p
          aria-live="polite"
          className="mt-4 min-h-[4.7em] max-w-[38rem] text-[1.125rem] leading-[1.55] text-pretty"
        >
          {note}
        </p>
        <StudyLinks project={project} />
      </div>
      {lists}
    </article>
  );
}

/** The other studies: name, one line, and the whole row is the link. */
export function StudyRow({ project }: StudyProps) {
  const { t } = useLocale();
  return (
    <Link
      href={`/projects/${project.slug}`}
      prefetch
      className="row grid gap-x-16 gap-y-1 py-[1.125rem] lg:grid-cols-2"
    >
      <span className="type-row">
        <StudyTitle project={project} />
      </span>
      <span className="text-[1.0625rem] text-on-surface-variant text-pretty">
        {project.line}
        {project.is_ongoing ? ` ${t('projects.inProgress')}.` : ''}
      </span>
    </Link>
  );
}
