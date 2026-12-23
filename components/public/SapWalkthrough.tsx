'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Modal } from '@/components/ui/Modal';
import { Segmented } from '@/components/ui/Segmented';
import { useLocale } from '@/components/providers/LocaleProvider';
import { MATCH, PROCESS, type StepId } from '@/lib/content/sap-process';
import { pick } from '@/lib/content/profile';

type Price = 'agrees' | 'high';
const PRICES: readonly Price[] = ['agrees', 'high'];
const CYCLES = ['buy', 'sell'] as const;
const titleOf = (id: StepId) => PROCESS.find((step) => step.id === id)!.title;

/** Buying and selling in SAP, one document at a time, with real figures where DocFlow has them. */
export function SapWalkthrough({ onClose }: { onClose: () => void }) {
  const { locale, t } = useLocale();
  const [at, setAt] = useState(0);
  const [price, setPrice] = useState<Price>('agrees');
  const body = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLElement>(null);
  const step = PROCESS[at];
  const unpaid = price === 'high' && step.id === 'pay';
  const blocked = price === 'high' && (step.id === 'iv' || step.id === 'pay');

  useEffect(() => {
    // On a phone held sideways the whole dialog scrolls instead of the body.
    body.current?.scrollTo({ top: 0 });
    body.current?.parentElement?.scrollTo({ top: 0 });
    const row = steps.current;
    const on = row?.querySelector<HTMLElement>('[aria-current]');
    if (!row || !on) return;
    const shift = on.getBoundingClientRect().left - row.getBoundingClientRect().left;
    row.scrollTo({ left: row.scrollLeft + shift - (row.clientWidth - on.offsetWidth) / 2 });
  }, [at]);

  return (
    <Modal isOpen onClose={onClose} title={t('sap.title')} id="sap-walkthrough" size="xl">
      <div className="sap">
        <nav ref={steps} aria-label={t('sap.steps')} className="sap-steps">
          {CYCLES.map((cycle) => (
            <div key={cycle}>
              <p>{t(`sap.${cycle}`)}</p>
              <ol>
                {PROCESS.map((item, i) =>
                  item.cycle === cycle ? (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-current={i === at ? 'step' : undefined}
                        data-done={i < at}
                        onClick={() => setAt(i)}
                      >
                        <span>{pick(item.title, locale)}</span>
                      </button>
                    </li>
                  ) : null
                )}
              </ol>
            </div>
          ))}
        </nav>

        <div ref={body} className="sap-body">
          <div aria-live="polite">
            <h3 className="type-section text-[clamp(1.75rem,2.6vw,2.5rem)]">
              {pick(step.title, locale)}
            </h3>
            <p className="mt-3 max-w-[34em] text-[1.125rem] text-pretty sm:text-[1.25rem]">
              {pick(step.what, locale)}
            </p>
            {step.needs.length > 0 ? (
              <p className="mt-3 text-on-surface-variant">
                {t('sap.needs')}{' '}
                {step.needs.map((id) => pick(titleOf(id), locale)).join(` ${t('sap.and')} `)}
              </p>
            ) : null}
          </div>

          {step.id === 'iv' || step.id === 'pay' ? (
            <div className="mt-6 max-w-[40rem]">
              <Segmented
                label={t('sap.priceGroup')}
                options={PRICES.map((id) => ({ id, label: t(`sap.${id}`) }))}
                value={price}
                onChange={setPrice}
              />
            </div>
          ) : null}

          <div className="sap-paper" data-blocked={blocked}>
            <p className="flex flex-wrap justify-between gap-x-6">
              <b>{pick(step.title, locale)}</b>
              {unpaid ? null : <span className="tabular-nums">{step.number}</span>}
            </p>
            {step.id === 'iv' ? (
              <table>
                <thead>
                  <tr>
                    <td />
                    {(['po', 'gr', 'iv'] as const).map((id) => (
                      <th key={id} scope="col">
                        {t(`sap.col.${id}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">{t('sap.quantity')}</th>
                    {MATCH.quantity.map((value, i) => (
                      <td key={i}>{value}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">{t('sap.price')}</th>
                    {MATCH.price[price].map((value, i) => (
                      <td key={i} data-wrong={blocked && i === 2}>
                        {value}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            ) : unpaid ? null : (
              <dl>
                {step.fields.map((field) => (
                  <div key={field.label.en}>
                    <dt>{pick(field.label, locale)}</dt>
                    <dd>{field.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {step.id === 'iv' || blocked ? (
              <p className="sap-verdict" aria-live="polite">
                {t(unpaid ? 'sap.waiting' : blocked ? 'sap.blocked' : 'sap.cleared')}
              </p>
            ) : null}
            <p className="text-on-surface-variant">
              {t('sap.transaction', { code: step.transaction })}
            </p>
          </div>

          {step.real ? (
            <div className="mt-7 max-w-[40rem]">
              <h4 className="font-bold">{t('sap.realTitle')}</h4>
              <p className="mt-1 text-pretty">{pick(step.real, locale)}</p>
              <p className="mt-1 text-on-surface-variant">{t('sap.realNote')}</p>
              <Link href="/projects/docflow" className="text-link">
                {t('sap.realLink')}
              </Link>
            </div>
          ) : null}
        </div>

        <div className="sap-foot">
          <button
            type="button"
            className="btn-secondary btn"
            disabled={at === 0}
            onClick={() => setAt(at - 1)}
          >
            {t('sap.back')}
          </button>
          <span className="tabular-nums">
            {t('sap.progress', { n: (at + 1).toString(), total: PROCESS.length.toString() })}
          </span>
          {at === PROCESS.length - 1 ? (
            <button type="button" className="btn-primary btn" onClick={onClose}>
              {t('sap.done')}
            </button>
          ) : (
            <button type="button" className="btn-primary btn" onClick={() => setAt(at + 1)}>
              {t('sap.next')}
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
}
