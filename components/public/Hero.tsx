'use client';

import type { GlobalSettings } from '@/types';
import { Toy } from '@/components/ui/Toy';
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
    <section id="home">
      <div className="page-container pt-8 pb-2 sm:pt-12">
        <div className="name-fit">
          <h1 className="type-name">
            <span>{first}</span> <span>{rest.join(' ')}</span>
          </h1>
        </div>
        <div className="mt-6 grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="lg:pt-8">
            <p className="max-w-[31em] text-[1.1875rem] leading-[1.4] text-pretty sm:text-[1.4375rem]">
              {pick(PROFILE.hero.statement, locale)}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2">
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
          <figure className="-mt-4 lg:-mt-8">
            <Toy kind="laptop" className="h-64 sm:h-80 xl:h-[23rem]" />
            <figcaption className="mx-auto w-fit rounded-3xl bg-[var(--glass)] px-4 py-1 text-center text-balance">
              {t('toys.hint')}
            </figcaption>
          </figure>
        </div>
        <dl className="facts facts-row mt-8 sm:mt-10">
          {PROFILE.about.facts.map((fact) => (
            <div key={fact.label.en}>
              <dt>{pick(fact.label, locale)}</dt>
              <dd>{pick(fact.value, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
