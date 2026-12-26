import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { SHOP } from '@/data/shop';
import { Link } from '@/i18n/navigation';
import { LANGUAGES, LOCALES } from '@/lib/locale';

// The legal pages do not exist yet, so their names are plain text for now.
const COLUMNS = [
  { title: 'shop', links: [['boxes', '#boxes'], ['build', '#build'], ['menu', '#menu']] },
  { title: 'info', links: [['markets', '#markets'], ['allergens', '#allergy'], ['questions', '#questions']] },
  { title: 'legal', links: [['terms'], ['privacy'], ['cookies']] },
] as const;

export function Footer() {
  const t = useTranslations('Footer');
  const contact = useTranslations('Contact');
  return (
    <footer id="footer" className="bg-leaf-900 text-paper [--ring:var(--color-yolk-400)]">
      <div className="stripes hidden [--stripe-a:var(--color-raspberry-500)] [--stripe-b:var(--color-raspberry-100)] sm:block" />
      <div className="wrap flex flex-col gap-4.5 pt-9 pb-9 max-sm:[body:has(#basket-bar)_&]:pb-29 sm:gap-10 sm:pt-16 sm:pb-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row">
          <div className="flex items-center gap-4 sm:gap-5.5">
            <Image src="/images/brand/logo.png" alt="" width={132} height={132} className="size-21 sm:size-33" />
            <p className="type-card whitespace-pre-line sm:type-title">{t('tagline')}</p>
          </div>
          <div className="hidden gap-8 sm:grid sm:grid-cols-3">
            {COLUMNS.map(({ title, links }) => (
              <div key={title} className="lg:w-42.5">
                <h2 className="type-label-small text-yolk-400">{t(title)}</h2>
                <ul className="mt-2 grid gap-2 type-body">
                  {links.map(([name, href]) => (
                    <li key={name}>
                      {href ? (
                        <a href={href} className="rounded underline-offset-4 hover:underline">
                          {t(name)}
                        </a>
                      ) : (
                        t(name)
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="type-body sm:hidden">{contact('phone', { name: SHOP.facebook.name })}</p>
        <ul className="flex flex-wrap items-center gap-x-5 type-small sm:hidden">
          <li>
            <a href="#markets" className="inline-block py-1">{t('markets')}</a>
          </li>
          <li>
            <a href="#menu" className="inline-block py-1">{t('allergens')}</a>
          </li>
          <li>{t('terms')}</li>
          <li>{t('privacy')}</li>
          <li>{t('cookies')}</li>
        </ul>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 type-small">
          <p>{t('company')}</p>
          <ul className="hidden gap-3.5 sm:flex">
            {LOCALES.map((language) => (
              <li key={language} lang={language}>
                <Link href="/" locale={language} hrefLang={language} prefetch={false} className="-my-1 inline-block min-w-6 rounded py-1 text-center underline-offset-4 hover:underline">
                  {LANGUAGES[language]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
