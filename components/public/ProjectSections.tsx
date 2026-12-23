'use client';

import { StudyClose, StudyRow, StudySide, StudyTool } from './ProjectCard';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getCaseStudies, pick, PROFILE } from '@/lib/content/profile';

/** Three projects, each shown the way it is best understood, then the rest as a list. */
export function ProjectSections() {
  const { locale, t } = useLocale();
  const studies = getCaseStudies(locale);
  const views = { side: StudySide, close: StudyClose, tool: StudyTool };
  const rest = studies.filter((study) => !study.view);

  return (
    <section className="page-container section-block" id="projects">
      <SectionHeader title={pick(PROFILE.caseStudies.title, locale)} />

      <div className="space-y-20 sm:space-y-24">
        {studies.map((study) => {
          const View = study.view ? views[study.view] : null;
          return View ? <View key={study.id} project={study} /> : null;
        })}

        <div>
          <h3 className="type-study mb-4">{t('projects.more')}</h3>
          <ul>
            {rest.map((study) => (
              <li key={study.id}>
                <StudyRow project={study} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
