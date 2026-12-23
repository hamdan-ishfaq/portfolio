'use client';

import { useEffect, useRef, useState } from 'react';
import type { MountedToy, ToyKind } from '@/lib/three/toys';
import { useLocale } from '@/components/providers/LocaleProvider';

/**
 * A small 3D object: drag it to turn it, press it to open it. three.js is fetched only when the
 * object comes near the screen, and never where the object is hidden.
 */
export function Toy({ kind, className = '' }: { kind: ToyKind; className?: string }) {
  const { t } = useLocale();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toyRef = useRef<MountedToy | null>(null);
  const drag = useRef({ x: 0, y: 0, at: 0, speed: 0, moved: 0, down: false });
  const [state, setState] = useState<'waiting' | 'ready' | 'failed'>('waiting');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let gone = false;
    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        try {
          const { mountToy } = await import('@/lib/three/toys');
          if (gone) return;
          const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
          toyRef.current = mountToy(canvas, kind, still);
          setState('ready');
        } catch (error) {
          console.warn('[toy] 3D is unavailable:', error);
          if (!gone) setState('failed');
        }
      },
      { rootMargin: '120px' }
    );
    observer.observe(canvas);
    return () => {
      gone = true;
      observer.disconnect();
      toyRef.current?.dispose();
      toyRef.current = null;
    };
  }, [kind]);

  const letGo = () => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    toyRef.current?.release(performance.now() - d.at < 80 ? d.speed : 0);
  };

  return (
    <button
      type="button"
      className={`toy ${className}`}
      data-toy={kind}
      data-state={state}
      disabled={state !== 'ready'}
      aria-pressed={open}
      aria-label={t(`toys.${kind}`)}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = {
          x: e.clientX,
          y: e.clientY,
          at: performance.now(),
          speed: 0,
          moved: 0,
          down: true,
        };
        toyRef.current?.hold();
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d.down) return;
        const now = performance.now();
        const dx = (e.clientX - d.x) * 0.011;
        const dy = (e.clientY - d.y) * 0.007;
        d.moved += Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y);
        d.speed = d.speed * 0.5 + (dx / Math.max(now - d.at, 8)) * 500;
        Object.assign(d, { x: e.clientX, y: e.clientY, at: now });
        toyRef.current?.turn(dx, dy);
      }}
      onPointerUp={letGo}
      onPointerCancel={letGo}
      onClick={(e) => {
        // A drag also ends in a click; `detail` is 0 when it came from the keyboard.
        if (e.detail > 0 && drag.current.moved > 6) return;
        if (toyRef.current) setOpen(toyRef.current.toggle());
      }}
      onKeyDown={(e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        toyRef.current?.turn(e.key === 'ArrowLeft' ? -0.3 : 0.3, 0);
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
    </button>
  );
}
