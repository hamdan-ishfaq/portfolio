import { RevealText } from '@/components/motion/RevealText';

type SectionHeaderProps = {
  title: string;
  lead?: string;
  /** No space below, for a header that shares its line with something else. */
  flush?: boolean;
};

/** A section opens with its title alone; the lines rise once as it scrolls in. */
export function SectionHeader({ title, lead, flush = false }: SectionHeaderProps) {
  return (
    <header className={flush ? '' : 'mb-8 sm:mb-10'}>
      <RevealText className="type-section">{title}</RevealText>
      {lead ? <p className="type-lead mt-4">{lead}</p> : null}
    </header>
  );
}
