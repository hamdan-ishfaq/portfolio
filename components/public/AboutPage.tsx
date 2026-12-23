'use client';

import { Certifications } from '@/components/public/Certifications';
import { Skills } from '@/components/public/Skills';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** The full account: background, every skill with its evidence, every credential. */
export function AboutPage() {
  const { locale } = useLocale();
  const { about } = PROFILE;

  return (
    <>
      <header className="page-container pt-12 sm:pt-16">
        <h1 className="type-hero">{pick(about.title, locale)}</h1>
        <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="type-claim max-w-[34em]">{pick(about.statement, locale)}</p>
            <div className="mt-5 max-w-[46rem] space-y-4">
              {about.paragraphs[locale].map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-6 gap-y-3 lg:pt-1">
            {about.facts.map((fact) => (
              <div key={fact.label.en} className="contents">
                <dt className="font-bold">{pick(fact.label, locale)}</dt>
                <dd>{pick(fact.value, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <Skills />
      <Certifications />
    </>
  );
}
