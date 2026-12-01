'use client';

import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { SectionHeader } from '@/components/public/SectionHeader';
import { StaggerItem } from '@/components/ui/StaggerItem';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE, type CredentialItem } from '@/lib/content/profile';

function CredentialRow({ item }: { item: CredentialItem }) {
  const { locale, t } = useLocale();
  const issued = item.issued ? pick(item.issued, locale) : null;
  const meta = (
    <span className="mt-1 block font-mono text-xs text-on-surface-variant">
      {item.issuer}
      {issued ? `, ${issued}` : ''}
    </span>
  );

  if (!item.verifyUrl) {
    return (
      <div className="py-4">
        <span className="block text-[0.9375rem] leading-snug text-on-surface">{item.title}</span>
        {meta}
      </div>
    );
  }

  return (
    <a
      href={item.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title}. ${t('certifications.verify')}`}
      className="group flex items-start justify-between gap-4 py-4"
    >
      <span>
        <span className="block text-[0.9375rem] leading-snug text-on-surface transition-colors group-hover:text-primary">
          {item.title}
        </span>
        {meta}
      </span>
      <ArrowUpRightIcon
        size={16}
        className="mt-0.5 shrink-0 text-on-surface-variant transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
      />
    </a>
  );
}

/** Three tiers as uneven columns: SAP badges get the widest, the two smaller tiers share the rest. */
export function Certifications() {
  const { locale } = useLocale();
  const credentials = PROFILE.credentials;
  const groups = [
    {
      label: pick(credentials.tier1, locale),
      items: credentials.items.filter((c) => c.tier === 'official'),
    },
    {
      label: pick(credentials.tier2, locale),
      items: credentials.items.filter(
        (c) => c.tier === 'specialization' || c.tier === 'certificate'
      ),
    },
    {
      label: pick(credentials.tier3, locale),
      items: credentials.items.filter((c) => c.tier === 'coursework'),
    },
  ].filter((group) => group.items.length > 0);

  return (
    <section
      className="page-container section-block"
      id="certifications"
      aria-label={pick(credentials.aria, locale)}
    >
      <SectionHeader
        title={pick(credentials.title, locale)}
        lead={pick(credentials.lead, locale)}
      />

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr]">
        {groups.map((group, i) => (
          <StaggerItem
            key={group.label}
            index={i}
            className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}
          >
            <h3 className="border-b border-[var(--ds-border-strong)] pb-3 text-sm font-medium text-on-surface">
              {group.label}
            </h3>
            <ul className="divide-y divide-[var(--ds-border)]">
              {group.items.map((item) => (
                <li key={item.id}>
                  <CredentialRow item={item} />
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </div>
    </section>
  );
}
