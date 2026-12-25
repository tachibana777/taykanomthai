// Small pieces used all over the page.
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { Allergen, Item } from '@/data/menu';
import { allergensOf } from '@/lib/basket';
import { accentLang } from '@/lib/locale';
import { price } from '@/lib/money';

const KINDS = {
  dark: 'bg-leaf-900 text-paper',
  berry: 'bg-raspberry-600 text-paper',
  light: 'bg-paper text-ink',
  quiet: 'bg-leaf-100 text-leaf-900',
  line: 'border-[1.5px] border-ink text-ink',
};
const SIZES = { small: 'px-4 py-3 type-label-small', large: 'px-6.5 py-3.5 type-label' };

/** The look of a button, for a <button> or a link. A button that switches off while it is in use gets aria-disabled: with disabled the keyboard would lose its place. */
export const button = (kind: keyof typeof KINDS, size: keyof typeof SIZES = 'small') =>
  `inline-flex items-center justify-center gap-2 rounded-full text-center whitespace-nowrap transition-[filter,background-color] hover:brightness-90 disabled:opacity-45 disabled:hover:brightness-100 aria-disabled:opacity-45 aria-disabled:hover:brightness-100 ${KINDS[kind]} ${SIZES[size]}`;

const TAGS = {
  small: 'gap-[7px] py-[3px] pr-3 pl-[9px] type-price-small',
  large: 'gap-2.5 py-1 pr-4 pl-3 type-price',
  /** Small on a phone, large on wider screens */
  both: 'gap-[7px] py-[3px] pr-3 pl-[9px] type-price-small sm:gap-2.5 sm:py-1 sm:pr-4 sm:pl-3 sm:type-price',
};

export function PriceTag({ cents, size = 'small', className = '' }: { cents: number; size?: keyof typeof TAGS; className?: string }) {
  const locale = useLocale();
  return (
    <span className={`inline-flex items-center rounded-[18px_8px_8px_18px] bg-yolk-400 whitespace-nowrap text-ink ${TAGS[size]} ${className}`}>
      <span aria-hidden="true" className="size-2 rounded-full border border-ink bg-paper" />
      {price(cents, locale)}
    </span>
  );
}

/** The heading of a section: a small line in another language, then the title. `children` sit on the right on a computer. */
export function Heading({ id, accent, title, onDark, children }: { id: string; accent: string; title: string; onDark?: boolean; children?: ReactNode }) {
  const locale = useLocale();
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <div>
        <p lang={accentLang(locale)} className={`type-accent ${onDark ? 'text-yolk-400' : 'text-raspberry-500'}`}>
          {accent}
        </p>
        <h2 id={id} className="type-section sm:whitespace-pre-line">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

/** "Contains egg, gluten", "Egg-free", or "To be confirmed" while the shop has not said. */
export function Allergens({ items, className = '' }: { items: Item[]; className?: string }) {
  const t = useTranslations('Item');
  const found = allergensOf(items);
  const list = (names: Allergen[]) => names.map((name) => t(name)).join(', ');
  if (found === null) return <span className={`type-tiny text-ink-soft ${className}`}>{t('unknown')}</span>;
  if (found.length === 0) return <span className={`type-tiny text-leaf-700 ${className}`}>{t('eggFree')}</span>;
  return <span className={`type-tiny text-raspberry-600 ${className}`}>{t('contains', { list: list(found) })}</span>;
}

type Spot = [left: number, top: number, width: number];
type Frame = [width: number, height: number];

/** Turns the numbers of the design into places that grow and shrink with the picture. Leave one out to hide the piece there. */
export function place(phone: Spot | null, computer: Spot | null, phoneFrame: Frame, computerFrame: Frame) {
  const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(3)}%`;
  const spot = ([left, top, width]: Spot, [w, h]: Frame) => [percent(left, w), percent(top, h), percent(width, w)];
  const [l, t, w] = spot(phone ?? [0, 0, 0], phoneFrame);
  const [L, T, W] = spot(computer ?? [0, 0, 0], computerFrame);
  return {
    className: `absolute top-(--t) left-(--l) w-(--w) lg:top-(--T) lg:left-(--L) lg:w-(--W) ${phone ? '' : 'hidden lg:block'} ${computer ? '' : 'lg:hidden'}`,
    style: { '--l': l, '--t': t, '--w': w, '--L': L, '--T': T, '--W': W } as React.CSSProperties,
  };
}
