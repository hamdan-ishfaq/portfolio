'use client';

import Link from 'next/link';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** Tools by area, each beside the work that used them. */
export function ToolsUsed() {
  const { locale, t } = useLocale();

  return (
    <dl className="space-y-5">
      {PROFILE.about.core.map((row) => (
        <div key={row.label.en} className="grid gap-x-8 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
          <dt className="font-bold">{pick(row.label, locale)}</dt>
          <dd>
            {row.tools}
            <span className="block text-on-surface-variant">
              {t('about.usedAt')}{' '}
              {row.used.map(({ label, href }, i) => (
                <span key={href}>
                  {i > 0 ? ', ' : ''}
                  {/* Role links are plain anchors, so the browser fires `hashchange`. */}
                  {href.startsWith('/#') ? (
                    <a href={href} className="inline-link">
                      {label}
                    </a>
                  ) : (
                    <Link href={href} className="inline-link">
                      {label}
                    </Link>
                  )}
                </span>
              ))}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** One paragraph, the tools with where each was used, and the way to the full page. */
export function About() {
  const { locale, t } = useLocale();
  const { about } = PROFILE;

  return (
    <section className="bg-row scroll-mt-10" id="about">
      <div className="page-container grid gap-x-16 gap-y-10 py-[var(--ds-section-py)] lg:grid-cols-2">
        <div>
          <h2 className="type-section">{pick(about.title, locale)}</h2>
          <p className="type-claim mt-6 max-w-[31em]">{pick(about.statement, locale)}</p>
          <Link href="/about" className="text-link mt-4">
            {t('about.more')}
          </Link>
        </div>
        <div className="lg:pt-2">
          <ToolsUsed />
        </div>
      </div>
    </section>
  );
}
