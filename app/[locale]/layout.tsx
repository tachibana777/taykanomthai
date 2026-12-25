import type { Metadata } from 'next';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { IBM_Plex_Sans_Thai_Looped, Playpen_Sans_Thai } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { SHOP } from '@/data/shop';
import { routing } from '@/i18n/routing';
import '../globals.css';

// One weight only: 126 KB instead of 308 KB for the file with all weights.
const playpen = Playpen_Sans_Thai({ weight: '800', subsets: ['latin', 'thai'], variable: '--font-playpen', adjustFontFallback: false });
const plex = IBM_Plex_Sans_Thai_Looped({ weight: ['400', '600'], subsets: ['latin', 'thai'], variable: '--font-plex' });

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
    <html lang={locale} data-scroll-behavior="smooth" className={`${playpen.variable} ${plex.variable}`}>
      <body>
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
