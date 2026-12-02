'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { RevealText } from '@/components/motion/RevealText';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/**
 * The limits and failures, said first. Printed on the graphite instrument stock so
 * the section reads as a different sheet of the report: an errata page in a grid.
 */
export function HonestNotes() {
  const { locale, t } = useLocale();
  const { notes } = PROFILE;

  return (
    <section id="notes" className="instrument rounded-none shadow-none">
      <div className="page-container section-block">
        <div className="grid grid-cols-1 gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
          <RevealText className="type-section max-w-[18ch] lg:col-span-7">
            {pick(notes.title, locale)}
          </RevealText>
          <p className="type-lead lg:col-span-5 lg:pb-1.5">{pick(notes.lead, locale)}</p>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-[var(--ds-panel-rule)] sm:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {notes.items.map((note, i) => (
            <li
              key={note.id}
              data-reveal="fade"
              style={{ '--reveal-end': `${45 + (i % 2) * 15}%` } as CSSProperties}
              className="flex flex-col bg-[var(--ds-panel)] p-6 sm:p-9"
            >
              <p className="type-label text-[var(--ds-signal)]">{note.source}</p>
              <p className="mt-5 max-w-[40ch] text-[1.1875rem] font-medium leading-[1.45] tracking-[-0.01em] text-[var(--ds-panel-ink)] text-pretty sm:text-[1.3125rem]">
                {pick(note.text, locale)}
              </p>
              {note.slug ? (
                <Link
                  href={`/projects/${note.slug}`}
                  className="group mt-auto inline-flex items-center gap-1.5 self-start pt-8 text-sm font-semibold text-[var(--ds-panel-ink-2)] transition-colors hover:text-[var(--ds-panel-ink)]"
                >
                  {t('projects.viewCaseStudy')}
                  <ArrowUpRightIcon
                    size={15}
                    className="text-[var(--ds-signal)] transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
