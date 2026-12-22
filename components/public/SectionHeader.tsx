type SectionHeaderProps = {
  title: React.ReactNode;
  lead?: string;
  className?: string;
};

/** Title and lead on one line of reading on wide screens, stacked below that. */
export function SectionHeader({ title, lead, className = '' }: SectionHeaderProps) {
  return (
    <header
      className={`mb-10 grid grid-cols-1 gap-x-10 gap-y-4 sm:mb-12 lg:grid-cols-12 lg:items-end ${className}`}
    >
      <h2 className="type-section lg:col-span-7">{title}</h2>
      {lead ? <p className="type-lead lg:col-span-5 lg:pb-1">{lead}</p> : null}
    </header>
  );
}
