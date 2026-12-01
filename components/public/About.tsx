'use client';

import { FadeIn } from '@/components/ui/FadeIn';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** Prose on the left; quick facts and three proof points in a quieter column on the right. */
export function About() {
  const { locale } = useLocale();
  const { about, hero } = PROFILE;

  return (
    <section className="page-container section-block border-t border-[var(--ds-border)]" id="about">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <FadeIn className="lg:col-span-7">
          <h2 className="type-section">{pick(about.title, locale)}</h2>
          <div className="mt-8 max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.75] text-on-surface-variant">
            {about.paragraphs[locale].map((paragraph, i) => (
              <p key={i} className={`text-pretty ${i === 0 ? 'text-on-surface' : ''}`}>
                {paragraph}
              </p>
            ))}
          </div>
        </FadeIn>

        <FadeIn className="lg:col-span-5 lg:pt-2" delay={0.08}>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-b border-[var(--ds-border)] pb-8">
            {about.facts.map((fact) => (
              <div key={fact.label.en}>
                <dt className="type-label">{pick(fact.label, locale)}</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-snug text-on-surface">
                  {pick(fact.value, locale)}
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 text-sm font-medium text-on-surface">
            {pick(about.highlightsTitle, locale)}
          </h3>
          <ul className="mt-4 space-y-4">
            {hero.proof[locale].map((item) => (
              <li
                key={item.slice(0, 32)}
                className="border-l-2 border-primary/70 pl-4 text-[0.9375rem] leading-relaxed text-on-surface-variant"
              >
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
