'use client';

import type { CSSProperties } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';

/**
 * HERMES drawn as what it does: two rankings of the same documents, merged by reciprocal
 * rank fusion, then reordered by the cross-encoder. The merged order is the real RRF result
 * (k = 60) for the two lists shown; the documents and the final order are illustrative.
 */
const DENSE = ['A', 'C', 'B', 'E', 'F'];
const LEXICAL = ['C', 'D', 'A', 'G', 'B'];
const RERANKED = ['A', 'C', 'D'];

function fuse(lists: string[][], k = 60) {
  const scores = new Map<string, number>();
  for (const list of lists) {
    list.forEach((doc, i) => scores.set(doc, (scores.get(doc) ?? 0) + 1 / (k + i + 1)));
  }
  return [...scores].sort((a, b) => b[1] - a[1]).map(([doc]) => doc);
}

const FUSED = fuse([DENSE, LEXICAL]).slice(0, 5);

const W = 190;
const H = 42;
const COLUMN = { dense: 40, lexical: 270, fused: 540, reranked: 810 };
const rowY = (i: number) => 118 + i * 60;

/** Cards draw themselves in reading order as the panel scrolls in. */
const at = (step: number) => ({ '--step': step }) as CSSProperties;

function Column({
  x,
  title,
  docs,
  step,
  kept,
}: {
  x: number;
  title: string;
  docs: string[];
  step: number;
  kept: string[];
}) {
  return (
    <g className="draw-in" style={at(step)}>
      <text x={x} y={84} className="fill-on-surface text-[21px] font-semibold">
        {title}
      </text>
      {docs.map((doc, i) => {
        const strong = kept.includes(doc);
        return (
          <g key={doc}>
            <rect
              x={x}
              y={rowY(i)}
              width={W}
              height={H}
              rx={12}
              className={
                strong
                  ? 'fill-[var(--ds-accent-muted)] stroke-primary'
                  : 'fill-[var(--ds-chip-bg)] stroke-[var(--ds-border)]'
              }
            />
            <text
              x={x + 18}
              y={rowY(i) + 28}
              className={`text-[19px] font-semibold ${strong ? 'fill-primary' : 'fill-on-surface-variant'}`}
            >
              {doc}
            </text>
            <rect
              x={x + 46}
              y={rowY(i) + 18}
              width={118 - i * 14}
              height={6}
              rx={3}
              className={strong ? 'fill-primary/45' : 'fill-[var(--ds-border-strong)]'}
            />
          </g>
        );
      })}
    </g>
  );
}

function Wires({
  from,
  to,
  x1,
  x2,
  step,
}: Record<'from' | 'to', string[]> & Record<'x1' | 'x2' | 'step', number>) {
  return (
    <g fill="none" strokeWidth={2} className="stroke-primary/60">
      {to.map((doc, j) => {
        const i = from.indexOf(doc);
        if (i < 0) return null;
        const y1 = rowY(i) + H / 2;
        const y2 = rowY(j) + H / 2;
        const mid = (x1 + x2) / 2;
        return (
          <path
            key={doc}
            d={`M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`}
            pathLength={1}
            className="draw-wire"
            style={at(step)}
          />
        );
      })}
    </g>
  );
}

export function RetrievalDiagram({ className = '' }: { className?: string }) {
  const { t } = useLocale();
  return (
    <svg
      viewBox="0 0 1040 450"
      role="img"
      aria-label={t('diagram.aria')}
      className={`size-full ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <Column x={COLUMN.dense} title={t('diagram.dense')} docs={DENSE} step={0} kept={RERANKED} />
      <Column
        x={COLUMN.lexical}
        title={t('diagram.lexical')}
        docs={LEXICAL}
        step={1}
        kept={RERANKED}
      />
      <Wires from={LEXICAL} to={FUSED} x1={COLUMN.lexical + W} x2={COLUMN.fused} step={2} />
      <Column x={COLUMN.fused} title={t('diagram.fused')} docs={FUSED} step={3} kept={RERANKED} />
      <Wires from={FUSED} to={RERANKED} x1={COLUMN.fused + W} x2={COLUMN.reranked} step={4} />
      <Column
        x={COLUMN.reranked}
        title={t('diagram.reranked')}
        docs={RERANKED}
        step={5}
        kept={RERANKED}
      />
    </svg>
  );
}
