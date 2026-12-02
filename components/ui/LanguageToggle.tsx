'use client';

import { useLocale } from '@/components/providers/LocaleProvider';
import type { Locale } from '@/lib/i18n';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  const options: { id: Locale; label: string }[] = [
    { id: 'en', label: 'EN' },
    { id: 'de', label: 'DE' },
  ];

  return (
    <div
      className={`inline-flex items-center rounded-md border border-[var(--ds-border)] p-0.5 ${className}`}
      role="group"
      aria-label={t('common.language')}
    >
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => setLocale(opt.id)}
          aria-pressed={locale === opt.id}
          aria-label={`${opt.id === 'en' ? t('common.switchToEn') : t('common.switchToDe')} (${opt.label})`}
          className={`h-8 min-w-9 rounded-[5px] px-2 text-xs font-semibold [font-stretch:85%] transition-colors ${
            locale === opt.id
              ? 'bg-[var(--ds-chip-bg)] text-on-surface'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
