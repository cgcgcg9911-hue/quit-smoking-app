// Days are plain 'YYYY-MM-DD' strings in the user's own time zone.
const pad = (n) => String(n).padStart(2, '0');

export const toDay = (date = new Date()) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const utc = (day) => {
  const [y, m, d] = day.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};

export const addDays = (day, n) => new Date(utc(day) + n * 86400000).toISOString().slice(0, 10);

export const daysBetween = (from, to) => Math.round((utc(to) - utc(from)) / 86400000);

export function* eachDay(from, to) {
  for (let day = from; day <= to; day = addDays(day, 1)) yield day;
}
