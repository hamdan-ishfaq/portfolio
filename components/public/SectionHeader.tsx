import { RevealText } from '@/components/motion/RevealText';

/** A section opens with its title alone; the lines rise once as it scrolls in. */
export function SectionHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="mb-10 sm:mb-14">
      <RevealText className="type-section">{title}</RevealText>
      {lead ? <p className="type-lead mt-4">{lead}</p> : null}
    </header>
  );
}
