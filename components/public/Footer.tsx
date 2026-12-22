'use client';

import type { GlobalSettings } from '@/types';
import { RevealText } from '@/components/motion/RevealText';
import { StretchName } from '@/components/motion/StretchName';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName, pick, PROFILE } from '@/lib/content/profile';

type FooterProps = {
  settings: GlobalSettings | null;
};

/** Closes on what is happening now, then the small print. */
export function Footer({ settings }: FooterProps) {
  const { locale, t } = useLocale();
  const year = new Date().getFullYear();
  const brandName = getDisplayName(settings?.display_name);

  const links = [
    settings?.github ? { label: t('common.github'), href: settings.github, external: true } : null,
    settings?.linkedin
      ? { label: t('common.linkedin'), href: settings.linkedin, external: true }
      : null,
    settings?.email
      ? { label: t('common.email'), href: `mailto:${settings.email}`, external: false }
      : null,
  ].filter((link): link is NonNullable<typeof link> => link !== null);

  return (
    <footer className="page-container pt-10 pb-8 sm:pt-16">
      <p className="type-label">{pick(PROFILE.now.label, locale)}</p>
      <RevealText
        as="p"
        className="mt-3 max-w-[28ch] text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.18] font-semibold tracking-[-0.025em] text-on-surface text-balance"
      >
        {pick(PROFILE.now.text, locale)}
      </RevealText>
      <StretchName
        text={brandName}
        className="mt-12 overflow-hidden text-[clamp(1.375rem,6.4vw,7.5rem)] leading-[1.1] tracking-[-0.03em] text-on-surface sm:mt-16"
      />

      <div className="mt-8 flex flex-col gap-3 border-t border-[var(--ds-border-strong)] pt-5 text-[0.9375rem] text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {brandName}. {t('footer.builtWith')}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="link-underline inline-block py-2 transition-colors hover:text-on-surface"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#main-content"
              className="link-underline inline-block py-2 transition-colors hover:text-on-surface"
            >
              {t('footer.top')}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
