'use client';

import { ProjectCard, type ProjectCardVariant } from './ProjectCard';
import { SectionHeader } from '@/components/public/SectionHeader';
import { StaggerItem } from '@/components/ui/StaggerItem';
import { useLocale } from '@/components/providers/LocaleProvider';
import { PROFILE, getCaseStudies } from '@/lib/content/profile';

/**
 * Bento slots by position. Seven studies fill the grid exactly:
 * lg (3 cols): flagship 2 + media 1, three singles, one single + one wide = 9 slots.
 * md (2 cols): flagship 2, media 2, four singles, one wide = 10 slots.
 * Any study past the plan falls back to a single cell.
 */
const SLOTS: { variant: ProjectCardVariant; className: string }[] = [
  { variant: 'feature', className: 'md:col-span-2' },
  { variant: 'media', className: 'md:col-span-2 lg:col-span-1' },
  { variant: 'default', className: '' },
  { variant: 'default', className: '' },
  { variant: 'default', className: '' },
  { variant: 'default', className: '' },
  { variant: 'wide', className: 'md:col-span-2' },
];

export function ProjectSections() {
  const { locale } = useLocale();
  const studies = getCaseStudies(locale);
  const section = PROFILE.caseStudies;

  return (
    <section className="page-container section-block" id="projects">
      <SectionHeader
        title={
          <>
            {section.titleBefore[locale]}{' '}
            <em className="type-accent-serif">{section.titleAccent[locale]}</em>
            {section.titleAfter[locale]}
          </>
        }
        lead={section.lead[locale]}
      />

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {studies.map((study, i) => {
          const slot = SLOTS[i] ?? SLOTS[2];
          return (
            <li key={study.id} className={slot.className}>
              <StaggerItem index={i % 3} className="h-full">
                <ProjectCard project={study} variant={slot.variant} />
              </StaggerItem>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
