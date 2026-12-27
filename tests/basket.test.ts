// The rules, tested on known values: every item first gets the same price, days and allergens.
// So the shop can change its prices, days, boxes and sold-out items without breaking these tests.
import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { BOXES, BUILD, CUSTOM_PRICE, boxItems } from '../data/boxes.ts';
import type { Market } from '../data/markets.ts';
import { MENU, findItem } from '../data/menu.ts';
import { add, allergensOf, boxKey, clean, count, customKey, itemKey, problem, product, setQuantity, total } from '../lib/basket.ts';
import { badge, deadline, fullDay, todayInItaly } from '../lib/dates.ts';
import { fillBox } from '../lib/fill.ts';
import { bookable, upcoming } from '../lib/markets.ts';
import { price } from '../lib/money.ts';
import { NO_FILTER, matches, type Filter } from '../lib/search.ts';

const NBSP = '\u00a0';
const [a, b, c, d] = BUILD.map((id) => findItem(id)!);
const notForBoxes = MENU.find((item) => !BUILD.includes(item.id))!;
const box = BOXES[0];
const ids = (items: { id: string }[]) => items.map((item) => item.id);

beforeEach(() => {
  for (const item of MENU) Object.assign(item, { price: 200, days: 'always', soldOut: false, allergens: [] });
});

test('the basket adds up', () => {
  box.price = 1700;
  b.price = 350;
  let lines = add([], boxKey(box.id));
  lines = add(lines, itemKey(a.id), 2);
  lines = add(lines, itemKey(b.id));
  assert.equal(count(lines), 4);
  assert.equal(total(lines), 2450);
});

test('quantities go up, stop at 99, and zero removes the line', () => {
  const key = itemKey(a.id);
  const two = add(add([], key), key);
  assert.deepEqual(two, [{ key, qty: 2 }]);
  assert.equal(setQuantity(two, key, 500)[0].qty, 99);
  assert.deepEqual(setQuantity(two, key, 0), []);
  assert.deepEqual(add([], 'item:does-not-exist'), []);
});

test('a box the customer fills', () => {
  const nine = ids([a, b, c, d, a, b, c, d, a]);
  assert.equal(customKey(nine), customKey([...nine].reverse()), 'the order does not matter');
  assert.equal(product(customKey(nine))?.price, CUSTOM_PRICE[9]);
  assert.equal(product(customKey(nine.slice(1))), null, 'only 6, 9 or 12 pieces');
  assert.equal(product(customKey([...nine.slice(1), notForBoxes.id])), null, 'only what fits in a box');
});

test('"fill it for me" keeps the chosen pieces and mixes the rest', () => {
  const filled = fillBox(['b', null, 'b', null, null, null], ['a', 'b', 'c', 'd']);
  assert.deepEqual(filled, ['b', 'a', 'b', 'c', 'd', 'a']);
});

test('a saved basket is checked before it is used', () => {
  assert.deepEqual(clean(null), []);
  assert.deepEqual(clean('x'), []);
  const [one, two] = [itemKey(a.id), itemKey(b.id)];
  assert.deepEqual(clean([{ key: one, qty: 2 }, { key: 'item:gone', qty: 1 }, { key: two, qty: -3 }, { key: boxKey(box.id), qty: '4' }, null, { key: two, qty: 1e9 }]), [
    { key: one, qty: 2 },
    { key: two, qty: 99 },
  ]);
});

test('an item sold on some days cannot be picked up on another day', () => {
  a.days = ['2027-01-17'];
  assert.equal(problem(itemKey(a.id), '2027-01-17'), null);
  assert.equal(problem(itemKey(a.id), '2027-01-16'), 'otherDay');
  assert.equal(problem(itemKey(a.id), null), null, 'no day chosen yet');
  assert.equal(problem(itemKey(b.id), '2027-01-16'), null);
});

test('a box with a sold-out piece is sold out too', () => {
  const own = customKey(ids([a, a, a, a, a, b]));
  for (const key of [itemKey(b.id), boxKey(box.id), own]) assert.equal(problem(key, '2027-01-16'), null);
  b.soldOut = true;
  boxItems(box)[0].soldOut = true;
  for (const key of [itemKey(b.id), boxKey(box.id), own]) assert.equal(problem(key, null), 'soldOut');
});

test('a box contains the allergens of everything in it, and is unconfirmed when one item is', () => {
  assert.deepEqual(allergensOf([{ ...a, allergens: ['gluten', 'egg'] }, { ...b, allergens: ['egg'] }, c]), ['egg', 'gluten']);
  assert.deepEqual(allergensOf([a, b]), []);
  assert.equal(allergensOf([{ ...a, allergens: ['egg'] }, { ...b, allergens: null }]), null);
});

