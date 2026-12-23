'use client';

import { useEffect, useRef } from 'react';

const REST = { stretch: 100, weight: 720 };
const PEAK = { stretch: 125, weight: 880 };
const NARROW = { stretch: 82, weight: 600 };

/**
 * A large name whose letters respond to the cursor through the variable font's own
 * axes: letters under the pointer widen and thicken, their neighbours narrow to make
 * room, so the line keeps its length. Fine pointers only; static otherwise.
 */
export function StretchName({ text, className = '' }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-letter]'));
    let centres: number[] = [];
    let width = 1;
    const measure = () => {
      const box = el.getBoundingClientRect();
      width = box.width || 1;
      centres = letters.map((span) => {
        const r = span.getBoundingClientRect();
        return r.left - box.left + r.width / 2;
      });
    };
    measure();

    // Current and target influence per letter, eased every frame.
    const current = letters.map(() => 0);
    let pointerX: number | null = null;
    let frame = 0;

    function paint() {
      frame = 0;
      let moving = false;
      letters.forEach((span, i) => {
        let target = 0;
        if (pointerX !== null) {
          const d = Math.abs(centres[i] - pointerX) / width;
          target = Math.max(1 - d / 0.11, -0.45 * Math.max(0, 1 - Math.abs(d - 0.16) / 0.08));
        }
        const next = current[i] + (target - current[i]) * 0.14;
        if (Math.abs(next - current[i]) > 0.001) moving = true;
        current[i] = next;
        const v = next;
        const to = v >= 0 ? PEAK : NARROW;
        const k = Math.abs(v);
        span.style.setProperty(
          'font-stretch',
          `${REST.stretch + (to.stretch - REST.stretch) * k}%`
        );
        span.style.fontWeight = `${Math.round(REST.weight + (to.weight - REST.weight) * k)}`;
      });
      if (moving) frame = requestAnimationFrame(paint);
    }

    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const inside = event.clientY > box.top - 120 && event.clientY < box.bottom + 120;
      pointerX = inside ? event.clientX - box.left : null;
      request();
    };
    const onLeave = () => {
      pointerX = null;
      request();
    };

    const footer = el.closest('footer') ?? el;
    footer.addEventListener('pointermove', onMove as EventListener, { passive: true });
    footer.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => undefined);

    return () => {
      cancelAnimationFrame(frame);
      footer.removeEventListener('pointermove', onMove as EventListener);
      footer.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measure);
    };
  }, [text]);

  return (
    <p ref={root} aria-hidden="true" className={`whitespace-nowrap select-none ${className}`}>
      {Array.from(text).map((char, i) => (
        <span
          key={`${char}-${i}`}
          data-letter
          className="inline-block"
          style={{ fontStretch: `${REST.stretch}%`, fontWeight: REST.weight }}
        >
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </p>
  );
}
