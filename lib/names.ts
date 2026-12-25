import type { Box } from '../data/boxes.ts';
import type { Item } from '../data/menu.ts';
import { accentLang, type Locale } from './locale.ts';

type Names = { name: string; /** The small coloured name above it */ second: string; /** Language of the second name, for screen readers */ secondLang: string };

/** Thai pages show the Thai name first; the others show the name in Latin letters first. */
export const itemNames = (item: Item, locale: Locale): Names =>
  locale === 'th' ? { name: item.nameTh, second: item.name, secondLang: 'th-Latn' } : { name: item.name, second: item.nameTh, secondLang: 'th' };

export const boxNames = (box: Box, locale: Locale): Names => ({ name: box.name[locale], second: box.name[accentLang(locale)], secondLang: accentLang(locale) });

export const shortName = (item: Item, locale: Locale) => item.short?.[locale] ?? itemNames(item, locale).name;
