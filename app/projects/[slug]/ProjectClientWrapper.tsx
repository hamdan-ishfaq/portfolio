'use client';

import Link from 'next/link';
import { useState, ViewTransition, type ReactNode } from 'react';
import { ArrowLeftIcon } from '@phosphor-icons/react';
import { MarkdownRenderer } from '@/components/ui/MarkdownRenderer';
import { DevlogBadge } from '@/components/ui/Badge';
import { DemoRequestModal } from '@/components/public/DemoRequestModal';
import { ProjectCommentForm } from '@/components/public/ProjectCommentForm';
import { LoomVideo } from '@/components/public/LoomVideo';
import { Navbar } from '@/components/public/Navbar';
import { ProjectLink } from '@/components/public/ProjectLink';
import { StudyFigure } from '@/components/public/StudyFigure';
import { StudyMedia } from '@/components/public/StudyMedia';
import { StudyShot } from '@/components/public/StudyShot';
import { useLocale } from '@/components/providers/LocaleProvider';
import { ensureExternalUrl } from '@/lib/format-url';
import { parseLoomVideoId } from '@/lib/loom';
import { formatDate } from '@/lib/format-date';
import { getCaseStudies } from '@/lib/content/profile';
import type { DevlogEntry, GlobalSettings, Project, ProjectComment } from '@/types';

type ProjectClientWrapperProps = {
  project: Project;
  comments: ProjectComment[];
  devlogs: DevlogEntry[];
  settings: GlobalSettings | null;
  /** False for static case studies that exist only as curated copy, not as CMS records. */
  canInteract?: boolean;
};

/** Splits a write-up at its `## ` headings. Text before the first one has no heading. */
function toSections(markdown: string) {
  return markdown
    .split(/^## /m)
    .map((part, i) => {
      if (i === 0) return { heading: '', body: part.trim() };
      const end = part.indexOf('\n');
      return { heading: part.slice(0, end).trim(), body: part.slice(end).trim() };
    })
    .filter((section) => section.body);
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="entry">
      {heading ? <h2 className="type-card-title">{heading}</h2> : <span />}
      <div className="min-w-0 max-w-[46rem]">{children}</div>
    </section>
  );
}

