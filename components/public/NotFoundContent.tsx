'use client';

import Link from 'next/link';
import { useLocale } from '@/components/providers/LocaleProvider';
import { LanguageToggle } from '@/components/ui/LanguageToggle';

export function NotFoundContent() {
  const { t } = useLocale();

  return (
    <main className="min-h-screen flex items-center justify-center px-lg py-2xl">
      <section className="glass-card w-full max-w-2xl rounded-2xl p-8 md:p-10 text-center space-y-6">
        <div className="flex justify-center mb-2">
          <LanguageToggle />
        </div>
        <div className="space-y-3">
          <p className="type-figure text-[4rem] text-primary">{t('notFound.code')}</p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            {t('notFound.title')}
          </h1>
          <p className="font-body-base text-body-base text-on-surface-variant max-w-prose mx-auto">
            {t('notFound.lead')}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            className="btn-primary px-6 py-3 rounded-full font-body-base font-semibold"
            href="/"
          >
            {t('common.backHome')}
          </Link>
          <Link
            className="btn-secondary px-6 py-3 rounded-full font-body-base font-semibold"
            href="/#projects"
          >
            {t('common.viewProjects')}
          </Link>
        </div>
      </section>
    </main>
  );
}
