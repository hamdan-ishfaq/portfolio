'use client';

import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName } from '@/lib/content/profile';

/** The small print. Everything a visitor might still want is in the contact section above. */
export function Footer({ settings }: { settings: GlobalSettings | null }) {
  const { t } = useLocale();

  return (
    <footer className="page-container pt-10 pb-8">
      <div className="flex flex-col gap-2 border-t border-[var(--ds-border-strong)] pt-5 text-[0.9375rem] text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {getDisplayName(settings?.display_name)}
        </p>
        <a
          href="#main-content"
          className="link-underline inline-block self-start py-2 transition-colors hover:text-on-surface"
        >
          {t('footer.top')}
        </a>
      </div>
    </footer>
  );
}
