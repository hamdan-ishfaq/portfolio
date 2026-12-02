'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, ViewTransition } from 'react';
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  PlayCircleIcon,
} from '@phosphor-icons/react';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';
import { DevlogBadge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { DemoRequestModal } from '@/components/public/DemoRequestModal';
import { ProjectCommentForm } from '@/components/public/ProjectCommentForm';
import { LoomVideo } from '@/components/public/LoomVideo';
import { FadeIn } from '@/components/ui/FadeIn';
import { ensureExternalUrl } from '@/lib/format-url';
import { parseLoomVideoId } from '@/lib/loom';
import { formatDate } from '@/lib/format-date';
import { useLocale } from '@/components/providers/LocaleProvider';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { splitMetric } from '@/components/public/ProjectCard';
import { StudyVideo } from '@/components/public/StudyVideo';
import type { StudyVideo as StudyVideoData } from '@/lib/content/profile';
import type { Project, ProjectComment, DevlogEntry } from '@/types';

type ProjectClientWrapperProps = {
  project: Project;
  comments: ProjectComment[];
  devlogs: DevlogEntry[];
  /** False for static case studies that exist only as curated copy, not as CMS records. */
  canInteract?: boolean;
};

/** Static case studies carry benchmark lines; CMS projects do not. */
function getMetrics(project: Project): string[] {
  const metrics = (project as Project & { metrics?: unknown }).metrics;
  return Array.isArray(metrics) ? metrics.filter((m): m is string => typeof m === 'string') : [];
}

export function ProjectClientWrapper({
  project,
  comments,
  devlogs,
  canInteract = false,
}: ProjectClientWrapperProps) {
  const { t } = useLocale();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const loomVideoId =
    parseLoomVideoId(project.loom_video_id_demo) ?? parseLoomVideoId(project.loom_video_id_arch);
  const metrics = getMetrics(project);
  const video = (project as Project & { video?: StudyVideoData }).video;

  const links = [
    project.live_demo_url
      ? { label: t('projectPage.liveDemo'), href: project.live_demo_url, icon: ArrowUpRightIcon }
      : null,
    project.github_repo
      ? { label: t('common.github'), href: project.github_repo, icon: GithubLogoIcon }
      : null,
    project.linkedin_url
      ? { label: t('common.linkedin'), href: project.linkedin_url, icon: LinkedinLogoIcon }
      : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  const timeline = [
    project.project_start_date ? formatDate(project.project_start_date) : null,
    project.is_ongoing
      ? t('common.present')
      : project.project_end_date
        ? formatDate(project.project_end_date)
        : null,
  ]
    .filter(Boolean)
    .join(' - ');

  const overview = (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
      <div className="min-w-0 lg:col-span-8">
        <MarkdownRenderer content={project.full_description} className="max-w-[68ch]" />
      </div>
      <aside className="lg:col-span-4">
        <dl className="space-y-6 border-t border-[var(--ds-border-strong)] pt-5">
          <div>
            <dt className="type-label">{t('projectPage.status')}</dt>
            <dd className="mt-1.5 text-[0.9375rem] capitalize text-on-surface">
              {project.is_ongoing ? t('projects.inProgress') : project.project_status}
            </dd>
          </div>
          {timeline ? (
            <div>
              <dt className="type-label">{t('projectPage.timeline')}</dt>
              <dd className="mt-1.5 text-[0.9375rem] text-on-surface">{timeline}</dd>
            </div>
          ) : null}
          {(project.tech_stack || []).length > 0 ? (
            <div>
              <dt className="type-label">Stack</dt>
              <dd className="mt-2.5">
                <ul className="flex flex-wrap gap-1.5">
                  {(project.tech_stack || []).map((tech) => (
                    <li key={tech.tag} className="badge-pill">
                      {tech.tag}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </aside>
    </div>
  );

  const devlog = (
    <ol className="max-w-3xl space-y-8">
      {devlogs.map((update) => (
        <li key={update.id} className="border-l border-[var(--ds-border-strong)] pl-6">
          <div className="flex flex-wrap items-center gap-3">
            <DevlogBadge type={update.type} />
            <span className="type-label">{formatDate(update.entry_date || update.created_at)}</span>
          </div>
          <h3 className="mt-3 text-base font-semibold text-on-surface">{update.title}</h3>
          <MarkdownRenderer content={update.content} className="mt-2 text-on-surface-variant" />
        </li>
      ))}
    </ol>
  );

  const discussion = (
    <div className="max-w-3xl space-y-8">
      <ProjectCommentForm projectId={project.id} />
      {comments.length === 0 ? (
        <p className="text-on-surface-variant">{t('projectPage.noComments')}</p>
      ) : (
        <ul className="divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
          {comments.map((comment) => (
            <li key={comment.id} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-on-surface">{comment.author_name}</span>
                <span className="type-label">{formatDate(comment.created_at)}</span>
              </div>
              <p className="mt-2 break-words text-[0.9375rem] text-on-surface-variant">
                {comment.content}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  // Tabs only earn their place when there is more than the write-up to show.
  const tabs = [
    { id: 'overview', label: t('projectPage.overview'), content: overview },
    ...(devlogs.length > 0
      ? [{ id: 'devlog', label: t('projectPage.devlog'), content: devlog }]
      : []),
    ...(canInteract
      ? [{ id: 'discussion', label: t('projectPage.discussion'), content: discussion }]
      : []),
  ];

  return (
    <div className="public-page">
      <nav className="public-page-nav">
        <div className="page-container flex h-16 items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm text-on-surface-variant transition-colors hover:text-on-surface"
          >
            <ArrowLeftIcon
              size={16}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            {t('projectPage.back')}
          </Link>
          <LanguageToggle />
        </div>
      </nav>

      <main id="main-content" className="flex-1 pb-24">
        <header className="page-container pt-14 sm:pt-20">
          <FadeIn immediate>
            {project.is_ongoing ? (
              <p className="type-label mb-4 flex items-center gap-2 text-secondary">
                <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
                {t('projects.inProgress')}
              </p>
            ) : null}
            <h1 className="type-hero max-w-[18ch] text-[clamp(2.25rem,5vw,3.75rem)]">
              <ViewTransition name={`study-title-${project.slug}`} share="morph">
                <span className="inline-block">{project.title}</span>
              </ViewTransition>
            </h1>
            <p className="type-lead mt-6 max-w-[64ch]">{project.short_description}</p>

            {links.length > 0 || canInteract ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {canInteract ? (
                  <button
                    type="button"
                    onClick={() => setDemoModalOpen(true)}
                    className="btn-primary inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium"
                  >
                    <PlayCircleIcon size={18} />
                    {t('projectPage.requestDemo')}
                  </button>
                ) : null}
                {links.map(({ label, href, icon: Icon }, i) => (
                  <a
                    key={href}
                    href={ensureExternalUrl(href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${
                      i === 0 && !canInteract ? 'btn-primary' : 'btn-secondary'
                    } inline-flex h-11 items-center gap-2 rounded-md px-5 text-sm font-medium`}
                  >
                    <Icon size={17} />
                    {label}
                  </a>
                ))}
              </div>
            ) : null}
          </FadeIn>
        </header>

        {metrics.length > 0 ? (
          <section className="page-container mt-14" aria-label="Results">
            <FadeIn>
              <ul className="instrument grid grid-cols-1 gap-px overflow-hidden bg-[var(--ds-panel-rule)] md:grid-cols-2">
                {metrics.map((metric) => {
                  const { label, text } = splitMetric(metric);
                  return (
                    <li
                      key={metric}
                      className="bg-[var(--ds-panel)] px-6 py-5 sm:px-7 sm:py-6 md:[&:last-child:nth-child(odd)]:col-span-2"
                    >
                      {label ? (
                        <span className="type-label block text-[var(--ds-signal)]">{label}</span>
                      ) : null}
                      <span className="mt-1.5 block text-[1rem] leading-snug text-[var(--ds-panel-ink)] text-pretty">
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </FadeIn>
          </section>
        ) : null}

        {video ? (
          <section className="page-container mt-14">
            <StudyVideo video={video} title={project.title} />
          </section>
        ) : null}

        {loomVideoId ? (
          <section className="page-container mt-14">
            <LoomVideo videoId={loomVideoId} title={`${project.title} demo`} />
          </section>
        ) : project.cover_image_url ? (
          <section className="page-container mt-14">
            <div className="relative aspect-[12/5] overflow-hidden rounded-xl border border-[var(--ds-border)] bg-surface-container">
              <Image
                src={project.cover_image_url}
                alt={`${project.title} screenshot`}
                fill
                sizes="(min-width: 1216px) 1152px, 100vw"
                className="object-cover object-left-top"
                preload
              />
            </div>
          </section>
        ) : null}

        <section className="page-container mt-16">
          {tabs.length > 1 ? <Tabs defaultTab="overview" tabs={tabs} /> : overview}
        </section>
      </main>

      {canInteract ? (
        <DemoRequestModal
          isOpen={demoModalOpen}
          onClose={() => setDemoModalOpen(false)}
          projectId={project.id}
          projectTitle={project.title}
        />
      ) : null}
    </div>
  );
}
