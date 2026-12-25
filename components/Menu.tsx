'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { MENU, type Category, type Item } from '@/data/menu';
import { itemKey } from '@/lib/basket';
import { accentLang } from '@/lib/locale';
import { itemNames } from '@/lib/names';
import { NO_FILTER, matches } from '@/lib/search';
import { Buy } from './Buy';
import { Icon } from './Icon';
import { Photo } from './Photo';
import { openItem } from './store';
import { Allergens, Heading, PriceTag, button } from './ui';

const CATEGORIES: (Category | 'all')[] = ['all', 'sweet', 'snack', 'rice'];
const ALWAYS = MENU.filter((item) => item.days === 'always');
const SOME = MENU.filter((item) => item.days !== 'always');

export function Menu() {
  const t = useTranslations('Menu');
  const locale = useLocale();
  const [filter, setFilter] = useState(NO_FILTER);
  const section = useRef<HTMLElement>(null);
  // A phone starts with ten items and a "See all" button; a computer always shows everything.
  const [all, setAll] = useState(false);
  const filtering = filter.query.trim() !== '' || filter.category !== 'all' || filter.eggFree;
  const found = MENU.filter((item) => matches(item, filter)).length;
  const short = !all && !filtering;
  /** "Clear" and "See all" disappear when they are pressed, so something else takes the keyboard focus. */
  const focus = (selector: string) => section.current?.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });

  const group = (title: 'always' | 'some', items: Item[]) => {
    const shown = items.filter((item) => matches(item, filter));
    if (shown.length === 0) return null;
    return (
      <div className="mt-6 lg:mt-11 lg:first-of-type:mt-9">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-10 gap-y-1 lg:mb-7">
          <div>
            <p lang={accentLang(locale)} className="type-label-small text-raspberry-600 lg:type-accent-small lg:text-raspberry-500">
              {t(`${title}Accent`)}
            </p>
            <h3 className="type-card lg:type-title">{t(title)}</h3>
          </div>
          {title === 'some' && <p className="type-small text-ink-soft lg:type-lead">{t('someNote')}</p>}
        </div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6.5 sm:grid-cols-3 sm:gap-x-4 lg:grid-cols-4 lg:gap-y-10 xl:grid-cols-5">
          {shown.map((item) => (
            <Card key={item.id} item={item} className={short && !item.first ? 'max-sm:hidden' : ''} />
          ))}
        </ul>
      </div>
    );
  };

  return (
    <section ref={section} id="menu" aria-labelledby="menu-title" className="py-11 lg:py-24">
      <div className="wrap">
        <Heading id="menu-title" accent={t('accent')} title={t('title')}>
          <label className="flex h-13 w-full items-center gap-3 rounded-full border-[1.5px] border-ink px-4.5 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--ring) sm:w-[400px] lg:h-13.5 lg:px-5">
            <Icon name="search" size={22} className="shrink-0" />
            <span className="sr-only">{t('search')}</span>
            <input
              type="search"
              value={filter.query}
              onChange={(event) => setFilter({ ...filter, query: event.target.value })}
              placeholder={t('searchHint')}
              autoComplete="off"
              className="h-full w-full min-w-0 type-body outline-none placeholder:text-ink-soft"
            />
          </label>
        </Heading>

        <div className="mt-4 flex flex-col gap-2 lg:mt-7 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
          <div role="group" aria-label={t('categories')} className="-mx-(--side) no-scrollbar flex gap-2 overflow-x-auto px-(--side) py-1 lg:mx-0 lg:px-0">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={filter.category === category}
                onClick={() => setFilter({ ...filter, category })}
                className="flex shrink-0 gap-2 rounded-full border-[1.5px] border-line px-4.5 py-2.5 type-label-small whitespace-nowrap hover:border-leaf-900 aria-pressed:border-leaf-900 aria-pressed:bg-leaf-900 aria-pressed:text-paper"
              >
                {t(category)}
                {category !== 'all' && t(`${category}Accent`) && <span lang="th">{t(`${category}Accent`)}</span>}
                <span>{MENU.filter((item) => category === 'all' || item.category === category).length}</span>
              </button>
            ))}
          </div>
          <label className="flex shrink-0 items-center gap-2 self-start rounded-full border-[1.5px] border-line py-2.5 pr-4 pl-3 type-label-small hover:border-leaf-900 has-checked:border-leaf-700 has-checked:bg-leaf-100 has-checked:text-leaf-900 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(--ring)">
            <input type="checkbox" checked={filter.eggFree} onChange={(event) => setFilter({ ...filter, eggFree: event.target.checked })} className="peer sr-only" />
            <span aria-hidden="true" className="grid size-5 place-items-center rounded-md border-[1.5px] border-ink-soft text-transparent peer-checked:border-leaf-700 peer-checked:bg-leaf-700 peer-checked:text-paper">
              <Icon name="check" size={14} />
            </span>
            {t('eggFree')}
          </label>
        </div>

        <div role="status" className={filtering ? 'mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 type-body' : 'sr-only'}>
          {filtering && (
            <>
              {found > 0 ? t('found', { count: found }) : t('nothing')}
              <button
                type="button"
                onClick={() => {
                  setFilter(NO_FILTER);
                  focus('[aria-pressed]');
                }}
                className="rounded type-label underline underline-offset-4"
              >
                {t('clear')}
              </button>
            </>
          )}
        </div>

        {group('always', ALWAYS)}
        {group('some', SOME)}

        {short && (
          <button
            type="button"
            onClick={() => {
              const hidden = MENU.find((item) => !item.first)!;
              flushSync(() => setAll(true));
              focus(`[data-item="${hidden.id}"]`);
            }}
            className={`${button('line', 'large')} mt-7 w-full sm:hidden`}
          >
            {t('seeAll', { count: MENU.length })}
          </button>
        )}
      </div>
    </section>
  );
}

