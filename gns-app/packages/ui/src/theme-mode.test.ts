import { getNextTheme, isThemeMode } from './theme-mode';

describe('theme-mode', () => {
  test('light 다음 theme 은 dark 이다', () => {
    expect(getNextTheme('light')).toBe('dark');
  });

  test('dark 다음 theme 은 light 이다', () => {
    expect(getNextTheme('dark')).toBe('light');
  });

  test('지원하지 않는 값은 theme 으로 간주하지 않는다', () => {
    expect(isThemeMode('system')).toBe(false);
    expect(isThemeMode(null)).toBe(false);
  });
});
