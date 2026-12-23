'use client';

import Link, { useLinkStatus } from 'next/link';
import { useLocale } from '@/components/providers/LocaleProvider';

/** Pages are rendered on request, so a press answers at once, before the page is ready. */
function Label({ children }: { children: string }) {
  const { t } = useLocale();
  const { pending } = useLinkStatus();
  return (
    <span className="grid" aria-live="polite">
      <span className={`[grid-area:1/1] ${pending ? 'invisible' : ''}`}>{children}</span>
      {pending ? <span className="[grid-area:1/1]">{t('projects.opening')}</span> : null}
    </span>
  );
}

export function ProjectLink({
  slug,
  title,
  children,
  className = 'text-link',
}: {
  slug: string;
  /** Read out with the label, so each link is distinct in a list of links. */
  title?: string;
  children: string;
  className?: string;
}) {
  return (
    <Link href={`/projects/${slug}`} className={className}>
      <Label>{children}</Label>
      {title ? <span className="sr-only">: {title}</span> : null}
    </Link>
  );
}
