// The basket's rules, without any screen code. A line is a short key and a quantity, so prices always come from the data files.
import { BUILD, CUSTOM_PRICE, SIZES, boxItems, findBox, type Box, type BoxSize } from '../data/boxes.ts';
import { findItem, type Allergen, type Item } from '../data/menu.ts';

export type Line = { key: string; qty: number };
export type Product =
  | { kind: 'item'; item: Item; price: number }
  | { kind: 'box'; box: Box; price: number }
  | { kind: 'custom'; size: BoxSize; pieces: Item[]; price: number };

export const MAX_QTY = 99;

export const itemKey = (id: string) => `item:${id}`;
export const boxKey = (id: string) => `box:${id}`;
/** Two boxes with the same pieces are the same line, whatever the order they were chosen in. */
export const customKey = (pieces: string[]) => `custom:${[...pieces].sort().join('.')}`;

export function product(key: string): Product | null {
  const [kind, value = ''] = key.split(':');
  if (kind === 'item') {
    const item = findItem(value);
    return item ? { kind, item, price: item.price } : null;
  }
  if (kind === 'box') {
    const box = findBox(value);
    return box ? { kind, box, price: box.price } : null;
  }
  if (kind === 'custom') {
    const ids = value.split('.');
    const size = SIZES.find((n) => n === ids.length);
    if (!size || ids.some((id) => !BUILD.includes(id))) return null;
    return { kind, size, pieces: ids.map((id) => findItem(id)!), price: CUSTOM_PRICE[size] };
  }
  return null;
}

export const quantity = (lines: Line[], key: string) => lines.find((line) => line.key === key)?.qty ?? 0;

export function setQuantity(lines: Line[], key: string, qty: number): Line[] {
  const next = Math.min(MAX_QTY, Math.max(0, Math.trunc(qty)));
  if (next === 0) return lines.filter((line) => line.key !== key);
  if (lines.some((line) => line.key === key)) return lines.map((line) => (line.key === key ? { key, qty: next } : line));
  return product(key) ? [...lines, { key, qty: next }] : lines;
}

export const add = (lines: Line[], key: string, qty = 1) => setQuantity(lines, key, quantity(lines, key) + qty);
export const count = (lines: Line[]) => lines.reduce((sum, line) => sum + line.qty, 0);
export const total = (lines: Line[]) => lines.reduce((sum, line) => sum + line.qty * (product(line.key)?.price ?? 0), 0);

export const soldOn = (item: Item, marketId: string) => item.days === 'always' || item.days.includes(marketId);

/** Everything a group of items contains, or null when one of them is not confirmed yet. */
export function allergensOf(items: Item[]): Allergen[] | null {
  if (items.some((item) => item.allergens === null)) return null;
  return [...new Set(items.flatMap((item) => item.allergens ?? []))].sort();
}

/** Why a line cannot be picked up on that market day, or null when it can. A box is sold out when one of its pieces is. */
export function problem(key: string, marketId: string | null): 'soldOut' | 'otherDay' | null {
  const found = product(key);
  if (!found) return null;
  const items = found.kind === 'item' ? [found.item] : found.kind === 'box' ? boxItems(found.box) : found.pieces;
  if (items.some((item) => item.soldOut)) return 'soldOut';
  return marketId && items.some((item) => !soldOn(item, marketId)) ? 'otherDay' : null;
}

/** Reads a saved basket. Anything unknown (an item no longer sold, a damaged file) is dropped. */
export function clean(saved: unknown): Line[] {
  if (!Array.isArray(saved)) return [];
  return saved.reduce<Line[]>((lines, line) => (typeof line?.key === 'string' && Number.isFinite(line?.qty) && line.qty > 0 ? setQuantity(lines, line.key, line.qty) : lines), []);
}
