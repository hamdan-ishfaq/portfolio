'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

const REST = { stretch: 100, weight: 720 };
const PEAK = { stretch: 125, weight: 880 };
const NARROW = { stretch: 82, weight: 600 };

/**
 * The name as the page's headline. Letters rise into place once on load, then answer the
 * cursor through the variable font's own axes: letters under the pointer widen and thicken
 * while their neighbours narrow to make room. Fine pointers and a single line only.
 */
export function StretchName({ text, className = '' }: { text: string; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = window.matchMedia('(min-width: 1024px)').matches;
    if (!fine || reduced || !wide) return;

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

    const area = el.closest<HTMLElement>('[data-stretch-area]') ?? el;
    area.addEventListener('pointermove', onMove as EventListener, { passive: true });
    area.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => undefined);

    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener('pointermove', onMove as EventListener);
      area.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measure);
    };
  }, [text]);

  const words = text.split(/\s+/);
  const offsets = words.map((_, w) => words.slice(0, w).join('').length);

  return (
    <h1 ref={root} aria-label={text} className={className}>
      {words.map((word, w) => (
        <span key={`${word}-${w}`} aria-hidden="true">
          <span className="name-word">
            {Array.from(word).map((char, i) => (
              <span
                key={`${char}-${i}`}
                data-letter
                className="hero-word inline-block"
                style={
                  {
                    '--d': `${0.05 + (offsets[w] + i) * 0.018}s`,
                    fontStretch: `${REST.stretch}%`,
                    fontWeight: REST.weight,
                  } as CSSProperties
                }
              >
                {char}
              </span>
            ))}
          </span>
          {w < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </h1>
  );
}
