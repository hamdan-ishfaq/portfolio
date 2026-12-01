'use client';

import type { PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRightIcon, GithubLogoIcon } from '@phosphor-icons/react';
import type { ResolvedCaseStudy } from '@/lib/content/profile';
import { useLocale } from '@/components/providers/LocaleProvider';

export type ProjectCardVariant = 'feature' | 'media' | 'wide' | 'default';

type ProjectCardProps = {
  project: ResolvedCaseStudy;
  variant: ProjectCardVariant;
};

/**
 * Bento cell for one case study. The title link is stretched over the whole card;
 * secondary links (demo, GitHub) sit above it so nested anchors are never needed.
 */
export function ProjectCard({ project, variant }: ProjectCardProps) {
  const { t } = useLocale();
  const href = `/projects/${project.slug}`;
  const isFeature = variant === 'feature';
  const metrics = isFeature ? project.metrics.slice(0, 4) : [];
  const techCount = isFeature ? 6 : 4;

  // Position the spotlight on the card itself; only mouse pointers get it.
  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }

  return (
    <article
      onPointerMove={onPointerMove}
      className={`spotlight group relative flex h-full flex-col overflow-hidden rounded-xl border border-[var(--ds-border)] transition-colors duration-300 hover:border-[var(--ds-border-strong)] ${
        isFeature
          ? 'bg-[linear-gradient(160deg,color-mix(in_srgb,var(--color-primary)_9%,var(--color-surface))_0%,var(--color-surface)_55%)]'
          : 'bg-surface'
      }`}
    >
      {variant === 'media' && project.cover_image_url ? (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--ds-border)] bg-surface-container">
          <Image
            src={project.cover_image_url}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 100vw, 100vw"
            className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>
      ) : null}

      <div className={`flex flex-1 flex-col ${isFeature ? 'p-6 sm:p-8' : 'p-5 sm:p-6'}`}>
        {project.is_ongoing ? (
          <p className="mb-3 flex items-center gap-2 font-mono text-xs text-secondary">
            <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
            {t('projects.inProgress')}
          </p>
        ) : null}

        <h3
          className={
            isFeature ? 'type-card-title text-[1.75rem] sm:text-[2rem]' : 'type-card-title text-xl'
          }
        >
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>

        <p
          className={`mt-3 leading-relaxed text-on-surface-variant ${
            isFeature ? 'max-w-[56ch] text-base' : 'line-clamp-4 text-[0.9375rem]'
          }`}
        >
          {project.short_description}
        </p>

        {metrics.length > 0 ? (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {metrics.map((metric) => (
              <li
                key={metric}
                className="rounded-lg border border-[var(--ds-border)] bg-[var(--ds-chip-bg)] px-4 py-3 font-mono text-[0.8125rem] leading-snug text-on-surface"
              >
                {metric}
              </li>
            ))}
          </ul>
        ) : null}

        {project.credit && !project.short_description.includes(project.credit) ? (
          <p className="mt-4 text-sm text-on-surface-variant">{project.credit}</p>
        ) : null}

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-1.5">
            {(project.tech_stack || []).slice(0, techCount).map((tech) => (
              <li key={tech.tag} className="badge-pill">
                {tech.tag}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center justify-between gap-4 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-on-surface">
              {t('projects.viewCaseStudy')}
              <ArrowUpRightIcon
                size={15}
                className="text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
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
                  className="text-on-surface-variant transition-colors hover:text-on-surface"
                >
                  <GithubLogoIcon size={18} />
                </a>
              ) : null}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
