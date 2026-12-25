import { useTranslations } from 'next-intl';
import { Icon, type IconName } from './Icon';

const FACTS: ['homemade' | 'pieces' | 'allergens' | 'pickup', IconName][] = [
  ['homemade', 'chef'],
  ['pieces', 'package'],
  ['allergens', 'egg'],
  ['pickup', 'store'],
];

export function Facts() {
  const t = useTranslations('Facts');
  return (
    <ul className="wrap grid grid-cols-2 gap-x-3 gap-y-3.5 py-6.5 lg:grid-cols-4 lg:gap-8 lg:py-11">
      {FACTS.map(([fact, icon]) => (
        <li key={fact} className="flex items-center gap-2.5 lg:items-start lg:gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-yolk-400 lg:size-13 lg:rounded-2xl">
            <Icon name={icon} size={24} />
          </span>
          <div>
            <h2 className="type-label-small lg:type-name">{t(fact)}</h2>
            <p className="hidden type-small text-ink-soft lg:block">{t(`${fact}Text`)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
