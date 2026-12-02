import type { CSSProperties, ReactNode } from 'react';

type FadeVariant = 'fade' | 'rise' | 'wipe';

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** Kept for call sites that stagger siblings; shifts where in the entry range the reveal ends. */
  delay?: number;
  /** Above-the-fold content renders static: there is no scroll entry to tie it to. */
  immediate?: boolean;
  variant?: FadeVariant;
};

/**
 * Scroll-linked reveal driven by CSS view timelines (see `[data-reveal]` in the
 * design system). The element is visible by default; motion is an enhancement.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  immediate = false,
  variant = 'rise',
}: FadeInProps) {
  if (immediate) return <div className={className}>{children}</div>;

  const style = delay
    ? ({ '--reveal-end': `${Math.min(55 + delay * 120, 90)}%` } as CSSProperties)
    : undefined;

  return (
    <div className={className} data-reveal={variant} style={style}>
      {children}
    </div>
  );
}
