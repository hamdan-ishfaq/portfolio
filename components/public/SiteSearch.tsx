'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowElbowDownLeftIcon,
  BriefcaseIcon,
  CopyIcon,
  DownloadSimpleIcon,
  FolderSimpleIcon,
  HashIcon,
  LinkedinLogoIcon,
  MagnifyingGlassIcon,
  type Icon,
} from '@phosphor-icons/react';
import type { GlobalSettings } from '@/types';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useToast } from '@/components/ui/Toast';
import { getDocuments } from '@/lib/content/evidence';

type Entry = {
  id: string;
  group: 'section' | 'role' | 'project' | 'action';
  label: string;
  detail: string;
  text: string;
  icon: Icon;
  run: () => void;
};

/** Scrolls and sets the hash. The same hash twice fires no event, so the role is told itself. */
function jumpTo(id: string) {
  const repeated = window.location.hash === `#${id}`;
  window.location.assign(`#${id}`);
  document.getElementById(id)?.scrollIntoView();
  if (repeated) window.dispatchEvent(new HashChangeEvent('hashchange'));
}

/** The words around the first hit, so a result shows why it matched. */
function excerpt(text: string, query: string): string | null {
  const at = text.toLowerCase().indexOf(query.toLowerCase());
  if (at < 0) return null;
  const start = Math.max(0, text.lastIndexOf(' ', Math.max(0, at - 28)) + 1);
  const end = Math.min(text.length, at + query.length + 56);
  return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
}

/**
 * Search across sections, roles and projects, including the technologies in their text.
 * Opens from the nav button, Ctrl/Cmd+K or "/". A native dialog handles focus and Escape.
 */
