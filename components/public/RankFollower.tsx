'use client';

import { useState } from 'react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { BY_KEYWORD, BY_MEANING, MERGED } from '@/lib/content/rank-fusion';

const LISTS = [
  { id: 'meaning', docs: BY_MEANING },
  { id: 'keyword', docs: BY_KEYWORD },
  { id: 'merged', docs: MERGED },
] as const;

/** Pick a document and follow it through both rankings into the merged one. */
export function useRankFollower() {
  const { t } = useLocale();
  const [doc, setDoc] = useState('C');
  const place = (id: (typeof LISTS)[number]['id'], docs: readonly string[]) =>
    docs.includes(doc) ? t(`rank.${id}Place`, { n: docs.indexOf(doc) + 1 }) : t(`rank.${id}Out`);
  const note = t('rank.note', {
    doc,
    meaning: place('meaning', BY_MEANING),
    keyword: place('keyword', BY_KEYWORD),
    merged: place('merged', MERGED),
  });

  const lists = (
    <div role="group" aria-label={t('rank.group')} className="grid grid-cols-3 gap-2.5 sm:gap-5">
      {LISTS.map(({ id, docs }) => (
        <div key={id} className="min-w-0">
          <h4 className="mb-3.5 font-semibold">{t(`rank.${id}`)}</h4>
          <ol className="space-y-2">
            {docs.map((name) => (
              <li key={name}>
                <button
                  type="button"
                  aria-pressed={doc === name}
                  onClick={() => setDoc(name)}
                  className="rank-doc"
                >
                  {t('rank.doc', { doc: name })}
                </button>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );

  return { note, lists };
}
