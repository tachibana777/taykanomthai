import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { FacebookName } from './FacebookName';
import { Icon } from './Icon';
import { Heading } from './ui';

const QUESTIONS = ['keep', 'allergy', 'change', 'deliver'] as const;

/** Questions and the contact card. The phone design leaves both out: its footer says how to reach the shop. */
export function Questions() {
  const t = useTranslations('Faq');
  const contact = useTranslations('Contact');
  return (
    <section id="questions" aria-labelledby="questions-title" className="hidden py-14 sm:block lg:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[700fr_532fr] xl:gap-20">
        <div>
          <Heading id="questions-title" accent={t('accent')} title={t('title')} />
          <div className="mt-5">
            {QUESTIONS.map((question, i) => (
              <details key={question} open={i === 0} className="group border-b-[1.5px] border-line py-5">
                <summary className="flex list-none items-center justify-between gap-6 rounded type-name [&::-webkit-details-marker]:hidden">
                  {t(`${question}Q`)}
                  <Icon name="plus" size={22} className="shrink-0 group-open:hidden" />
                  <Icon name="minus" size={22} className="hidden shrink-0 group-open:block" />
                </summary>
                <p id={question} className="mt-2 pr-12 type-body text-ink-soft">
                  {t(`${question}A`)}
                </p>
              </details>
            ))}
          </div>
        </div>
        <div id="contact" className="relative h-[470px] scroll-mt-32 overflow-hidden rounded-4xl bg-purple-100 p-8">
          <h2 className="type-title">{contact('title')}</h2>
          <p className="mt-1 mb-4 type-body whitespace-pre-line text-ink-soft">{contact('text')}</p>
          <FacebookName />
          <Image src="/images/brand/mascot.png" alt="" width={880} height={1380} sizes="340px" className="absolute top-[118px] left-[min(214px,45%)] w-[340px] max-w-none" />
        </div>
      </div>
    </section>
  );
}