export function SiteSearch({ settings }: { settings: GlobalSettings | null }) {
  const { locale, t } = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const toast = useToast();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const email = settings?.email?.trim();
  const cvUrl = settings?.cv_file_url?.trim();
  const linkedin = settings?.linkedin?.trim();

  /** A pointer press grows the panel out of its button. A keyboard shortcut opens it at once. */
  function open(from?: HTMLElement) {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    setQuery('');
    setActive(0);
    delete panel.dataset.grow;
    panel.showModal();
    if (!from) return;
    const button = from.getBoundingClientRect();
    const box = panel.getBoundingClientRect();
    panel.style.transformOrigin = `${button.left + button.width / 2 - box.left}px ${button.top + button.height / 2 - box.top}px`;
    panel.dataset.grow = '';
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const el = event.target as HTMLElement | null;
      const typing = el?.matches?.('input, textarea, select, [contenteditable="true"]');
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
      if (!shortcut && (event.key !== '/' || typing)) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      event.preventDefault();
      open();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const entries = useMemo<Entry[]>(() => {
    const go = (href: string) => {
      const hash = href.startsWith('/#') ? href.slice(2) : null;
      if (hash && pathname === '/') {
        jumpTo(hash);
      } else {
        router.push(href);
      }
    };
    const external = (href: string) => () => {
      window.open(href, '_blank', 'noopener,noreferrer');
    };

    const actions: Entry[] = [];
    const action = (id: string, label: string, icon: Icon, run: () => void) =>
      actions.push({ id, group: 'action', label, detail: '', text: label, icon, run });
    if (cvUrl) action('cv', t('common.downloadCv'), DownloadSimpleIcon, external(cvUrl));
    if (email) {
      action('email', t('contact.copyEmail'), CopyIcon, () => {
        navigator.clipboard
          .writeText(email)
          .then(() => toast.show(t('contact.emailCopied'), 'success'))
          .catch(() => toast.show(email, 'info'));
      });
    }
    if (linkedin) action('linkedin', t('common.linkedin'), LinkedinLogoIcon, external(linkedin));

    const documents = getDocuments(locale).map<Entry>((doc) => ({
      id: doc.id,
      group: doc.kind,
      label: doc.title,
      detail: doc.detail,
      text: doc.text,
      icon: doc.kind === 'role' ? BriefcaseIcon : FolderSimpleIcon,
      run: () => go(doc.href),
    }));

    const sections = (
      [
        ['/#experience', 'nav.experience'],
        ['/#projects', 'nav.work'],
        ['/#about', 'nav.about'],
        ['/about#skills', 'nav.skills'],
        ['/about#certifications', 'nav.certifications'],
        ['/#contact', 'nav.contact'],
      ] as const
    ).map<Entry>(([href, key]) => ({
      id: `section-${href}`,
      group: 'section',
      label: t(key),
      detail: '',
      text: t(key),
      icon: HashIcon,
      run: () => go(href),
    }));

    return [...actions, ...sections, ...documents];
  }, [cvUrl, email, linkedin, locale, pathname, router, t, toast]);

  const needle = query.trim();
  const results = useMemo(() => {
    if (!needle) return entries;
    const words = needle.toLowerCase().split(/\s+/);
    const hits = entries.filter((entry) => {
      const text = entry.text.toLowerCase();
      return words.every((word) => text.includes(word));
    });
    const inLabel = (entry: Entry) => (entry.label.toLowerCase().includes(words[0]) ? 0 : 1);
    return hits.sort((a, b) => inLabel(a) - inLabel(b));
  }, [entries, needle]);

  function choose(entry: Entry | undefined) {
    if (!entry) return;
    dialog.current?.close();
    entry.run();
  }

  function move(next: number) {
    if (results.length === 0) return;
    const index = (next + results.length) % results.length;
    setActive(index);
    list.current?.children[index]?.scrollIntoView({ block: 'nearest' });
  }

  return (
    <>
      <button
        type="button"
        onClick={(event) => open(event.detail > 0 ? event.currentTarget : undefined)}
        aria-label={t('search.open')}
        aria-keyshortcuts="Control+K Meta+K"
        className="press flex h-11 items-center gap-2 rounded-lg px-3 text-[0.9375rem] text-on-surface hover:bg-[var(--ds-chip-bg)]"
      >
        <MagnifyingGlassIcon size={18} />
        <span className="hidden lg:inline">{t('search.label')}</span>
        <kbd className="hidden rounded-md border border-[var(--ds-border)] px-1.5 py-0.5 font-sans text-sm 2xl:inline">
          Ctrl K
        </kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label={t('search.open')}
        className="search-dialog glass-solid"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex max-h-[inherit] flex-col">
          <div className="flex shrink-0 items-center gap-3 border-b border-[var(--ds-border)] px-5">
            <MagnifyingGlassIcon size={20} className="shrink-0 text-on-surface-variant" />
            <input
              autoFocus
              role="combobox"
              aria-expanded="true"
              aria-controls="site-search-results"
              aria-activedescendant={results[active] ? `search-${results[active].id}` : undefined}
              aria-label={t('search.open')}
              autoComplete="off"
              spellCheck={false}
              value={query}
              placeholder={t('search.placeholder')}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  move(active + 1);
                } else if (event.key === 'ArrowUp') {
                  event.preventDefault();
                  move(active - 1);
                } else if (event.key === 'Enter') {
                  event.preventDefault();
                  choose(results[active]);
                }
              }}
              className="search-input min-w-0 flex-1 py-4 text-[1.0625rem]"
            />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="shrink-0 rounded-lg px-2.5 py-1 text-sm text-on-surface-variant hover:bg-[var(--ds-chip-bg)] hover:text-on-surface"
            >
              {t('search.close')}
            </button>
          </div>

          <ul
            ref={list}
            id="site-search-results"
            role="listbox"
            aria-label={t('search.results')}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2"
          >
            {results.map((entry, i) => {
              const Glyph = entry.icon;
              const detail =
                needle && !entry.label.toLowerCase().includes(needle.toLowerCase())
                  ? (excerpt(entry.text, needle) ?? entry.detail)
                  : entry.detail;
              return (
                <li
                  key={entry.id}
                  id={`search-${entry.id}`}
                  role="option"
                  aria-selected={i === active}
                  onPointerMove={() => setActive(i)}
                  onClick={() => choose(entry)}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 ${
                    i === active ? 'bg-[var(--ds-accent-muted)]' : ''
                  }`}
                >
                  <Glyph size={18} className="shrink-0 text-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.9375rem] font-medium">
                      {entry.label}
                    </span>
                    {detail ? (
                      <span className="block truncate text-sm text-on-surface-variant">
                        {detail}
                      </span>
                    ) : null}
                  </span>
                  {i === active ? (
                    <ArrowElbowDownLeftIcon
                      size={16}
                      className="shrink-0 text-on-surface-variant"
                    />
                  ) : (
                    <span className="shrink-0 text-sm text-on-surface-variant">
                      {t(`search.group.${entry.group}`)}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {results.length === 0 ? (
            <p role="status" className="px-5 pt-2 pb-6 text-[0.9375rem] text-on-surface-variant">
              {t('search.empty', { query: needle })}
            </p>
          ) : null}
        </div>
      </dialog>
    </>
  );
}
