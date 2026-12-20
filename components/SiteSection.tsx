'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { SectionHeading } from './SectionHeading';
import { useTheme } from './ThemeProvider';

const CHOICE = 'py-1 text-left cursor-pointer underline underline-offset-[0.35em] decoration-1 transition-colors hover:text-ink';
const CHOSEN = 'text-ink font-medium decoration-ink';
const OTHER = 'text-soft decoration-transparent';

/** The languages, themes, accessibility and speed of this site, as something to try. */
export const SiteSection: React.FC = () => {
  const { t, locale, setLocale, languages } = useLanguage();
  const { theme, setTheme } = useTheme();

  return (
    <section id="site" className="shell pt-20 sm:pt-28">
      <SectionHeading title={t('site.title')} subtitle={t('site.subtitle')} />

      <div className="mt-9 sm:mt-11 py-7 sm:py-8 border-y border-line grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1fr]">
        <div>
          <h3 id="site-languages" className="name">{t('site.languages')}</h3>
          <ul aria-labelledby="site-languages" className="mt-2 grid grid-cols-[repeat(3,auto)] justify-start gap-x-6">
            {languages.map(({ code, label }) => (
              <li key={code}>
                <button
                  type="button"
                  lang={code}
                  aria-current={code === locale ? 'true' : undefined}
                  onClick={() => setLocale(code)}
                  className={`${CHOICE} ${code === locale ? CHOSEN : OTHER}`}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 id="site-appearance" className="name">{t('site.appearance')}</h3>
          {/* CSS marks the chosen theme, so it is already right in the first paint */}
          <div role="group" aria-labelledby="site-appearance" className="mt-2 flex flex-wrap gap-x-5">
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => setTheme('light')}
              className={`${CHOICE} ${CHOSEN} dark:text-soft dark:font-normal dark:decoration-transparent`}
            >
              {t('site.light')}
            </button>
            <button
              type="button"
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme('dark')}
              className={`${CHOICE} ${OTHER} dark:text-ink dark:font-medium dark:decoration-ink`}
            >
              {t('site.dark')}
            </button>
          </div>
          <p className="mt-1.5 text-soft text-pretty">{t('site.appearanceText')}</p>
        </div>

        <div>
          <h3 className="name">{t('site.accessible')}</h3>
          <p className="mt-2.5 text-soft text-pretty">{t('site.accessibleText')}</p>
        </div>

        <div>
          <h3 className="name">{t('site.fast')}</h3>
          <p className="mt-2.5 text-soft text-pretty">{t('site.fastText')}</p>
        </div>
      </div>
    </section>
  );
};
