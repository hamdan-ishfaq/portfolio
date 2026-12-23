'use client';

import { ArrowUpRightIcon } from '@phosphor-icons/react';
import { SectionHeader } from '@/components/public/SectionHeader';
import { useLocale } from '@/components/providers/LocaleProvider';
import { pick, PROFILE, type CredentialItem } from '@/lib/content/profile';

/** One credential as a ledger row: title, issuer and date; verifiable rows link out. */
function CredentialRow({ item }: { item: CredentialItem }) {
  const { locale, t } = useLocale();
  const issued = item.issued ? pick(item.issued, locale) : null;

  const body = (
    <>
      <span className="text-[1rem] font-medium leading-snug text-on-surface decoration-2 underline-offset-4 group-hover:underline sm:col-span-7">
        {item.title}
      </span>
      <span className="type-label sm:col-span-3">{item.issuer}</span>
      <span className="type-label sm:col-span-2 sm:text-right">
        {issued ?? ''}
        {item.verifyUrl ? (
          <ArrowUpRightIcon
            size={15}
            aria-hidden="true"
            className="ml-2 inline-block align-[-2px] text-primary"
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

/** Credentials in their tiers, each tier a short ledger on the same pane. */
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

      <div className="divide-y divide-[var(--ds-border-strong)] border-y border-[var(--ds-border-strong)]">
        {groups.map((group) => (
          <div key={group.label} className="grid grid-cols-1 gap-x-10 gap-y-2 py-7 lg:grid-cols-12">
            <h3 className="type-card-title text-[1.125rem] lg:col-span-3 lg:pt-3.5">
              {group.label}
            </h3>
            <ul className="divide-y divide-[var(--ds-border)] lg:col-span-9">
              {group.items.map((item) => (
                <li key={item.id}>
                  <CredentialRow item={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
