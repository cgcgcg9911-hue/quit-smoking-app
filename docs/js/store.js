// The only file that touches device storage. The mobile app can swap it later.
import { PLACES } from './challenges.js';
import { FIELDS, newScore } from './quiz.js';
import { KINDS, LEVELS, newGame, REWARDS } from './puzzles.js';

const KEY = 'quit-smoking:v1';
const newChallenges = () => ({ seen: [], done: [], place: 'all', open: null });
const empty = () => ({ version: 1, plan: null, logs: {}, cravings: [], slips: [], tips: [], hobbies: [], challenges: newChallenges(), game: newGame() });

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
    && (p.schedule === undefined || (p.schedule === 'steps' && Array.isArray(p.held) && p.held.every(isDay)))
    && isAmount(p.cigsPerDay) && isAmount(p.packSize)
    && Array.isArray(p.prices) && p.prices.length > 0
    && p.prices.every((x) => isObject(x) && isDay(x.from) && isAmount(x.price))
    && isObject(p.idea) && ['donate', 'item', 'family'].includes(p.idea.type)
    && (p.idea.type !== 'item' || (typeof p.idea.name === 'string' && isAmount(p.idea.price))));
}

/**
 * Fills in the game part, which older saves and backups lack. Anything odd in it goes back to
 * its start value, so a damaged game never costs the user their days.
 */
export function upgrade(state) {
  const old = isObject(state.game) ? state.game : {};
  const whole = (v, max = Infinity) => (Number.isInteger(v) && v >= 0 && v <= max ? v : 0);
  const perDay = (v) => Object.fromEntries(Object.entries(isObject(v) ? v : {}).filter(([day, n]) => isDay(day) && whole(n)));
  const quiz = isObject(old.quiz) ? old.quiz : {};
  const list = (v, ok) => (Array.isArray(v) ? v.filter(ok) : []);
  const perField = (v, read) => Object.fromEntries(Object.keys(FIELDS)
    .filter((id) => isObject(v) && Object.hasOwn(v, id)).map((id) => [id, read(v[id])]));
  const score = (v) => {
    const s = isObject(v) ? v : {};
    const [asked, of] = [whole(s.asked), whole(s.of)];
    return { ...newScore(), asked, right: whole(s.right, asked), of, won: whole(s.won, of) };
  };
  const dare = isObject(state.challenges) ? state.challenges : {};
  return {
    ...state,
    tips: list(state.tips, Number.isInteger),
    hobbies: list(state.hobbies, Number.isInteger),
    challenges: {
      seen: list(dare.seen, Number.isInteger),
      done: list(dare.done, (c) => isObject(c) && Number.isInteger(c.id) && !Number.isNaN(Date.parse(c.at))),
      place: Object.hasOwn(PLACES, dare.place) ? dare.place : 'all',
      open: Number.isInteger(dare.open) ? dare.open : null,
    },
    game: {
      sparks: whole(old.sparks ?? old.solved), // "solved" was the first name of this number
      level: whole(old.level, LEVELS.length - 1), streak: whole(old.streak), skips: whole(old.skips),
      worn: list(old.worn, (id) => REWARDS.some((r) => r.id === id)),
      seen: list(old.seen, Number.isInteger), recent: list(old.recent, (k) => KINDS.includes(k)),
      solves: perDay(old.solves),
      quiz: {
        field: Object.hasOwn(FIELDS, quiz.field) ? quiz.field : 'all',
        seen: perField(quiz.seen, (v) => list(v, Number.isInteger)), score: perField(quiz.score, score),
        total: perDay(quiz.total), right: perDay(quiz.right),
      },
    },
  };
}

export function load() {
  try {
    const state = JSON.parse(localStorage.getItem(KEY));
    return isValidState(state) ? upgrade(state) : empty();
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
