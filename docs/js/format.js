const DAY_NAMES = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const MONTHS = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران',
  'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];

export const esc = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export const num = (n) => Math.round(n).toLocaleString('en-US');
export const money = (n) => `${num(n)} دينار`;

const counted = (n, one, two, few, many) => {
  if (n === 1) return one;
  if (n === 2) return two;
  const rest = n % 100;
  return `${num(n)} ${n === 0 || (rest >= 3 && rest <= 10) ? few : many}`;
};
export const days = (n) => counted(n, 'يوم واحد', 'يومين', 'أيام', 'يوم');
export const cigs = (n) => counted(n, 'جكارة وحدة', 'جكارتين', 'جكاير', 'جكارة');
export const sparks = (n) => (n === 0 ? '0 شرارة' : counted(n, 'شرارة وحدة', 'شرارتين', 'شرارات', 'شرارة'));
export const points = (n) => counted(n, 'نقطة وحدة', 'نقطتين', 'نقاط', 'نقطة');
export const questions = (n) => counted(n, 'سؤال واحد', 'سؤالين', 'أسئلة', 'سؤال');
export const minutes = (n) => counted(n, 'دقيقة وحدة', 'دقيقتين', 'دقايق', 'دقيقة');
export const urges = (n) => counted(n, 'رغبة وحدة', 'رغبتين', 'رغبات', 'رغبة');
export const puzzles = (n) => counted(n, 'لغز واحد', 'لغزين', 'ألغاز', 'لغز');
export const daysWord = (n) => (n % 100 >= 3 && n % 100 <= 10 ? 'أيام' : 'يوم');

export function dayLabel(day) {
  const [y, m, d] = day.split('-').map(Number);
  return `${DAY_NAMES[new Date(y, m - 1, d).getDay()]} ${d} ${MONTHS[m - 1]}`;
}

export const shortDay = (day) => `${Number(day.slice(8))} ${MONTHS[Number(day.slice(5, 7)) - 1]}`;

/** Reads a number typed with Arabic, Persian or Latin digits. Returns NaN if it is not one. */
export function parseNumber(text) {
  const latin = String(text)
    .replace(/[٠-٩]/g, (c) => c.charCodeAt(0) - 0x660)
    .replace(/[۰-۹]/g, (c) => c.charCodeAt(0) - 0x6f0)
    .replace(/[,،٬\s]/g, '')
    .replace('٫', '.');
  return latin === '' ? NaN : Number(latin);
}

const GOAL_NAMES = { 7: 'أسبوع كامل', 14: 'أسبوعين', 90: '3 أشهر', 180: '6 أشهر', 365: 'سنة كاملة' };
export const goalName = (goal) => GOAL_NAMES[goal] ?? days(goal);
