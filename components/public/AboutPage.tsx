'use client';

import { Certifications } from '@/components/public/Certifications';
import { Skills } from '@/components/public/Skills';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** The full account: background, every skill with its evidence, every credential. */
export function AboutPage() {
  const { locale } = useLocale();
  const { about } = PROFILE;
  const [opening, ...rest] = about.paragraphs[locale];

  return (
    <>
      <header className="page-container pt-[calc(var(--ds-nav-h)+3rem)] sm:pt-[calc(var(--ds-nav-h)+6rem)]">
        <h1 className="type-hero">{pick(about.title, locale)}</h1>
        <p className="mt-10 max-w-[38ch] text-[1.375rem] leading-[1.4] font-medium text-on-surface text-pretty sm:text-[1.75rem]">
          {opening}
        </p>
        <div className="mt-8 max-w-[66ch] space-y-5 text-[1.0625rem] leading-[1.75] text-on-surface-variant">
          {rest.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-[var(--ds-border-strong)] pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.facts.map((fact) => (
            <div key={fact.label.en}>
              <dt className="type-label">{pick(fact.label, locale)}</dt>
              <dd className="mt-1 font-medium text-on-surface">{pick(fact.value, locale)}</dd>
            </div>
          ))}
        </dl>
      </header>
      <Skills />
      <Certifications />
    </>
  );
}
