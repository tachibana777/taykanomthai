// Day names are written here, not taken from the browser, so that the server and every phone show the same words.
import type { Locale } from './locale.ts';

const DAYS: Record<Locale, { long: string[]; short: string[] }> = {
  it: { long: ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'], short: ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'] },
  th: { long: ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัส', 'วันศุกร์', 'วันเสาร์'], short: ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'] },
  en: { long: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], short: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] },
};
const MONTHS: Record<Locale, { long: string[]; short: string[] }> = {
  it: {
    long: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
    short: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  },
  th: {
    long: ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'],
    short: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
  },
  en: {
    long: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    short: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  },
};

function parts(iso: string) {
  const [year, month, day] = iso.split('-').map(Number);
  return { day, month: month - 1, weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay() };
}

/** long: "Saturday 16 January", "วันเสาร์ที่ 16 มกราคม". short: "Sat 16 January", "เสาร์ 16 ม.ค." */
export function fullDay(iso: string, locale: Locale, size: 'long' | 'short' = 'short'): string {
  const { day, month, weekday } = parts(iso);
  const joiner = locale === 'th' && size === 'long' ? 'ที่ ' : ' ';
  return `${DAYS[locale][size][weekday]}${joiner}${day} ${MONTHS[locale][size][month]}`;
}

/** The last day to order for a market: "Thursday 14". The month is added only when it is not the month of the market. */
export function deadline(orderBy: string, marketDay: string, locale: Locale, size: 'long' | 'short' = 'short'): string {
  const { day, month, weekday } = parts(orderBy);
  if (month !== parts(marketDay).month) return fullDay(orderBy, locale, size);
  return `${DAYS[locale][size][weekday]}${locale === 'th' && size === 'long' ? 'ที่ ' : ' '}${day}`;
}

/** For the yellow square of a market day: "SAT" and "16". */
export function badge(iso: string, locale: Locale) {
  const { day, weekday } = parts(iso);
  return { weekday: DAYS[locale].short[weekday].toUpperCase(), day: String(day) };
}

const ITALY = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' });
/** Today's date at the market as 2027-01-16, whatever clock the server or the phone runs on. */
export function todayInItaly(now = new Date()) {
  const part = Object.fromEntries(ITALY.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${part.year}-${part.month}-${part.day}`;
}
