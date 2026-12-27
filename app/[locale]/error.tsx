'use client';

import { useTranslations } from 'next-intl';
import { Message } from '@/components/Message';
import { button } from '@/components/ui';

/** Shown in place of the page when something in it breaks. */
export default function Broken() {
  const t = useTranslations('Broken');
  return (
    <Message title={t('title')} text={t('text')}>
      <button type="button" onClick={() => location.reload()} className={button('dark', 'large')}>
        {t('reload')}
      </button>
    </Message>
  );
}
