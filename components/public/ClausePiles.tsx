'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { Segmented } from '@/components/ui/Segmented';
import { useLocale } from '@/components/providers/LocaleProvider';
import { CLAUSES, METHODS, totalRight, type Method } from '@/lib/content/clauses';
import { pick } from '@/lib/content/profile';
import { usePlayOnArrival } from '@/lib/use-play-on-arrival';

/** Squares per row of a pile, and the rows its tallest state needs. Phones get low, wide piles. */
const SHAPES = {
  tall: { per: 8, right: 13, wrong: 11 },
  wide: { per: 20, right: 5, wrong: 5 },
} as const;
type Shape = keyof typeof SHAPES;

const SQUARE = 0.78;
/** Half of the stroke that rounds a square's corners, and what is left inside it. */
const INSET = 0.12;
const CORE = 0.54;
/** `cubic-bezier(0.32, 0.72, 0, 1)`, solved for x by Newton's method. */
function ease(x: number) {
  let u = x;
  for (let i = 0; i < 5; i += 1) {
    const at = 0.96 * (1 - u) ** 2 * u + u ** 3 - x;
    const slope = 0.96 * (1 - u) ** 2 - 1.92 * (1 - u) * u + 3 * u ** 2;
    u -= at / (slope || 1);
  }
  return 2.16 * (1 - u) ** 2 * u + 3 * (1 - u) * u ** 2 + u ** 3;
}

/** Right squares fill upwards from the name; wrong ones hang below it, counted from the far end. */
function cell(shape: Shape, k: number, isRight: boolean) {
  const { per, right } = SHAPES[shape];
  const i = isRight ? k : 99 - k;
  const row = Math.floor(i / per);
  return { x: i % per, y: isRight && shape === 'tall' ? right - 1 - row : row };
}

function squares(shape: Shape, count: number, isRight: boolean) {
  let d = '';
  for (let n = 0; n < count; n += 1) {
    const { x, y } = cell(shape, isRight ? n : 99 - n, isRight);
    d += `M${x + INSET} ${y + INSET}h${CORE}v${CORE}h-${CORE}z`;
  }
  return d;
}

function Pile({ shape, count, isRight }: { shape: Shape; count: number; isRight: boolean }) {
  const size = SHAPES[shape];
  return (
    <svg
      viewBox={`0 0 ${size.per - 1 + SQUARE} ${size[isRight ? 'right' : 'wrong'] - 1 + SQUARE}`}
      className={`pile pile-${shape} ${isRight ? 'pile-right' : 'pile-wrong'}`}
      aria-hidden="true"
    >
      <path d={squares(shape, count, isRight)} />
    </svg>
  );
}

type Square = {
  x: number;
  y: number;
  /** 0 is right, 1 is wrong. */
  tint: number;
  move?: { x: number; y: number; tint: number; toX: number; toY: number; to: number; at: number };
};

/**
 * JurisGuard's 1,000 clause checks as ten named piles: right above the name, wrong below it.
 * Changing the method moves only the checks whose answer changes. At rest the piles are plain
 * SVG; one canvas stands in while squares travel, and a reversed switch continues from where
 * they are.
 */
