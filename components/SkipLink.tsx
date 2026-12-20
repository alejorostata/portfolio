'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export const SkipLink: React.FC = () => {
  const { t } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-ink focus:text-ground focus:font-medium focus:rounded-md focus:outline-none"
    >
      {t('a11y.skipToContent')}
    </a>
  );
};
