// Everything the shop sells. One block per item, in the order of the menu.
// EXAMPLES until the shop confirms them: descriptions, portions, allergens, prices, market days, sold out.
import type { Words } from '../lib/locale.ts';

/** The 14 allergens that food sold in the EU has to declare (Regulation 1169/2011, Annex II) */
export type Allergen = 'celery' | 'crustaceans' | 'egg' | 'fish' | 'gluten' | 'lupin' | 'milk' | 'molluscs' | 'mustard' | 'nuts' | 'peanuts' | 'sesame' | 'soy' | 'sulphites';
export type Unit = 'piece' | 'portion' | 'slice' | 'roll' | 'log' | 'plate';
export type Category = 'sweet' | 'snack' | 'rice';

export type Item = {
  /** Also the name of the photo: public/images/menu/<id>.jpg */
  id: string;
  /** Name in Latin letters, for the Italian and English pages */
  name: string;
  nameTh: string;
  /** Short name for the "build your own box" buttons */
  short?: Words;
  text: Words;
  category: Category;
  portion: [number, Unit];
  /** null = the shop has not confirmed them yet; [] = the shop has confirmed that it contains none of the 14 */
  allergens: Allergen[] | null;
  /** Euro cents */
  price: number;
  /** 'always' = at every market; otherwise the ids of the market days in markets.ts */
  days: 'always' | string[];
  soldOut?: boolean;
  /** Shown on a phone before "See all" is pressed */
  first?: boolean;
  /** Has a tall photo for the pop-up: <id>-tall.jpg */
  tall?: boolean;
  /** Longer text and ingredients for the pop-up, when the shop has given them */
  story?: Words;
  ingredients?: Words;
};

const same = (name: string, th: string): Words => ({ it: name, th, en: name });

