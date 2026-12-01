'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { RevealText } from '@/components/motion/RevealText';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The limits and failures, said first. On large screens with motion allowed the
 * section pins and the notes pan sideways with the scroll; everywhere else the
 * row is a native, swipeable scroll-snap strip.
 */
export function HonestNotes() {
  const { locale, t } = useLocale();
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const { notes } = PROFILE;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const rail = track.current;
        if (!rail || !pin.current) return;
        rail.dataset.pan = 'on';
        const distance = () => rail.scrollWidth - window.innerWidth;

        gsap.to(rail, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: pin.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          delete rail.dataset.pan;
        };
      });
      return () => mm.revert();
    },
    { scope: section }
  );

  return (
    <section
      ref={section}
      id="notes"
      className="border-y border-[var(--ds-border)] bg-surface-container-low"
    >
      <div ref={pin} className="flex min-h-[100dvh] flex-col justify-center py-20 lg:py-0">
        <div className="page-container">
          <RevealText className="type-section max-w-[22ch]">{pick(notes.title, locale)}</RevealText>
          <p className="type-lead mt-4">{pick(notes.lead, locale)}</p>
        </div>

        <ul ref={track} className="notes-rail mt-12 flex gap-4 sm:gap-5">
          {notes.items.map((note) => (
            <li
              key={note.id}
              className="flex w-[min(84vw,27rem)] shrink-0 lg:w-[31rem] snap-start flex-col justify-between rounded-xl border border-[var(--ds-border)] bg-surface p-6 sm:p-8 lg:min-h-[22rem]"
            >
              <p className="font-mono text-xs text-primary">{note.source}</p>
              <p className="mt-6 text-[1.3125rem] font-medium leading-[1.4] tracking-[-0.015em] text-on-surface text-pretty sm:text-[1.4375rem]">
                {pick(note.text, locale)}
              </p>
              {note.slug ? (
                <Link
                  href={`/projects/${note.slug}`}
                  className="group mt-8 inline-flex items-center gap-1.5 self-start text-sm text-on-surface-variant transition-colors hover:text-on-surface"
                >
                  {t('projects.viewCaseStudy')}
                  <ArrowUpRightIcon
                    size={15}
                    className="text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              ) : (
                <span className="mt-8" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
