// The ready-made boxes and the "build your own" box. EXAMPLES until the shop confirms them.
import type { Words } from '../lib/locale.ts';
import { findItem, type Item } from './menu.ts';

export const SIZES = [6, 9, 12] as const;
export type BoxSize = (typeof SIZES)[number];

export type Box = { id: string; size: BoxSize; name: Words; contents: Words; price: number; /** Item ids, one per space; 'chan-one' is the photo of a single kanom chan */ pieces: string[] };

/** Price of a box the customer fills, in euro cents */
export const CUSTOM_PRICE: Record<BoxSize, number> = { 6: 1200, 9: 1700, 12: 2200 };

/** What fits in a box you build yourself: only items that are at every market */
export const BUILD = ['chan', 'tom', 'dok-jok', 'thuay', 'pia', 'man', 'mo-kaeng', 'med-khanun', 'foi-thong', 'curry-puff'];

export const BOXES: Box[] = [
  {
    id: 'taster', size: 6, price: 1200,
    name: { it: 'Assaggio', th: 'กล่องลองชิม', en: 'Taster' },
    contents: { it: 'Dolcetti dorati di fagioli mungo, dolce a strati al pandan, dolcetti ripieni', th: 'เม็ดขนุน ขนมชั้น ขนมเปี๊ยะ', en: 'Golden mung bean sweets, pandan layer cake, filled pastries' },
    pieces: ['med-khanun', 'chan-one', 'pia', 'pia', 'med-khanun', 'chan-one'],
  },
  {
    id: 'market', size: 9, price: 1700,
    name: { it: 'Mercato', th: 'กล่องตลาดนัด', en: 'Market' },
    contents: { it: 'Fiori al sesamo, dolce di manioca, coppette di cocco, sfogliatine al curry', th: 'ดอกจอก ขนมมัน ขนมถ้วย กะหรี่พัฟ', en: 'Sesame flowers, cassava cake, coconut cups, curry puffs' },
    pieces: ['dok-jok', 'man', 'thuay', 'curry-puff', 'dok-jok', 'man', 'thuay', 'curry-puff', 'dok-jok'],
  },
  {
    id: 'party', size: 12, price: 2200,
    name: { it: 'Festa', th: 'กล่องงานฉลอง', en: 'Party' },
    contents: { it: 'Tutti i dolci che trovi sempre nel menù, più una sfogliatina al curry', th: 'ขนมหวานที่ขายประจำครบทุกอย่าง กับกะหรี่พัฟ', en: 'All our regular sweets, plus a curry puff' },
    pieces: ['med-khanun', 'chan-one', 'dok-jok', 'pia', 'thuay', 'tom', 'foi-thong', 'man', 'mo-kaeng', 'curry-puff', 'chan-one', 'med-khanun'],
  },
  {
    id: 'egg-free', size: 9, price: 1700,
    name: { it: 'Senza uova', th: 'กล่องไม่มีไข่', en: 'Egg-free' },
    contents: { it: 'Dolce a strati al pandan, dolce di manioca, coppette di cocco', th: 'ขนมชั้น ขนมมัน ขนมถ้วย', en: 'Pandan layer cake, cassava cake, coconut cups' },
    pieces: ['chan-one', 'man', 'thuay', 'thuay', 'chan-one', 'man', 'man', 'thuay', 'chan-one'],
  },
];

export const findBox = (id: string) => BOXES.find((box) => box.id === id);
/** The items in a box; 'chan-one' is a photo of kanom chan, not another item */
export const boxItems = (box: Box): Item[] => box.pieces.map((id) => findItem(id === 'chan-one' ? 'chan' : id)!);
