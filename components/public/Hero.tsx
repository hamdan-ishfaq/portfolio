'use client';

import type { CSSProperties } from 'react';
import type { GlobalSettings } from '@/types';
import { ClauseField } from '@/components/public/ClauseField';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName, pick, PROFILE } from '@/lib/content/profile';

/** Who, what, the way to the CV, and one real result drawn in full, failures included. */
export function Hero({ settings }: { settings: GlobalSettings | null }) {
  const { locale, t } = useLocale();
  const cvUrl = settings?.cv_file_url?.trim();
  const email = settings?.email?.trim();
  const links = [
    cvUrl ? { label: t('common.downloadCv'), href: cvUrl } : null,
    !cvUrl && email ? { label: t('common.emailMe'), href: `mailto:${email}` } : null,
    settings?.linkedin ? { label: t('common.linkedin'), href: settings.linkedin } : null,
    settings?.github ? { label: t('common.github'), href: settings.github } : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <section id="home" className="on-green">
      <div className="page-container pt-6 pb-12 sm:pt-12">
        <div className="name-fit">
          <h1 className="type-name">
            {getDisplayName(settings?.display_name)
              .split(/\s+/)
              .map((word, i) => (
                <span key={i}>
                  <span className="name-word">
                    <span
                      className="hero-word inline-block"
                      style={{ '--d': `${i * 0.08}s` } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>{' '}
                </span>
              ))}
          </h1>
        </div>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <p className="max-w-[46rem] flex-[1_1_26rem] text-[1.1875rem] leading-[1.45] text-pretty sm:text-[1.4375rem]">
            {pick(PROFILE.hero.statement, locale)}
          </p>
          <div className="flex flex-wrap gap-3">
            {links.map(({ label, href }, i) => (
              <a
                key={href}
                href={href}
                {...(href.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
                className={`${i === 0 ? 'btn-primary' : 'btn-secondary'} btn`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <ClauseField />
      </div>
    </section>
  );
}
