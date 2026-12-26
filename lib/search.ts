import type { Category, Item } from '../data/menu.ts';

export type Filter = { query: string; category: Category | 'all'; eggFree: boolean };
export const NO_FILTER: Filter = { query: '', category: 'all', eggFree: false };

/** Lower case, without the accents of Latin letters ("menù" = "menu"). Thai signs are kept. */
const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');

/** Finds words in any of the three languages, and Thai names in Latin letters: "cocco", "coconut", "กะทิ" and "kanom chan" work on every page. */
export function matches(item: Item, { query, category, eggFree }: Filter): boolean {
  if (category !== 'all' && item.category !== category) return false;
  if (eggFree && (item.allergens === null || item.allergens.includes('egg'))) return false;
  const text = plain([item.thaiName, ...[item.name, item.text, item.short ?? {}].flatMap((words) => Object.values(words))].join(' '));
  return plain(query).split(/\s+/).every((word) => text.includes(word));
}
