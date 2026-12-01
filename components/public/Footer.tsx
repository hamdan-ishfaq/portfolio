'use client';

import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName } from '@/lib/content/profile';

type FooterProps = {
  settings: GlobalSettings | null;
};

export function Footer({ settings }: FooterProps) {
  const { t } = useLocale();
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
    <footer className="border-t border-[var(--ds-border)] py-8">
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
    </footer>
  );
}
