'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, type ReactNode } from 'react';
import { MAX_QTY, quantity } from '@/lib/basket';
import { Icon } from './Icon';
import { addToBasket, changeQuantity, useShop } from './store';
import { button } from './ui';

/** The − 1 + buttons. */
export function Stepper({ name, qty, min = 0, onChange, className = '' }: { name: string; qty: number; min?: number; onChange: (qty: number) => void; className?: string }) {
  const t = useTranslations('Item');
  const round = 'grid size-9 place-items-center rounded-full transition-[filter] hover:brightness-90 aria-disabled:opacity-45 aria-disabled:hover:brightness-100';
  return (
    <span className={`inline-flex w-29 shrink-0 items-center justify-between rounded-full bg-leaf-100 p-1 text-ink ${className}`}>
      <button type="button" aria-disabled={qty <= min} onClick={() => qty > min && onChange(qty - 1)} aria-label={t('less', { name })} className={`${round} bg-paper`}>
        <Icon name="minus" size={18} />
      </button>
      <span aria-live="polite" className="type-label">
        {qty}
      </span>
      <button type="button" data-more aria-disabled={qty >= MAX_QTY} onClick={() => qty < MAX_QTY && onChange(qty + 1)} aria-label={t('more', { name })} className={`${round} bg-leaf-900 text-paper`}>
        <Icon name="plus" size={18} />
      </button>
    </span>
  );
}

/**
 * "Add", or − 1 + once the thing is in the basket. Keyboard focus follows when one replaces the other.
 * `short` = the shorter word on phones. `children` = another button (with data-add) in place of "Add".
 */
export function Buy({ product, name, kind, short, className = '', children }: { product: string; name: string; kind: 'dark' | 'quiet'; short?: boolean; className?: string; children?: ReactNode }) {
  const t = useTranslations('Item');
  const qty = quantity(useShop().lines, product);
  const place = useRef<HTMLSpanElement>(null);
  const pressed = useRef(false);
  const inBasket = qty > 0;

  useEffect(() => {
    if (pressed.current) place.current?.querySelector<HTMLButtonElement>('[data-more], [data-add]')?.focus();
    pressed.current = false;
  }, [inBasket]);

  return (
    <span ref={place} className={`inline-flex ${className}`}>
      {inBasket ? (
        <Stepper
          name={name}
          qty={qty}
          onChange={(next) => {
            pressed.current = next === 0;
            changeQuantity(product, next);
          }}
          className={className}
        />
      ) : (
        (children ?? (
          <button
            type="button"
            data-add
            onClick={() => {
              pressed.current = true;
              addToBasket(product);
            }}
            aria-label={t('addName', { name })}
            className={`${button(kind)} ${short ? 'max-sm:px-3' : ''} ${className}`}
          >
            {short && <span className="sm:hidden">{t('addShort')}</span>}
            <span className={short ? 'hidden sm:inline' : ''}>{t('add')}</span>
          </button>
        ))
      )}
    </span>
  );
}
