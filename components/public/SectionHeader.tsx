/** A section opens with its title, and one line where the title alone is not enough. */
export function SectionHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="mb-8 sm:mb-10">
      <h2 className="type-section">{title}</h2>
      {lead ? <p className="mt-2 text-pretty">{lead}</p> : null}
    </header>
  );
}
