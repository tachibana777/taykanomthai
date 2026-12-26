import type { Box } from '@/data/boxes';
import { Photo } from './Photo';

const WIDTH = { 6: 'sm:max-w-[266px]', 9: 'sm:max-w-[233px]', 12: 'sm:max-w-[274px]' };

/** A ready-made box seen from above: 3 pieces in a row, or 4 in the box of 12. */
export function Tray({ box }: { box: Box }) {
  return (
    <div aria-hidden="true" className={`grid w-full gap-[3px] rounded-xl bg-leaf-700 p-1.5 sm:gap-1.5 sm:rounded-[18px] sm:p-2.5 ${WIDTH[box.size]} ${box.size === 12 ? 'grid-cols-4' : 'grid-cols-3'}`}>
      {box.pieces.map((id, i) => (
        <span key={i} className="relative aspect-square overflow-hidden rounded-md bg-leaf-100 sm:rounded-[10px]">
          <Photo id={id} sizes="(min-width: 40rem) 80px, 34px" />
        </span>
      ))}
    </div>
  );
}
