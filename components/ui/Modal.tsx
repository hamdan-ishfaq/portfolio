'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useLocale } from '@/components/providers/LocaleProvider';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  id?: string;
  size?: 'md' | 'xl';
};

const SIZE_CLASS: Record<'md' | 'xl', string> = {
  md: 'w-[min(100vw,32rem)] max-h-[90vh]',
  xl: 'w-[min(100vw,76rem)] h-[92vh] sm:h-[88vh]',
};

function getFocusable(dialog: HTMLElement): HTMLElement[] {
  return Array.from(
    dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true');
}

export function Modal({ isOpen, onClose, title, children, id, size = 'md' }: ModalProps) {
  const { t } = useLocale();
  const dialogRef = useRef<HTMLDivElement>(null);
  const openedAtRef = useRef(0);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = getFocusable(dialogRef.current);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;
        if (e.shiftKey && (active === first || active === document.body)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (active === last || active === document.body)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      openedAtRef.current = Date.now();
      previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      previouslyFocusedRef.current?.focus?.();
      previouslyFocusedRef.current = null;
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !dialogRef.current) return;
    const focusable = getFocusable(dialogRef.current);
    focusable[0]?.focus();
  }, [isOpen]);

  const handleBackdropClose = () => {
    if (Date.now() - openedAtRef.current < 200) return;
    onClose();
  };

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[100]" data-lenis-prevent>
      <div
        className="absolute inset-0 bg-[oklch(0.2_0.05_262/0.45)] backdrop-blur-sm"
        aria-hidden="true"
        onClick={handleBackdropClose}
      />

      <div className="absolute inset-0 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${id ?? 'modal'}-title`}
          className={`pointer-events-auto flex flex-col ${SIZE_CLASS[size]} glass-solid overflow-hidden rounded-t-2xl sm:rounded-2xl animate-slide-up`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex shrink-0 items-center justify-between px-4 sm:px-6 py-4 border-b border-[var(--ds-border)]">
            <h2
              id={`${id ?? 'modal'}-title`}
              className="text-base font-semibold text-on-surface pr-4"
            >
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('a11y.closeDialog')}
              className="shrink-0 text-on-surface-variant hover:text-on-surface transition-colors flex size-10 items-center justify-center rounded-full hover:bg-[var(--ds-chip-bg)]"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div
            className={
              size === 'xl'
                ? 'flex-1 min-h-0 overflow-hidden'
                : 'flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5'
            }
          >
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
