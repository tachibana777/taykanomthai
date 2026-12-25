'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import { findItem, type Item } from '@/data/menu';
import { itemKey, soldOn } from '@/lib/basket';
import { fullDay } from '@/lib/dates';
import { itemNames } from '@/lib/names';
import { Stepper } from './Buy';
import { CloseButton, Dialog } from './Dialog';
import { useMarkets } from './MarketDays';
import { Photo } from './Photo';
import { addToBasket, chooseDay, closeItem, useShop } from './store';
import { PriceTag, button } from './ui';

export function ItemDialog() {
  const { open } = useShop();
  const item = open && typeof open === 'object' ? findItem(open.item) : undefined;
  return (
    <Dialog
      open={item !== undefined}
      onClose={closeItem}
      labelledBy="item-title"
      className="mx-auto mt-auto mb-0 max-h-[92dvh] w-full max-w-none rounded-t-[28px] sm:max-w-[560px] lg:my-auto lg:h-[min(704px,calc(100dvh-3rem))] lg:max-h-none lg:w-[min(1140px,calc(100vw-4rem))] lg:max-w-none lg:rounded-[36px]"
    >
      {item && <Details key={item.id} item={item} />}
    </Dialog>
  );
}

function Details({ item }: { item: Item }) {
  const t = useTranslations('Item');
  const locale = useLocale();
  const { open, chosen } = useMarkets();
  const days = open.filter((market) => soldOn(item, market.id));
  const [picked, setPicked] = useState(() => (days.find((market) => market.id === chosen?.id) ?? days[0])?.id);
  const day = days.find((market) => market.id === picked)?.id; // none when the picked day has closed since
  const [qty, setQty] = useState(1);
  const { name, second, secondLang } = itemNames(item, locale);
  const [amount, unit] = item.portion;

  return (
    <div className="max-h-[inherit] overflow-y-auto lg:grid lg:h-full lg:grid-cols-[470fr_670fr] lg:overflow-hidden">
      <div className="relative h-56 bg-leaf-100 sm:h-72 lg:h-full">
        <Photo id={item.tall ? `${item.id}-tall` : item.id} sizes="(min-width: 64rem) 850px, 100vw" />
        <CloseButton label={t('close')} onClick={closeItem} className="absolute top-3 right-3 lg:hidden" />
      </div>
      <div className="flex flex-col gap-4.5 px-(--side) pt-5 lg:h-full lg:justify-between lg:gap-4 lg:overflow-y-auto lg:px-10 lg:py-8.5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p lang={secondLang} className="type-accent text-raspberry-500">
              {second}
            </p>
            <h2 id="item-title" className="type-section lg:type-title">
              {name}
            </h2>
          </div>
          <CloseButton label={t('close')} onClick={closeItem} className="max-lg:hidden" />
        </div>
        <p className="type-body text-ink-soft">{(item.story ?? item.text)[locale]}</p>

        <dl>
          <Fact label={t('portionLabel')}>{t('portionValue', { portion: t(unit, { count: amount }) })}</Fact>
          <Fact label={t('ingredients')}>{item.ingredients?.[locale] ?? t('toConfirm')}</Fact>
          <Fact label={t('allergens')} className={item.allergens?.length ? 'text-raspberry-600' : ''}>
            {item.allergens === null ? t('toConfirm') : item.allergens.length ? t('contains', { list: item.allergens.map((name) => t(name)).join(', ') }) : t('eggFree')}
          </Fact>
          <Fact label={t('storage')}>{t('toConfirm')}</Fact>
        </dl>

        {item.soldOut ? (
          <p className="pb-6 type-body lg:pb-0">{t('soldOutText')}</p>
        ) : (
          <>
            <fieldset>
              <legend className="mb-2.5 type-label-small">{t('days')}</legend>
              <div className="flex flex-wrap gap-2">
                {days.length === 0 && t('noDays')}
                {days.map((market) => (
                  <label key={market.id} className="rounded-full border-[1.5px] border-line px-4.5 py-2.5 type-label-small has-checked:border-leaf-900 has-checked:bg-leaf-900 has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--ring)">
                    <input type="radio" name="item-day" value={market.id} checked={market.id === day} onChange={() => setPicked(market.id)} className="sr-only" />
                    {fullDay(market.id, locale)}
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="sticky bottom-0 -mx-(--side) flex flex-wrap items-center gap-3 border-t border-line bg-paper px-(--side) py-4 lg:static lg:mx-0 lg:gap-3.5 lg:border-0 lg:p-0">
              <PriceTag cents={item.price * qty} size="large" />
              <Stepper name={name} qty={qty} min={1} onChange={setQty} className="max-lg:ml-auto" />
              <button
                type="button"
                disabled={!day && item.days !== 'always'}
                onClick={() => {
                  if (day) chooseDay(day);
                  closeItem();
                  addToBasket(itemKey(item.id), qty, day !== chosen?.id ? day : undefined);
                }}
                className={`${button('berry', 'large')} grow max-lg:w-full`}
              >
                {t('addToBasket')}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Fact({ label, className = 'text-ink-soft', children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-5 border-b border-line py-2.5 sm:grid-cols-[8rem_1fr]">
      <dt className="type-label-small">{label}</dt>
      <dd className={`type-small ${className || 'text-ink-soft'}`}>{children}</dd>
    </div>
  );
}
