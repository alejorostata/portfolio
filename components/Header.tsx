'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '@/context/LanguageContext';
import { PERSONAL_INFO } from '@/data/cvData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const { t } = useLanguage();
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Navigation sections — pure section anchor navigation
  const navLinks = [
    { name: t('nav.experience'), href: '#experience', id: 'experience' },
    { name: t('nav.skills'), href: '#skills', id: 'skills' },
    { name: t('nav.projects'), href: '#projects', id: 'projects' },
    { name: t('nav.education'), href: '#education', id: 'education' },
    { name: t('nav.getInTouch'), href: '#contact', id: 'contact' },
  ];

  // Scroll effect & Active Section spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section spy logic
      const sections = ['hero', 'experience', 'skills', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionId = sections[i];
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu on Escape. The language menu handles its own, so it can return focus before it closes.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        menuButtonRef.current?.focus();
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      id="main-header"
      role="banner"
      className={`${isScrolled ? 'border-line' : 'border-transparent'} fixed top-0 left-0 right-0 pr-[var(--hidden-scrollbar,0px)] z-50 bg-ground border-b transition-[border-color] duration-200`}
    >
      <div className="shell relative h-16 sm:h-18 flex items-center justify-between gap-4">
        <a href="#hero" aria-label={t('a11y.homepage')} className="-m-1.5 p-1.5 shrink-0">
          {/* The name where it fits, the mark on narrow phones */}
          <Logo className="w-7 h-7 min-[25rem]:hidden" />
          <span className="hidden min-[25rem]:block font-display text-[1.375rem] leading-none tracking-[-0.01em]">{PERSONAL_INFO.name}</span>
        </a>

        <nav aria-label={t('a11y.mainNav')} className="hidden lg:flex items-center gap-x-6 xl:gap-x-7.5 text-[0.9375rem] text-soft">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1.5 whitespace-nowrap underline underline-offset-[0.4em] decoration-1 transition-colors hover:text-ink ${isActive ? 'text-ink decoration-ink' : 'decoration-transparent'}`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0 lg:-mr-2.5">
          <LanguageToggle
            isOpen={isLanguageOpen}
            onOpenChange={(open) => {
              setIsLanguageOpen(open);
              if (open) {
                setMobileMenuOpen(false);
              }
            }}
          />
          <ThemeToggle />

          {/* Menu button, for screens too narrow for the links */}
          <button
            ref={menuButtonRef}
            onClick={() => {
              const nextState = !mobileMenuOpen;
              setMobileMenuOpen(nextState);
              if (nextState) {
                setIsLanguageOpen(false);
              }
            }}
            type="button"
            className="lg:hidden w-10 h-10 -mr-2.5 rounded-md flex items-center justify-center shrink-0 cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu-drawer"
            aria-label={t(mobileMenuOpen ? 'a11y.closeMenu' : 'a11y.openMenu')}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" /> : <Menu className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-menu-drawer"
            aria-label={t('a11y.mainNav')}
            className="lg:hidden absolute top-full inset-x-0 max-h-[calc(100dvh-4rem)] overflow-y-auto px-5 sm:px-10 py-5 bg-ground border-b border-line shadow-lg"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`name block py-2.5 underline underline-offset-[0.3em] decoration-1 ${isActive ? 'decoration-ink' : 'decoration-transparent'}`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};
