'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';
import { useLanguage } from '@/context/LanguageContext';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const label = t(theme === 'dark' ? 'a11y.switchToLight' : 'a11y.switchToDark');

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className="w-10 h-10 rounded-md flex items-center justify-center cursor-pointer select-none shrink-0"
      aria-label={label}
      title={label}
    >
      {/* CSS picks the icon, so it is already right in the first paint */}
      <Sun className="w-[1.125rem] h-[1.125rem] hidden dark:block" strokeWidth={1.75} aria-hidden="true" />
      <Moon className="w-[1.125rem] h-[1.125rem] dark:hidden" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
};
