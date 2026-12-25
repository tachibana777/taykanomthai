'use client';

// What the customer has chosen. It is kept in this browser only, so the basket survives a reload and a change of language.
import { useSyncExternalStore } from 'react';
import { add, clean, setQuantity, type Line } from '@/lib/basket';

type Shop = {
  lines: Line[];
  /** The market day chosen for pickup; null = nothing chosen yet */
  day: string | null;
  /** What is open on top of the page */
  open: 'basket' | { item: string } | null;
  /** The last thing added, for the message at the bottom. `day` = the pickup day, when adding this changed it. `id` tells two equal messages apart. */
  added: { key: string; qty: number; day?: string; id: number } | null;
};

const KEY = 'taykanomthai';
const EMPTY: Shop = { lines: [], day: null, open: null, added: null };

let shop = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function saved(): Pick<Shop, 'lines' | 'day'> {
  try {
    const { lines, day } = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return { lines: clean(lines), day: typeof day === 'string' ? day : null };
  } catch {
    return { lines: [], day: null };
  }
}

function update(next: Partial<Shop>) {
  shop = { ...shop, ...next };
  if ('lines' in next || 'day' in next) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ lines: shop.lines, day: shop.day }));
    } catch {
      // Private windows can refuse to save: the basket then lasts until the page is closed.
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (!loaded) {
    loaded = true;
    shop = { ...shop, ...saved() };
    // Another tab changed the basket
    window.addEventListener('storage', (event) => {
      if (event.key !== KEY && event.key !== null) return;
      shop = { ...shop, ...saved() };
      listeners.forEach((each) => each());
    });
  }
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useShop = () => useSyncExternalStore(subscribe, () => shop, () => EMPTY);

export const chooseDay = (day: string) => update({ day });
export const changeQuantity = (key: string, qty: number) => update({ lines: setQuantity(shop.lines, key, qty) });
export const addToBasket = (key: string, qty = 1, newDay?: string) => update({ lines: add(shop.lines, key, qty), added: { key, qty, day: newDay, id: (shop.added?.id ?? 0) + 1 } });
export const hideAdded = (id: number) => shop.added?.id === id && update({ added: null });
export const openItem = (item: string) => update({ open: { item } });
export const openBasket = () => update({ open: 'basket', added: null });
/** Each window closes only itself, so closing one while another opens does not close both. */
export const closeItem = () => shop.open !== null && shop.open !== 'basket' && update({ open: null });
export const closeBasket = () => shop.open === 'basket' && update({ open: null });
