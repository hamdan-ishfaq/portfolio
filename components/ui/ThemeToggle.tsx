'use client';

import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useIsDark } from '@/lib/hooks/use-is-dark';
import { persistTheme } from '@/lib/preferences';

export function ThemeToggle() {
  const { t } = useLocale();
  const isDark = useIsDark();

  return (
    <button
      type="button"
      onClick={() => persistTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? t('common.switchToLight') : t('common.switchToDark')}
      className="flex size-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-[var(--ds-chip-bg)] hover:text-on-surface"
    >
      {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
    </button>
  );
}
