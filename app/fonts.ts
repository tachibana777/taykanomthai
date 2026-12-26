import { preload } from 'react-dom';
import type { Locale } from '@/lib/locale';

const file = {
  headings: new URL('../fonts/playpen-sans-thai-800-latin.woff2', import.meta.url),
  headingsThai: new URL('../fonts/playpen-sans-thai-800-thai.woff2', import.meta.url),
  text: new URL('../fonts/plex-sans-thai-looped-400-latin.woff2', import.meta.url),
  textThai: new URL('../fonts/plex-sans-thai-looped-400-thai.woff2', import.meta.url),
  bold: new URL('../fonts/plex-sans-thai-looped-600-latin.woff2', import.meta.url),
  boldThai: new URL('../fonts/plex-sans-thai-looped-600-thai.woff2', import.meta.url),
};

/** Asks for the fonts of this language at once. The browser finds the others by itself when a letter needs them. */
export function preloadFonts(locale: Locale) {
  const first = locale === 'th' ? [file.headingsThai, file.textThai, file.boldThai] : [file.headings, file.text, file.bold];
  for (const font of first) preload(font.href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
}
