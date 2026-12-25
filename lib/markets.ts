import type { Market } from '../data/markets.ts';

/** Market days a customer can still see: the last day to order has not passed. Dates are year-month-day, so they compare as text. */
export const upcoming = (markets: Market[], today: string) => markets.filter((market) => market.orderBy >= today).sort((a, b) => a.id.localeCompare(b.id));

/** Market days that still take orders. */
export const bookable = (markets: Market[]) => markets.filter((market) => !market.full);
