'use client';

import { useEffect, useState } from 'react';

import {
  THEME_STORAGE_KEY,
  getNextTheme,
  isThemeMode,
  type ThemeMode,
} from '@gns/ui';

function applyTheme(theme: ThemeMode): void {
  document.documentElement.setAttribute('data-theme', theme);
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>('light');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const systemPrefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches;
    const nextTheme = isThemeMode(savedTheme)
      ? savedTheme
      : systemPrefersDark
        ? 'dark'
        : 'light';

    setTheme(nextTheme);
    applyTheme(nextTheme);
  }, []);

  return (
    <button
      type="button"
      className="min-h-touch-md rounded-card border border-line-2 bg-paper px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition hover:border-line hover:bg-paper-hi"
      onClick={() => {
        const nextTheme = getNextTheme(theme);
        setTheme(nextTheme);
        applyTheme(nextTheme);
      }}
    >
      Theme: {theme}
    </button>
  );
}