const ALWAYS: Omit<Item, 'days'>[] = [
  {
    id: 'chan', name: 'Kanom chan', nameTh: 'ขนมชั้น', short: same('Kanom chan', 'ขนมชั้น'), category: 'sweet', first: true,
    text: { it: 'Strati morbidi di cocco e pandan, a forma di fiore', th: 'แป้งนุ่มเรียงชั้น หอมกะทิกับใบเตย พิมพ์รูปดอกไม้', en: 'Soft layers of coconut and pandan in flower shapes' },
    portion: [1, 'piece'], allergens: [], price: 200,
  },
  {
    id: 'tom', name: 'Kanom tom', nameTh: 'ขนมต้ม', short: same('Kanom tom', 'ขนมต้ม'), category: 'sweet',
    text: { it: 'Palline di riso glutinoso, cocco e zucchero di palma', th: 'แป้งข้าวเหนียวไส้มะพร้าวกับน้ำตาลปี๊บ', en: 'Sticky rice balls with coconut and palm sugar' },
    portion: [3, 'piece'], allergens: [], price: 350,
  },
  {
    id: 'dok-jok', name: 'Kanom dok jok', nameTh: 'ขนมดอกจอก', short: same('Dok jok', 'ดอกจอก'), category: 'sweet', first: true,
    text: { it: 'Fiori fritti e croccanti, con semi di sesamo', th: 'ขนมทอดกรอบรูปดอกไม้ ใส่งา', en: 'Crisp fried flowers with sesame seeds' },
    portion: [2, 'piece'], allergens: ['egg', 'gluten', 'sesame'], price: 300,
  },
  {
    id: 'thuay', name: 'Kanom thuay', nameTh: 'ขนมถ้วยโบราณน้ำตาลมะพร้าว', short: same('Kanom thuay', 'ขนมถ้วย'), category: 'sweet',
    text: { it: 'Crema di cocco al vapore su una base di zucchero di cocco, come una volta', th: 'หน้ากะทินึ่งนุ่ม บนตัวขนมน้ำตาลมะพร้าวแบบโบราณ', en: 'Old-style steamed coconut cream on a coconut sugar base' },
    portion: [2, 'piece'], allergens: [], price: 300,
  },
  {
    id: 'pia', name: 'Kanom pia', nameTh: 'ขนมเปี๊ยะไส้ถั่ว ไส้เผือก', short: same('Kanom pia', 'ขนมเปี๊ยะ'), category: 'sweet', first: true,
    text: { it: 'Dolcetti tondi con ripieno di fagioli mungo o di taro', th: 'ขนมอบลูกกลม ไส้ถั่วหรือไส้เผือก', en: 'Round pastries with a mung bean or taro filling' },
    portion: [1, 'piece'], allergens: ['egg', 'gluten', 'sesame'], price: 250,
  },
  {
    id: 'man', name: 'Kanom man sampalang', nameTh: 'ขนมมันสำปะหลัง', short: { it: 'Dolce di manioca', th: 'ขนมมัน', en: 'Cassava cake' }, category: 'sweet',
    text: { it: 'Dolce morbido di manioca, passato nel cocco grattugiato', th: 'ขนมมันสำปะหลังเนื้อนุ่ม คลุกมะพร้าวขูด', en: 'Soft cassava cake rolled in grated coconut' },
    portion: [1, 'portion'], allergens: [], price: 300,
  },
  {
    id: 'mo-kaeng', name: 'Kanom mo kaeng', nameTh: 'ขนมหม้อแกง', short: same('Mo kaeng', 'หม้อแกง'), category: 'sweet',
    text: { it: 'Crema di uova e cocco al forno, con zucchero di palma', th: 'ไข่กับกะทิและน้ำตาลปี๊บ อบจนหอม', en: 'Baked egg and coconut custard with palm sugar' },
    portion: [1, 'piece'], allergens: ['egg'], price: 300,
  },
  {
    id: 'med-khanun', name: 'Med khanun', nameTh: 'เม็ดขนุน', short: same('Med khanun', 'เม็ดขนุน'), category: 'sweet', first: true, tall: true,
    text: { it: 'Pasta di fagioli mungo lucidata con tuorlo e sciroppo', th: 'ถั่วกวนชุบไข่แดง เคลือบน้ำเชื่อมเงาวาว', en: 'Mung bean paste in a glossy coat of egg yolk and syrup' },
    story: {
      it: 'Si chiamano come i semi di jackfruit, a cui somigliano. Pasta liscia di fagioli mungo, passata nel tuorlo e cotta nello sciroppo finché non diventa lucida.',
      th: 'ชื่อมาจากเม็ดขนุนเพราะหน้าตาคล้ายกัน ถั่วกวนเนื้อเนียนชุบไข่แดง แล้วต้มในน้ำเชื่อมจนเงาวาว',
      en: 'Named after the jackfruit seeds they look like. Smooth mung bean paste, dipped in egg yolk and simmered in syrup until glossy.',
    },
    ingredients: { it: 'Fagioli mungo, latte di cocco, zucchero, tuorlo (lista completa da confermare)', th: 'ถั่วเขียว กะทิ น้ำตาล ไข่แดง (รอร้านยืนยันรายการเต็ม)', en: 'Mung beans, coconut milk, sugar, egg yolk (full list to be confirmed)' },
    portion: [5, 'piece'], allergens: ['egg'], price: 350,
  },
  {
    id: 'foi-thong', name: 'Foi thong', nameTh: 'ฝอยทอง', short: same('Foi thong', 'ฝอยทอง'), category: 'sweet',
    text: { it: 'Fili di tuorlo allo sciroppo, morbidi e dorati', th: 'ไข่แดงเป็นเส้นในน้ำเชื่อม นุ่มสีทอง', en: 'Soft golden threads of egg yolk in syrup' },
    portion: [1, 'portion'], allergens: ['egg'], price: 350,
  },
  {
    id: 'curry-puff', name: 'Curry puff', nameTh: 'กะหรี่พัฟ', short: same('Curry puff', 'กะหรี่พัฟ'), category: 'snack', first: true,
    text: { it: 'Sfoglia croccante a spirale con ripieno al curry', th: 'แป้งกรอบวนเป็นชั้น ไส้ผัดผงกะหรี่', en: 'Crisp spiral pastry with a curry filling' },
    portion: [1, 'piece'], allergens: ['gluten'], price: 250,
  },
  {
    id: 'look-chin', name: 'Look chin', nameTh: 'ลูกชิ้น', category: 'snack', soldOut: true,
    text: { it: 'Polpettine sode fatte in casa, per la zuppa o la griglia', th: 'ลูกชิ้นทำเองเนื้อเด้ง ใส่น้ำซุปหรือย่างก็ได้', en: 'Bouncy homemade meatballs, for soup or the grill' },
    portion: [10, 'piece'], allergens: null, price: 500,
  },
  {
    id: 'sai-krok', name: 'Sai krok', nameTh: 'ไส้กรอก', category: 'snack', first: true,
    text: { it: 'Salsiccia fatta in casa alla griglia, con lattuga croccante', th: 'ไส้กรอกทำเองย่าง กินกับผักกาดกรอบ', en: 'Grilled homemade sausage, served with crisp lettuce' },
    portion: [3, 'piece'], allergens: null, price: 500,
  },
];

