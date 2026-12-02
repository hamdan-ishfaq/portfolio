'use client';

import { FadeIn } from '@/components/ui/FadeIn';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/**
 * The story in two columns: the opening paragraph at reading-lead size beside the
 * rest. Facts and headline numbers live in the hero, so nothing repeats here.
 */
export function About() {
  const { locale } = useLocale();
  const { about } = PROFILE;
  const [opening, ...rest] = about.paragraphs[locale];

  return (
    <section className="page-container section-block" id="about">
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[var(--ds-border-strong)] pt-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="type-section">{pick(about.title, locale)}</h2>
          <FadeIn>
            <p className="mt-10 max-w-[34ch] text-[1.375rem] leading-[1.45] font-medium text-on-surface text-pretty sm:text-[1.625rem]">
              {opening}
            </p>
          </FadeIn>
        </div>
        <FadeIn
          className="space-y-5 text-[1.0625rem] leading-[1.75] text-on-surface-variant lg:col-span-6 lg:pt-[5.5rem]"
          delay={0.1}
        >
          {rest.map((paragraph, i) => (
            <p key={i} className="max-w-[62ch] text-pretty">
              {paragraph}
            </p>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
