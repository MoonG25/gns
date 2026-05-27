export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'gns-theme';

export function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function getNextTheme(theme: ThemeMode): ThemeMode {
  return theme === 'light' ? 'dark' : 'light';
}
