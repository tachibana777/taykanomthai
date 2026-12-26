import type { Locale } from './locale.ts';

/** 1700 -> "€ 17,00" in Italian, "€17.00" in Thai and English. */
export function price(cents: number, locale: Locale): string {
  const amount = (cents / 100).toFixed(2);
  return locale === 'it' ? `€\u00a0${amount.replace('.', ',')}` : `€${amount}`;
}
