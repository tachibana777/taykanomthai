import { useLocale, useTranslations } from 'next-intl';
import { BOXES, boxItems, type Box } from '@/data/boxes';
import { boxKey, problem } from '@/lib/basket';
import { boxNames } from '@/lib/names';
import { Buy } from './Buy';
import { Icon } from './Icon';
import { Tray } from './Tray';
import { Allergens, Heading, PriceTag } from './ui';

export function Boxes() {
  const t = useTranslations('Boxes');
  return (
    <section id="boxes" aria-labelledby="boxes-title" className="bg-leaf-100 py-11 lg:py-22">
      <div className="wrap">
        <Heading id="boxes-title" accent={t('accent')} title={t('title')}>
          <div className="hidden text-right sm:block">
            <p className="type-lead text-ink-soft">{t('note')}</p>
            <a href="#build" className="mt-1 inline-flex items-center gap-2 py-2 type-label underline-offset-6 hover:underline">
              {t('link')}
              <Icon name="right" />
            </a>
          </div>
        </Heading>
        <ul className="mt-3.5 grid gap-3.5 sm:mt-9 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
          {BOXES.map((box) => (
            <BoxCard key={box.id} box={box} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function BoxCard({ box }: { box: Box }) {
  const t = useTranslations('Boxes');
  const item = useTranslations('Item');
  const locale = useLocale();
  const { name, second, secondLang } = boxNames(box, locale);
  const pieces = t('pieces', { count: box.size });
  return (
    <li className="flex items-center gap-2.5 rounded-[20px] bg-paper px-2.5 py-3 sm:flex-col sm:items-stretch sm:gap-4 sm:rounded-3xl sm:p-5 xl:p-4 wide:p-5">
      <div className="w-20 shrink-0 min-[375px]:w-24 min-[390px]:w-28 sm:flex sm:h-[234px] sm:w-full sm:items-center sm:justify-center">
        <Tray box={box} />
      </div>
      <div className="flex min-w-0 grow flex-col">
        <div className="flex items-center justify-between gap-3">
          <p lang={secondLang} className="type-tiny text-raspberry-600 sm:type-label-small">
            {second}
          </p>
          <p className="shrink-0 type-tiny text-ink-soft sm:type-label-small">{pieces}</p>
        </div>
        <h3 className="type-name sm:type-card">{name}</h3>
        <p className="type-small text-ink-soft sm:min-h-11">{box.contents[locale]}</p>
        <Allergens items={boxItems(box)} className="mt-1" />
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 sm:mt-auto sm:pt-4">
          <PriceTag cents={box.price} size="both" />
          {problem(boxKey(box.id), null) === 'soldOut' ? <span className="type-label-small">{item('soldOut')}</span> : <Buy product={boxKey(box.id)} name={name} kind="dark" compact className="max-[360px]:w-full" />}
        </div>
      </div>
    </li>
  );
}
