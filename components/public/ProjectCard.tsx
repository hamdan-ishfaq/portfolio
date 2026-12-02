'use client';

import { ViewTransition, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRightIcon, GithubLogoIcon } from '@phosphor-icons/react';
import type { ResolvedCaseStudy } from '@/lib/content/profile';
import { useLocale } from '@/components/providers/LocaleProvider';
import { StudyVideo } from '@/components/public/StudyVideo';

type StudyProps = { project: ResolvedCaseStudy };

/*
 * Each study's title link is stretched over its whole block; the demo and GitHub
 * links sit above it (z-10) so anchors are never nested.
 */

function OngoingMark() {
  const { t } = useLocale();
  return (
    <p className="type-label mb-3 flex items-center gap-2 text-secondary">
      <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
      {t('projects.inProgress')}
    </p>
  );
}

function Tags({ project, count }: StudyProps & { count: number }) {
  const tags = (project.tech_stack || []).slice(0, count);
  if (tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tech) => (
        <li key={tech.tag} className="badge-pill">
          {tech.tag}
        </li>
      ))}
    </ul>
  );
}

function StudyLinks({ project }: StudyProps) {
  const { t } = useLocale();
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="inline-flex items-center gap-1.5 font-semibold text-on-surface">
        {t('projects.viewCaseStudy')}
        <ArrowUpRightIcon
          size={15}
          className="text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
      <span className="relative z-10 flex items-center gap-4">
        {project.live_demo_url ? (
          <a
            href={project.live_demo_url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-on-surface-variant hover:text-on-surface"
          >
            {t('projectPage.liveDemo')}
          </a>
        ) : null}
        {project.github_repo ? (
          <a
            href={project.github_repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="flex size-8 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-[var(--ds-chip-bg)] hover:text-on-surface"
          >
            <GithubLogoIcon size={18} />
          </a>
        ) : null}
      </span>
    </div>
  );
}

/** "Missing-clause detection: 83.5% across…" → a label and the measured statement. */
export function splitMetric(metric: string) {
  const at = metric.indexOf(':');
  if (at < 1 || at > 48) return { label: null, text: metric };
  return { label: metric.slice(0, at), text: metric.slice(at + 1).trim() };
}

/** The study title, named so it morphs into the case-study heading on navigation. */
export function StudyTitle({ project }: StudyProps) {
  return (
    <ViewTransition name={`study-title-${project.slug}`} share="morph">
      <span className="inline-block">{project.title}</span>
    </ViewTransition>
  );
}

/** Ruled list of measured results: the label in the condensed face, the claim beside it. */
function MetricList({ metrics, narrow }: { metrics: string[]; narrow?: boolean }) {
  return (
    <ul className="divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
      {metrics.map((metric, i) => {
        const { label, text } = splitMetric(metric);
        return (
          <li
            key={metric}
            data-reveal="wipe"
            style={{ '--reveal-end': `${50 + i * 10}%` } as CSSProperties}
            className={`grid grid-cols-1 gap-1 py-4 sm:gap-6 ${
              narrow ? 'sm:grid-cols-[9rem_1fr]' : 'sm:grid-cols-[11rem_1fr]'
            }`}
          >
            {label ? <span className="type-label pt-0.5">{label}</span> : null}
            <span
              className={`text-[0.9375rem] leading-snug text-on-surface ${label ? '' : 'sm:col-span-2'}`}
            >
              {text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Flagship study. With a screen recording, the recording takes the wide column and
 * the results sit under the thesis; without one, the results take that column.
 */
export function FeatureStudy({ project }: StudyProps) {
  const href = `/projects/${project.slug}`;
  const metrics = project.metrics.slice(0, 4);

  if (project.video) {
    return (
      <article className="group relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          {project.is_ongoing ? <OngoingMark /> : null}
          <h3 className="type-section text-[clamp(1.875rem,3.6vw,2.75rem)]">
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              <StudyTitle project={project} />
            </Link>
          </h3>
          <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-on-surface-variant text-pretty">
            {project.short_description}
          </p>
          {metrics.length > 0 ? (
            <div className="mt-8">
              <MetricList metrics={metrics} narrow />
            </div>
          ) : null}
          <div className="mt-8 space-y-6">
            <Tags project={project} count={6} />
            <StudyLinks project={project} />
          </div>
        </div>
        <StudyVideo
          video={project.video}
          title={project.title}
          className="relative z-10 self-start lg:sticky lg:top-[calc(var(--ds-nav-h)+1.5rem)] lg:col-span-7"
        />
      </article>
    );
  }

  return (
    <article className="group relative grid grid-cols-1 gap-10 lg:grid-cols-12">
      <div className="flex flex-col lg:col-span-6">
        {project.is_ongoing ? <OngoingMark /> : null}
        <h3 className="type-section text-[clamp(1.875rem,3.6vw,2.75rem)]">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            <StudyTitle project={project} />
          </Link>
        </h3>
        <p className="mt-5 max-w-[52ch] text-[1.0625rem] leading-relaxed text-on-surface-variant text-pretty">
          {project.short_description}
        </p>
        {project.credit && !project.short_description.includes(project.credit) ? (
          <p className="mt-3 text-sm text-on-surface-variant">{project.credit}</p>
        ) : null}
        <div className="mt-8 space-y-6 lg:mt-auto lg:pt-10">
          <Tags project={project} count={6} />
          <StudyLinks project={project} />
        </div>
      </div>

      {metrics.length > 0 ? (
        <div className="lg:col-span-6">
          <MetricList metrics={metrics} />
        </div>
      ) : null}
    </article>
  );
}

/** A study with a real screenshot: the plate takes the wide column. */
export function MediaStudy({ project }: StudyProps) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="group relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {project.cover_image_url ? (
        <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[var(--ds-border)] bg-surface-container shadow-[var(--ds-shadow-md)] transition-transform duration-700 ease-[var(--ds-ease-out)] [transform:perspective(1400px)_rotateX(0deg)_rotateY(0deg)] motion-safe:group-hover:[transform:perspective(1400px)_rotateX(3deg)_rotateY(-5deg)_translateY(-4px)] lg:col-span-7">
          <Image
            src={project.cover_image_url}
            alt={`${project.title}: dispatch ranking table from the running system`}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-left-top transition-transform duration-[900ms] ease-[var(--ds-ease-out)] group-hover:scale-[1.025]"
          />
        </div>
      ) : null}
      <div className="flex flex-col lg:col-span-5 lg:py-2">
        {project.is_ongoing ? <OngoingMark /> : null}
        <h3 className="type-card-title text-[clamp(1.5rem,2.6vw,2rem)]">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            <StudyTitle project={project} />
          </Link>
        </h3>
        <p className="mt-4 text-[1rem] leading-relaxed text-on-surface-variant text-pretty">
          {project.short_description}
        </p>
        <div className="mt-8 space-y-6">
          <Tags project={project} count={5} />
          <StudyLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** Index row for the remaining studies: title, summary, stack; the whole row is the link. */
export function StudyRow({ project }: StudyProps) {
  const href = `/projects/${project.slug}`;

  return (
    <article className="group relative isolate grid grid-cols-1 gap-x-10 gap-y-3 py-7 before:absolute before:inset-x-[-1rem] before:inset-y-0 before:-z-10 before:origin-left before:scale-x-[0.98] before:rounded-md before:bg-[var(--ds-chip-bg)] before:opacity-0 before:transition-[opacity,transform] before:duration-300 before:ease-[var(--ds-ease-out)] hover:before:scale-x-100 hover:before:opacity-100 lg:grid-cols-12 lg:items-baseline">
      <div className="lg:col-span-4">
        {project.is_ongoing ? <OngoingMark /> : null}
        <h3 className="type-card-title text-[1.375rem]">
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            <StudyTitle project={project} />
          </Link>
        </h3>
      </div>
      <p className="line-clamp-3 text-[0.9375rem] leading-relaxed text-on-surface-variant lg:col-span-5">
        {project.short_description}
      </p>
      <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
        <Tags project={project} count={3} />
        <span className="relative z-10 flex shrink-0 items-center gap-2">
          {project.github_repo ? (
            <a
              href={project.github_repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="flex size-8 items-center justify-center rounded-md text-on-surface-variant transition-colors hover:bg-[var(--ds-chip-bg)] hover:text-on-surface"
            >
              <GithubLogoIcon size={18} />
            </a>
          ) : null}
          <ArrowUpRightIcon
            size={18}
            aria-hidden="true"
            className="text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </article>
  );
}
