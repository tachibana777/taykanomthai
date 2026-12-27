import { useTranslations } from 'next-intl';
import { Message } from '@/components/Message';
import { button } from '@/components/ui';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('Missing');
  return (
    <Message title={t('title')} text={t('text')}>
      <Link href="/" className={button('dark', 'large')}>
        {t('home')}
      </Link>
    </Message>
  );
}
