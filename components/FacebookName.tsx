import { SHOP } from '@/data/shop';
import { Icon } from './Icon';
import { button } from './ui';

/** The shop's name on Facebook: a button once data/shop.ts has the address of the page, plain text until then. */
export function FacebookName() {
  const { name, url } = SHOP.facebook;
  if (!url)
    return (
      <p className="flex items-center gap-2 type-label">
        <Icon name="facebook" size={22} />
        {name}
      </p>
    );
  return (
    <a href={url} className={button('dark', 'large')}>
      <Icon name="facebook" />
      {name}
    </a>
  );
}