export function ProjectClientWrapper({
  project,
  comments,
  devlogs,
  settings,
  canInteract = false,
}: ProjectClientWrapperProps) {
  const { locale, t } = useLocale();
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const studies = getCaseStudies(locale);
  const position = studies.findIndex((item) => item.slug === project.slug);
  const study = position >= 0 ? studies[position] : null;
  const next = studies[(position + 1) % studies.length];
  const loomVideoId =
    parseLoomVideoId(project.loom_video_id_demo) ?? parseLoomVideoId(project.loom_video_id_arch);
  const email = settings?.email?.trim();
  const tools = (project.tech_stack ?? []).map((tech) => tech.tag).join(', ');

  const links = [
    project.live_demo_url ? { label: t('projects.liveDemo'), href: project.live_demo_url } : null,
    project.github_repo
      ? { label: t('projectPage.codeOnGithub'), href: project.github_repo }
      : null,
    project.linkedin_url ? { label: t('common.linkedin'), href: project.linkedin_url } : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <>
      <Navbar settings={settings} />

      <ViewTransition enter="page-in" exit="page-out" default="none">
        <main id="main-content" className="flex-1">
          <header className="page-container pt-5 sm:pt-7">
            <Link
              href={study ? `/#project-${project.slug}` : '/#projects'}
              className="text-link gap-2"
            >
              <ArrowLeftIcon size={18} weight="bold" aria-hidden="true" />
              {t('projectPage.back')}
            </Link>
            <h1 className="type-hero mt-4">{project.title}</h1>
            <div className="mt-6 grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <p className="type-claim max-w-[31em]">{project.short_description}</p>
                {links.length > 0 || canInteract ? (
                  <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                    {links.map(({ label, href }, i) => (
                      <a
                        key={href}
                        href={ensureExternalUrl(href)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={i === 0 ? 'btn-primary btn' : 'text-link'}
                      >
                        {label}
                      </a>
                    ))}
                    {canInteract ? (
                      <button
                        type="button"
                        onClick={() => setDemoModalOpen(true)}
                        className="text-link cursor-pointer"
                      >
                        {t('projectPage.requestDemo')}
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>
              <div className="space-y-3 lg:pt-1">
                {study ? <p className="text-pretty">{study.standing}</p> : null}
                {tools ? (
                  <p className="text-pretty">
                    <span className="font-bold">{t('projectPage.stack')}</span> {tools}
                  </p>
                ) : null}
              </div>
            </div>
          </header>

          {study?.cover ? (
            <div className="page-container mt-10 sm:mt-12">
              <StudyShot slug={study.slug} cover={study.cover} />
            </div>
          ) : null}

          {study?.figure ? (
            <div className={`page-container ${study.cover ? 'mt-5' : 'mt-10 sm:mt-12'}`}>
              <div className="card">
                <StudyFigure slug={study.slug} figure={study.figure} />
                {study.proof.length > 0 ? (
                  <p className="mt-6 flex flex-wrap items-center gap-x-7">
                    <span>{t('projectPage.proof')}</span>
                    {study.proof.map(({ label, href }) => (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="page-container mt-5">
            <div className="card card-rows">
              {toSections(project.full_description).map(({ heading, body }) => (
                <Section key={heading || body.slice(0, 40)} heading={heading}>
                  <MarkdownRenderer content={body} />
                </Section>
              ))}

              {loomVideoId || study?.video || (!study && project.cover_image_url) ? (
                <section className="entry">
                  <h2 className="type-card-title">{t('projectPage.recording')}</h2>
                  <div className="min-w-0 lg:col-span-2">
                    {loomVideoId ? (
                      <LoomVideo videoId={loomVideoId} title={`${project.title} demo`} />
                    ) : (
                      <StudyMedia project={{ ...project, video: study?.video }} />
                    )}
                  </div>
                </section>
              ) : null}

              {devlogs.length > 0 ? (
                <Section heading={t('projectPage.devlog')}>
                  <ol className="space-y-8">
                    {devlogs.map((update) => (
                      <li key={update.id}>
                        <p className="flex flex-wrap items-center gap-3">
                          <DevlogBadge type={update.type} />
                          <span className="type-label">
                            {formatDate(update.entry_date || update.created_at)}
                          </span>
                        </p>
                        <h3 className="mt-2 font-bold">{update.title}</h3>
                        <MarkdownRenderer content={update.content} className="mt-1" />
                      </li>
                    ))}
                  </ol>
                </Section>
              ) : null}

              {canInteract ? (
                <Section heading={t('projectPage.discussion')}>
                  {comments.length === 0 ? (
                    <p>{t('projectPage.noComments')}</p>
                  ) : (
                    <ul className="space-y-6">
                      {comments.map((comment) => (
                        <li key={comment.id}>
                          <p>
                            <span className="font-bold">{comment.author_name}</span>{' '}
                            <span className="type-label">{formatDate(comment.created_at)}</span>
                          </p>
                          <p className="mt-1 break-words">{comment.content}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-6">
                    <ProjectCommentForm projectId={project.id} />
                  </div>
                </Section>
              ) : null}
            </div>
          </div>

          <nav className="page-container mt-5" aria-label={t('projectPage.next')}>
            <div className="card entry">
              <p>{t('projectPage.next')}</p>
              <div>
                <p className="type-section">{next.title}</p>
                <p className="mt-2 max-w-[46rem] text-[1.1875rem] text-pretty">{next.line}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-2 lg:justify-end">
                <ProjectLink slug={next.slug} title={next.title} className="btn-primary btn">
                  {t('projects.viewCaseStudy')}
                </ProjectLink>
                {email ? (
                  <a href={`mailto:${email}`} className="text-link">
                    {t('projectPage.getInTouch')}
                  </a>
                ) : null}
              </div>
            </div>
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
    </>
  );
}
