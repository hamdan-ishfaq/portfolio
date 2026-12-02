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
    <footer className="instrument rounded-none shadow-none">
      <div className="page-container py-16 sm:py-24">
        <p className="type-label flex items-center gap-2.5 text-[0.875rem]">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full rounded-full bg-primary opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          {pick(PROFILE.now.label, locale)}
        </p>
        <RevealText
          as="p"
          className="mt-6 max-w-[28ch] text-[clamp(1.625rem,3.6vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-on-surface [font-stretch:108%] text-balance"
        >
          {pick(PROFILE.now.text, locale)}
        </RevealText>
        <StretchName
          text={brandName}
          className="mt-16 overflow-hidden text-[clamp(1.5rem,5.4vw,7.5rem)] leading-[0.9] tracking-[-0.02em] text-on-surface sm:mt-24"
        />
      </div>

      <div className="border-t border-[var(--ds-border)] py-6">
        <div className="page-container type-label flex flex-col gap-4 text-[0.875rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {brandName}. {t('footer.builtWith')}
          </p>
          {links.length > 0 ? (
            <ul className="flex items-center gap-6">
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
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
