// The only file that touches device storage. The mobile app can swap it later.
const KEY = 'quit-smoking:v1';
const empty = () => ({ version: 1, plan: null, logs: {}, cravings: [], slips: [] });

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const isDay = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v);
const isAmount = (v) => Number.isFinite(v) && v > 0;

export function isValidState(s) {
  if (!isObject(s) || s.version !== 1 || !isObject(s.logs) || !Array.isArray(s.cravings) || !Array.isArray(s.slips)) return false;
  if (!Object.entries(s.logs).every(([day, l]) =>
    isDay(day) && isObject(l) && Number.isInteger(l.cigs) && l.cigs >= 0 && typeof l.done === 'boolean')) return false;
  const p = s.plan;
  return p === null || (isObject(p)
    && ['abrupt', 'gradual'].includes(p.path)
    && isDay(p.startDate) && isDay(p.quitDate)
    && isAmount(p.cigsPerDay) && isAmount(p.packSize)
    && Array.isArray(p.prices) && p.prices.length > 0
    && p.prices.every((x) => isObject(x) && isDay(x.from) && isAmount(x.price))
    && isObject(p.idea) && ['donate', 'item', 'family'].includes(p.idea.type)
    && (p.idea.type !== 'item' || (typeof p.idea.name === 'string' && isAmount(p.idea.price))));
}

export function load() {
  try {
    const state = JSON.parse(localStorage.getItem(KEY));
    return isValidState(state) ? state : empty();
  } catch {
    return empty();
  }
}

/** Returns false when the browser refuses to save (private window, full storage). */
export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clear() {
  localStorage.removeItem(KEY);
  return empty();
}
