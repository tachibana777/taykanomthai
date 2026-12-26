import type { Item } from '../data/menu.ts';
import type { Locale } from './locale.ts';

export const shortName = (item: Item, locale: Locale) => (item.short ?? item.name)[locale];
