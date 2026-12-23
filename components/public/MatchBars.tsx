'use client';

import { useState, type CSSProperties } from 'react';
import { Segmented } from '@/components/ui/Segmented';
import { useLocale } from '@/components/providers/LocaleProvider';
import { FLOWS, OUTCOMES, type FlowId } from '@/lib/content/matches';

/** DocFlow's result: every order item in the log has exactly one status. */
export function MatchBars() {
  const { locale, t } = useLocale();
  const [flow, setFlow] = useState<FlowId>('all');
  const counts = FLOWS[flow];
  const total = OUTCOMES.reduce((sum, id) => sum + counts[id], 0);
  const format = (value: number) => value.toLocaleString(locale === 'de' ? 'de-DE' : 'en-US');

  return (
    <figure>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-12 gap-y-5">
        <p aria-live="polite" className="min-h-[3em] max-w-[40rem] flex-[1_1_20rem]">
          <strong>{t('matches.items', { n: format(total) })}</strong> {t(`matches.${flow}Note`)}
        </p>
        <Segmented
          label={t('matches.group')}
          options={(Object.keys(FLOWS) as FlowId[]).map((id) => ({
            id,
            label: t(`matches.${id}Name`),
          }))}
          value={flow}
          onChange={setFlow}
        />
      </figcaption>
      <dl className="match-bars">
        {OUTCOMES.map((id) => (
          <div key={id}>
            <dt>{t(`matches.${id}`)}</dt>
            <dd>
              <span className="match-track" aria-hidden="true">
                <span
                  className={`match-bar match-${id}`}
                  style={{ '--share': `${(counts[id] / total) * 100}%` } as CSSProperties}
                />
              </span>
              <b>{format(counts[id])}</b>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