test('prices are written the way each language reads them', () => {
  assert.equal(price(1700, 'it'), `€${NBSP}17,00`);
  assert.equal(price(250, 'th'), '€2.50');
  assert.equal(price(2450, 'en'), '€24.50');
  assert.equal(price(0, 'en'), '€0.00');
});

test('dates are written the way each language writes them', () => {
  assert.equal(fullDay('2027-01-16', 'en', 'long'), 'Saturday 16 January');
  assert.equal(fullDay('2027-01-16', 'en'), 'Sat 16 January');
  assert.equal(fullDay('2027-01-16', 'it', 'long'), 'sabato 16 gennaio');
  assert.equal(fullDay('2027-01-17', 'it'), 'dom 17 gennaio');
  assert.equal(fullDay('2027-01-16', 'th', 'long'), 'วันเสาร์ที่ 16 มกราคม');
  assert.equal(fullDay('2027-01-24', 'th'), 'วันอาทิตย์ที่ 24 ม.ค.');
  assert.equal(deadline('2027-01-14', '2027-01-16', 'en', 'long'), 'Thursday 14');
  assert.equal(deadline('2027-01-14', '2027-01-16', 'th'), 'วันพฤหัสบดีที่ 14');
  assert.equal(deadline('2027-01-15', '2027-01-17', 'it'), 'ven 15');
  assert.equal(deadline('2027-01-30', '2027-02-01', 'en'), 'Sat 30 January', 'another month is written out');
  assert.deepEqual(badge('2027-01-16', 'it'), { weekday: 'SAB', day: '16' });
});

test('market days close after the last day to order, by the clock in Italy', () => {
  assert.equal(todayInItaly(new Date('2027-01-14T22:59:00Z')), '2027-01-14');
  assert.equal(todayInItaly(new Date('2027-01-14T23:01:00Z')), '2027-01-15');
  const market = (id: string, orderBy: string, full = false): Market => ({ id, orderBy, full, kind: 'fair', opens: '9:00', closes: '13:00', place: null });
  const markets = [market('2027-01-24', '2027-01-22'), market('2027-01-16', '2027-01-14'), market('2027-01-17', '2027-01-15', true)];
  assert.deepEqual(ids(upcoming(markets, '2027-01-14')), ['2027-01-16', '2027-01-17', '2027-01-24']);
  assert.deepEqual(ids(upcoming(markets, '2027-01-15')), ['2027-01-17', '2027-01-24']);
  assert.deepEqual(ids(upcoming(markets, '2027-02-01')), []);
  assert.deepEqual(ids(bookable(markets)), ['2027-01-24', '2027-01-16']);
});

test('search works in every language and with filters', () => {
  const item = { ...a, name: { it: 'Fili d’uovo', th: 'ฝอยทอง', en: 'Egg threads' }, thaiName: 'Foi thong', short: undefined, text: { it: 'Tuorlo e caffè', th: 'ไข่แดงในน้ำเชื่อม', en: 'Egg yolk' }, category: 'sweet' as const };
  const found = (filter: Partial<Filter>, changes: Partial<typeof item> = {}) => matches({ ...item, ...changes }, { ...NO_FILTER, ...filter });
  for (const query of ['', 'ฝอยทอง', 'FOI  thong ', 'yolk foi', 'caffe', 'ไข่แดง']) assert.ok(found({ query }), query);
  assert.ok(!found({ query: 'foi zzz' }));
  assert.ok(found({ category: 'sweet' }) && !found({ category: 'snack' }));
  assert.ok(found({ eggFree: true }, { allergens: ['gluten'] }) && !found({ eggFree: true }, { allergens: ['egg'] }));
  assert.ok(!found({ eggFree: true }, { allergens: null }), 'unknown allergens are never shown as egg-free');
});

test('search finds what people mean when they spell it differently', () => {
  const item = { ...a, name: { it: 'Dolcetto d’uovo', th: 'กะหรี่พัฟไส้มันสำปะหลัง', en: 'Curry puff' }, thaiName: 'Kanom foi thong', also: 'กะหรี่ปั๊บ', category: 'sweet' as const };
  const found = (query: string) => matches(item, { ...NO_FILTER, query });
  for (const query of ['กระหรี่พัฟ', 'กะหรี่ปั๊บ', 'ขนมกะหรี่พัฟ', 'มันสัมปะหลัง', 'ไสมัน', 'Khanom foi tong', 'foithong', 'curry-puffs', 'curries', "d'uovo", 'uova', 'dolce', '…']) assert.ok(found(query), query);
  for (const query of ['กุ้ง', 'นม', 'curry chips', 'salati', 'puf fs', 'urry']) assert.ok(!found(query), query);
});