export function ClausePiles() {
  const { locale, t } = useLocale();
  const [method, setMethod] = useState<Method>('agent');
  const list = useRef<HTMLUListElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const shown = useRef<Method>('agent');
  const silent = useRef(false);
  const flight = useRef<{ squares: Square[]; frame: number } | null>(null);

  usePlayOnArrival(list, {
    rewind: () => {
      silent.current = true;
      setMethod('opening');
    },
    play: () => setMethod('agent'),
  });

  useLayoutEffect(() => {
    const from = shown.current;
    shown.current = method;
    const ul = list.current;
    const surface = canvas.current;
    const paint = surface?.getContext('2d');
    if (from === method || !ul || !surface || !paint) return;
    if (silent.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      silent.current = false;
      return;
    }

    const box = ul.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const shape: Shape = getComputedStyle(ul).getPropertyValue('--shape').trim() as Shape;
    const { per } = SHAPES[shape];
    const faster = totalRight(method) > totalRight(from);
    const duration = faster ? 380 : 460;
    const now = performance.now();
    const before = flight.current?.squares;
    if (flight.current) cancelAnimationFrame(flight.current.frame);
    let unit = 0;

    const all: Square[] = CLAUSES.flatMap((clause, p) => {
      const item = ul.children[p];
      const [top, bottom] = (['right', 'wrong'] as const).map((side) =>
        item.querySelector(`.pile-${shape}.pile-${side}`)!.getBoundingClientRect()
      );
      unit = top.width / (per - 1 + SQUARE);
      const place = (k: number, isRight: boolean) => {
        const area = isRight ? top : bottom;
        const { x, y } = cell(shape, k, isRight);
        return { x: area.left - box.left + x * unit, y: area.top - box.top + y * unit };
      };
      const was = clause[from][0];
      const is = clause[method][0];
      return Array.from({ length: 100 }, (_, k) => {
        const start = before?.[p * 100 + k];
        const here = start ?? { ...place(k, k < was), tint: k < was ? 0 : 1 };
        const end = place(k, k < is);
        const to = k < is ? 0 : 1;
        const square: Square = { x: here.x, y: here.y, tint: here.tint };
        if (Math.abs(here.x - end.x) + Math.abs(here.y - end.y) > 0.5) {
          const order = to === 0 ? k - Math.min(was, is) : Math.max(was, is) - 1 - k;
          square.move = {
            x: here.x,
            y: here.y,
            tint: here.tint,
            toX: end.x,
            toY: end.y,
            to,
            at: now + p * 14 + Math.max(0, Math.floor(order / per)) * 16,
          };
        }
        return square;
      });
    });

    surface.width = box.width * ratio;
    surface.height = box.height * ratio;
    const style = getComputedStyle(ul);
    const colors = [style.getPropertyValue('--right'), style.getPropertyValue('--wrong')];
    ul.dataset.moving = '';

    const draw = (time: number) => {
      paint.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint.clearRect(0, 0, box.width, box.height);
      let moving = false;
      for (const square of all) {
        const { move } = square;
        if (move) {
          const progress = Math.min(1, Math.max(0, (time - move.at) / duration));
          const done = ease(progress);
          square.x = move.x + (move.toX - move.x) * done;
          square.y = move.y + (move.toY - move.y) * done;
          // The verdict changes as the square passes the name.
          square.tint = done > 0.5 ? move.to : move.tint;
          if (progress < 1) moving = true;
          else square.move = undefined;
        }
        paint.fillStyle = colors[square.tint];
        paint.beginPath();
        paint.roundRect(square.x, square.y, unit * SQUARE, unit * SQUARE, unit * INSET);
        paint.fill();
      }
      if (moving) {
        flight.current = { squares: all, frame: requestAnimationFrame(draw) };
      } else {
        flight.current = null;
        delete ul.dataset.moving;
      }
    };
    draw(now);
  }, [method]);

  useLayoutEffect(() => {
    return () => {
      if (flight.current) cancelAnimationFrame(flight.current.frame);
    };
  }, []);

  return (
    <figure className="relative">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-12 gap-y-5">
        <p
          aria-live="polite"
          className="min-h-[4.5em] max-w-[40rem] flex-[1_1_20rem] sm:min-h-[3em]"
        >
          <strong className="font-bold">
            {t('piles.score', { n: totalRight(method).toString() })}
          </strong>{' '}
          {t(`piles.${method}`)}
        </p>
        <Segmented
          label={t('piles.group')}
          options={METHODS.map((id) => ({ id, label: t(`piles.${id}Name`) }))}
          value={method}
          onChange={setMethod}
        />
      </figcaption>

      <div className="relative mt-6">
        <ul ref={list} className="piles" aria-hidden="true">
          {CLAUSES.map((clause) => {
            const right = clause[method][0];
            return (
              <li key={clause.id}>
                <Pile shape="tall" count={right} isRight />
                <p className="pile-name">
                  <b>{right}</b> <span>{pick(clause.name, locale)}</span>
                </p>
                <Pile shape="wide" count={right} isRight />
                <Pile shape="tall" count={100 - right} isRight={false} />
                <Pile shape="wide" count={100 - right} isRight={false} />
              </li>
            );
          })}
        </ul>
        <canvas ref={canvas} className="piles-canvas" aria-hidden="true" />
      </div>

      <div className="sr-only">
        <table>
          <caption>{t('piles.table')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('piles.clause')}</th>
              {METHODS.map((id) => (
                <th key={id} scope="col">
                  {t(`piles.${id}Name`)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CLAUSES.map((clause) => (
              <tr key={clause.id}>
                <th scope="row">{pick(clause.name, locale)}</th>
                {METHODS.map((id) => (
                  <td key={id}>{clause[id][0]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
