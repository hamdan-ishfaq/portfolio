'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { StudyPanel, StudyRow } from './ProjectCard';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getCaseStudies, pick, PROFILE } from '@/lib/content/profile';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Three studies as a deck: each panel holds its place while the next slides over it and the
 * one behind steps back. The pinning is plain CSS `sticky`, so without JavaScript or motion
 * the deck still reads top to bottom. The remaining studies are an index below.
 */
export function ProjectSections() {
  const { locale, t } = useLocale();
  const deck = useRef<HTMLUListElement>(null);
  const studies = getCaseStudies(locale);
  const staged = studies.filter((study) => study.stage);
  const rest = studies.filter((study) => !study.stage);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>(':scope > li', deck.current);
        items.slice(0, -1).forEach((item, i) => {
          gsap.to(item.firstElementChild, {
            scale: 0.94,
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: items[i + 1],
              start: 'top bottom',
              end: 'top 15%',
              scrub: true,
            },
          });
        });
      });
      return () => media.revert();
    },
    { scope: deck }
  );

  return (
    <section className="page-container section-block" id="projects">
      <SectionHeader title={pick(PROFILE.caseStudies.title, locale)} />

      <ul ref={deck} className="study-deck">
        {staged.map((study) => (
          <li key={study.id}>
            <StudyPanel project={study} />
          </li>
        ))}
      </ul>

      {rest.length > 0 ? (
        <>
          <h3 className="type-card-title mt-20 mb-4 sm:mt-28">{t('projects.more')}</h3>
          <ul className="index-list">
            {rest.map((study) => (
              <li key={study.id} data-rule>
                <StudyRow project={study} />
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </section>
  );
}
