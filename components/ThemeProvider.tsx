'use client';

import React, { createContext, useContext, useEffect, useSyncExternalStore } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = 'portfolio-theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';
const THEME_CHANGE_EVENT = 'portfolio-theme-change';

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// The visitor's own choice wins; otherwise follow the system. Same rule as the theme-init script in layout.tsx.
const readTheme = (): Theme => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
};

const getServerTheme = (): Theme => 'light';

const subscribe = (onChange: () => void) => {
  const systemTheme = window.matchMedia(DARK_QUERY);
  systemTheme.addEventListener('change', onChange);
  window.addEventListener('storage', onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    systemTheme.removeEventListener('change', onChange);
    window.removeEventListener('storage', onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
};

const setTheme = (theme: Theme) => {
  localStorage.setItem(STORAGE_KEY, theme);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
};

const toggleTheme = () => setTheme(readTheme() === 'dark' ? 'light' : 'dark');

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useSyncExternalStore(subscribe, readTheme, getServerTheme);

  useEffect(() => {
    // Read again instead of using `theme`, which is still the server's 'light' during hydration
    const current = readTheme();
    document.documentElement.classList.toggle('dark', current === 'dark');
    document.documentElement.classList.toggle('light', current === 'light');
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
