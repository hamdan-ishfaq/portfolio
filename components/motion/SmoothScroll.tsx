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
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Arriving at /#section: land there at once, before Lenis reads the position. This is why the
    // page never sets CSS `scroll-behavior: smooth`: its animation would run on past the target.
    target?.scrollIntoView({ behavior: 'instant' });
    if (still) return;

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

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
