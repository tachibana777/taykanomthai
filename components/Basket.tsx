'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { SHOP } from '@/data/shop';
import { count, problem, product, total, type Product } from '@/lib/basket';
import { fullDay } from '@/lib/dates';
import { shortName } from '@/lib/names';
import { price } from '@/lib/money';
import { Stepper } from './Buy';
import { CloseButton, Dialog } from './Dialog';
import { Icon } from './Icon';
import { MarketChoice, useMarkets } from './MarketDays';
import { Photo } from './Photo';
import { changeQuantity, closeBasket, hideAdded, openBasket, useShop } from './store';
import { PriceTag, button } from './ui';

/** The words and the picture for a line of the basket. */
function useWords() {
  const t = useTranslations();
  const locale = useLocale();
  return (thing: Product) => {
    if (thing.kind === 'item') {
      const [amount, unit] = thing.item.portion;
      return { name: thing.item.name[locale], detail: t(`Item.${unit}`, { count: amount }), picture: thing.item.id };
    }
    if (thing.kind === 'box') return { name: t('Basket.box', { name: thing.box.name[locale] }), detail: t('Boxes.pieces', { count: thing.box.size }), picture: thing.box.pieces[0] };
    const kinds = [...new Set(thing.pieces)].map((piece) => `${thing.pieces.filter((other) => other === piece).length}\u00a0×\u00a0${shortName(piece, locale)}`);
    return { name: t('Builder.name'), detail: `${t('Boxes.pieces', { count: thing.size })}: ${kinds.join(', ')}`, picture: thing.pieces[0].id };
  };
}

export function Basket() {
  return (
    <>
      <Added />
      <Bar />
      <Drawer />
    </>
  );
}

