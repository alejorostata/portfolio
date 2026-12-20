'use client';

import React from 'react';
import { VisitorCounter } from './VisitorCounter';
import { useLanguage } from '@/context/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const navLinks = [
    { name: t('nav.experience'), href: '#experience', id: 'experience' },
    { name: t('nav.skills'), href: '#skills', id: 'skills' },
    { name: t('nav.projects'), href: '#projects', id: 'projects' },
    { name: t('nav.education'), href: '#education', id: 'education' },
    { name: t('nav.contact'), href: '#contact', id: 'contact' },
  ];

  return (
    <footer role="contentinfo" className="shell pt-20 sm:pt-28 pb-10 sm:pb-12 text-[0.9375rem] text-soft">
      <div className="pt-7 border-t border-line flex flex-col lg:flex-row lg:items-center justify-between gap-x-10 gap-y-4">
        <nav className="flex flex-wrap gap-x-6 gap-y-1" aria-label={t('a11y.footerNav')}>
          {navLinks.map((link) => (
            <a key={link.id} href={link.href} className="py-1 hover:text-ink underline underline-offset-4 decoration-1 decoration-transparent hover:decoration-edge transition-colors">
              {link.name}
            </a>
          ))}
        </nav>

        <button onClick={scrollToTop} type="button" className="link self-start lg:self-auto py-1 text-ink whitespace-nowrap">
          {t('footer.backToTop')}
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-7 gap-y-1.5">
        <p>© {new Date().getFullYear()} Alejo Rostata. {t('footer.rights')}</p>
        <p><VisitorCounter /></p>
        <p>{t('footer.wcagBadge')}</p>
        <p>{t('footer.techNote')}</p>
      </div>
    </footer>
  );
};
