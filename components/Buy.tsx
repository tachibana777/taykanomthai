'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, type ReactNode } from 'react';
import { MAX_QTY, quantity } from '@/lib/basket';
import { Icon } from './Icon';
import { addToBasket, changeQuantity, useShop } from './store';
import { button } from './ui';

/** The − 1 + buttons. `compact` = smaller on phones. */
export function Stepper({ name, qty, min = 0, compact, onChange, className = '' }: { name: string; qty: number; min?: number; compact?: boolean; onChange: (qty: number) => void; className?: string }) {
  const t = useTranslations('Item');
  const round = `grid ${compact ? 'size-8 sm:size-9' : 'size-9'} place-items-center rounded-full transition-[filter] hover:brightness-90 aria-disabled:opacity-45 aria-disabled:hover:brightness-100`;
  return (
    <span className={`inline-flex ${compact ? 'w-22 p-0.5 sm:w-29 sm:p-1' : 'w-29 p-1'} shrink-0 items-center justify-between rounded-full bg-leaf-100 text-ink ${className}`}>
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
 * `compact` = less wide on phones: a shorter word, smaller − 1 +. `children` = another button (with data-add) in place of "Add".
 */
export function Buy({ product, name, kind, compact, className = '', children }: { product: string; name: string; kind: 'dark' | 'quiet'; compact?: boolean; className?: string; children?: ReactNode }) {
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
    <span ref={place} className={`inline-flex items-center ${compact ? 'min-h-11' : ''} ${className}`}>
      {inBasket ? (
        <Stepper
          name={name}
          qty={qty}
          compact={compact}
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
            className={`${button(kind)} ${compact ? 'max-sm:px-3' : ''} ${className}`}
          >
            {compact && <span className="sm:hidden">{t('addShort')}</span>}
            <span className={compact ? 'hidden sm:inline' : ''}>{t('add')}</span>
          </button>
        ))
      )}
    </span>
  );
}