function Drawer() {
  const t = useTranslations('Basket');
  const item = useTranslations('Item');
  const locale = useLocale();
  const words = useWords();
  const { open, lines } = useShop();
  const { chosen } = useMarkets();
  const title = useRef<HTMLHeadingElement>(null);
  const list = useRef<HTMLUListElement>(null);
  /** A line goes away at zero, and its buttons with it: the name of the line after it takes the keyboard focus, or the title when none is left. */
  const leave = (line: number) => {
    const names = list.current?.querySelectorAll('h3');
    (names?.[line + 1] ?? names?.[line - 1] ?? title.current)?.focus({ preventScroll: true });
  };
  return (
    <Dialog open={open === 'basket'} onClose={closeBasket} labelledBy="basket-title" className="mr-0 ml-auto h-dvh max-h-none w-full max-w-none sm:max-w-[680px]">
      <div className="flex h-full flex-col gap-6.5 overflow-y-auto px-(--side) pt-3.5 pb-7 sm:gap-7 sm:px-10 sm:pt-8.5 sm:pb-10">
        <div className="flex items-center justify-between gap-4">
          <h2 id="basket-title" ref={title} tabIndex={-1} className="type-section sm:type-title">
            {t('title')}
          </h2>
          <CloseButton label={item('close')} onClick={closeBasket} />
        </div>

        {lines.length === 0 ? (
          <div className="grid justify-items-start gap-4">
            <p className="type-card">{t('empty')}</p>
            <p className="type-body text-ink-soft">{t('emptyText')}</p>
            <a
              href="#menu"
              onClick={(event) => {
                event.preventDefault();
                // The open basket is a step in the history (see Dialog). The menu comes once that step is gone.
                window.addEventListener('popstate', () => setTimeout(() => location.assign('#menu')), { once: true });
                closeBasket();
              }}
              className={button('dark', 'large')}
            >
              {t('toMenu')}
            </a>
          </div>
        ) : (
          <>
            <ul ref={list}>
              {lines.map(({ key, qty }, line) => {
                const thing = product(key);
                if (!thing) return null;
                const { name, detail, picture } = words(thing);
                const wrong = problem(key, chosen?.id ?? null);
                return (
                  <li key={key} className="border-b-[1.5px] border-line py-3 first:pt-0">
                    <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
                      <span className="relative size-18 shrink-0 overflow-hidden rounded-2xl bg-leaf-100">
                        <Photo id={picture} sizes="72px" />
                      </span>
                      {/* The − 1 + buttons go under the words when these do not get this much room beside them */}
                      <div className={`min-w-0 grow ${thing.kind === 'custom' ? 'basis-48' : 'basis-25'}`}>
                        <h3 tabIndex={-1} className="type-name">
                          {name}
                        </h3>
                        {(qty === 1 || thing.kind === 'custom') && <p className="type-small text-ink-soft">{detail}</p>}
                        {qty > 1 && <p className="type-small text-ink-soft">{t('each', { price: price(thing.price, locale) })}</p>}
                        <p className="type-label">{price(thing.price * qty, locale)}</p>
                      </div>
                      <Stepper
                        name={name}
                        qty={qty}
                        onChange={(next) => {
                          if (next === 0) leave(line);
                          changeQuantity(key, next);
                        }}
                        className="ml-auto"
                      />
                    </div>
                    {wrong && (
                      <p className="mt-2.5 rounded-xl bg-raspberry-100 px-3.5 py-2.5 type-label-small">
                        {wrong === 'soldOut' ? t('soldOut') : t('otherDay', { day: fullDay(chosen!.id, locale) })}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
            <div>
              <h3 className="mb-2.5 type-card">{t('when')}</h3>
              <MarketChoice label={t('when')} />
            </div>
            <div className="grid gap-3.5">
              <p className="flex items-center justify-between">
                <span className="type-card">{t('total')}</span>
                <PriceTag cents={total(lines)} size="large" />
              </p>
              <button type="button" disabled={!SHOP.takesOrders} aria-describedby="not-open" className={`${button('berry', 'large')} w-full`}>
                {t('confirm')}
              </button>
              {!SHOP.takesOrders && (
                <p id="not-open" className="text-center type-small text-ink-soft">
                  {t('closed')}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </Dialog>
  );
}

/** Phone only: the basket stays in reach at the bottom of the screen. */
function Bar() {
  const t = useTranslations('Basket');
  const locale = useLocale();
  const { lines } = useShop();
  const items = count(lines);
  if (items === 0) return null;
  return (
    <div id="basket-bar" className="fixed inset-x-3 bottom-3 z-20 flex h-16 items-center justify-between gap-2 rounded-full border-[1.5px] border-line bg-paper pr-2 pl-5 shadow-[0_8px_24px_rgb(23_16_15/.18)] sm:hidden">
      <p className="flex items-center gap-2.5 whitespace-nowrap">
        <Icon name="basket" size={24} />
        <span className="type-label-small">{t('items', { count: items })}</span>
        <span className="type-price-small">{price(total(lines), locale)}</span>
      </p>
      <button type="button" onClick={openBasket} className={`${button('berry')} py-3.5!`}>
        {t('view')}
      </button>
    </div>
  );
}

/** The short message after something is added. */
function Added() {
  const t = useTranslations('Basket');
  const locale = useLocale();
  const words = useWords();
  const { added } = useShop();
  const thing = added && product(added.key);
  const id = added?.id;

  useEffect(() => {
    if (id === undefined) return;
    const timer = setTimeout(() => hideAdded(id), 5000);
    return () => clearTimeout(timer);
  }, [id]);

  const text = thing && words(thing);
  return (
    <div role="status" className="pointer-events-none fixed inset-x-3 bottom-22 z-20 flex sm:right-auto sm:bottom-12 sm:left-12">
      {thing && text && (
        <p key={id} className="arrives flex items-center gap-3 rounded-full bg-paper py-2.5 pr-6 pl-3 shadow-[0_8px_32px_rgb(23_16_15/.22)]">
          <span className="relative size-14 shrink-0 overflow-hidden rounded-full bg-leaf-100">
            <Photo id={text.picture} sizes="56px" />
          </span>
          <span>
            <span className="block type-label-small">{t('added', { name: text.name })}</span>
            <span className="block type-small text-ink-soft">
              {added.qty > 1 ? `${added.qty} × ` : ''}
              {price(thing.price, locale)}
              {added.day && `, ${t('newDay', { day: fullDay(added.day, locale) })}`}
            </span>
          </span>
        </p>
      )}
    </div>
  );
}
