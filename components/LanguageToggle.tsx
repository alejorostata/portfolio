'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Locale } from '@/types/i18n';

interface LanguageToggleProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  isOpen: controlledIsOpen,
  onOpenChange,
}) => {
  const { t, locale, setLocale, languages } = useLanguage();
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const isControlled = typeof controlledIsOpen === 'boolean';
  const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

  const setIsOpen = (nextOpen: boolean) => {
    if (onOpenChange) {
      onOpenChange(nextOpen);
    }
    if (!isControlled) {
      setInternalIsOpen(nextOpen);
    }
  };

  const activeLang = languages.find((l) => l.code === locale) || languages[0];

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (dropdownRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isControlled, onOpenChange]);

  const handleSelect = (code: Locale) => {
    setLocale(code);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        type="button"
        className="inline-flex items-center justify-center gap-1.5 h-10 px-2 rounded-md text-[0.9375rem] cursor-pointer shrink-0"
        aria-expanded={isOpen}
        aria-label={`${t('a11y.selectLanguage')}: ${activeLang.label}`}
      >
        <span>{activeLang.label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-52 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-md bg-ground border border-line shadow-lg py-2 z-50"
        >
          <div className="px-4 pb-2 text-sm text-soft">
            {t('a11y.selectLanguage')}
          </div>
          {languages.map((lang) => {
            const isSelected = lang.code === locale;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                type="button"
                lang={lang.code}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full flex items-center justify-between px-4 py-1.5 text-[0.9375rem] transition-colors cursor-pointer text-left ${
                  isSelected ? 'font-medium' : 'hover:bg-tint'
                }`}
              >
                <div className="flex flex-col leading-tight">
                  <span>{lang.label}</span>
                  {lang.label !== lang.englishName && (
                    <span lang="en" className="text-xs text-soft font-normal">{lang.englishName}</span>
                  )}
                </div>
                {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
