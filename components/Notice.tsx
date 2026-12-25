'use client';

import { useLocale, useTranslations } from 'next-intl';
import { SHOP } from '@/data/shop';
import { deadline, fullDay } from '@/lib/dates';
import { useMarkets } from './MarketDays';

/** The lines above the header: "this is a draft" until the shop confirms its details, and the next market. */
export function Notice() {
  const t = useTranslations('Notice');
  const draft = useTranslations('Draft');
  const locale = useLocale();
  const next = useMarkets().open[0];
  const line = (size: 'long' | 'short') => (next ? t('text', { deadline: deadline(next.orderBy, next.id, locale, size), day: fullDay(next.id, locale, size) }) : t('none'));
  return (
    <>
      {!SHOP.confirmed && <p className="bg-line px-5 py-1.5 text-center type-small">{draft('text')}</p>}
      <p className="flex flex-wrap justify-center gap-x-4 bg-leaf-900 px-4 py-2.5 text-center text-paper [--ring:var(--color-yolk-400)]">
        <span className="type-tiny sm:hidden">{line('short')}</span>
        <span className="hidden type-label-small sm:inline">{line('long')}</span>
        <a href="#markets" className="-my-1 hidden rounded py-1 type-label-small text-yolk-400 underline-offset-4 hover:underline sm:inline-block">
          {t('link')}
        </a>
      </p>
    </>
  );
}
