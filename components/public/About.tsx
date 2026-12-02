'use client';

import { FadeIn } from '@/components/ui/FadeIn';
import { StaggerItem } from '@/components/ui/StaggerItem';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/**
 * Prose on the left, opened by the first paragraph at reading-lead size; on the
 * right a spec sheet of facts and the three strongest proof points.
 */
export function About() {
  const { locale } = useLocale();
  const { about, hero } = PROFILE;
  const [opening, ...rest] = about.paragraphs[locale];

  return (
    <section className="page-container section-block" id="about">
      <div className="grid grid-cols-1 gap-14 border-t border-[var(--ds-border-strong)] pt-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h2 className="type-section">{pick(about.title, locale)}</h2>
          <FadeIn className="mt-10 max-w-[60ch]">
            <p className="text-[1.3125rem] leading-[1.5] text-on-surface text-pretty sm:text-[1.5rem]">
              {opening}
            </p>
            <div className="mt-8 space-y-5 text-[1.0625rem] leading-[1.75] text-on-surface-variant">
              {rest.map((paragraph, i) => (
                <p key={i} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-5 lg:pt-[0.4rem]">
          <dl className="divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)]">
            {about.facts.map((fact, i) => (
              <StaggerItem
                key={fact.label.en}
                index={i}
                variant="fade"
                className="grid grid-cols-[8.5rem_1fr] gap-4 py-3.5"
              >
                <dt className="type-label pt-0.5">{pick(fact.label, locale)}</dt>
                <dd className="text-[0.9375rem] leading-snug text-on-surface">
                  {pick(fact.value, locale)}
                </dd>
              </StaggerItem>
            ))}
          </dl>

          <h3 className="type-label mt-10">{pick(about.highlightsTitle, locale)}</h3>
          <ul className="mt-4 space-y-5">
            {hero.proof[locale].map((item, i) => (
              <StaggerItem
                key={item.slice(0, 32)}
                as="li"
                index={i}
                className="grid grid-cols-[1.25rem_1fr] text-[0.9375rem] leading-relaxed text-on-surface-variant"
              >
                <span
                  className="mt-[0.55em] size-1.5 rounded-[1px] bg-primary"
                  aria-hidden="true"
                />
                <span className="text-pretty">{item}</span>
              </StaggerItem>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
