'use client';

import { useLayoutEffect, useRef } from 'react';

type SegmentedProps<T extends string> = {
  label: string;
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
};

/** A segmented control: one thumb slides under the chosen state. */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: SegmentedProps<T>) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const place = () => {
      const on = el.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!on) return;
      el.style.setProperty('--thumb-x', `${on.offsetLeft}px`);
      el.style.setProperty('--thumb-w', `${on.offsetWidth}px`);
      // Where the options do not all fit, the row scrolls to keep the chosen one in view.
      el.scrollTo({ left: on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2 });
      el.dataset.ready = '';
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, options]);

  return (
    <div ref={root} role="group" aria-label={label} className="segmented no-scrollbar">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
