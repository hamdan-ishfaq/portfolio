import type { CSSProperties, ReactNode } from 'react';

type StaggerVariant = 'rise' | 'wipe' | 'fade';

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  index?: number;
  variant?: StaggerVariant;
  /** Render as a list item when the parent is a `ul`/`ol`. */
  as?: 'div' | 'li';
};

/**
 * One item of a revealed list. Later siblings finish their entry a little later,
 * so a row of items settles in sequence without any timers.
 */
export function StaggerItem({
  children,
  className,
  index = 0,
  variant = 'rise',
  as: Tag = 'div',
}: StaggerItemProps) {
  const style = { '--reveal-end': `${Math.min(50 + index * 12, 90)}%` } as CSSProperties;

  return (
    <Tag className={className} data-reveal={variant} style={style}>
      {children}
    </Tag>
  );
}
