'use client';

import { useState, type CSSProperties } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';

const TOTAL = 1000;
/** Correct checks out of 1,000: 83.5% for JurisGuard, 62% for a single model call. */
const RIGHT = { juris: 835, single: 620 };
type Mode = keyof typeof RIGHT;
const MODES: Mode[] = ['juris', 'single'];

/**
 * JurisGuard's published result, one square per clause check. The order is by outcome, not by
 * contract. Squares the single call misses are won back in a wave, on load and on each switch.
 */
export function ClauseField() {
  const { t } = useLocale();
  const [mode, setMode] = useState<Mode>('juris');

  return (
    <figure className="mt-10 sm:mt-12">
      <div className="clause-field" role="img" aria-label={t(`field.${mode}Aria`)}>
        {Array.from({ length: TOTAL }, (_, i) => {
          const gained = i >= RIGHT.single && i < RIGHT.juris;
          return (
            <i
              key={i}
              className={
                `${i < RIGHT[mode] ? '' : 'wrong'} ${gained ? 'gained' : ''}`.trim() || undefined
              }
              style={
                gained ? ({ '--w': `${(i - RIGHT.single) * 4}ms` } as CSSProperties) : undefined
              }
            />
          );
        })}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
        <figcaption aria-live="polite" className="max-w-[46rem] flex-[1_1_26rem] text-[1.0625rem]">
          {t(`field.${mode}`)}
        </figcaption>
        <div
          role="group"
          aria-label={t('field.group')}
          className="flex gap-1 rounded-lg bg-[#0B2E21] p-1"
        >
          {MODES.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
              className={`min-h-11 rounded-md px-4 font-semibold transition-colors duration-200 ${
                mode === id ? 'bg-[#DCE8CF] text-[#123F2E]' : 'text-[#F2F6EA] hover:bg-white/10'
              }`}
            >
              {t(`field.${id}Name`)}
            </button>
          ))}
        </div>
      </div>
    </figure>
  );
}
