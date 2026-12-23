import type { Locale } from '@/lib/i18n';

export const THEME_COOKIE = 'theme';
export const LOCALE_COOKIE = 'locale';

export type ThemePreference = 'dark' | 'light';

export function parseLocale(value: string | undefined | null): Locale {
  return value === 'de' ? 'de' : 'en';
}

export function parseTheme(value: string | undefined | null): ThemePreference {
  return value === 'dark' ? 'dark' : 'light';
}

/** Client-only — persist locale for SSR + hydration. */
export function persistLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;SameSite=Lax`;
  try {
    localStorage.setItem('locale', locale);
  } catch {
    /* ignore */
  }
  document.documentElement.lang = locale;
}

/** Client-only — persist theme for SSR + hydration. */
export function persistTheme(theme: ThemePreference) {
  document.cookie = `${THEME_COOKIE}=${theme};path=/;max-age=31536000;SameSite=Lax`;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    /* ignore */
  }
  document.documentElement.classList.toggle('dark', theme === 'dark');
}

/**
 * Switches theme as a circle of the new light opening from the control that was pressed.
 * Falls back to an instant switch without the View Transitions API or with reduced motion.
 */
export function sweepTheme(theme: ThemePreference, origin: Element) {
  const root = document.documentElement;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || typeof document.startViewTransition !== 'function') {
    persistTheme(theme);
    return;
  }
  const box = origin.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty('--sweep-x', `${x}px`);
  root.style.setProperty('--sweep-y', `${y}px`);
  root.style.setProperty('--sweep-r', `${reach}px`);
  root.dataset.sweep = '';
  const done = () => delete root.dataset.sweep;
  document.startViewTransition(() => persistTheme(theme)).finished.then(done, done);
}
