'use client';

import { useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import { CubeIcon } from '@phosphor-icons/react';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getExperience, pick, PROFILE } from '@/lib/content/profile';

const P2PSimulator = dynamic(
  () => import('@/components/public/P2PSimulator').then((m) => m.P2PSimulator),
  { ssr: false }
);

/** The P2P process lab belongs to the work at FFC, so it opens from that role. */
const LAB_ROLE_ID = 'ffc-ict';

/** Whole months from start to end (inclusive); open roles count up to today. */
function monthsBetween(start: string, end: string | null) {
  if (!start) return null;
  const from = new Date(start);
  const to = end ? new Date(end) : new Date();
  const months = (to.getFullYear() - from.getFullYear()) * 12 + to.getMonth() - from.getMonth() + 1;
  return Math.max(months, 1);
}

/**
 * Every role open at once, newest first, on a single rail: dates and length on
 * the left, organisation, title and every bullet on the right. Nothing hides
 * behind a click, so a reader scanning tenure sees all of it in one pass.
 */
export function Experience() {
  const { locale, t } = useLocale();
  const roles = getExperience(locale);
  const [labOpen, setLabOpen] = useState(false);
  if (roles.length === 0) return null;

  return (
    <section className="page-container section-block" id="experience">
      <SectionHeader
        title={pick(PROFILE.experience.title, locale)}
        lead={pick(PROFILE.experience.lead, locale)}
      />

      <ol className="relative">
        {roles.map((role, i) => {
          const months = monthsBetween(role.start_date, role.end_date);
          const isCurrent = role.end_date === null;
          return (
            <li
              key={role.id}
              data-reveal="rise"
              style={{ '--reveal-shift': '14px', '--reveal-end': '40%' } as CSSProperties}
              className="group/role relative grid grid-cols-[1.25rem_1fr] gap-x-4 pb-12 last:pb-0 lg:grid-cols-[13rem_1.25rem_1fr] lg:gap-x-8"
            >
              {/* Dates and length; on small screens they sit above the title. */}
              <div className="col-start-2 lg:col-start-1 lg:row-start-1 lg:pt-1 lg:text-right">
                <p className="type-label text-[0.875rem]">{role.date_range}</p>
                {months ? (
                  <p className="type-figure mt-1 text-[0.8125rem] text-primary">
                    {t('experience.months', { n: months })}
                  </p>
                ) : null}
              </div>

              {/* The rail: a dot per role joined by a hairline. */}
              <div
                className="col-start-1 row-span-2 row-start-1 flex justify-center lg:col-start-2 lg:row-span-1"
                aria-hidden="true"
              >
                <span
                  className={`relative z-10 mt-1.5 size-3 rounded-full border-2 transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover/role:scale-125 ${
                    isCurrent
                      ? 'border-primary bg-primary'
                      : 'border-[var(--ds-border-strong)] bg-background'
                  }`}
                />
                {i < roles.length - 1 ? (
                  <span className="absolute top-5 bottom-0 w-px bg-[var(--ds-border-strong)]" />
                ) : null}
              </div>

              <div className="col-start-2 mt-3 min-w-0 lg:col-start-3 lg:row-start-1 lg:mt-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="type-card-title text-[1.375rem]">{role.organization}</h3>
                  {isCurrent ? (
                    <span className="type-label inline-flex items-center gap-1.5 rounded-full border border-secondary/35 bg-secondary/10 px-2.5 py-0.5 text-[0.75rem] !text-secondary">
                      <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
                      {t('experience.current')}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-[1rem] font-medium text-on-surface">
                  {role.title}
                  {role.location ? (
                    <span className="font-normal text-on-surface-variant"> · {role.location}</span>
                  ) : null}
                </p>

                <ul className="mt-4 max-w-[78ch] space-y-2.5">
                  {role.description.map((bullet) => (
                    <li
                      key={bullet.slice(0, 40)}
                      className="relative pl-5 text-[0.9375rem] leading-relaxed text-on-surface-variant text-pretty before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2.5 before:bg-primary"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>

                {role.id === LAB_ROLE_ID ? (
                  <button
                    type="button"
                    onClick={() => setLabOpen(true)}
                    className="btn-secondary mt-6 inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium"
                  >
                    <CubeIcon size={16} className="text-primary" />
                    {t('experience.openLab')}
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      {labOpen ? <P2PSimulator isOpen onClose={() => setLabOpen(false)} /> : null}
    </section>
  );
}
