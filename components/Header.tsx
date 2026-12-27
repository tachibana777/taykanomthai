'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { count, total } from '@/lib/basket';
import { LANGUAGES, LOCALES } from '@/lib/locale';
import { price } from '@/lib/money';
import { Icon } from './Icon';
import { openBasket, useShop } from './store';

const SECTIONS = ['boxes', 'build', 'menu', 'markets', 'parties'] as const;

export function Header() {
  const t = useTranslations('Nav');
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  // A tap beside the open list closes it
  useEffect(() => {
    if (!open) return;
    const tap = (event: PointerEvent) => header.current?.contains(event.target as Node) || setOpen(false);
    document.addEventListener('pointerdown', tap);
    return () => document.removeEventListener('pointerdown', tap);
  }, [open]);
  const links = (className: string) =>
    SECTIONS.map((id) => (
      <li key={id}>
        <a href={`#${id}`} onClick={() => setOpen(false)} className={className}>
          {t(id)}
        </a>
      </li>
    ));
  return (
    // It stays in sight from the width where it carries the basket. A phone has the basket at the bottom of the screen.
    <header ref={header} onKeyDown={(event) => event.key === 'Escape' && setOpen(false)} className="relative z-30 border-line bg-paper sm:sticky sm:top-0 sm:border-b">
      <div className="mx-auto flex h-17 max-w-[calc(82rem+2*var(--side))] items-center justify-between gap-3 pr-2 pl-3 min-[390px]:pr-3 min-[390px]:pl-4 sm:px-(--side) lg:h-22">
        <a href="#top" aria-label="TAY KANOM THAI" className="flex items-center gap-1.5 rounded-full lg:gap-3.5">
          <Image src="/images/brand/logo.png" alt="" width={64} height={64} className="size-10 min-[390px]:size-11 lg:size-16" />
          <span aria-hidden="true" className="flex gap-[.3em] max-[359px]:hidden type-name text-[clamp(.8125rem,4.1vw,1rem)]! whitespace-nowrap lg:text-[1.5rem]!">
            <span className="text-raspberry-500">TAY</span>
            <span className="text-purple-700">KANOM</span>
            <span className="text-leaf-600">THAI</span>
          </span>
        </a>
        <nav aria-label={t('label')} className="hidden xl:block">
          <ul className="flex gap-7.5 type-label">{links('rounded py-2 decoration-2 underline-offset-6 hover:underline')}</ul>
        </nav>
        <div className="flex items-center gap-1 sm:gap-3.5">
          <Languages />
          <BasketButton />
          <button type="button" aria-expanded={open} aria-controls="sections" aria-label={open ? t('close') : t('open')} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full xl:hidden">
            <Icon name={open ? 'x' : 'menu'} size={24} />
          </button>
        </div>
      </div>
      <nav id="sections" aria-label={t('label')} hidden={!open} className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-line bg-paper py-2 shadow-lg lg:max-h-[calc(100dvh-5.75rem)] xl:hidden">
        <ul className="wrap divide-y divide-line">{links('block py-3.5 type-name')}</ul>
      </nav>
    </header>
  );
}

function Languages() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  return (
    <nav aria-label={t('language')} className="rounded-full border-[1.5px] border-line p-[3px]">
      <ul className="flex items-center type-label-small">
        {LOCALES.map((language) => (
          <li key={language}>
            <Link
              href="/"
              locale={language}
              hrefLang={language}
              scroll={false}
              prefetch={false}
              lang={language}
              aria-label={`${language.toUpperCase()} ${LANGUAGES[language]}`}
              aria-current={language === locale || undefined}
              className="block rounded-full px-2 py-1.5 text-ink-soft uppercase aria-current:bg-leaf-900 aria-current:text-paper sm:px-2.5 sm:aria-current:px-3"
            >
              {language}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function BasketButton() {
  const t = useTranslations('Basket');
  const locale = useLocale();
  const { lines } = useShop();
  const items = count(lines);
  const sum = price(total(lines), locale);
  return (
    <button type="button" onClick={openBasket} aria-label={t('open', { items: t('items', { count: items }), total: sum })} className="hidden items-center gap-2.5 rounded-full bg-leaf-900 py-[11px] pr-5 pl-4 whitespace-nowrap text-paper transition-[filter] hover:brightness-125 sm:flex">
      <Icon name="basket" size={22} />
      <span className="rounded-full bg-yolk-400 px-2 py-px type-label-small text-ink">{items}</span>
      <span className="type-label">{sum}</span>
    </button>
  );
}
