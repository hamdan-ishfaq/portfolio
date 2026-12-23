import { useEffect, useRef, type RefObject } from 'react';

type Play = {
  /** The figure is still below the screen: put it in its first state, unseen. */
  rewind: () => void;
  play: () => void;
};

/**
 * Plays a figure once, when it is reached. The server renders the finished state, so without
 * JavaScript, with reduced motion, or when it is already on screen, nothing changes.
 */
export function usePlayOnArrival(ref: RefObject<HTMLElement | null>, { rewind, play }: Play) {
  const steps = useRef({ rewind, play });
  useEffect(() => {
    steps.current = { rewind, play };
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const frame = requestAnimationFrame(() => steps.current.rewind());
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        steps.current.play();
      },
      { rootMargin: '0px 0px -35% 0px' }
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [ref]);
}
