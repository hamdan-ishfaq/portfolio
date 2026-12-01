'use client';

import { RevealText } from '@/components/motion/RevealText';
import { FadeIn } from '@/components/ui/FadeIn';

type SectionHeaderProps = {
  title: React.ReactNode;
  lead?: string;
  className?: string;
};

/** Section title (line-by-line reveal) with an optional lead, stacked. No eyebrow, no numbering. */
export function SectionHeader({ title, lead, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-10 sm:mb-14 max-w-3xl ${className}`}>
      <RevealText className="type-section">{title}</RevealText>
      {lead ? (
        <FadeIn delay={0.15}>
          <p className="type-lead mt-4">{lead}</p>
        </FadeIn>
      ) : null}
    </div>
  );
}
