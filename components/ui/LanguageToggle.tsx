'use client';

import { useLocale } from '@/components/providers/LocaleProvider';
import { useGlide } from '@/lib/hooks/use-glide';
import type { Locale } from '@/lib/i18n';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  const pill = useGlide<HTMLDivElement>('[aria-pressed="true"]');

  const options: { id: Locale; label: string }[] = [
    { id: 'en', label: 'EN' },
    { id: 'de', label: 'DE' },
  ];

  return (
    <div
      ref={pill}
      className={`glide [--pill-round:0.5rem] inline-flex items-center rounded-lg border border-[var(--ds-border)] p-0.5 ${className}`}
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
          className={`h-9 min-w-10 rounded-lg px-2 text-sm font-semibold transition-colors ${
            locale === opt.id
              ? 'glide-rest bg-[var(--ds-chip-bg)] text-on-surface'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
