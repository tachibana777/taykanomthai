import { hasLocale, useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { Basket } from '@/components/Basket';
import { Boxes } from '@/components/Boxes';
import { Builder } from '@/components/Builder';
import { Facts } from '@/components/Facts';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ItemDialog } from '@/components/ItemDialog';
import { MarketDays } from '@/components/MarketDays';
import { Markets } from '@/components/Markets';
import { Menu } from '@/components/Menu';
import { Notice } from '@/components/Notice';
import { Party } from '@/components/Party';
import { Questions } from '@/components/Questions';
import { MARKETS } from '@/data/markets';
import { routing } from '@/i18n/routing';
import { todayInItaly } from '@/lib/dates';
import { upcoming } from '@/lib/markets';

// Made again when someone visits, at most once an hour, so a market day disappears once its last day to order has passed.
export const revalidate = 3600;
export const dynamicParams = false;

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = useTranslations('Nav');
  return (
    <MarketDays markets={upcoming(MARKETS, todayInItaly())}>
      <a href="#content" className="sr-only z-40 rounded-full bg-ink px-5 py-3 type-label text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {t('skip')}
      </a>
      <Notice />
      <Header />
      <main id="content" tabIndex={-1} className="outline-none">
        <Hero />
        <div className="stripes [--stripe-a:var(--color-leaf-600)] [--stripe-b:var(--color-leaf-300)]" />
        <Facts />
        <Boxes />
        <Builder />
        <Menu />
        <Markets />
        <Party />
        <Questions />
      </main>
      <Footer />
      <ItemDialog />
      <Basket />
    </MarketDays>
  );
}
