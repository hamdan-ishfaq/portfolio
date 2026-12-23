'use client';

import { useEffect } from 'react';

/**
 * Tells the pane under the cursor where the cursor is, so its rim and fill can light up
 * there (see `.glass-lit`). One listener for the whole page, at most one write per frame.
 */
export function GlassLight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    function paint() {
      frame = 0;
      if (!last || !(last.target instanceof Element)) return;
      const pane = last.target.closest<HTMLElement>('.glass-lit');
      if (!pane) return;
      const rect = pane.getBoundingClientRect();
      pane.style.setProperty('--mx', `${last.clientX - rect.left}px`);
      pane.style.setProperty('--my', `${last.clientY - rect.top}px`);
    }

    function onMove(event: PointerEvent) {
      last = event;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);

  return null;
}
