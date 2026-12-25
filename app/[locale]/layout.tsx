import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { SHOP } from '@/data/shop';
import { routing } from '@/i18n/routing';
import '../globals.css';

// The fonts are kept in the project, so the page looks the same without internet and in every older version.
// Playpen Sans Thai (headings) comes in one weight only: 126 KB instead of 308 KB for all weights.
// Each font has a Latin file and a Thai file; the Thai one is used for Thai letters only.
const playpen = localFont({ src: '../../fonts/playpen-sans-thai-800-latin.woff2', weight: '800', variable: '--font-playpen', adjustFontFallback: false });
const playpenThai = localFont({
  src: '../../fonts/playpen-sans-thai-800-thai.woff2',
  weight: '800',
  variable: '--font-playpen-thai',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC' }],
});
const plex = localFont({
  src: [
    { path: '../../fonts/plex-sans-thai-looped-400-latin.woff2', weight: '400' },
    { path: '../../fonts/plex-sans-thai-looped-600-latin.woff2', weight: '600' },
  ],
  variable: '--font-plex',
});
const plexThai = localFont({
  src: [
    { path: '../../fonts/plex-sans-thai-looped-400-thai.woff2', weight: '400' },
    { path: '../../fonts/plex-sans-thai-looped-600-thai.woff2', weight: '600' },
  ],
  variable: '--font-plex-thai',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+02D7, U+0303, U+0331, U+0E01-0E5B, U+200C-200D, U+25CC' }],
});

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'Meta' });
  return { title: t('title'), description: t('description'), robots: SHOP.confirmed ? undefined : { index: false, follow: false } };
}

export default async function Layout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={[playpen, playpenThai, plex, plexThai].map((font) => font.variable).join(' ')}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
