'use client';

import { FadeIn } from '@/components/ui/FadeIn';

type SectionHeaderProps = {
  title: React.ReactNode;
  lead?: string;
  className?: string;
};

/** Section title with an optional lead, stacked. No eyebrow, no numbering. */
export function SectionHeader({ title, lead, className = '' }: SectionHeaderProps) {
  return (
    <FadeIn className={`mb-10 sm:mb-14 max-w-3xl ${className}`}>
      <h2 className="type-section">{title}</h2>
      {lead ? <p className="type-lead mt-4">{lead}</p> : null}
    </FadeIn>
  );
}
