'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import { ProjectLink } from '@/components/public/ProjectLink';
import { StudyFigure } from '@/components/public/StudyFigure';
import { Toy } from '@/components/ui/Toy';
import { useLocale } from '@/components/providers/LocaleProvider';
import type { ToyKind } from '@/lib/three/toys';
import { getCaseStudies, pick, PROFILE, type ResolvedCaseStudy } from '@/lib/content/profile';

/** The object beside each project shown in full. */
const TOYS: Record<string, ToyKind> = {
  'jurisguard-v2': 'contract',
  docflow: 'match',
  haulrank: 'truck',
};

/** Where a project can be tried, read about and checked. */
function StudyLinks({ study, full = false }: { study: ResolvedCaseStudy; full?: boolean }) {
  const { t } = useLocale();
  const outside = [
    study.live_demo_url
      ? { label: t('projects.liveDemo'), href: study.live_demo_url, note: t('projects.demoNote') }
      : null,
    study.github_repo ? { label: t('projects.code'), href: study.github_repo } : null,
    ...(full ? study.proof.slice(0, 1) : []),
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <ul className={full ? '' : 'flex flex-wrap gap-x-7'}>
      <li>
        <ProjectLink slug={study.slug} title={study.title}>
          {t('projects.viewCaseStudy')}
        </ProjectLink>
      </li>
      {outside.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
            {link.label}
            <span className="sr-only">: {study.title}</span>
          </a>
          {'note' in link && full ? <p className="-mt-1.5 mb-1">{link.note}</p> : null}
        </li>
      ))}
    </ul>
  );
}

/**
 * A small picture of the project. Opening the case study carries it to the large one there.
 * The link repeats "Read the case study", so keyboards and screen readers skip it.
 */
function StudyThumb({ slug, cover }: { slug: string; cover: ResolvedCaseStudy['cover'] }) {
  if (!cover) return null;
  return (
    <Link href={`/projects/${slug}`} tabIndex={-1} aria-hidden="true" className="study-thumb">
      <ViewTransition name={`study-shot-${slug}`} share="morph" default="none">
        <div>
          <Image src={cover.src} alt="" fill sizes="(min-width: 1024px) 15rem, 14rem" />
        </div>
      </ViewTransition>
    </Link>
  );
}

/** A project shown with the result it is known for. */
function StudyFeature({ study, toy }: { study: ResolvedCaseStudy; toy?: ToyKind }) {
  return (
    <article id={`project-${study.slug}`} className="card scroll-mt-20">
      <div className="entry">
        <div className="flex flex-col">
          <h3 className="type-card-title">{study.title}</h3>
          {/* Only where the column beside the text would otherwise stand empty. */}
          {toy ? <Toy kind={toy} className="mt-3 hidden h-52 lg:block" /> : null}
        </div>
        <div>
          <p className="type-claim">{study.line}</p>
          <p className="mt-3 max-w-[46rem] text-pretty">{study.pitch}</p>
        </div>
        <StudyLinks study={study} full />
      </div>
      <div className="mt-10 sm:mt-14">
        <StudyFigure slug={study.slug} figure={study.figure} />
      </div>
    </article>
  );
}

/** Three projects with their results, each on its own card, then the rest as a list. */
export function ProjectSections() {
  const { locale, t } = useLocale();
  const studies = getCaseStudies(locale);
  const features = studies.filter((study) => study.pitch);
  const rest = studies.filter((study) => !study.pitch);

  return (
    <section id="projects" className="scroll-mt-20 pt-2">
      <div className="page-container">
        <h2 className="type-section mb-8 sm:mb-12">{pick(PROFILE.caseStudies.title, locale)}</h2>
        <div className="space-y-[var(--ds-card-gap)]">
          {features.map((study) => (
            <StudyFeature key={study.id} study={study} toy={TOYS[study.slug]} />
          ))}
        </div>
      </div>
      <div className="page-container py-[var(--ds-section-py)]">
        <h3 className="type-section text-[clamp(1.75rem,2.6vw,2.5rem)]">{t('projects.more')}</h3>
        <ul className="card card-rows mt-8">
          {rest.map((study) => (
            <li key={study.id} id={`project-${study.slug}`} className="entry scroll-mt-28">
              <div>
                <h4 className="type-row">{study.title}</h4>
                <StudyThumb slug={study.slug} cover={study.cover} />
              </div>
              <p className="text-[1.1875rem] leading-[1.4] text-pretty">{study.line}</p>
              <div className="lg:-mt-2">
                <StudyLinks study={study} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
