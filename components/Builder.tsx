'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { BUILD, CUSTOM_PRICE, SIZES, type BoxSize } from '@/data/boxes';
import { findItem } from '@/data/menu';
import { customKey } from '@/lib/basket';
import { fillBox } from '@/lib/fill';
import { shortName } from '@/lib/names';
import { Icon } from './Icon';
import { Photo } from './Photo';
import { addToBasket } from './store';
import { Allergens, Heading, PriceTag, button } from './ui';

const CHOICES = BUILD.filter((id) => !findItem(id)!.soldOut);
const empty = (size: number): (string | null)[] => Array(size).fill(null);

/** On a phone the parts stand in one column: size, box, choices, buy. On a computer the box is a white card on the right. */
export function Builder() {
  const t = useTranslations('Builder');
  const pieces = useTranslations('Boxes');
  const item = useTranslations('Item');
  const locale = useLocale();
  const [size, setSize] = useState<BoxSize>(9);
  const [spaces, setSpaces] = useState(() => empty(9));
  const box = useRef<HTMLOListElement>(null);
  const chosen = spaces.filter((id) => id !== null);
  const full = chosen.length === size;
  const nameOf = (id: string) => shortName(findItem(id)!, locale);

  const resize = (next: BoxSize) => {
    setSize(next);
    setSpaces([...chosen, ...empty(next)].slice(0, next));
  };
  const put = (space: number, id: string | null) => setSpaces(spaces.map((old, i) => (i === space ? id : old)));

  return (
    <section id="build" aria-labelledby="build-title" className="bg-purple-700 py-11 text-paper [--ring:var(--color-yolk-400)] lg:py-23">
      <div className="wrap flex flex-col gap-4.5 lg:grid lg:grid-cols-[600fr_648fr] lg:items-center lg:gap-10 xl:gap-16">
        <div className="contents lg:flex lg:flex-col lg:gap-6.5">
          <Heading id="build-title" accent={t('accent')} title={t('title')} onDark />
          <p className="hidden type-lead sm:block">{t('intro')}</p>

          <fieldset className="flex rounded-full bg-purple-900 p-1.5 lg:self-start">
            <legend className="sr-only">{t('size')}</legend>
            {SIZES.map((option) => (
              <label key={option} className="grow rounded-full px-3 py-2.5 text-center type-label whitespace-nowrap has-checked:bg-yolk-400 has-checked:text-ink has-focus-visible:outline-3 has-focus-visible:outline-(--ring) lg:px-6 lg:py-3">
                <input type="radio" name="box-size" value={option} checked={option === size} onChange={() => resize(option)} className="sr-only" />
                {pieces('pieces', { count: option })}
              </label>
            ))}
          </fieldset>

          <ul aria-label={t('choices')} className="order-2 -mx-(--side) no-scrollbar flex gap-3 overflow-x-auto px-(--side) pt-2 pb-1 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-x-3.75 lg:gap-y-4.5 lg:overflow-visible lg:px-0">
            {CHOICES.map((id) => (
              <li key={id} className="w-27 shrink-0 lg:w-auto">
                <button type="button" aria-disabled={full} onClick={() => !full && put(spaces.indexOf(null), id)} aria-label={t('addPiece', { name: nameOf(id) })} className="group block w-full aria-disabled:opacity-50">
                  <span className="relative block aspect-[108/96] rounded-[18px] bg-paper">
                    <Photo id={id} sizes="110px" className="rounded-[18px]" />
                    <span className={`absolute -top-1.5 right-0 grid size-7.5 place-items-center rounded-full bg-yolk-400 text-ink transition-transform ${full ? '' : 'group-hover:scale-115'}`}>
                      <Icon name="plus" size={18} />
                    </span>
                  </span>
                  <span className="mt-1.5 block type-tiny">{nameOf(id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="contents lg:flex lg:flex-col lg:gap-5.5 lg:rounded-4xl lg:bg-paper lg:p-7 lg:text-ink lg:[--ring:var(--color-purple-700)]">
          <div className="hidden items-center justify-between lg:flex">
            <h3 className="type-card">{t('yourBox')}</h3>
            <p role="status" className="type-label text-purple-700">{t('progress', { filled: chosen.length, size })}</p>
          </div>

          <ol ref={box} tabIndex={-1} aria-label={t('yourBox')} className={`grid h-74 gap-1.5 rounded-[22px] bg-leaf-700 p-2.5 [--ring:var(--color-yolk-400)] lg:h-106 lg:gap-2 lg:rounded-[26px] lg:p-3 ${size === 12 ? 'grid-cols-4' : 'grid-cols-3'} ${size === 6 ? 'grid-rows-2' : 'grid-rows-3'}`}>
            {spaces.map((id, i) => (
              <li key={i} className="min-h-0">
                {id ? (
                  <button
                    type="button"
                    onClick={() => {
                      put(i, null);
                      box.current?.focus({ preventScroll: true }); // the button is gone, so the box takes the keyboard focus
                    }}
                    aria-label={t('removePiece', { name: nameOf(id), space: i + 1 })}
                    className="group relative block size-full overflow-hidden rounded-[14px] bg-leaf-100"
                  >
                    <Photo id={id} sizes="(min-width: 64rem) 200px, 120px" />
                    <span className="absolute top-1.5 right-1.5 grid size-6 place-items-center rounded-full bg-paper text-ink opacity-85 group-hover:opacity-100">
                      <Icon name="x" size={14} />
                    </span>
                  </button>
                ) : (
                  <span className="grid size-full place-items-center rounded-[14px] border-2 border-dashed border-leaf-300 text-leaf-300">
                    <Icon name="plus" size={26} />
                    <span className="sr-only">{t('emptySpace', { space: i + 1 })}</span>
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div aria-hidden="true" className="hidden gap-1.5 lg:flex">
            {spaces.map((_, i) => (
              <span key={i} className={`h-2 grow rounded-full ${i < chosen.length ? 'bg-purple-700' : 'bg-purple-100'}`} />
            ))}
          </div>

          <div className="order-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-4">
            <div className="lg:hidden">
              <p role="status" className="type-label-small text-yolk-400">{t('progress', { filled: chosen.length, size })}</p>
            </div>
            <PriceTag cents={CUSTOM_PRICE[size]} size="large" />
            {CHOICES.length === 0 ? (
              <span className="type-label">{item('soldOut')}</span>
            ) : (
              <div className="flex grow flex-wrap justify-end gap-2.5 lg:grow-0">
                <button type="button" aria-disabled={full} onClick={() => !full && setSpaces(fillBox(spaces, CHOICES))} className={`${button('light', 'large')} grow lg:border-[1.5px] lg:border-ink`}>
                  {t('fill')}
                </button>
                <button
                  type="button"
                  aria-disabled={!full}
                  onClick={() => {
                    if (!full) return;
                    addToBasket(customKey(chosen));
                    setSpaces(empty(size));
                  }}
                  className={`${button('berry', 'large')} grow`}
                >
                  {item('add')}
                </button>
              </div>
            )}
          </div>
          <p className="order-4 min-h-6.5 lg:-mt-2">{chosen.length > 0 && <Allergens items={chosen.map((id) => findItem(id)!)} className="rounded-full bg-paper px-3 py-1 lg:px-0" />}</p>
        </div>
      </div>
    </section>
  );
}
