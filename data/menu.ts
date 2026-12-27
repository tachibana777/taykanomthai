// Everything the shop sells. One block per item, in the order of the menu.
// EXAMPLES until the shop confirms them: descriptions, portions, allergens, prices, market days, sold out.
import type { Words } from '../lib/locale.ts';

/** The 14 allergens that food sold in the EU has to declare (Regulation 1169/2011, Annex II) */
export type Allergen = 'celery' | 'crustaceans' | 'egg' | 'fish' | 'gluten' | 'lupin' | 'milk' | 'molluscs' | 'mustard' | 'nuts' | 'peanuts' | 'sesame' | 'soy' | 'sulphites';
export type Unit = 'piece' | 'portion' | 'slice' | 'log' | 'plate';
export type Category = 'sweet' | 'snack' | 'rice';

export type Item = {
  /** Also the name of the photo: public/images/menu/<id>.jpg */
  id: string;
  /** Each page shows the name in its own language only */
  name: Words;
  /** The Thai name in Latin letters. The search finds it, and the Italian and English pages show it in the item's window. */
  thaiName: string;
  /** Other names people search for. Not shown on the page. */
  also?: string;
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

const ALWAYS: Omit<Item, 'days'>[] = [
  {
    id: 'chan', thaiName: 'Kanom chan', also: 'torta', category: 'sweet', first: true,
    name: { it: 'Dolce a strati al pandan', th: 'ขนมชั้น', en: 'Pandan layer cake' },
    short: { it: 'Dolce a strati', th: 'ขนมชั้น', en: 'Layer cake' },
    text: { it: 'Strati morbidi di cocco e pandan, a forma di fiore', th: 'แป้งนุ่มเรียงชั้น หอมกะทิกับใบเตย พิมพ์รูปดอกไม้', en: 'Soft layers of coconut and pandan in flower shapes' },
    portion: [1, 'piece'], allergens: [], price: 200,
  },
  {
    id: 'tom', thaiName: 'Kanom tom', category: 'sweet',
    name: { it: 'Palline di riso al cocco', th: 'ขนมต้ม', en: 'Coconut rice balls' },
    short: { it: 'Palline al cocco', th: 'ขนมต้ม', en: 'Coconut balls' },
    text: { it: 'Pasta di riso glutinoso ripiena di cocco e zucchero di palma', th: 'แป้งข้าวเหนียวไส้มะพร้าวกับน้ำตาลปี๊บ', en: 'Sticky rice dough filled with coconut and palm sugar' },
    portion: [3, 'piece'], allergens: [], price: 350,
  },
  {
    id: 'dok-jok', thaiName: 'Kanom dok jok', category: 'sweet', first: true,
    name: { it: 'Fiori croccanti al sesamo', th: 'ขนมดอกจอก', en: 'Crispy sesame flowers' },
    short: { it: 'Fiori al sesamo', th: 'ดอกจอก', en: 'Sesame flowers' },
    text: { it: 'Pastella sottile, fritta a forma di fiore', th: 'ขนมทอดกรอบรูปดอกไม้ ใส่งา', en: 'Thin batter, fried in the shape of a flower' },
    portion: [2, 'piece'], allergens: ['egg', 'gluten', 'sesame'], price: 300,
  },
  {
    id: 'thuay', thaiName: 'Kanom thuay', category: 'sweet',
    name: { it: 'Coppette di cocco al vapore', th: 'ขนมถ้วยโบราณน้ำตาลมะพร้าว', en: 'Steamed coconut cups' },
    short: { it: 'Coppette di cocco', th: 'ขนมถ้วย', en: 'Coconut cups' },
    text: { it: 'Crema di cocco su una base di zucchero di cocco, come una volta', th: 'หน้ากะทินึ่งนุ่ม บนตัวขนมน้ำตาลมะพร้าวแบบโบราณ', en: 'Coconut cream on a coconut sugar base, made the old way' },
    portion: [2, 'piece'], allergens: [], price: 300,
  },
  {
    id: 'pia', thaiName: 'Kanom pia', category: 'sweet', first: true,
    name: { it: 'Dolcetto ripieno di fagioli mungo o taro', th: 'ขนมเปี๊ยะไส้ถั่ว ไส้เผือก', en: 'Mung bean or taro pastry' },
    short: { it: 'Dolcetto ripieno', th: 'ขนมเปี๊ยะ', en: 'Filled pastry' },
    text: { it: 'Tondo e morbido, cotto al forno', th: 'ขนมอบลูกกลม ไส้ถั่วหรือไส้เผือก', en: 'Round and baked, with a soft filling' },
    portion: [1, 'piece'], allergens: ['egg', 'gluten', 'sesame'], price: 250,
  },
  {
    id: 'man', thaiName: 'Kanom man sampalang', also: 'มันสัมปะหรัง tapioca torta', category: 'sweet',
    name: { it: 'Dolce di manioca', th: 'ขนมมันสำปะหลัง', en: 'Cassava cake' },
    short: { it: 'Dolce di manioca', th: 'ขนมมัน', en: 'Cassava cake' },
    text: { it: 'Morbido, passato nel cocco grattugiato', th: 'เนื้อนุ่ม คลุกมะพร้าวขูด', en: 'Soft, rolled in grated coconut' },
    portion: [1, 'portion'], allergens: [], price: 300,
  },
  {
    id: 'mo-kaeng', thaiName: 'Kanom mo kaeng', category: 'sweet',
    name: { it: 'Budino di cocco al forno', th: 'ขนมหม้อแกง', en: 'Baked coconut custard' },
    short: { it: 'Budino di cocco', th: 'หม้อแกง', en: 'Coconut custard' },
    text: { it: 'Con uova e zucchero di palma', th: 'ไข่กับกะทิและน้ำตาลปี๊บ อบจนหอม', en: 'With eggs and palm sugar' },
    portion: [1, 'piece'], allergens: ['egg'], price: 300,
  },
  {
    id: 'med-khanun', thaiName: 'Med khanun', also: 'เมล็ดขนุน', category: 'sweet', first: true, tall: true,
    name: { it: 'Dolcetti dorati di fagioli mungo', th: 'เม็ดขนุน', en: 'Golden mung bean sweets' },
    short: { it: 'Dolcetti di fagioli mungo', th: 'เม็ดขนุน', en: 'Mung bean sweets' },
    text: { it: 'Pasta di fagioli mungo, lucida di tuorlo e sciroppo', th: 'ถั่วกวนชุบไข่แดง เคลือบน้ำเชื่อมเงาวาว', en: 'Mung bean paste in a glossy coat of egg yolk and syrup' },
    story: {
      it: 'In Thailandia si chiamano «semi di jackfruit», perché ne hanno la forma. Pasta liscia di fagioli mungo, passata nel tuorlo e cotta nello sciroppo finché non diventa lucida.',
      th: 'ชื่อมาจากเม็ดขนุนเพราะหน้าตาคล้ายกัน ถั่วกวนเนื้อเนียนชุบไข่แดง แล้วต้มในน้ำเชื่อมจนเงาวาว',
      en: 'In Thailand they are called “jackfruit seeds”, because they have the same shape. Smooth mung bean paste, dipped in egg yolk and simmered in syrup until glossy.',
    },
    ingredients: { it: 'Fagioli mungo, latte di cocco, zucchero, tuorlo (lista completa da confermare)', th: 'ถั่วเขียว กะทิ น้ำตาล ไข่แดง (รอร้านยืนยันรายการเต็ม)', en: 'Mung beans, coconut milk, sugar, egg yolk (full list to be confirmed)' },
    portion: [5, 'piece'], allergens: ['egg'], price: 350,
  },
  {
    id: 'foi-thong', thaiName: 'Foi thong', category: 'sweet',
    name: { it: 'Fili d’uovo dorati', th: 'ฝอยทอง', en: 'Golden egg threads' },
    short: { it: 'Fili d’uovo dorati', th: 'ฝอยทอง', en: 'Golden egg threads' },
    text: { it: 'Fili sottili di tuorlo, cotti nello sciroppo', th: 'ไข่แดงเป็นเส้นในน้ำเชื่อม นุ่มสีทอง', en: 'Fine threads of egg yolk, cooked in syrup' },
    portion: [1, 'portion'], allergens: ['egg'], price: 350,
  },
  {
    id: 'curry-puff', thaiName: 'Karipap', also: 'กะหรี่ปั๊บ กะหรี่ปั๊ป', category: 'snack', first: true,
    name: { it: 'Sfogliatina al curry', th: 'กะหรี่พัฟ', en: 'Curry puff' },
    short: { it: 'Sfogliatina al curry', th: 'กะหรี่พัฟ', en: 'Curry puff' },
    text: { it: 'Pasta croccante a spirale, con ripieno al curry', th: 'แป้งกรอบวนเป็นชั้น ไส้ผัดผงกะหรี่', en: 'Crisp spiral pastry with a curry filling' },
    portion: [1, 'piece'], allergens: ['gluten'], price: 250,
  },
  {
    id: 'look-chin', thaiName: 'Look chin', also: 'polpette meat balls', category: 'snack', soldOut: true,
    name: { it: 'Polpettine thailandesi', th: 'ลูกชิ้น', en: 'Thai meatballs' },
    text: { it: 'Sode e fatte in casa, per la zuppa o la griglia', th: 'ทำเองเนื้อเด้ง ใส่น้ำซุปหรือย่างก็ได้', en: 'Bouncy and homemade, for soup or the grill' },
    portion: [10, 'piece'], allergens: null, price: 500,
  },
  {
    id: 'sai-krok', thaiName: 'Sai krok', category: 'snack', first: true,
    name: { it: 'Salsicce thailandesi alla griglia', th: 'ไส้กรอก', en: 'Grilled Thai sausages' },
    text: { it: 'Fatte in casa, servite con lattuga croccante', th: 'ทำเอง ย่างแล้วกินกับผักกาดหอมกรอบ', en: 'Homemade, served with crisp lettuce' },
    portion: [3, 'piece'], allergens: null, price: 500,
  },
];

const SOME_DAYS: Item[] = [
  {
    id: 'sangkaya-fak', thaiName: 'Sangkaya fak thong', also: 'ฟักทองสังขยา', category: 'sweet', first: true,
    name: { it: 'Zucca ripiena di crema', th: 'สังขยาฟักทอง', en: 'Custard-filled pumpkin' },
    text: { it: 'Zucca al vapore con crema di uova e cocco', th: 'ฟักทองนึ่งไส้สังขยาไข่กับกะทิ', en: 'Steamed pumpkin with egg and coconut custard' },
    portion: [1, 'slice'], allergens: ['egg'], price: 400, days: ['2027-01-16'],
  },
  {
    id: 'piak-pun', thaiName: 'Kanom piak pun', category: 'sweet', first: true,
    name: { it: 'Budini scuri allo zucchero di palma', th: 'ขนมเปียกปูน', en: 'Dark palm sugar puddings' },
    text: { it: 'Morbidi e setosi, con cocco grattugiato', th: 'ขนมสีดำเนื้อนุ่มเนียน ใส่น้ำตาลปี๊บ โรยมะพร้าวขูด', en: 'Soft and silky, with grated coconut' },
    portion: [2, 'piece'], allergens: [], price: 300, days: ['2027-01-17'],
  },
  {
    id: 'thua-paep', thaiName: 'Kanom thua paep', category: 'sweet',
    name: { it: 'Fagottini al pandan e fagioli mungo', th: 'ขนมถั่วแปบ', en: 'Pandan and mung bean dumplings' },
    text: { it: 'Pasta morbida, passata nei fagioli mungo al vapore', th: 'แป้งนุ่มสีใบเตย คลุกถั่วเขียวนึ่ง', en: 'Soft dough rolled in steamed mung beans' },
    portion: [3, 'piece'], allergens: [], price: 350, days: ['2027-01-16', '2027-01-24'],
  },
  {
    id: 'kluai', thaiName: 'Kanom kluai', category: 'sweet',
    name: { it: 'Tortini di banana al vapore', th: 'ขนมกล้วย', en: 'Steamed banana cakes' },
    text: { it: 'Morbidi, con cocco grattugiato', th: 'กล้วยผสมแป้งนึ่งเนื้อนุ่ม โรยมะพร้าวขูด', en: 'Soft, with grated coconut on top' },
    portion: [2, 'piece'], allergens: [], price: 300, days: ['2027-01-17'],
  },
  {
    id: 'fak-thong', thaiName: 'Kanom fak thong', category: 'sweet',
    name: { it: 'Tortini di zucca al vapore', th: 'ขนมฟักทอง', en: 'Steamed pumpkin cakes' },
    text: { it: 'Morbidi, con cocco grattugiato', th: 'ฟักทองผสมแป้งนึ่งเนื้อนุ่ม โรยมะพร้าวขูด', en: 'Soft, with grated coconut on top' },
    portion: [2, 'piece'], allergens: [], price: 300, days: ['2027-01-24'],
  },
  {
    id: 'sai-sai', thaiName: 'Kanom sai sai', also: 'ขนมสอดไส้', category: 'sweet', first: true,
    name: { it: 'Fagottino al cocco in foglia di banano', th: 'ขนมใส่ไส้', en: 'Coconut parcel in banana leaf' },
    text: { it: 'Ripieno dolce in una pasta morbida al latte di cocco, al vapore', th: 'ไส้มะพร้าวในแป้งกะทินุ่ม ห่อใบตองนึ่ง', en: 'Sweet filling in a soft coconut-milk dough, steamed' },
    portion: [1, 'piece'], allergens: [], price: 200, days: ['2027-01-16', '2027-01-17'],
  },
  {
    id: 'tokyo', thaiName: 'Kanom Tokyo', category: 'sweet',
    name: { it: 'Crespelle al pandan con crema', th: 'ขนมโตเกียว', en: 'Pandan custard pancakes' },
    text: { it: 'Morbide, arrotolate con crema pasticcera', th: 'แป้งใบเตยนุ่ม ม้วนไส้ครีมคัสตาร์ด', en: 'Soft pancakes rolled around custard cream' },
    portion: [2, 'piece'], allergens: ['egg', 'gluten', 'milk'], price: 300, days: ['2027-01-24'],
  },
  {
    id: 'sangkaya', thaiName: 'Khao niao sangkaya', also: 'ข้าวเหนียวสังขยา', category: 'sweet',
    name: { it: 'Riso glutinoso con crema', th: 'ข้าวเหนียวหน้าสังขยาไข่', en: 'Sticky rice with custard' },
    text: { it: 'Riso dolce coperto di crema di uova e cocco', th: 'ข้าวเหนียวมูนหน้าสังขยาไข่กับกะทิ', en: 'Sweet rice topped with egg and coconut custard' },
    portion: [1, 'piece'], allergens: ['egg'], price: 350, days: ['2027-01-16'],
  },
  {
    id: 'kheng', thaiName: 'Kanom kheng sai kem', category: 'sweet',
    name: { it: 'Tortino di riso con ripieno salato', th: 'ขนมเข่งไส้เค็ม', en: 'Rice cake with savoury filling' },
    text: { it: 'Riso glutinoso, al vapore in un cestino di foglia di banano', th: 'แป้งข้าวเหนียวไส้เค็ม นึ่งในกระทงใบตอง', en: 'Sticky rice dough, steamed in a banana-leaf cup' },
    portion: [1, 'piece'], allergens: null, price: 250, days: ['2027-01-17', '2027-01-24'],
  },
  {
    id: 'jo-kai', thaiName: 'Jo kai tod', also: 'หอยจ๊อ ฮ่อยจ๊อ', category: 'snack', first: true,
    name: { it: 'Involtini di pollo fritti', th: 'จ๊อไก่ทอด', en: 'Fried chicken rolls' },
    text: { it: 'Avvolti in una sfoglia croccante di tofu, con salsa', th: 'ไก่ห่อฟองเต้าหู้ทอดกรอบ พร้อมน้ำจิ้ม', en: 'Wrapped in crisp tofu skin, with dipping sauce' },
    portion: [5, 'piece'], allergens: null, price: 500, days: ['2027-01-16', '2027-01-24'],
  },
  {
    id: 'salapao', thaiName: 'Salapao moo sap', also: 'bao', category: 'snack',
    name: { it: 'Panino al vapore con maiale', th: 'ซาลาเปาหมูสับ', en: 'Steamed pork bun' },
    text: { it: 'Soffice, ripieno di carne di maiale macinata', th: 'แป้งนึ่งนุ่มฟู ไส้หมูสับ', en: 'Fluffy, filled with minced pork' },
    portion: [1, 'piece'], allergens: null, price: 300, days: ['2027-01-17'],
  },
  {
    id: 'moo-yor', thaiName: 'Moo yor', category: 'snack',
    name: { it: 'Rotolo di maiale thailandese', th: 'หมูยอ', en: 'Thai pork sausage' },
    text: { it: 'Salume liscio e delicato, pronto da affettare', th: 'เนื้อเนียน หั่นกินได้เลย', en: 'Smooth and mild, ready to slice' },
    portion: [1, 'log'], allergens: null, price: 700, days: ['2027-01-16', '2027-01-17'],
  },
  {
    id: 'pla-sen', thaiName: 'Pla sen', category: 'snack',
    name: { it: 'Rotoli di pesce thailandesi', th: 'ปลาเส้น', en: 'Thai fish cake rolls' },
    text: { it: 'Dorati fuori, da sgranocchiare o per la zuppa', th: 'เนื้อปลาสีทอง กินเล่นหรือใส่น้ำซุป', en: 'Golden outside, for snacking or for soup' },
    portion: [3, 'log'], allergens: null, price: 500, days: ['2027-01-24'],
  },
  {
    id: 'krapow', thaiName: 'Khao krapow khai dao', also: 'ข้าวผัดกะเพรา กะเพา เผ็ด pad krapao kaprao', category: 'rice',
    name: { it: 'Riso al basilico con uovo fritto', th: 'ข้าวกะเพราไข่ดาว', en: 'Basil rice with fried egg' },
    text: { it: 'Con carne macinata piccante e basilico sacro', th: 'ผัดกะเพราเนื้อสัตว์สับรสจัด ราดข้าวสวย', en: 'With spicy minced meat and holy basil' },
    portion: [1, 'plate'], allergens: null, price: 850, days: ['2027-01-24'],
  },
];

export const MENU: Item[] = [...ALWAYS.map((item): Item => ({ ...item, days: 'always' })), ...SOME_DAYS];

const BY_ID = new Map(MENU.map((item) => [item.id, item]));
export const findItem = (id: string) => BY_ID.get(id);
export const photo = (id: string) => `/images/menu/${id}.jpg`;
