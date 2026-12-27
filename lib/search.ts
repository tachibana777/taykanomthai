import type { Category, Item } from '../data/menu.ts';

export type Filter = { query: string; category: Category | 'all'; eggFree: boolean };
export const NO_FILTER: Filter = { query: '', category: 'all', eggFree: false };

/** What people call each kind of food */
const KINDS: Record<Category, string> = {
  sweet: 'dolci dessert sweets ของหวาน ขนมหวาน',
  snack: 'salati snack savoury ของคาว ของทานเล่น ของกินเล่น',
  rice: 'riso rice ข้าว',
};

/** The words of a text, in one spelling where people have several. The menu and what people type both go through it, so each finds the other. */
const words = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u0e47-\u0e4e]/g, '') // accents and Thai tone marks: "menu", "เปียะ"
    .replace(/([kpt])h/g, '$1') // "khanom"
    .replace(/oo/g, 'u') // "luk chin"
    .replace(/y/g, 'i') // "kluay", "Tokio"
    .replace(/our/g, 'or') // "savory"
    .replace(/เเ/g, 'แ') // typed as two letters, looks the same
    .replace(/กระ/g, 'กะ') // "กระหรี่"
    .replace(/ำ/g, 'ัม') // "สัมปะหลัง"
    .replace(/ขนม/g, 'ฃ') // one letter, so that "นม" (milk) does not find every "ขนม"
    .replace(/([เ-ไ])([ก-ฮ])/g, '$2$1') // in the order of the sounds, so that "งา" (sesame) does not find "เงา"
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean);

/** What the forms of a word share: "salsiccia" and "salsicce", "uovo" and "uova", "curry" and "curries" */
const stem = (word: string) => word.replace(/^(.{3,})s$/, '$1').replace(/^(.{3,}?)h?[aeio]+$/, '$1*');

/** Finds words in any of the three languages, and Thai names in Latin letters: "cocco", "coconuts", "กะทิ" and "kanom chan" work on every page. */
export function matches(item: Item, { query, category, eggFree }: Filter): boolean {
  if (category !== 'all' && item.category !== category) return false;
  if (eggFree && (item.allergens === null || item.allergens.includes('egg'))) return false;
  const asked = words(query);
  if (!asked.length) return true;
  const oneWord = item.thaiName.replaceAll(' ', ''); // "lookchin", "foithong"
  const menu = words(
    [item.thaiName, oneWord, oneWord.replace('Kanom', ''), item.also, KINDS[item.category], `ขนม${item.name.th}`, ...[item.name, item.text, item.short ?? {}].flatMap((each) => Object.values(each))].join(' '),
  );
  return asked.every((part) =>
    /[a-z]/.test(part)
      ? menu.some((word) => word.startsWith(part) || stem(word) === stem(part)) // from the start of a word: "nuts" must not find "coconut"
      : menu.join(' ').includes(part), // Thai has no spaces between words
  );
}
