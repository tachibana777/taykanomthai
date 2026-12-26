// Checks the shop's own data: run it after changing a file in data/ or messages/.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BOXES, BUILD, boxItems } from '../data/boxes.ts';
import { MARKETS } from '../data/markets.ts';
import { MENU, findItem } from '../data/menu.ts';
import { allergensOf } from '../lib/basket.ts';
import { LOCALES, type Locale } from '../lib/locale.ts';

const words = Object.fromEntries(LOCALES.map((l) => [l, JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), 'utf8'))]));
const flat = (o: object, at = ''): [string, string][] => Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [[at + k, v] as [string, string]] : flat(v, `${at}${k}.`)));
const THAI = /[\u0e00-\u0e7f]/;

test('every item, box and market day is there once', () => {
  for (const list of [MENU, BOXES, MARKETS]) assert.deepEqual([...new Set(list.map((one) => one.id))], list.map((one) => one.id));
});

test('every item has words in three languages, a price and a photo', () => {
  for (const item of MENU) {
    for (const l of LOCALES) assert.ok(item.name[l].trim() && item.text[l].trim(), `${item.id} ${l}`);
    assert.match(item.thaiName, /^[A-Z][a-z -]+$/i, item.id);
    assert.ok(Number.isInteger(item.price) && item.price > 0, item.id);
    // krapow is kept out of git until the shop says the photo is its own
    if (item.id !== 'krapow') assert.ok(existsSync(new URL(`../public/images/menu/${item.id}.jpg`, import.meta.url)), item.id);
  }
});

test('items sold on some days point to real market days', () => {
  const days = new Set(MARKETS.map((m) => m.id));
  for (const item of MENU) if (item.days !== 'always') assert.ok(item.days.length && item.days.every((d) => days.has(d)), item.id);
  for (const m of MARKETS) assert.ok(m.orderBy < m.id, m.id);
});

test('boxes are full and hold only things that are always sold', () => {
  for (const box of BOXES) {
    assert.equal(box.pieces.length, box.size, box.id);
    for (const id of box.pieces) assert.equal(findItem(id === 'chan-one' ? 'chan' : id)?.days, 'always', `${box.id} ${id}`);
  }
  for (const id of BUILD) assert.ok(findItem(id)?.days === 'always' && findItem(id)?.short, id);
  for (const box of BOXES) if (box.id === 'egg-free') assert.equal(allergensOf(boxItems(box))?.includes('egg'), false, 'every piece is confirmed and without egg');
});

test('the three languages have the same messages and the same blanks to fill', () => {
  const blanks = (s: string) => [...new Set([...s.matchAll(/\{(\w+)/g)].map((m) => m[1]).filter((w) => /^(count|deadline|day|filled|items|list|name|opens|closes|place|portion|postcode|price|size|space|total)$/.test(w)))].sort();
  const en = new Map(flat(words.en));
  for (const l of LOCALES) {
    const other = new Map(flat(words[l]));
    assert.deepEqual([...other.keys()].sort(), [...en.keys()].sort(), l);
    for (const [key, text] of en) assert.deepEqual(blanks(other.get(key)!), blanks(text), `${l} ${key}`);
  }
});

test('every page is in one language only', () => {
  /** Every text a page can show, without the shop's name and the {blanks} */
  const shown = (l: Locale) =>
    [...flat(words[l]), ...[...MENU, ...BOXES].flatMap(({ id, ...all }) => flat(Object.fromEntries(Object.entries(all).flatMap(([k, v]) => (v && typeof v === 'object' && l in v ? [[k, v[l as keyof typeof v]]] : []))), `${id}.`))]
      .map(([key, text]) => [key, text.replaceAll('TAY KANOM THAI', '').replace(/\{\w+\}/g, '')] as const);
  for (const [key, text] of shown('th')) assert.ok(!/[a-z]/i.test(text), `th ${key}: ${text}`);
  for (const l of ['it', 'en'] as const) for (const [key, text] of shown(l)) assert.ok(!THAI.test(text), `${l} ${key}: ${text}`);
  // The same text on both pages is a text that was not translated. These are the same word in both languages.
  const english = new Map(shown('en'));
  const same = shown('it').filter(([key, text]) => /[a-z]/i.test(text) && text === english.get(key)).map(([key]) => key);
  assert.deepEqual(same, ['Footer.privacy']);
});
