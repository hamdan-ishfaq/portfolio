'use client';

import Link from 'next/link';
import { useState, ViewTransition } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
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
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SiteSearch } from '@/components/public/SiteSearch';
import { splitMetric } from '@/components/public/ProjectCard';
import { EvidenceChart } from '@/components/public/EvidenceChart';
import { StudyMedia } from '@/components/public/StudyMedia';
import { getCaseStudies, pick, PROFILE } from '@/lib/content/profile';
import type { DevlogEntry, GlobalSettings, Project, ProjectComment } from '@/types';

type ProjectClientWrapperProps = {
  project: Project;
  comments: ProjectComment[];
  devlogs: DevlogEntry[];
  settings: GlobalSettings | null;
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
  settings,
  canInteract = false,
}: ProjectClientWrapperProps) {
  const { locale, t } = useLocale();
  const cvUrl = settings?.cv_file_url?.trim();
  const studies = getCaseStudies(locale);
  const position = studies.findIndex((study) => study.slug === project.slug);
  const next = position >= 0 ? studies[(position + 1) % studies.length] : studies[0];
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const loomVideoId =
    parseLoomVideoId(project.loom_video_id_demo) ?? parseLoomVideoId(project.loom_video_id_arch);
  const metrics = getMetrics(project);
  const study = position >= 0 ? studies[position] : null;
  const media = { ...project, video: study?.video, stage: study?.stage };
  const hasMedia = Boolean(media.video || media.stage || media.cover_image_url);
  const limits = PROFILE.notes.items.filter((note) => note.slug === project.slug);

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
        <dl className="glass space-y-6 p-6 sm:p-7">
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
              <dt className="type-label">{t('projectPage.stack')}</dt>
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
      <header className="site-header fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <span className="nav-fade" aria-hidden="true" />
        <span className="scroll-progress" aria-hidden="true" />
        <div className="page-container">
          <nav
            className="glass glass-bar flex h-14 items-center justify-between gap-3 rounded-full pr-2 pl-5"
            aria-label={t('a11y.mainNav')}
          >
            <Link
              href="/#projects"
              className="group inline-flex items-center gap-2 text-[0.9375rem] font-semibold whitespace-nowrap text-on-surface"
            >
              <ArrowLeftIcon
                size={16}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              {t('projectPage.back')}
            </Link>
            <div className="flex items-center gap-0.5 sm:gap-1">
              <SiteSearch settings={settings} />
              <div className="hidden sm:block">
                <LanguageToggle />
              </div>
              <ThemeToggle />
              {cvUrl ? (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('common.downloadCv')}
                  className="btn-primary inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold"
                >
                  <DownloadSimpleIcon size={16} weight="bold" />
                  <span className="sm:hidden">{t('common.cv')}</span>
                  <span className="hidden sm:inline">{t('common.downloadCv')}</span>
                </a>
              ) : null}
            </div>
          </nav>
        </div>
      </header>

      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main id="main-content" className="flex-1 pb-12">
          <header className="page-container pt-[calc(var(--ds-nav-h)+2.5rem)] sm:pt-[calc(var(--ds-nav-h)+4rem)]">
            <FadeIn immediate>
              {project.is_ongoing ? (
                <p className="type-label mb-4 flex items-center gap-2 text-secondary">
                  <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
                  {t('projects.inProgress')}
                </p>
              ) : null}
              <h1 className="type-hero max-w-[18ch] text-[clamp(2.25rem,4.6vw,4rem)]">
                <ViewTransition name={`study-title-${project.slug}`} share="morph" default="none">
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
                      className="btn-primary inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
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
                      } inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold`}
                    >
                      <Icon size={17} />
                      {label}
                    </a>
                  ))}
                </div>
              ) : null}
            </FadeIn>
          </header>

          {loomVideoId ? (
            <section className="page-container mt-12">
              <LoomVideo videoId={loomVideoId} title={`${project.title} demo`} />
            </section>
          ) : hasMedia ? (
            <section className="page-container mt-12">
              <div className="glass overflow-hidden">
                <StudyMedia project={media} preload />
              </div>
            </section>
          ) : null}

          {metrics.length > 0 ? (
            <section className="page-container mt-14" aria-label={t('projectPage.results')}>
              <FadeIn immediate>
                {project.slug === PROFILE.hero.evidence.slug ? (
                  <EvidenceChart />
                ) : (
                  <ul className="glass glass-lit grid grid-cols-1 gap-x-12 px-6 py-2 sm:px-10 md:grid-cols-2">
                    {metrics.map((metric) => {
                      const { label, text } = splitMetric(metric);
                      return (
                        <li
                          key={metric}
                          className="border-t border-[var(--ds-border)] py-5 first:border-t-0 md:[&:nth-child(2)]:border-t-0"
                        >
                          {label ? (
                            <span className="block text-[0.9375rem] font-semibold text-primary">
                              {label}
                            </span>
                          ) : null}
                          <span className="mt-1 block text-[1.0625rem] leading-snug text-on-surface text-pretty">
                            {text}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </FadeIn>
            </section>
          ) : null}

          <section className="page-container mt-16">
            {tabs.length > 1 ? <Tabs defaultTab="overview" tabs={tabs} /> : overview}
          </section>

          {limits.length > 0 ? (
            <section className="page-container mt-20">
              <h2 className="type-section text-[clamp(1.75rem,3vw,2.5rem)]">
                {t('projectPage.limits')}
              </h2>
              <ul className="mt-6 max-w-[62ch] space-y-5">
                {limits.map((note) => (
                  <li
                    key={note.id}
                    className="border-t border-[var(--ds-border-strong)] pt-5 text-[1.125rem] leading-[1.55] text-on-surface text-pretty"
                  >
                    {pick(note.text, locale)}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <nav
            className="page-container mt-20 flex flex-col gap-4 sm:flex-row sm:items-stretch"
            aria-label={t('projectPage.next')}
          >
            {next ? (
              <Link
                href={`/projects/${next.slug}`}
                className="glass glass-lit group flex flex-1 items-center justify-between gap-6 p-6 sm:p-8"
              >
                <span className="min-w-0">
                  <span className="type-label block">{t('projectPage.next')}</span>
                  <span className="type-card-title mt-1.5 block">{next.title}</span>
                </span>
                <ArrowRightIcon
                  size={24}
                  className="shrink-0 text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:translate-x-1.5"
                />
              </Link>
            ) : null}
            <Link
              href="/#contact"
              className="btn-secondary inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl px-8 text-[0.9375rem] font-semibold"
            >
              <EnvelopeSimpleIcon size={18} />
              {t('projectPage.getInTouch')}
            </Link>
          </nav>
        </main>
      </ViewTransition>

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