const SOME_DAYS: Item[] = [
  {
    id: 'sangkaya-fak', name: 'Sangkaya fak thong', nameTh: 'สังขยาฟักทอง', category: 'sweet', first: true,
    text: { it: 'Zucca al vapore ripiena di crema di uova e cocco', th: 'ฟักทองนึ่งไส้สังขยาไข่กับกะทิ', en: 'Steamed pumpkin filled with egg and coconut custard' },
    portion: [1, 'slice'], allergens: ['egg'], price: 400, days: ['2027-01-16'],
  },
  {
    id: 'piak-pun', name: 'Kanom piak pun', nameTh: 'ขนมเปียกปูน', category: 'sweet', first: true,
    text: { it: 'Dolce scuro e setoso, con zucchero di palma e cocco grattugiato', th: 'ขนมสีดำเนื้อนุ่มเนียน ใส่น้ำตาลปี๊บ โรยมะพร้าวขูด', en: 'Dark, silky sweet with palm sugar and grated coconut' },
    portion: [2, 'piece'], allergens: [], price: 300, days: ['2027-01-17'],
  },
  {
    id: 'thua-paep', name: 'Kanom thua paep', nameTh: 'ขนมถั่วแปบ', category: 'sweet',
    text: { it: 'Pasta morbida al pandan, passata nei fagioli mungo al vapore', th: 'แป้งนุ่มสีใบเตย คลุกถั่วเขียวนึ่ง', en: 'Soft pandan dough rolled in steamed mung beans' },
    portion: [3, 'piece'], allergens: [], price: 350, days: ['2027-01-16', '2027-01-24'],
  },
  {
    id: 'kluai', name: 'Kanom kluai', nameTh: 'ขนมกล้วย', category: 'sweet',
    text: { it: 'Tortino di banana al vapore, coperto di cocco', th: 'ขนมกล้วยนึ่ง โรยมะพร้าว', en: 'Steamed banana cake topped with coconut' },
    portion: [2, 'piece'], allergens: [], price: 300, days: ['2027-01-17'],
  },
  {
    id: 'fak-thong', name: 'Kanom fak thong', nameTh: 'ขนมฟักทอง', category: 'sweet',
    text: { it: 'Tortino di zucca al vapore, coperto di cocco', th: 'ขนมฟักทองนึ่ง โรยมะพร้าว', en: 'Steamed pumpkin cake topped with coconut' },
    portion: [2, 'piece'], allergens: [], price: 300, days: ['2027-01-24'],
  },
  {
    id: 'sai-sai', name: 'Kanom sai sai', nameTh: 'ขนมใส่ไส้', category: 'sweet', first: true,
    text: { it: 'Ripieno di cocco in una crema morbida, cotto al vapore nella foglia', th: 'ไส้มะพร้าวในแป้งกะทินุ่ม ห่อใบตองนึ่ง', en: 'Coconut filling in soft coconut cream, steamed in a leaf' },
    portion: [1, 'piece'], allergens: [], price: 200, days: ['2027-01-16', '2027-01-17'],
  },
  {
    id: 'tokyo', name: 'Kanom Tokyo', nameTh: 'ขนมโตเกียว', category: 'sweet',
    text: { it: 'Pancake morbidi al pandan, arrotolati con crema pasticcera', th: 'แป้งใบเตยนุ่ม ม้วนไส้ครีมคัสตาร์ด', en: 'Soft pandan pancakes rolled around custard cream' },
    portion: [2, 'piece'], allergens: ['egg', 'gluten', 'milk'], price: 300, days: ['2027-01-24'],
  },
  {
    id: 'sangkaya', name: 'Khao niao sangkaya', nameTh: 'ข้าวเหนียวหน้าสังขยาไข่', category: 'sweet',
    text: { it: 'Riso glutinoso con crema di uova e cocco', th: 'ข้าวเหนียวมูนหน้าสังขยาไข่กับกะทิ', en: 'Sticky rice topped with egg and coconut custard' },
    portion: [1, 'piece'], allergens: ['egg'], price: 350, days: ['2027-01-16'],
  },
  {
    id: 'kheng', name: 'Kanom kheng sai kem', nameTh: 'ขนมเข่งไส้เค็ม', category: 'sweet',
    text: { it: 'Tortino di riso glutinoso con ripieno salato, nel cestino di foglia', th: 'แป้งข้าวเหนียวไส้เค็ม นึ่งในกระทงใบตอง', en: 'Sticky rice cake with a savoury filling, in a leaf cup' },
    portion: [1, 'piece'], allergens: null, price: 250, days: ['2027-01-17', '2027-01-24'],
  },
  {
    id: 'jo-kai', name: 'Jo kai tod', nameTh: 'จ๊อไก่ทอด', category: 'snack', first: true,
    text: { it: 'Involtini di pollo fritti nella pelle di tofu, con salsa', th: 'จ๊อไก่ห่อฟองเต้าหู้ทอดกรอบ พร้อมน้ำจิ้ม', en: 'Fried chicken rolls in crisp tofu skin, with dipping sauce' },
    portion: [5, 'piece'], allergens: null, price: 500, days: ['2027-01-16', '2027-01-24'],
  },
  {
    id: 'salapao', name: 'Salapao moo sap', nameTh: 'ซาลาเปาหมูสับ', category: 'snack',
    text: { it: 'Panino al vapore ripieno di carne di maiale', th: 'ซาลาเปานึ่งไส้หมูสับ', en: 'Steamed bun filled with minced pork' },
    portion: [1, 'piece'], allergens: null, price: 300, days: ['2027-01-17'],
  },
  {
    id: 'moo-yor', name: 'Moo yor', nameTh: 'หมูยอ', category: 'snack',
    text: { it: 'Salume thailandese di maiale, liscio e pronto da affettare', th: 'หมูยอเนื้อเนียน หั่นกินได้เลย', en: 'Smooth Thai pork sausage, ready to slice' },
    portion: [1, 'log'], allergens: null, price: 700, days: ['2027-01-16', '2027-01-17'],
  },
  {
    id: 'pla-sen', name: 'Pla sen', nameTh: 'ปลาเส้น', category: 'snack',
    text: { it: 'Rotolini dorati di pesce, da sgranocchiare o per la zuppa', th: 'ปลาเส้นสีทอง กินเล่นหรือใส่น้ำซุป', en: 'Golden fish rolls, for snacking or for soup' },
    portion: [3, 'roll'], allergens: null, price: 500, days: ['2027-01-24'],
  },
  {
    id: 'krapow', name: 'Pad krapow', nameTh: 'ข้าวกะเพราไข่ดาว', category: 'rice',
    text: { it: 'Riso con carne macinata piccante, basilico sacro e uovo fritto', th: 'ข้าวราดผัดกะเพรารสจัด กับไข่ดาว', en: 'Rice with spicy minced meat, holy basil and a fried egg' },
    portion: [1, 'plate'], allergens: null, price: 850, days: ['2027-01-24'],
  },
];

export const MENU: Item[] = [...ALWAYS.map((item): Item => ({ ...item, days: 'always' })), ...SOME_DAYS];

const BY_ID = new Map(MENU.map((item) => [item.id, item]));
export const findItem = (id: string) => BY_ID.get(id);
export const photo = (id: string) => `/images/menu/${id}.jpg`;
