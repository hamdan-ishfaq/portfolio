'use client';

import { SectionHeader } from '@/components/public/SectionHeader';
import { StaggerItem } from '@/components/ui/StaggerItem';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE } from '@/lib/content/profile';

/** Capabilities as a spec table: one ruled row per area, its tools listed as plain text. */
export function Skills() {
  const { locale } = useLocale();
  const { capabilities } = PROFILE;

  return (
    <section
      className="page-container section-block"
      id="skills"
      aria-label={pick(capabilities.aria, locale)}
    >
      <SectionHeader
        title={pick(capabilities.title, locale)}
        lead={pick(capabilities.lead, locale)}
      />

      <ul className="divide-y divide-[var(--ds-border)] border-b border-[var(--ds-border)]">
        {capabilities.groups.map((group, i) => (
          <StaggerItem
            key={group.id}
            as="li"
            index={i % 4}
            variant="fade"
            className="grid grid-cols-1 gap-x-10 gap-y-3 py-6 lg:grid-cols-12 lg:py-7"
          >
            <h3 className="type-card-title text-[1.1875rem] lg:col-span-4">
              {pick(group.title, locale)}
            </h3>
            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-[0.9375rem] leading-snug text-on-surface-variant min-[420px]:grid-cols-2 lg:col-span-8 xl:grid-cols-3">
              {group.items.map((item) => (
                <li key={item} className="flex items-baseline gap-2.5">
                  <span
                    className="size-1 shrink-0 translate-y-[-0.15em] rounded-[1px] bg-[var(--ds-border-strong)]"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </ul>
    </section>
  );
}
