export const locales = ['en', 'de', 'es', 'ar', 'ja', 'tr'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

/** Native language name — shown in the switcher */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español',
  ar: 'العربية',
  ja: '日本語',
  tr: 'Türkçe',
};

/** Short ISO-style code badge */
export const localeCodes: Record<Locale, string> = {
  en: 'EN',
  de: 'DE',
  es: 'ES',
  ar: 'AR',
  ja: 'JA',
  tr: 'TR',
};

export const localeFlags: Record<Locale, string> = {
  en: '🇬🇧',
  de: '🇩🇪',
  es: '🇪🇸',
  ar: '🇸🇦',
  ja: '🇯🇵',
  tr: '🇹🇷',
};

export const localeDirections: Record<Locale, 'ltr' | 'rtl'> = {
  en: 'ltr',
  de: 'ltr',
  es: 'ltr',
  ar: 'rtl',
  ja: 'ltr',
  tr: 'ltr',
};

/** BCP 47 tags for hreflang / Open Graph */
export const localeHrefLang: Record<Locale, string> = {
  en: 'en',
  de: 'de',
  es: 'es',
  ar: 'ar',
  ja: 'ja',
  tr: 'tr',
};
