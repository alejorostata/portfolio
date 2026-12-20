import { Locale, SUPPORTED_LANGUAGES } from '@/types/i18n';

export const LANGUAGE_KEY = 'portfolio-lang';
export const DEFAULT_LOCALE: Locale = 'en';

export const isLocale = (value: string | undefined | null): value is Locale =>
  SUPPORTED_LANGUAGES.some((language) => language.code === value);

// The visitor's own choice wins, then the first supported language in their browser's list
export function pickLocale(savedLocale: string | undefined, acceptLanguage: string | null): Locale {
  if (isLocale(savedLocale)) return savedLocale;

  const preferred = (acceptLanguage ?? '')
    .split(',')
    .map((entry) => {
      const [tag, quality] = entry.trim().split(';q=');
      const code = tag.split('-')[0].toLowerCase();
      return { code: code === 'tl' ? 'fil' : code, quality: quality ? Number(quality) : 1 };
    })
    .filter((entry) => entry.quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .find((entry) => isLocale(entry.code));

  return preferred && isLocale(preferred.code) ? preferred.code : DEFAULT_LOCALE;
}
