'use client';

import { useLocale, useTranslations } from 'next-intl';
import { createContext, useContext, useId, useSyncExternalStore, type ReactNode } from 'react';
import type { Market } from '@/data/markets';
import { badge, deadline, todayInItaly } from '@/lib/dates';
import { bookable, upcoming } from '@/lib/markets';
import { Icon } from './Icon';
import { chooseDay, useShop } from './store';

const MarketsContext = createContext<Market[]>([]);

function onReturn(look: () => void) {
  document.addEventListener('visibilitychange', look);
  return () => document.removeEventListener('visibilitychange', look);
}

/**
 * Gives the coming market days to every part of the page. The page can be older than today: the server sends the last one it made,
 * and a tab can stay open for days. So the days that have closed since then are taken out here, also when a visitor comes back to the tab.
 */
export function MarketDays({ markets, children }: { markets: Market[]; children: ReactNode }) {
  const today = useSyncExternalStore<string | null>(onReturn, () => todayInItaly(), () => null);
  return <MarketsContext value={today === null ? markets : upcoming(markets, today)}>{children}</MarketsContext>;
}

/**
 * All coming days, those that still take orders, and the one for pickup: the first one until the customer chooses.
 * When the chosen day has closed there is none, so that the customer chooses again instead of being moved to another day.
 */
export function useMarkets() {
  const markets = useContext(MarketsContext);
  const { day } = useShop();
  const open = bookable(markets);
  return { markets, open, chosen: (day === null ? open[0] : open.find((market) => market.id === day)) ?? null };
}

/** The list of market days, one of them chosen. */
export function MarketChoice({ label }: { label: string }) {
  const t = useTranslations('Markets');
  const locale = useLocale();
  const group = useId();
  const { markets, chosen } = useMarkets();
  if (markets.length === 0) return <p className="type-body">{t('none')}</p>;
  return (
    <fieldset className="grid gap-2.5">
      <legend className="sr-only">{label}</legend>
      {markets.map((market) => {
        const { weekday, day } = badge(market.id, locale);
        const fade = market.full ? 'opacity-55' : '';
        return (
          <label
            key={market.id}
            className="group flex items-center gap-3.5 rounded-[18px] border-[1.5px] border-line bg-paper py-2.5 pr-3.5 pl-2.5 text-ink outline-offset-3 has-checked:border-leaf-900 has-checked:ring-1 has-checked:ring-leaf-900 has-focus-visible:outline-3 has-focus-visible:outline-(--ring) sm:gap-4.5 sm:rounded-[20px] sm:py-3 sm:pr-5 sm:pl-3"
          >
            <input type="radio" name={group} value={market.id} checked={market.id === chosen?.id} disabled={market.full} onChange={() => chooseDay(market.id)} className="sr-only" />
            <span className={`flex h-19.5 w-15.5 shrink-0 flex-col items-center justify-center rounded-xl bg-yolk-400 group-has-checked:bg-leaf-900 sm:size-17 sm:rounded-[14px] ${fade}`}>
              <span className="type-tiny group-has-checked:text-yolk-400">{weekday}</span>
              <span className="type-card group-has-checked:text-paper">{day}</span>
            </span>
            <span className="flex min-w-0 grow flex-col sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className={fade}>
                <span className="block type-name">{t(market.kind)}</span>
                <span className="block type-small text-ink-soft">
                  {/* When there is no room for both, the place goes to the next line in one piece */}
                  <span className="inline-block">{t('hours', { opens: market.opens, closes: market.closes })}</span> <span className="inline-block">{market.place ?? t('placeUnknown')}</span>
                </span>
              </span>
              <span className={`shrink-0 type-label-small ${market.full ? 'text-raspberry-600' : 'text-leaf-700'}`}>
                {market.full ? t('full') : t('orderBy', { deadline: deadline(market.orderBy, market.id, locale) })}
              </span>
            </span>
            <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full border-[1.5px] border-ink-soft text-transparent group-has-checked:border-leaf-900 group-has-checked:bg-leaf-900 group-has-checked:text-paper ${fade}`}>
              <Icon name="check" size={16} />
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
