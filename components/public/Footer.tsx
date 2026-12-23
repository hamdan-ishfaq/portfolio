'use client';

import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getDisplayName } from '@/lib/content/profile';

/** The small print. Everything a visitor might still want is in the contact section above. */
export function Footer({
  settings,
  onMarker = false,
}: {
  settings: GlobalSettings | null;
  /** On the home page it closes the contact block above it. */
  onMarker?: boolean;
}) {
  const { t } = useLocale();

  return (
    <footer className={onMarker ? 'on-marker' : 'border-t border-[var(--ds-border)]'}>
      <div className="page-container flex flex-col gap-2 py-8 text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {getDisplayName(settings?.display_name)}
        </p>
        <a href="#main-content" className="inline-link inline-block self-start py-2">
          {t('footer.top')}
        </a>
      </div>
    </footer>
  );
}
