import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BUILD } from '../data/boxes.ts';
import { MARKETS } from '../data/markets.ts';
import { MENU, findItem } from '../data/menu.ts';
import { add, allergensOf, boxKey, clean, count, customKey, itemKey, problem, product, setQuantity, total, type Line } from '../lib/basket.ts';
import { badge, deadline, fullDay, todayInItaly } from '../lib/dates.ts';
import { fillBox } from '../lib/fill.ts';
import { bookable, upcoming } from '../lib/markets.ts';
import { price } from '../lib/money.ts';
import { NO_FILTER, matches } from '../lib/search.ts';

const NBSP = '\u00a0';

test('the basket of the approved design adds up to 24.50', () => {
  let lines: Line[] = [];
  lines = add(lines, boxKey('market'));
  lines = add(lines, itemKey('chan'), 2);
  lines = add(lines, itemKey('med-khanun'));
  assert.equal(count(lines), 4);
  assert.equal(total(lines), 2450);
});

test('quantities go up, stop at 99, and zero removes the line', () => {
  let lines = add([], itemKey('chan'));
  lines = add(lines, itemKey('chan'));
  assert.deepEqual(lines, [{ key: 'item:chan', qty: 2 }]);
  assert.equal(setQuantity(lines, itemKey('chan'), 500)[0].qty, 99);
  assert.deepEqual(setQuantity(lines, itemKey('chan'), 0), []);
  assert.deepEqual(add([], 'item:does-not-exist'), []);
});

test('a box the customer fills', () => {
  const nine = ['chan', 'pia', 'tom', 'man', 'chan', 'pia', 'tom', 'man', 'chan'];
  assert.equal(customKey(nine), customKey([...nine].reverse()));
  assert.equal(product(customKey(nine))?.price, 1700);
  assert.equal(product(customKey(nine.slice(1))), null, 'only 6, 9 or 12 pieces');
  assert.equal(product(customKey([...nine.slice(1), 'krapow'])), null, 'only what fits in a box');
});

test('"fill it for me" keeps the chosen pieces and mixes the rest', () => {
  const box = fillBox(['pia', null, 'pia', null, null, null, null, null, null], BUILD);
  assert.equal(box.length, 9);
  assert.equal(box[0] + box[2], 'piapia');
  assert.equal(box.filter((id) => id === 'pia').length, 2);
  assert.equal(new Set(box).size, 8);
  assert.ok(product(customKey(box)));
});

test('a saved basket is checked before it is used', () => {
  assert.deepEqual(clean(null), []);
  assert.deepEqual(clean('x'), []);
  assert.deepEqual(clean([{ key: 'item:chan', qty: 2 }, { key: 'item:gone', qty: 1 }, { key: 'item:tom', qty: -3 }, { key: 'box:party', qty: '4' }, null, { key: 'item:tom', qty: 1e9 }]), [
    { key: 'item:chan', qty: 2 },
    { key: 'item:tom', qty: 99 },
  ]);
});

test('an item sold on some days cannot be picked up on another day', () => {
  assert.equal(problem(itemKey('piak-pun'), '2027-01-17'), null);
  assert.equal(problem(itemKey('piak-pun'), '2027-01-16'), 'otherDay');
  assert.equal(problem(itemKey('chan'), '2027-01-16'), null);
  assert.equal(problem(itemKey('look-chin'), '2027-01-16'), 'soldOut');
  assert.equal(problem(boxKey('party'), '2027-01-16'), null);
});

test('a box contains the allergens of everything in it, and is unconfirmed when one item is', () => {
  const items = (...ids: string[]) => ids.map((id) => findItem(id)!);
  assert.deepEqual(allergensOf(items('chan', 'pia', 'med-khanun')), ['egg', 'gluten', 'sesame']);
  assert.deepEqual(allergensOf(items('chan', 'tom')), []);
  assert.equal(allergensOf(items('pia', 'sai-krok')), null);
});

