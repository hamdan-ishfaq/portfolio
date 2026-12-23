'use client';

import Link from 'next/link';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { RevealText } from '@/components/motion/RevealText';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** The limits and failures, said first. Set straight on the backdrop: this part is for reading. */
export function HonestNotes() {
  const { locale, t } = useLocale();
  const { notes } = PROFILE;

  return (
    <section id="notes" className="page-container section-block">
      <div className="grid grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-12 lg:items-end">
        <RevealText className="type-section max-w-[20ch] lg:col-span-7">
          {pick(notes.title, locale)}
        </RevealText>
        <p className="type-lead lg:col-span-5 lg:pb-1">{pick(notes.lead, locale)}</p>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 sm:mt-14 lg:grid-cols-3">
        {notes.items.map((note) => (
          <li
            key={note.id}
            className="flex flex-col border-t border-[var(--ds-border-strong)] pt-5"
          >
            <h3 className="text-[0.9375rem] font-semibold text-primary">{note.source}</h3>
            <p className="mt-3 max-w-[46ch] text-[1.125rem] leading-[1.5] text-on-surface text-pretty">
              {pick(note.text, locale)}
            </p>
            {note.slug ? (
              <Link
                href={`/projects/${note.slug}`}
                className="group mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-sm font-semibold text-on-surface-variant transition-colors hover:text-on-surface"
              >
                {t('projects.viewCaseStudy')}
                <ArrowUpRightIcon
                  size={15}
                  className="text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
