'use client';

import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName, pick, PROFILE } from '@/lib/content/profile';

/** Who, what, how to reach them, and the four facts that decide whether to read on. */
export function Hero({ settings }: { settings: GlobalSettings | null }) {
  const { locale, t } = useLocale();
  const cvUrl = settings?.cv_file_url?.trim();
  const email = settings?.email?.trim();
  const links = [
    email ? { label: t('common.emailMe'), href: `mailto:${email}` } : null,
    settings?.linkedin ? { label: t('common.linkedin'), href: settings.linkedin } : null,
    settings?.github ? { label: t('common.github'), href: settings.github } : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);
  const [first, ...rest] = getDisplayName(settings?.display_name).split(/\s+/);

  return (
    <section id="home" className="on-marker">
      <div className="page-container pt-2 pb-9 sm:pt-3">
        <div className="name-fit">
          <h1 className="type-name">
            <span>{first}</span> <span>{rest.join(' ')}</span>
          </h1>
        </div>
        <div className="mt-4 grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="max-w-[31em] text-[1.1875rem] leading-[1.4] text-pretty sm:text-[1.4375rem]">
              {pick(PROFILE.hero.statement, locale)}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
              {/* On a phone the bar above already shows it. */}
              {cvUrl ? (
                <span className="hidden sm:block">
                  <a
                    id="hero-cv"
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn"
                  >
                    {t('common.downloadCv')}
                  </a>
                </span>
              ) : null}
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  {...(href.startsWith('mailto:')
                    ? {}
                    : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="text-link"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] content-start gap-x-6 gap-y-2 sm:gap-y-3 lg:pt-1">
            {PROFILE.about.facts.map((fact) => (
              <div key={fact.label.en} className="contents">
                <dt className="font-semibold">{pick(fact.label, locale)}</dt>
                <dd>{pick(fact.value, locale)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
