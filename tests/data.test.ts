import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { BOXES, BUILD, CUSTOM_PRICE, boxItems } from '../data/boxes.ts';
import { MARKETS } from '../data/markets.ts';
import { MENU, findItem } from '../data/menu.ts';
import { allergensOf } from '../lib/basket.ts';
import { LOCALES } from '../lib/locale.ts';

const words = Object.fromEntries(LOCALES.map((l) => [l, JSON.parse(readFileSync(new URL(`../messages/${l}.json`, import.meta.url), 'utf8'))]));
const flat = (o: object, at = ''): [string, string][] => Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [[at + k, v] as [string, string]] : flat(v, `${at}${k}.`)));
const THAI = /[\u0e00-\u0e7f]/;

test('the menu has 12 items sold always and 14 sold on some days', () => {
  assert.equal(new Set(MENU.map((i) => i.id)).size, 26);
  assert.equal(MENU.filter((i) => i.days === 'always').length, 12);
  assert.deepEqual(['sweet', 'snack', 'rice'].map((c) => MENU.filter((i) => i.category === c).length), [18, 7, 1]);
});

test('every item has words in three languages, a price and a photo', () => {
  for (const item of MENU) {
    for (const l of LOCALES) assert.ok(item.text[l].trim(), `${item.id} ${l}`);
    assert.ok(THAI.test(item.nameTh) && THAI.test(item.text.th) && !THAI.test(item.text.it + item.text.en + item.name), item.id);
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
    assert.equal(box.price, CUSTOM_PRICE[box.size], box.id);
    for (const id of box.pieces) assert.equal(findItem(id === 'chan-one' ? 'chan' : id)?.days, 'always', `${box.id} ${id}`);
  }
  for (const id of BUILD) assert.ok(findItem(id)?.days === 'always' && findItem(id)?.short, id);
  const eggFree = BOXES.find((b) => b.id === 'egg-free')!;
  assert.equal(allergensOf(boxItems(eggFree))?.includes('egg'), false, 'every piece is confirmed and without egg');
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

test('the small line above a heading is in another language, everything else is not', () => {
  for (const l of LOCALES)
    for (const [key, text] of flat(words[l])) {
      if (/accent$/i.test(key)) assert.equal(THAI.test(text), l !== 'th' , `${l} ${key}`);
      else if (l !== 'th' && key !== 'Menu.searchHint') assert.ok(!THAI.test(text), `${l} ${key}`);
    }
});
