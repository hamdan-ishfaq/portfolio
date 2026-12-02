type SectionHeaderProps = {
  title: React.ReactNode;
  lead?: string;
  className?: string;
};

/**
 * A ruled header row: title on the left, the lead set beside it on wide screens
 * so each section opens on one line of reading rather than a stacked block.
 */
export function SectionHeader({ title, lead, className = '' }: SectionHeaderProps) {
  return (
    <header
      className={`mb-12 grid grid-cols-1 gap-x-10 gap-y-5 border-t border-[var(--ds-border-strong)] pt-6 sm:mb-16 lg:grid-cols-12 lg:items-end ${className}`}
    >
      <h2 className="type-section lg:col-span-7">{title}</h2>
      {lead ? <p className="type-lead lg:col-span-5 lg:pb-1.5">{lead}</p> : null}
    </header>
  );
}
