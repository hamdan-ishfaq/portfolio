'use client';

import { SectionHeader } from '@/components/public/SectionHeader';
import { StaggerItem } from '@/components/ui/StaggerItem';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** Capability groups as a 3x2 grid of columns: group name over its tags, no card boxes. */
export function Skills() {
  const { locale } = useLocale();
  const { capabilities } = PROFILE;

  return (
    <section
      className="page-container section-block border-t border-[var(--ds-border)]"
      id="skills"
      aria-label={pick(capabilities.aria, locale)}
    >
      <SectionHeader
        title={pick(capabilities.title, locale)}
        lead={pick(capabilities.lead, locale)}
      />

      <ul className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.groups.map((group, i) => (
          <li key={group.id}>
            <StaggerItem index={i % 3} className="border-t border-[var(--ds-border-strong)] pt-5">
              <h3 className="text-[0.9375rem] font-medium text-on-surface">
                {pick(group.title, locale)}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[var(--ds-border)] px-3 py-1 text-[0.8125rem] text-on-surface-variant"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </li>
        ))}
      </ul>
    </section>
  );
}
