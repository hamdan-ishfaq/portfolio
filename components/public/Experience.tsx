'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { CubeIcon, PlusIcon } from '@phosphor-icons/react';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { readHash } from '@/lib/hash';
import { pick, PROFILE } from '@/lib/content/profile';

const P2PSimulator = dynamic(
  () => import('@/components/public/P2PSimulator').then((m) => m.P2PSimulator),
  { ssr: false }
);

/** The P2P process lab belongs to the work at FFC, so it opens from that role. */
const LAB_ROLE_ID = 'ffc-ict';

/**
 * Roles as an index, newest first. Employer, title, dates and one line on the work are always
 * visible; the detail opens in place. A link to `#role-<id>` opens that role on arrival.
 */
export function Experience() {
  const { locale, t } = useLocale();
  const roles = PROFILE.experience.items;
  const [open, setOpen] = useState<string | null>(null);
  const [labOpen, setLabOpen] = useState(false);

  useEffect(() => {
    const openFromHash = () => {
      const id = readHash().match(/^role-(.+)$/)?.[1];
      if (id) setOpen(id);
    };
    const frame = requestAnimationFrame(openFromHash);
    window.addEventListener('hashchange', openFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, []);

  return (
    <section className="page-container section-block" id="experience">
      <SectionHeader title={pick(PROFILE.experience.title, locale)} />

      <ol className="index-list">
        {roles.map((role) => {
          const isOpen = open === role.id;
          return (
            <li
              key={role.id}
              id={`role-${role.id}`}
              data-rule
              data-open={isOpen}
              className="arrive scroll-mt-28"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`role-detail-${role.id}`}
                  onClick={() => setOpen(isOpen ? null : role.id)}
                  className="index-row group w-full text-left"
                >
                  <span className="lg:w-[38%] lg:shrink-0">
                    <span className="type-card-title block">{role.organization}</span>
                    <span className="mt-1.5 block text-[1rem] leading-snug text-on-surface">
                      {pick(role.title, locale)}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1 text-[1.0625rem] leading-snug text-on-surface-variant text-pretty">
                    {pick(role.summary, locale)}
                  </span>
                  <span className="type-label shrink-0 lg:w-44 lg:text-right">
                    {pick(role.dateRange, locale)}
                  </span>
                  <PlusIcon
                    size={20}
                    aria-hidden="true"
                    className={`absolute top-8 right-0 shrink-0 text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] lg:static ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  />
                </button>
              </h3>

              <div id={`role-detail-${role.id}`} className="expander" data-open={isOpen}>
                <div inert={!isOpen}>
                  <div className="pb-10 lg:pl-[calc(38%+2.5rem)]">
                    <ul className="max-w-[64ch] space-y-3">
                      {role.bullets[locale].map((bullet) => (
                        <li
                          key={bullet.slice(0, 40)}
                          className="relative pl-5 text-[1rem] leading-relaxed text-on-surface-variant text-pretty before:absolute before:top-[0.65em] before:left-0 before:size-1.5 before:rounded-full before:bg-primary/60"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    {role.id === LAB_ROLE_ID ? (
                      <button
                        type="button"
                        onClick={() => setLabOpen(true)}
                        className="btn-secondary mt-6 inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium"
                      >
                        <CubeIcon size={16} className="text-primary" />
                        {t('experience.openLab')}
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {labOpen ? <P2PSimulator isOpen onClose={() => setLabOpen(false)} /> : null}
    </section>
  );
}