function Card({ item, className }: { item: Item; className: string }) {
  const t = useTranslations('Item');
  const locale = useLocale();
  const { name, second, secondLang } = itemNames(item, locale);
  const [amount, unit] = item.portion;
  const look = (word: 'notify' | 'seeDays') => (
    <button
      type="button"
      data-add
      onClick={(event) => {
        // "See days" can turn into − 1 + while the window is open, so the name of the item is what gets the keyboard focus back.
        event.currentTarget.closest('li')?.querySelector<HTMLElement>('[data-item]')?.focus({ preventScroll: true });
        openItem(item.id);
      }}
      aria-label={`${t(word)}: ${name}`}
      className={`${button('quiet')} relative z-10 w-full`}
    >
      {t(word)}
    </button>
  );
  return (
    <li className={`group relative row-span-4 grid grid-rows-subgrid gap-y-2.5 sm:gap-y-3 ${className}`}>
      <div className="relative aspect-[169/150] overflow-hidden rounded-[20px] bg-leaf-100 sm:aspect-[250/206]">
        <Photo id={item.id} sizes="(min-width: 80rem) 250px, (min-width: 64rem) 24vw, (min-width: 40rem) 32vw, 48vw" className={`transition-transform duration-300 motion-safe:group-hover:scale-104 ${item.soldOut ? 'opacity-45' : ''}`} />
        {item.soldOut && <span className="absolute top-2.5 left-2.5 rounded-full bg-ink px-3 py-1 type-tiny text-paper">{t('soldOut')}</span>}
        <PriceTag cents={item.price} className="absolute bottom-2.5 left-2.5 ring-3 ring-paper" />
      </div>
      <div>
        <p lang={secondLang} className="type-tiny text-raspberry-600 sm:type-label-small">
          {second}
        </p>
        <h4 className="type-name">
          {/* The whole card opens the item; the button below stays on top of it */}
          <button type="button" data-item={item.id} onClick={() => openItem(item.id)} className="text-left after:absolute after:inset-0 after:rounded-[20px] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
            {name}
          </button>
        </h4>
        <p className="hidden type-small text-ink-soft sm:block">{item.text[locale]}</p>
      </div>
      <div className="flex items-start justify-between gap-2 border-t-[1.5px] border-line pt-2">
        <span className="shrink-0 type-tiny text-ink-soft">{t(unit, { count: amount })}</span>
        <Allergens items={[item]} className="text-right" />
      </div>
      {item.soldOut ? (
        look('notify')
      ) : (
        <Buy product={itemKey(item.id)} name={name} kind="quiet" className="relative z-10 w-full">
          {item.days === 'always' ? undefined : look('seeDays')}
        </Buy>
      )}
    </li>
  );
}
