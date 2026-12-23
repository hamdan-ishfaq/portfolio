'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from '@phosphor-icons/react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/**
 * One paragraph whose words come up to full ink as it is scrolled through (see `.lit-text`),
 * the core tools on a line, and the way to the full page.
 */
export function About() {
  const { locale, t } = useLocale();
  const { about } = PROFILE;
  const words = pick(about.statement, locale).split(' ');

  return (
    <section className="page-container section-block" id="about">
      <h2 className="sr-only">{pick(about.title, locale)}</h2>
      <p className="lit-text">
        {words.map((word, i) => (
          <span key={i} style={{ '--i': i / words.length } as CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </p>
      <p className="mt-12 max-w-[60ch] text-[1.0625rem] leading-relaxed text-on-surface-variant">
        {t('about.core', { tools: about.core.join(', ') })}
      </p>
      <Link
        href="/about"
        className="btn-secondary group mt-8 inline-flex h-12 items-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold"
      >
        {t('about.more')}
        <ArrowRightIcon
          size={17}
          className="transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:translate-x-1"
        />
      </Link>
    </section>
  );
}
