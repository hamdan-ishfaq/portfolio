'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { readHash } from '@/lib/hash';

gsap.registerPlugin(ScrollTrigger);

/**
 * Inertial wheel scrolling for the home page. Lenis runs on GSAP's ticker so
 * ScrollTrigger scenes read the same scroll position on every frame.
 * Skipped entirely for reduced motion; touch scrolling stays native.
 */
export function SmoothScroll() {
  useEffect(() => {
    const target = document.getElementById(readHash());
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target?.scrollIntoView();
      return;
    }

    const root = document.documentElement;
    root.classList.remove('scroll-smooth');

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 0.95,
      autoRaf: false,
      anchors: { offset: 0 },
    });
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Arriving from another page at /#section: finish the jump here, because the browser's own
    // smooth scroll to the hash is cut short when Lenis takes over.
    if (target) lenis.scrollTo(target, { immediate: true, force: true });

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      root.classList.add('scroll-smooth');
    };
  }, []);

  return null;
}
