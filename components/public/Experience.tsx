'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import { CubeIcon } from '@phosphor-icons/react';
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

/** Months since year 0, so roles can be placed on one scale. */
const monthIndex = (date: Date) => date.getUTCFullYear() * 12 + date.getUTCMonth();

/** The scale the roles share: from the first month worked to the last, or to today. */
function timeline(roles: readonly { startDate: string | null; endDate: string | null }[]) {
  const now = monthIndex(new Date());
  const spans = roles.map(({ startDate, endDate }) => {
    const from = startDate ? monthIndex(new Date(startDate)) : now;
    return { from, to: Math.max(from, endDate ? monthIndex(new Date(endDate)) : now) };
  });
  const first = Math.min(...spans.map((span) => span.from));
  const count = Math.max(...spans.map((span) => span.to)) - first + 1;
  return { first, count, spans };
}

/**
 * Roles as an index, newest first. Employer, title, dates and one line on the work are always
 * visible beside the months it covers; the detail opens in place. A link to `#role-<id>` opens that role on arrival.
 */
export function Experience() {
  const { locale, t } = useLocale();
  const roles = PROFILE.experience.items;
  // Roles open independently: closing one above would move the row being read.
  const [open, setOpen] = useState<readonly string[]>([roles[0].id]);
  const toggle = (id: string) =>
    setOpen((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));
  const [labOpen, setLabOpen] = useState(false);

  useEffect(() => {
    const openFromHash = () => {
      const id = readHash().match(/^role-(.+)$/)?.[1];
      if (id) setOpen((ids) => (ids.includes(id) ? ids : [...ids, id]));
    };
    const frame = requestAnimationFrame(openFromHash);
    window.addEventListener('hashchange', openFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, []);

  const { first, count, spans } = timeline(roles);
  const monthName = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' });
  // Past a year the names would collide, so only every third month is written out.
  const step = count > 12 ? 3 : 1;

  return (
    <section
      className="page-container section-block"
      id="experience"
      style={{ '--months': count } as CSSProperties}
    >
      <div className="role-grid items-end pb-3.5">
        <SectionHeader title={pick(PROFILE.experience.title, locale)} flush />
        <span className="hidden lg:block" />
        <div className="months text-[0.9375rem] text-on-surface-variant" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span key={i}>
              {i % step === 0
                ? monthName
                    .format(new Date(Date.UTC(0, first + i, 1)))
                    .replace('.', '')
                    .slice(0, 3)
                : ''}
            </span>
          ))}
        </div>
      </div>

      <ol>
        {roles.map((role, i) => {
          const isOpen = open.includes(role.id);
          return (
            <li
              key={role.id}
              id={`role-${role.id}`}
              data-open={isOpen}
              className="row arrive scroll-mt-24"
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`role-detail-${role.id}`}
                  onClick={() => toggle(role.id)}
                  className="role-grid w-full cursor-pointer text-left font-normal"
                >
                  <span className="pt-[1.125rem] lg:pb-[1.125rem]">
                    <span className="type-row block">{role.organization}</span>
                    <span className="block">{pick(role.title, locale)}</span>
                  </span>
                  <span className="pb-[1.125rem] lg:pt-[1.125rem]">
                    <span className="block font-semibold">{pick(role.dateRange, locale)}</span>
                    <span className="block text-on-surface-variant text-pretty">
                      {pick(role.summary, locale)}
                    </span>
                  </span>
                  <span className="months month-lines items-center" aria-hidden="true">
                    <span
                      className={`role-bar ${role.isPresent ? 'bg-signal' : 'bg-bar'}`}
                      style={{
                        gridColumn: `${spans[i].from - first + 1} / ${spans[i].to - first + 2}`,
                      }}
                    />
                  </span>
                </button>
              </h3>

              <div id={`role-detail-${role.id}`} className="expander" data-open={isOpen}>
                <div inert={!isOpen}>
                  <div className="pt-1 pb-7">
                    <ul className="max-w-[62rem] list-disc space-y-2 pl-[1.1em]">
                      {role.bullets[locale].map((bullet) => (
                        <li key={bullet.slice(0, 40)} className="text-pretty">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                    {role.id === LAB_ROLE_ID ? (
                      <button
                        type="button"
                        onClick={() => setLabOpen(true)}
                        className="btn-secondary btn mt-5"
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
