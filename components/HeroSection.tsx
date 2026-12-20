'use client';

import React from 'react';
import { PERSONAL_INFO } from '@/data/cvData';
import { useLanguage } from '@/context/LanguageContext';

export const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="shell pt-28 sm:pt-36 lg:pt-44">
      <div className="text-center">
        <h1 className="font-display font-light">
          <span className="block text-2xl sm:text-[2.125rem] leading-tight tracking-[-0.01em] text-soft">{t('hero.greeting')}</span>{' '}
          <span className="block mt-2 text-[clamp(2.875rem,13vw,7.75rem)] leading-none tracking-[-0.035em]">{PERSONAL_INFO.name}</span>
        </h1>
        <p className="mt-7 sm:mt-8 text-lg sm:text-xl leading-snug text-balance">{t('hero.role')}</p>
        <p className="mt-3 max-w-[37.5rem] mx-auto text-base sm:text-lg text-soft leading-relaxed text-pretty">{t('hero.tagline')}</p>
        <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-3">
          <a href="#experience" className="button w-full sm:w-auto">{t('hero.btnExploreExperience')}</a>
          <a href="#cv" className="link py-2 text-center">{t('hero.btnReviewCV')}</a>
        </div>
      </div>

      <dl className="mt-14 sm:mt-20 py-6 sm:py-7 border-y border-line grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6">
        {['metric1', 'metric2', 'metric3', 'metric4'].map((key) => (
          // The value is shown first, but read out after its label
          <div key={key} className="flex flex-col-reverse justify-end">
            <dt className="mt-0.5 text-[0.9375rem] text-soft leading-snug">{t(`hero.${key}Label`)}</dt>
            <dd className="name">{t(`hero.${key}Val`)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};
