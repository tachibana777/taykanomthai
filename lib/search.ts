import type { Category, Item } from '../data/menu.ts';

export type Filter = { query: string; category: Category | 'all'; eggFree: boolean };
export const NO_FILTER: Filter = { query: '', category: 'all', eggFree: false };

/** What people call each kind of food */
const KINDS: Record<Category, string> = {
  sweet: 'dolci dessert sweets ของหวาน ขนมหวาน',
  snack: 'salati snack savoury ของคาว ของทานเล่น ของกินเล่น',
  rice: 'riso rice ข้าว',
};

/**
 * One spelling for what people write in more than one way, so that each finds the other: capital letters, accents ("menù" = "menu"),
 * Thai tone marks ("เปียะ" = "เปี๊ยะ"), กระ = กะ, ัม = ำ, and "khanom" = "kanom".
 */
const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0e47-\u0e4e]/g, '')
    .replace(/กระ/g, 'กะ')
    .replace(/ำ/g, 'ัม')
    .replace(/([kpt])h/g, '$1');

/** Finds words in any of the three languages, and Thai names in Latin letters: "cocco", "coconuts", "กะทิ" and "kanom chan" work on every page. */
export function matches(item: Item, { query, category, eggFree }: Filter): boolean {
  if (category !== 'all' && item.category !== category) return false;
  if (eggFree && (item.allergens === null || item.allergens.includes('egg'))) return false;
  // Thai people put "ขนม" in front of many names: "ขนมฝอยทอง"
  const text = plain([item.thaiName, item.also, KINDS[item.category], `ขนม${item.name.th}`, ...[item.name, item.text, item.short ?? {}].flatMap((words) => Object.values(words))].join(' '));
  return plain(query)
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .every((word) => text.includes(word.replace(/^([a-z]{3,})s$/, '$1')));
}
