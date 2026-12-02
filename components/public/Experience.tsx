'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CubeIcon } from '@phosphor-icons/react';
import { SectionHeader } from '@/components/public/SectionHeader';
import { FadeIn } from '@/components/ui/FadeIn';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getExperience, pick, PROFILE } from '@/lib/content/profile';

const P2PSimulator = dynamic(
  () => import('@/components/public/P2PSimulator').then((m) => m.P2PSimulator),
  { ssr: false }
);

/** The P2P process lab belongs to the SAP work at FFC, so it opens from that role. */
const LAB_ROLE_ID = 'ffc-ict';

/**
 * Role list on the left as an ARIA tablist (arrow keys move between roles),
 * the selected role's detail on the right.
 */
export function Experience() {
  const { locale, t } = useLocale();
  const reduced = Boolean(useReducedMotion());
  const roles = getExperience(locale);
  const [selected, setSelected] = useState(0);
  const [labOpen, setLabOpen] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  // Keyboard navigation is repeated quickly, so it switches instantly (no transition).
  const [viaKeyboard, setViaKeyboard] = useState(false);

  if (roles.length === 0) return null;
  const role = roles[selected];

  /** On small screens the panel sits below the list, so bring it into view on tap. */
  function select(index: number) {
    setViaKeyboard(false);
    setSelected(index);
    if (window.matchMedia('(max-width: 1023px)').matches) {
      panelRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: roles.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + roles.length) % roles.length;
    setViaKeyboard(true);
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section className="page-container section-block" id="experience">
      <SectionHeader
        title={pick(PROFILE.experience.title, locale)}
        lead={pick(PROFILE.experience.lead, locale)}
      />

      <FadeIn className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label={t('experience.rolesAria')}
          className="flex flex-col divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)] lg:col-span-5"
        >
          {roles.map((item, i) => {
            const isSelected = i === selected;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`role-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`role-panel-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(event) => onTabKey(event, i)}
                className={`group relative grid grid-cols-[1rem_1fr_auto] items-baseline gap-x-3 px-3 py-4 text-left transition-colors duration-200 ${
                  isSelected ? 'bg-surface-container' : 'hover:bg-[var(--ds-chip-bg)]'
                }`}
              >
                <span
                  className={`size-1.5 self-center rounded-[1px] transition-[background-color,transform] duration-300 ease-[var(--ds-ease-out)] ${
                    isSelected ? 'scale-100 bg-primary' : 'scale-75 bg-[var(--ds-border-strong)]'
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`text-[1rem] font-semibold leading-snug [font-stretch:104%] ${
                    isSelected
                      ? 'text-on-surface'
                      : 'text-on-surface-variant group-hover:text-on-surface'
                  }`}
                >
                  {item.organization}
                </span>
                <span className="type-label whitespace-nowrap">{item.date_range}</span>
                <span className="col-start-2 col-span-2 mt-1 text-sm text-on-surface-variant">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <div ref={panelRef} className="scroll-mt-20 lg:col-span-7">
          <AnimatePresence mode={viaKeyboard ? 'sync' : 'wait'} initial={false}>
            <motion.div
              key={role.id}
              id={`role-panel-${role.id}`}
              role="tabpanel"
              aria-labelledby={`role-tab-${role.id}`}
              tabIndex={0}
              className="panel p-6 sm:p-9 focus-visible:outline-offset-4"
              initial={viaKeyboard ? false : { opacity: 0, transform: 'translateY(6px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              exit={viaKeyboard ? undefined : { opacity: 0, transition: { duration: 0.1 } }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="type-card-title">{role.title}</h3>
                {role.end_date === null ? (
                  <span className="type-label inline-flex items-center gap-1.5 rounded-full border border-secondary/35 bg-secondary/10 px-2.5 py-0.5 text-[0.75rem] !text-secondary">
                    <span className="size-1.5 rounded-full bg-secondary" aria-hidden="true" />
                    {t('experience.current')}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-[0.9375rem] font-medium text-on-surface">
                {role.organization}
              </p>
              <p className="type-label mt-1">
                {role.date_range}
                {role.location ? `, ${role.location}` : ''}
              </p>

              <ul className="mt-7 space-y-3.5">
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
                  className="btn-secondary mt-8 inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-medium"
                >
                  <CubeIcon size={16} className="text-primary" />
                  {t('experience.openLab')}
                </button>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </FadeIn>

      {labOpen ? <P2PSimulator isOpen onClose={() => setLabOpen(false)} /> : null}
    </section>
  );
}
