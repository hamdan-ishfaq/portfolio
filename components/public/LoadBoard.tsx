'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { countOf, LOADS, PAIR_PER_HOUR, SINGLE_PER_HOUR, type Reason } from '@/lib/content/loads';
import { usePlayOnArrival } from '@/lib/use-play-on-arrival';

const STEPS = ['all', 'trailer', 'hours', 'pair'] as const;
type Place = 'board' | 'trailer' | 'hours' | 'pair';
const PLACES: readonly Place[] = ['board', 'trailer', 'hours', 'pair'];

/** Where a load lies at a step: it leaves the board when the rule that rejects it is applied. */
function placeOf(reason: Reason, step: number): Place {
  if (reason === 't' && step >= 1) return 'trailer';
  if (reason === 'h' && step >= 2) return 'hours';
  if (reason === 'p' && step >= 3) return 'pair';
  return 'board';
}

/**
 * HaulRank's 58 demo loads, sorted the way the app sorts them. Each step moves the loads it
 * rejects into a pile named with the reason.
 */
export function LoadBoard() {
  const { locale, t } = useLocale();
  const [step, setStep] = useState(STEPS.length - 1);
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, DOMRect> | null>(null);
  const timers = useRef<number[]>([]);

  const stop = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);
  useEffect(() => stop, [stop]);

  const tiles = () => root.current?.querySelectorAll<HTMLElement>('[data-load]') ?? [];

  /** Remember where every load is on screen now, including halfway through a move. */
  const go = (next: number) => {
    before.current = new Map(
      Array.from(tiles(), (el) => [el.dataset.load ?? '', el.getBoundingClientRect()])
    );
    setStep(next);
  };

  usePlayOnArrival(root, {
    rewind: () => setStep(0),
    play: () => {
      timers.current = [1, 2, 3].map((next) => window.setTimeout(() => go(next), next * 1000));
    },
  });

  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let order = 0;
    tiles().forEach((el) => {
      const old = from.get(el.dataset.load ?? '');
      if (!old) return;
      el.getAnimations().forEach((animation) => animation.cancel());
      const now = el.getBoundingClientRect();
      const x = old.left - now.left;
      const y = old.top - now.top;
      if (Math.abs(x) + Math.abs(y) < 1) return;
      el.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], {
        duration: 460,
        delay: order * 6,
        easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
        fill: 'backwards',
      });
      order += 1;
    });
  }, [step]);

  const money = new Intl.NumberFormat(locale === 'de' ? 'de-DE' : 'en-US', {
    style: 'currency',
    currency: 'USD',
  });
  const notes = {
    all: t('loads.all'),
    trailer: t('loads.trailer', { n: countOf('h', 'f', 'p').toString() }),
    hours: t('loads.hours', { n: countOf('f', 'p').toString() }),
    pair: t('loads.pair', {
      pair: money.format(PAIR_PER_HOUR),
      single: money.format(SINGLE_PER_HOUR),
    }),
  };

  return (
    <figure ref={root}>
      <figcaption className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <p
          aria-live="polite"
          className="min-h-[4.5em] max-w-[40rem] flex-[1_1_20rem] sm:min-h-[3em]"
        >
          {notes[STEPS[step]]}
        </p>
        <div role="group" aria-label={t('loads.group')} className="switch">
          {STEPS.map((id, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={step === i}
              onClick={() => {
                stop();
                go(i);
              }}
            >
              {t(`loads.${id}Name`)}
            </button>
          ))}
        </div>
      </figcaption>

      <div className="load-board mt-7" aria-hidden="true">
        {PLACES.map((place) => {
          const here = LOADS.filter((load) => placeOf(load.reason, step) === place);
          return (
            <div key={place} className={`load-pile at-${place}`} data-empty={here.length === 0}>
              <p className="pile-name">
                <span>{t(`loads.${place}Pile`)}</span> <b>{here.length}</b>
              </p>
              <div className="load-tiles">
                {here.map((load) => (
                  <span key={load.id} data-load={load.id} className="load">
                    {load.id}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
