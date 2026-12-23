'use client';

import Link from 'next/link';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** One paragraph, the core tools by area, and the way to the full page. */
export function About() {
  const { locale, t } = useLocale();
  const { about } = PROFILE;

  return (
    <section
      className="page-container section-block grid gap-x-16 gap-y-10 lg:grid-cols-2"
      id="about"
    >
      <div>
        <SectionHeader title={pick(about.title, locale)} />
        <p className="max-w-[27em] text-[1.25rem] leading-[1.45] text-pretty sm:text-[1.5rem]">
          {pick(about.statement, locale)}
        </p>
        <Link href="/about" className="text-link mt-5">
          {t('about.more')}
        </Link>
      </div>
      <dl className="space-y-[1.375rem] lg:pt-3">
        {about.core.map((row) => (
          <div key={row.label.en}>
            <dt className="font-semibold">{pick(row.label, locale)}</dt>
            <dd className="mt-0.5 text-on-surface-variant">{pick(row.value, locale)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
