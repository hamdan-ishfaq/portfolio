'use client';

import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { SectionHeader } from '@/components/public/SectionHeader';
import { StaggerItem } from '@/components/ui/StaggerItem';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE, type CredentialItem } from '@/lib/content/profile';

/** One credential as a ledger row: title, issuer and date; verifiable rows link out. */
function CredentialRow({ item }: { item: CredentialItem }) {
  const { locale, t } = useLocale();
  const issued = item.issued ? pick(item.issued, locale) : null;

  const body = (
    <>
      <span className="text-[1rem] font-medium leading-snug text-on-surface transition-colors duration-200 group-hover:text-primary sm:col-span-7">
        {item.title}
      </span>
      <span className="type-label sm:col-span-3">{item.issuer}</span>
      <span className="type-label sm:col-span-2 sm:text-right">
        {issued ?? ''}
        {item.verifyUrl ? (
          <ArrowUpRightIcon
            size={15}
            aria-hidden="true"
            className="ml-2 inline-block align-[-2px] text-primary transition-transform duration-300 ease-[var(--ds-ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        ) : null}
      </span>
    </>
  );

  const row = 'group grid grid-cols-1 gap-x-6 gap-y-1 py-4 sm:grid-cols-12 sm:items-baseline';

  if (!item.verifyUrl) return <div className={row}>{body}</div>;

  return (
    <a
      href={item.verifyUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.title}. ${t('certifications.verify')}`}
      className={row}
    >
      {body}
    </a>
  );
}

/** Credentials in their tiers, each tier a short ledger under its own rule. */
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

      <div className="space-y-14">
        {groups.map((group, i) => (
          <StaggerItem
            key={group.label}
            index={i}
            className="grid grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-12"
          >
            <h3 className="type-label pt-4 lg:col-span-3">{group.label}</h3>
            <ul className="divide-y divide-[var(--ds-border)] border-y border-[var(--ds-border)] lg:col-span-9">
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
