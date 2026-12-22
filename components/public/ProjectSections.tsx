'use client';

import { FeatureStudy, MediaStudy, StudyRow } from './ProjectCard';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { PROFILE, getCaseStudies } from '@/lib/content/profile';

/**
 * Work reads like a report's contents: the flagship study first with its results,
 * any study with a real screenshot given a plate, the rest as an index of rows.
 */
export function ProjectSections() {
  const { locale } = useLocale();
  const studies = getCaseStudies(locale);
  const section = PROFILE.caseStudies;
  if (studies.length === 0) return null;

  const [flagship, ...others] = studies;
  const withMedia = others.filter((study) => study.cover_image_url);
  const indexed = others.filter((study) => !study.cover_image_url);

  return (
    <section className="page-container section-block" id="projects">
      <SectionHeader
        title={`${section.titleBefore[locale]} ${section.titleAccent[locale]}${section.titleAfter[locale]}`}
        lead={section.lead[locale]}
      />

      <div className="space-y-5 sm:space-y-6">
        <FeatureStudy project={flagship} />
        {withMedia.map((study) => (
          <MediaStudy key={study.id} project={study} />
        ))}
      </div>

      {indexed.length > 0 ? (
        <ul
          className="glass glass-lit mt-5 divide-y divide-[var(--ds-border)] px-6 py-2 sm:mt-6 sm:px-10"
          data-reveal="glass"
        >
          {indexed.map((study) => (
            <li key={study.id}>
              <StudyRow project={study} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
