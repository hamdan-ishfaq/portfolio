'use client';

import type { CSSProperties } from 'react';
import { CountUp } from '@/components/motion/CountUp';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

type Meter = { value: number; reference: number; max: number; better: string };

const pct = (n: number, max: number) => `${Math.min((n / max) * 100, 100)}%`;

/** "0–100 %", "0–25 %", "0–20 s": the scale each bar is drawn against. */
function scaleLabel(max: number, display: string) {
  const unit = display.trim().endsWith('s') ? ' s' : '%';
  return `0–${max}${unit}`;
}

/**
 * One measured result drawn against its reference: the solid bar is the measured
 * value, the tick is the reference. For latency the bar runs from typical to the
 * slow end instead.
 */
function MeterTrack({ meter, index }: { meter: Meter; index: number }) {
  const delay = { '--d': `${0.55 + index * 0.12}s` } as CSSProperties;
  const isRange = meter.better === 'range';

  return (
    <div className="relative h-2 rounded-full bg-[var(--ds-border)]" aria-hidden="true">
      {isRange ? (
        <span
          className="meter-grow absolute inset-y-0 left-0 rounded-full bg-[color-mix(in_srgb,var(--color-primary)_32%,transparent)]"
          style={{ ...delay, width: pct(meter.reference, meter.max) }}
        />
      ) : null}
      <span
        className="meter-grow absolute inset-y-0 left-0 rounded-full bg-[var(--color-primary)]"
        style={{ ...delay, width: pct(meter.value, meter.max) }}
      />
      {isRange ? null : (
        <span
          className="absolute -inset-y-1.5 w-0.5 rounded-full bg-[var(--color-on-surface)]"
          style={{ left: `calc(${pct(meter.reference, meter.max)} - 1px)` }}
        />
      )}
    </div>
  );
}

/** JurisGuard's measured results, each drawn against the alternative it was compared with. */
export function EvidenceChart() {
  const { locale, t } = useLocale();
  const { evidence } = PROFILE.hero;

  return (
    <div className="glass glass-lit px-6 py-3 sm:px-10" aria-label={t('hero.evidenceAria')}>
      <ul className="type-label flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
        <li className="flex items-center gap-2">
          <span className="h-2 w-4 rounded-full bg-primary" aria-hidden="true" />
          {t('hero.measured')}
        </li>
        <li className="flex items-center gap-2">
          <span className="h-3 w-0.5 rounded-full bg-on-surface" aria-hidden="true" />
          {t('hero.reference')}
        </li>
        <li>{t('hero.readoutNote')}</li>
      </ul>
      <ul>
        {evidence.figures.map((figure, i) => (
          <li
            key={figure.label.en}
            className="grid gap-x-8 gap-y-3 border-t border-[var(--ds-border)] py-6 sm:grid-cols-[8rem_1fr] sm:items-center"
          >
            <p className="type-figure text-[2.25rem] text-on-surface sm:text-[2.5rem]">
              <CountUp value={pick(figure.value, locale)} delay={0.3 + i * 0.1} />
            </p>
            <div className="min-w-0">
              <p className="text-[1.0625rem] leading-snug font-medium text-on-surface">
                {pick(figure.label, locale)}
              </p>
              <p className="mt-1 text-[0.9375rem] leading-snug text-on-surface-variant">
                {pick(figure.compare, locale)}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex-1">
                  <MeterTrack meter={figure.meter} index={i} />
                </div>
                <span className="type-label w-16 text-right">
                  {scaleLabel(figure.meter.max, figure.value.en)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
