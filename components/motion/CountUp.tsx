'use client';

import { useEffect, useRef } from 'react';
import { animate, useReducedMotion } from 'framer-motion';

/** Splits "83,5 %" into prefix, number, decimals, decimal mark and suffix. */
function parse(value: string) {
  const match = value.match(/^(\D*)(\d+)(?:([.,])(\d+))?(.*)$/);
  if (!match) return null;
  const [, prefix, whole, mark = '.', fraction = '', suffix] = match;
  return {
    prefix,
    suffix,
    mark,
    decimals: fraction.length,
    target: Number(`${whole}.${fraction || 0}`),
  };
}

/**
 * Counts a figure up from zero once. The server renders the final value, so
 * crawlers and no-JS readers see the real number; reduced motion skips the count.
 */
export function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const parsed = parse(value);
    if (!el || !parsed || reduced) return;

    const format = (n: number) =>
      parsed.prefix + n.toFixed(parsed.decimals).replace('.', parsed.mark) + parsed.suffix;

    el.textContent = format(0);
    const controls = animate(0, parsed.target, {
      duration: 1.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        el.textContent = format(n);
      },
    });
    return () => {
      controls.stop();
      el.textContent = value;
    };
  }, [value, delay, reduced]);

  return <span ref={ref}>{value}</span>;
}
