import { useLayoutEffect, useRef } from 'react';

/**
 * Tells a `.glide` container where its chosen child is, so one pill can travel there. The edge
 * facing the direction of travel moves first and the other catches up.
 */
export function useGlide<T extends HTMLElement>(selector: string) {
  const root = useRef<T>(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const place = () => {
      const on = el.querySelector<HTMLElement>(selector);
      if (!on || on.offsetWidth === 0) {
        delete el.dataset.on;
        return;
      }
      const left = on.offsetLeft;
      const was = parseFloat(el.style.getPropertyValue('--pill-l'));
      if (!Number.isNaN(was) && was !== left) el.dataset.dir = left > was ? 'right' : 'left';
      el.style.setProperty('--pill-l', `${left}px`);
      el.style.setProperty('--pill-r', `${el.clientWidth - left - on.offsetWidth}px`);
      el.dataset.on = '';
      // Only later moves animate; the first placement must not slide in from the edge.
      frame = requestAnimationFrame(() => (el.dataset.ready = ''));
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  });
  return root;
}
