'use client';

import { useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { SHOP } from '@/data/shop';
import { Icon } from './Icon';
import { button } from './ui';

/** Checks a postcode against the shop's list. The postcode is not sent or saved anywhere. */
export function Delivery() {
  const t = useTranslations('Markets');
  const [answer, setAnswer] = useState<{ kind: 'postcodeWrong' | 'delivers' | 'asks'; postcode: string } | null>(null);

  const check = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const postcode = String(new FormData(event.currentTarget).get('postcode')).trim();
    if (!/^\d{5}$/.test(postcode)) setAnswer({ kind: 'postcodeWrong', postcode });
    else setAnswer({ kind: SHOP.deliveryPostcodes.includes(postcode) ? 'delivers' : 'asks', postcode });
  };

  return (
    <form onSubmit={check} noValidate className="grid gap-3 rounded-[20px] bg-paper p-4.5 lg:rounded-3xl lg:p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="type-name">{t('deliveryTitle')}</h3>
        <Icon name="truck" size={26} />
      </div>
      <p id="delivery-text" className="type-small text-ink-soft">
        {t('deliveryText')}
      </p>
      <div className="flex gap-2 lg:gap-2.5">
        <input
          name="postcode"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          aria-label={t('postcode')}
          aria-describedby="delivery-text delivery-answer"
          aria-invalid={answer?.kind === 'postcodeWrong' || undefined}
          placeholder={t('postcodeHint')}
          onChange={() => setAnswer(null)}
          className="h-13 w-full min-w-0 rounded-full border-[1.5px] border-ink px-5 type-body placeholder:text-ink-soft"
        />
        <button type="submit" className={button('dark', 'large')}>
          {t('check')}
        </button>
      </div>
      <p id="delivery-answer" role="status" className={`type-label-small empty:-mt-3 ${answer?.kind === 'postcodeWrong' ? 'text-raspberry-600' : 'text-leaf-700'}`}>
        {answer && t(answer.kind, { postcode: answer.postcode })}
      </p>
    </form>
  );
}
