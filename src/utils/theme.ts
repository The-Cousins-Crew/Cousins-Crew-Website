export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'tcc-theme';

export function getSavedTheme(): Theme | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

export function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyThemeClass(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
}

/** Runs synchronously before React renders to avoid a flash of the wrong theme. */
export function initTheme() {
  applyThemeClass(getSavedTheme() ?? getSystemTheme());
}