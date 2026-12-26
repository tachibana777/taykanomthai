// Italian first: most customers at the market are in Italy.
export const LOCALES = ['it', 'th', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export type Words = Record<Locale, string>;
export const LANGUAGES: Words = { it: 'Italiano', th: 'ไทย', en: 'English' };
