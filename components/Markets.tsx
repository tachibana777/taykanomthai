import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Delivery } from './Delivery';
import { MarketChoice } from './MarketDays';
import { Heading } from './ui';

export function Markets() {
  const t = useTranslations('Markets');
  return (
    <section id="markets" aria-labelledby="markets-title" className="bg-yolk-100 py-11 lg:py-24">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-[600fr_656fr] lg:items-center lg:gap-10 xl:gap-14">
          <div className="grid gap-3 lg:gap-6">
            <Heading id="markets-title" accent={t('accent')} title={t('title')} />
            <MarketChoice label={t('choose')} />
          </div>
          <div className="grid gap-4">
            <Image src="/images/brand/stall.jpg" alt={t('stall')} width={1300} height={670} sizes="(min-width: 90rem) 656px, (min-width: 64rem) 50vw, 100vw" className="hidden w-full rounded-[28px] sm:block" />
            <Delivery />
          </div>
        </div>
        <ol className="mt-14 hidden grid-cols-2 gap-8 border-t-[1.5px] border-line pt-8 sm:grid lg:grid-cols-4">
          {(['step1', 'step2', 'step3', 'step4'] as const).map((step, i) => (
            <li key={step}>
              <h3 className="flex items-center gap-3 type-name">
                <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-yolk-400">
                  {i + 1}
                </span>
                {t(step)}
              </h3>
              <p className="mt-1.5 type-small text-ink-soft">{t(`${step}Text`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
