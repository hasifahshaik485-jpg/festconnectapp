import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';

export type ThemePreference = 'light' | 'dark' | 'system';
interface ThemeContextValue {
  preference: ThemePreference;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);
const themeKey = 'app-theme';

function getPreference(): ThemePreference {
  const saved = localStorage.getItem(themeKey);
  return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [preference, setPreference] = useState<ThemePreference>(getPreference);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const isDark = preference === 'system' ? systemDark : preference === 'dark';

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = (event: MediaQueryListEvent) => setSystemDark(event.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(themeKey, preference);
  }, [isDark, preference]);

  const toggleTheme = useCallback(() => {
    setPreference((current) => {
      const next = current === 'dark' || (current === 'system' && systemDark) ? 'light' : 'dark';
      localStorage.setItem(themeKey, next);
      return next;
    });
  }, [systemDark]);

  const value = useMemo(() => ({ preference, isDark, toggleTheme }), [preference, isDark, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
