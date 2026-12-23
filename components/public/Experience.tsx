'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { SectionHeader } from '@/components/public/SectionHeader';
import { ProjectLink } from '@/components/public/ProjectLink';
import { useLocale } from '@/components/providers/LocaleProvider';
import { readHash } from '@/lib/hash';
import { pick, PROFILE } from '@/lib/content/profile';

const P2PSimulator = dynamic(
  () => import('@/components/public/P2PSimulator').then((m) => m.P2PSimulator),
  { ssr: false }
);

/** The SAP process walkthrough belongs to the work at FFC, so it opens from that role. */
const LAB_ROLE_ID = 'ffc-ict';

/**
 * Every role in full, newest first: who and when, what was done, and with what. Nothing is
 * folded away, so a reader can skim it and the browser's own search finds all of it.
 */
export function Experience() {
  const { locale, t } = useLocale();
  const [labOpen, setLabOpen] = useState(false);

  // A link to `#role-<id>` marks that role on arrival.
  useEffect(() => {
    const mark = () => {
      const id = readHash();
      if (!id.startsWith('role-')) return;
      const el = document.getElementById(id);
      el?.addEventListener('animationend', () => el.classList.remove('arrived'), { once: true });
      el?.classList.add('arrived');
    };
    mark();
    window.addEventListener('hashchange', mark);
    return () => window.removeEventListener('hashchange', mark);
  }, []);

  return (
    <section className="page-container section-block scroll-mt-10" id="experience">
      <SectionHeader
        title={pick(PROFILE.experience.title, locale)}
        lead={pick(PROFILE.experience.lead, locale)}
      />
      <ol className="space-y-12 sm:space-y-14">
        {PROFILE.experience.items.map((role) => (
          <li key={role.id} id={`role-${role.id}`} className="entry scroll-mt-28">
            <div>
              <h3 className="type-row">{role.organization}</h3>
              <p>{pick(role.title, locale)}</p>
              <p className="text-on-surface-variant">{pick(role.dateRange, locale)}</p>
            </div>
            <div>
              <p className="type-claim">{pick(role.summary, locale)}</p>
              {role.bullets[locale].length > 0 ? (
                <ul className="mt-3 max-w-[46rem] list-disc space-y-1.5 pl-[1.1em]">
                  {role.bullets[locale].map((bullet) => (
                    <li key={bullet.slice(0, 40)} className="text-pretty">
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
              {role.project || role.id === LAB_ROLE_ID ? (
                <div className="mt-2 flex flex-wrap gap-x-7">
                  {role.id === LAB_ROLE_ID ? (
                    <button
                      type="button"
                      onClick={() => setLabOpen(true)}
                      className="text-link cursor-pointer text-left"
                    >
                      {t('experience.openLab')}
                    </button>
                  ) : null}
                  {role.project ? (
                    <ProjectLink slug={role.project}>{t('experience.project')}</ProjectLink>
                  ) : null}
                </div>
              ) : null}
            </div>
            <p className="text-on-surface-variant lg:pt-1">
              <span className="sr-only">{t('experience.tools')}: </span>
              {role.tools.join(', ')}
            </p>
          </li>
        ))}
      </ol>

      {labOpen ? <P2PSimulator isOpen onClose={() => setLabOpen(false)} /> : null}
    </section>
  );
}
