'use client';

import type { GlobalSettings } from '@/types';
import { RevealText } from '@/components/motion/RevealText';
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
    <footer className="border-t border-[var(--ds-border)]">
      <div className="page-container py-16 sm:py-24">
        <p className="flex items-center gap-2.5 font-mono text-xs text-on-surface-variant">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {pick(PROFILE.now.label, locale)}
        </p>
        <RevealText
          as="p"
          className="mt-5 max-w-[30ch] text-[clamp(1.5rem,3.4vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.03em] text-on-surface"
        >
          {pick(PROFILE.now.text, locale)}
        </RevealText>
      </div>

      <div className="border-t border-[var(--ds-border)] py-6">
        <div className="page-container flex flex-col gap-4 text-sm text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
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
                    className="link-underline transition-colors hover:text-on-surface"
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
