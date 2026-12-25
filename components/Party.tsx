import { useTranslations } from 'next-intl';
import { Photo } from './Photo';
import { Heading, button, place } from './ui';

// The plate of the design: 350 × 150 on a phone, 580 × 460 on a computer.
const at = (phone: Parameters<typeof place>[0], computer: Parameters<typeof place>[1]) => place(phone, computer, [350, 150], [580, 460]);
const PLATE = at([-35, 8, 420], [20, -40, 540]);
const INNER = at([-13, 30, 376], [48, -12, 484]);
const FOOD = [
  { id: 'curry-puff', ...at([123, 46, 104], [215, 155, 150]) },
  { id: 'med-khanun', ...at([18, 84, 104], [373, 155, 150]) },
  { id: 'man', ...at(null, [294, 292, 150]) },
  { id: 'dok-jok', ...at(null, [136, 292, 150]) },
  { id: 'pia', ...at(null, [57, 155, 150]) },
  { id: 'chan-one', ...at([228, 84, 104], [136, 18, 150]) },
  { id: 'sai-krok', ...at(null, [294, 18, 150]) },
];

export function Party() {
  const t = useTranslations('Party');
  return (
    <section id="parties" aria-labelledby="parties-title" className="overflow-hidden bg-raspberry-600 text-paper [--ring:var(--color-yolk-400)]">
      <div className="wrap grid pt-11 lg:min-h-[460px] lg:grid-cols-[640fr_580fr] lg:items-center lg:gap-10 lg:pt-0">
        <div className="grid justify-items-start gap-4 lg:gap-5.5 lg:py-11">
          <Heading id="parties-title" accent={t('accent')} title={t('title')} onDark />
          <p className="max-w-[640px] type-lead">{t('text')}</p>
          {/* On a phone the Facebook name is in the footer, on a computer in the card next to the questions */}
          <a href="#contact" className={`${button('light', 'large')} max-sm:hidden`}>
            {t('button')}
          </a>
          <a href="#footer" className={`${button('light', 'large')} sm:hidden`}>
            {t('button')}
          </a>
        </div>
        <div aria-hidden="true" className="relative mx-auto mt-4 aspect-[350/150] w-full max-w-[350px] lg:mt-0 lg:aspect-[580/460] lg:max-w-[580px]">
          <span style={PLATE.style} className={`${PLATE.className} aspect-square max-w-none rounded-full bg-leaf-700`} />
          <span style={INNER.style} className={`${INNER.className} aspect-square max-w-none rounded-full bg-leaf-100`} />
          {FOOD.map(({ id, className, style }) => (
            <span key={id} style={style} className={`${className} aspect-square overflow-hidden rounded-full`}>
              <Photo id={id} sizes="(min-width: 64rem) 150px, 104px" className="rounded-full" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
