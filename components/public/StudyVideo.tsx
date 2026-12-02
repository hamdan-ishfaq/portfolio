'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowsOutSimpleIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react';
import type { StudyVideo as StudyVideoData } from '@/lib/content/profile';
import { useLocale } from '@/components/providers/LocaleProvider';

type StudyVideoProps = {
  video: StudyVideoData;
  title: string;
  className?: string;
};

/**
 * A real screen recording on a plate. Nothing downloads until the plate is near the
 * viewport; it plays muted only while visible and pauses off-screen. Readers who
 * prefer reduced motion get the poster and a play button instead of autoplay.
 */
export function StudyVideo({ video, title, className = '' }: StudyVideoProps) {
  const { t } = useLocale();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.preload === 'none') el.preload = 'auto';
          if (!reduced && !userPaused.current) el.play().catch(() => undefined);
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: '200px 0px', threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      userPaused.current = false;
      el.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      el.pause();
    }
  }

  function fullscreen() {
    const el = ref.current;
    if (!el) return;
    el.controls = true;
    el.muted = false;
    el.requestFullscreen?.().catch(() => undefined);
  }

  return (
    <figure className={`instrument group/video overflow-hidden ${className}`}>
      <div className="relative aspect-[13/9] bg-[var(--ds-panel)]">
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-label={`${title}: ${video.caption}`}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
          className="absolute inset-0 size-full cursor-pointer object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 bg-gradient-to-t from-black/45 to-transparent p-3 pt-12 opacity-100 transition-opacity duration-300 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/video:opacity-100 [@media(hover:hover)]:group-focus-within/video:opacity-100">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? t('video.pause') : t('video.play')}
            className="pointer-events-auto flex size-9 items-center justify-center rounded-md bg-white/90 text-[oklch(0.21_0.025_255)] transition-transform duration-200 active:scale-95"
          >
            {playing ? <PauseIcon size={16} weight="fill" /> : <PlayIcon size={16} weight="fill" />}
          </button>
          <button
            type="button"
            onClick={fullscreen}
            aria-label={t('video.fullscreen')}
            className="pointer-events-auto flex size-9 items-center justify-center rounded-md bg-white/90 text-[oklch(0.21_0.025_255)] transition-transform duration-200 active:scale-95"
          >
            <ArrowsOutSimpleIcon size={16} weight="bold" />
          </button>
        </div>
      </div>
      <figcaption className="type-label border-t border-[var(--ds-panel-rule)] px-5 py-3.5 text-[var(--ds-panel-ink-2)]">
        {video.caption}
      </figcaption>
    </figure>
  );
}
