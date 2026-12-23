'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getSkillEvidence } from '@/lib/content/evidence';
import { pick, PROFILE } from '@/lib/content/profile';

/**
 * Skills that answer the follow-up question: selecting one lists the roles and projects whose
 * own text mentions it. Skills with no such mention stay plain text rather than a dead button.
 */
export function Skills() {
  const { locale, t } = useLocale();
  const { capabilities } = PROFILE;
  const [selected, setSelected] = useState<string | null>(null);

  const evidence = useMemo(
    () =>
      new Map(
        capabilities.groups
          .flatMap((group) => group.items)
          .map((skill) => [skill, getSkillEvidence(skill, locale)])
      ),
    [capabilities, locale]
  );

  return (
    <section
      className="page-container section-block"
      id="skills"
      aria-label={pick(capabilities.aria, locale)}
    >
      <SectionHeader title={pick(capabilities.title, locale)} lead={t('skills.hint')} />

      <ul className="divide-y divide-[var(--ds-border-strong)] border-y border-[var(--ds-border-strong)]">
        {capabilities.groups.map((group) => {
          const open = selected !== null && group.items.includes(selected) ? selected : null;
          const sources = open ? (evidence.get(open) ?? []) : [];
          return (
            <li
              key={group.id}
              className="grid grid-cols-1 gap-x-10 gap-y-4 py-6 lg:grid-cols-12 lg:py-7"
            >
              <h3 className="type-card-title text-[1.1875rem] lg:col-span-4 lg:pt-1.5">
                {pick(group.title, locale)}
              </h3>
              <div className="lg:col-span-8">
                <ul className="flex flex-wrap items-center gap-2">
                  {group.items.map((skill) => {
                    const count = evidence.get(skill)?.length ?? 0;
                    if (count === 0) {
                      return (
                        <li
                          key={skill}
                          className="px-3 py-2 text-[0.9375rem] text-on-surface-variant"
                        >
                          {skill}
                        </li>
                      );
                    }
                    const isOpen = open === skill;
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`evidence-${group.id}`}
                          onClick={() => setSelected(isOpen ? null : skill)}
                          className={`min-h-11 cursor-pointer rounded-lg first-letter:uppercase border px-4 py-1.5 text-left text-[0.9375rem] font-medium transition-colors duration-200 ${
                            isOpen
                              ? 'border-primary bg-primary text-on-primary'
                              : 'border-[var(--ds-border-strong)] bg-[var(--ds-input-bg)] text-on-surface hover:border-primary hover:text-primary'
                          }`}
                        >
                          {skill}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div id={`evidence-${group.id}`} className="expander" data-open={open !== null}>
                  <div>
                    {open ? (
                      <div className="pt-5 pb-1" aria-live="polite">
                        <p className="type-label">{t('skills.usedIn', { skill: open })}</p>
                        <ul className="mt-2 flex flex-wrap gap-x-7 gap-y-1">
                          {sources.map((source) => (
                            <li key={source.id}>
                              <Link
                                href={source.href}
                                className="inline-link inline-block py-1.5 text-[1rem] font-semibold text-primary"
                              >
                                {source.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
