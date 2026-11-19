import React, { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { applyThemeClass, getSavedTheme, Theme, THEME_STORAGE_KEY } from '../utils/theme';

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: {children: ReactNode;}) {
  const [theme, setThemeState] = useState<Theme>(() =>
  document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  const apply = useCallback((next: Theme, persist: boolean) => {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    applyThemeClass(next);
    window.setTimeout(() => root.classList.remove('theme-transition'), 480);
    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {

        /* storage unavailable */}
    }
    setThemeState(next);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!getSavedTheme()) apply(e.matches ? 'dark' : 'light', false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [apply]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme: (t) => apply(t, true),
      toggleTheme: () => apply(theme === 'dark' ? 'light' : 'dark', true)
    }),
    [theme, apply]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}