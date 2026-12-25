import type { Locale } from './locale.ts';

/** 1700 -> "€ 17,00" in Italian and Thai, "€17.00" in English. */
export function price(cents: number, locale: Locale): string {
  const amount = (cents / 100).toFixed(2);
  return locale === 'en' ? `€${amount}` : `€\u00a0${amount.replace('.', ',')}`;
}
