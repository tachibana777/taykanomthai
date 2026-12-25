import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { accentLang } from '@/lib/locale';
import { Icon } from './Icon';
import { Photo } from './Photo';
import { place } from './ui';

// Places and widths of the pictures in the design: 390 × 400 on a phone, 620 × 752 on a computer.
const PHONE: [number, number] = [390, 400];
const COMPUTER: [number, number] = [620, 752];
const at = (phone: Parameters<typeof place>[0], computer: Parameters<typeof place>[1]) => place(phone, computer, PHONE, COMPUTER);

const DISHES = [
  { id: 'chan-one', ...at([296, 222, 86], [470, 440, 136]) },
  { id: 'curry-puff', ...at([254, 268, 126], [402, 532, 204]) },
  { id: 'med-khanun', ...at([8, 268, 126], [12, 532, 204]) },
  { id: 'pia', ...at(null, [190, 602, 136]) },
];

export function Hero() {
  const t = useTranslations('Hero');
  const locale = useLocale();
  const parasol = at([-15, -28, 420], [-10, -46, 640]);
  const mascot = at([64, 26, 262], [98, 72, 414]);
  const flower = at(null, [24, 452, 86]);
  return (
    <section
      id="top"
      aria-labelledby="top-title"
      className="lg:grid lg:min-h-[752px] lg:grid-cols-[var(--side)_minmax(0,756fr)_minmax(0,620fr)] wide:grid-cols-[max(var(--side),calc((100%-82rem)/2))_756px_minmax(0,1fr)]"
    >
      <div className="wrap flex flex-col gap-4 pt-5 pb-6.5 lg:col-start-2 lg:justify-center lg:gap-6.5 lg:py-10 lg:pr-11 lg:pl-0">
        <div>
          <p lang={accentLang(locale)} className="type-accent text-raspberry-500">
            {t('accent')}
          </p>
          <h1 id="top-title" className="type-hero whitespace-pre-line lg:mt-1.5">
            {t('title')}
          </h1>
        </div>
        <p className="max-w-[610px] type-lead text-ink-soft">{t('intro')}</p>
        <div className="grid grid-cols-2 gap-3 lg:gap-4 lg:pt-1.5">
          <Entry href="#boxes" title={t('boxesTitle')} text={t('boxesText')} className="bg-leaf-100" arrow="text-ink">
            <span className="relative block h-19.5 w-28 overflow-hidden rounded-[14px] xl:-my-6 xl:-mr-6 xl:h-[150px] xl:w-[140px] xl:shrink-0 xl:self-center xl:rounded-none">
              <Photo id="chan" sizes="(min-width: 80rem) 180px, 112px" />
            </span>
          </Entry>
          <Entry href="#build" title={t('buildTitle')} text={t('buildText')} className="bg-purple-700 text-paper" arrow="text-yolk-400">
            <span className="flex gap-1.5 pt-1 xl:grid xl:shrink-0 xl:grid-cols-2 xl:pt-0">
              {['chan-one', 'med-khanun', 'dok-jok'].map((id, i) => (
                <span key={id} className={`relative size-11 overflow-hidden rounded-xl xl:size-11.5 ${i > 0 ? 'hidden sm:block' : ''}`}>
                  <Photo id={id} sizes="64px" />
                </span>
              ))}
              <span className="grid size-11 place-items-center rounded-xl border-2 border-dashed border-yolk-400 text-yolk-400 xl:size-11.5">
                <Icon name="plus" />
              </span>
            </span>
          </Entry>
        </div>
      </div>

      <div className="relative overflow-hidden bg-leaf-700">
        <Image src="/images/brand/leaves.jpg" alt="" fill sizes="(min-width: 64rem) 50vw, 100vw" loading="eager" className="object-cover" />
        <div aria-hidden="true" className="relative mx-auto aspect-[390/400] w-full max-w-[430px] lg:absolute lg:bottom-0 lg:left-1/2 lg:aspect-[620/752] lg:max-w-[620px] lg:-translate-x-1/2">
          <Image src="/images/brand/parasol.png" alt="" width={1373} height={1372} sizes="(min-width: 64rem) 640px, 420px" loading="eager" {...parasol} className={`${parasol.className} max-w-none`} />
          <Image src="/images/brand/mascot.png" alt="" width={880} height={1380} sizes="(min-width: 64rem) 414px, 262px" loading="eager" fetchPriority="high" {...mascot} />
          <Image src="/images/brand/plumeria.png" alt="" width={600} height={600} sizes="86px" {...flower} />
          {DISHES.map(({ id, className, style }) => (
            <span key={id} style={style} className={`${className} aspect-square overflow-hidden rounded-full border-4 border-paper bg-paper lg:border-6`}>
              <Photo id={id} sizes="(min-width: 64rem) 204px, 126px" className="rounded-full" />
            </span>
          ))}
        </div>
        <p className="absolute top-2.5 right-3 rounded-[18px_8px_8px_18px] bg-yolk-400 px-3.5 py-2 lg:top-6.5 lg:right-8.5 lg:rounded-[22px_8px_8px_22px] lg:py-3 lg:pr-5.5 lg:pl-4.5">
          <span className="block type-tiny lg:type-label-small">{t('pickup')}</span>
          <span className="block type-name lg:type-card">{t('free')}</span>
        </p>
      </div>
    </section>
  );
}

function Entry({ href, title, text, className, arrow, children }: { href: string; title: string; text: string; className: string; arrow: string; children: React.ReactNode }) {
  return (
    <a href={href} className={`flex min-h-[158px] flex-col-reverse justify-between overflow-hidden rounded-[22px] pt-3.5 pr-3 pb-3 pl-4 transition-[filter] hover:brightness-95 lg:rounded-3xl xl:min-h-[150px] xl:flex-row xl:items-center xl:gap-3 xl:py-6 xl:pr-6 xl:pl-6.5 ${className}`}>
      <span className="min-w-0">
        <span className="block type-name lg:type-card">{title}</span>
        <span className="block type-small lg:type-body">{text}</span>
        <Icon name="right" size={22} className={`mt-2 hidden xl:block ${arrow}`} />
      </span>
      <span className="flex justify-end">{children}</span>
    </a>
  );
}