test('a box with a sold-out piece is sold out too', () => {
  const pia = findItem('pia')!;
  const own = customKey(['pia', 'chan', 'chan', 'chan', 'chan', 'chan']);
  assert.equal(problem(boxKey('taster'), '2027-01-16'), null);
  assert.equal(problem(own, '2027-01-16'), null);
  pia.soldOut = true;
  assert.equal(problem(boxKey('taster'), '2027-01-16'), 'soldOut');
  assert.equal(problem(own, null), 'soldOut');
  assert.equal(problem(boxKey('egg-free'), '2027-01-16'), null);
  delete pia.soldOut;
});

test('prices are written the way each language reads them', () => {
  assert.equal(price(1700, 'it'), `€${NBSP}17,00`);
  assert.equal(price(250, 'th'), `€${NBSP}2,50`);
  assert.equal(price(2450, 'en'), '€24.50');
  assert.equal(price(0, 'en'), '€0.00');
});

test('dates match the approved drafts', () => {
  assert.equal(fullDay('2027-01-16', 'en', 'long'), 'Saturday 16 January');
  assert.equal(fullDay('2027-01-16', 'en'), 'Sat 16 January');
  assert.equal(fullDay('2027-01-16', 'it', 'long'), 'sabato 16 gennaio');
  assert.equal(fullDay('2027-01-17', 'it'), 'dom 17 gennaio');
  assert.equal(fullDay('2027-01-16', 'th', 'long'), 'วันเสาร์ที่ 16 มกราคม');
  assert.equal(fullDay('2027-01-24', 'th'), 'อาทิตย์ 24 ม.ค.');
  assert.equal(deadline('2027-01-14', '2027-01-16', 'en', 'long'), 'Thursday 14');
  assert.equal(deadline('2027-01-14', '2027-01-16', 'th', 'long'), 'วันพฤหัสที่ 14');
  assert.equal(deadline('2027-01-15', '2027-01-17', 'it'), 'ven 15');
  assert.equal(deadline('2027-01-30', '2027-02-01', 'en'), 'Sat 30 January', 'another month is written out');
  assert.deepEqual(badge('2027-01-16', 'it'), { weekday: 'SAB', day: '16' });
});

test('market days close after the last day to order, by the clock in Italy', () => {
  assert.equal(todayInItaly(new Date('2027-01-14T22:59:00Z')), '2027-01-14');
  assert.equal(todayInItaly(new Date('2027-01-14T23:01:00Z')), '2027-01-15');
  assert.equal(upcoming(MARKETS, '2027-01-14').length, 4);
  assert.equal(upcoming(MARKETS, '2027-01-15')[0].id, '2027-01-17');
  assert.equal(upcoming(MARKETS, '2027-02-01').length, 0);
  assert.deepEqual(bookable(MARKETS).map((m) => m.id), ['2027-01-16', '2027-01-17', '2027-01-24']);
});

test('search works in every language and with filters', () => {
  const found = (f: Partial<typeof NO_FILTER>) => MENU.filter((i) => matches(i, { ...NO_FILTER, ...f })).map((i) => i.id);
  assert.equal(found({}).length, 26);
  assert.deepEqual(found({ query: 'ฝอยทอง' }), ['foi-thong']);
  assert.deepEqual(found({ query: 'FOI  thong ' }), ['foi-thong']);
  assert.deepEqual(found({ query: 'manioca' }), found({ query: 'cassava' }));
  assert.ok(found({ query: 'cocco' }).length > 5);
  assert.deepEqual(found({ query: 'zzz' }), []);
  assert.equal(found({ category: 'snack' }).length, 7);
  const eggFree = found({ eggFree: true });
  assert.ok(eggFree.includes('chan') && !eggFree.includes('foi-thong') && !eggFree.includes('look-chin'), 'unknown allergens are never shown as egg-free');
});
