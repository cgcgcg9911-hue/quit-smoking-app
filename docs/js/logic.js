// All the rules of the app, with no screens and no storage, so the same file
// can be reused as is when the site becomes a mobile app.
//
// plan: { path: 'abrupt' | 'gradual', startDate, quitDate, cigsPerDay, packSize,
//         prices: [{ from, price }],    (sorted by day)
//         schedule?: 'steps', held? }   (gradual plans; without a schedule, the first 12-week table)
//   held = the days whose step is repeated the next day, see holdSteps.
// logs: { 'YYYY-MM-DD': { cigs, done } }
//   done = the user confirmed the day. A day that is not confirmed is never
//   assumed to be a smoking day or a smoke-free day.
//   passed = cravings beaten that day, filled in by withPassed and never saved here.
import { addDays, daysBetween, eachDay, toDay } from './dates.js';

export const GOALS = [1, 3, 7, 14, 21, 28, 90, 180, 365];

// Half of the usual amount by week 4, a quarter by week 8, quit after week 12.
const WEEKLY_SHARE = [0.875, 0.75, 0.625, 0.5, 0.4375, 0.375, 0.3125, 0.25];

// The stepped schedule. Down to half evenly over two weeks, then two weeks each at three eighths,
// a quarter and an eighth of the usual amount. For 40 a day: 20, then 15, 10, 5 and the quit day.
const STEP_SHARE = [3 / 8, 1 / 4, 1 / 8];
const STEP_DAYS = 14;
export const STEPS_DAYS = STEP_DAYS * (STEP_SHARE.length + 1);
const MOST_HELD = 28; // the quit day moves by this much at most, so there always is one

function stepLimit(usual, position) {
  const share = position < STEP_DAYS ? 1 - (position + 1) / (STEP_DAYS * 2) : STEP_SHARE[Math.floor(position / STEP_DAYS) - 1] ?? STEP_SHARE.at(-1);
  return Math.max(1, Math.round(usual * share));
}
const stepsEnd = ({ startDate, held }) => addDays(startDate, STEPS_DAYS + held.length);

/** What a new gradual plan needs besides the answers of the user. */
export const newSteps = (startDate) => ({ schedule: 'steps', held: [], quitDate: addDays(startDate, STEPS_DAYS) });

/**
 * After two days in a row over the limit, the step of the second day is repeated on the next one
 * and the quit day moves by a day, so the limit waits for the user. Returns the plan with this
 * worked out again from the logs. Plans that reached or moved their quit day stay as they are.
 */
export function holdSteps(plan, logs, today) {
  if (plan.schedule !== 'steps' || today >= plan.quitDate || plan.quitDate !== stepsEnd(plan)) return plan;
  const next = { ...plan, held: [] };
  let before = false;
  for (const day of eachDay(plan.startDate, today)) {
    next.quitDate = stepsEnd(next);
    const over = day < next.quitDate && dayStatus(next, logs, day) === 'slip';
    if (over && before && next.held.length < MOST_HELD) next.held.push(day);
    before = over;
  }
  next.quitDate = stepsEnd(next);
  // Correcting an old day can take back a day that was added, but never makes today the quit day.
  if (next.quitDate <= today) next.quitDate = addDays(today, 1);
  return next;
}

export const trackingStart = (plan) => (plan.path === 'gradual' ? plan.startDate : plan.quitDate);

export function dailyLimit(plan, day) {
  if (day >= plan.quitDate) return 0;
  if (plan.path !== 'gradual') return plan.cigsPerDay;
  if (plan.schedule === 'steps') {
    const position = daysBetween(plan.startDate, day) - plan.held.filter((d) => d < day).length;
    return stepLimit(plan.cigsPerDay, Math.max(0, position));
  }
  const week = Math.max(0, Math.floor(daysBetween(plan.startDate, day) / 7));
  const share = WEEKLY_SHARE[Math.min(week, WEEKLY_SHARE.length - 1)];
  return Math.max(1, Math.round(plan.cigsPerDay * share));
}

/** 'success' | 'slip' | 'unknown' */
export function dayStatus(plan, logs, day) {
  const log = logs[day];
  if (!log) return 'unknown';
  if (log.cigs > dailyLimit(plan, day)) return 'slip'; // known even before the day is confirmed
  return log.done ? 'success' : 'unknown';
}

// Freezes: 2 in each of the first two weeks, then 1 every 30 days.
function freezeWindow(anchor, day) {
  const n = daysBetween(anchor, day);
  if (n < 7) return { id: 'w1', allowed: 2 };
  if (n < 14) return { id: 'w2', allowed: 2 };
  return { id: `m${Math.floor((n - 14) / 30)}`, allowed: 1 };
}

/** Walks the days in order. A freeze keeps the number as it is and does not add to it. */
export function computeStreak(plan, logs, from, today) {
  let current = 0;
  let longest = 0;
  let successDays = 0;
  let lastEvent = null;
  let lastDay = null;
  const frozenDays = [];
  const reachedOn = {}; // streak length -> the first day it was reached
  const used = {};
  for (const day of eachDay(from, today)) {
    const status = dayStatus(plan, logs, day);
    if (status === 'unknown') continue;
    lastDay = day;
    if (status === 'success') {
      current += 1;
      successDays += 1;
      longest = Math.max(longest, current);
      reachedOn[current] ??= day;
      lastEvent = 'success';
      continue;
    }
    // The quit day opens a new, harder period, so the freezes start over from it.
    const anchor = day >= plan.quitDate && plan.quitDate > from ? plan.quitDate : from;
    const { id, allowed } = freezeWindow(anchor, day);
    const key = `${anchor}:${id}`;
    if (current > 0 && (used[key] || 0) < allowed) {
      used[key] = (used[key] || 0) + 1;
      frozenDays.push(day);
      lastEvent = 'freeze';
    } else {
      current = 0;
      lastEvent = 'lost';
    }
  }
  return { current, longest, successDays, frozenDays, reachedOn, lastEvent, lastDay };
}

export function priceOn(plan, day) {
  let price = plan.prices[0].price;
  for (const p of plan.prices) if (p.from <= day) price = p.price;
  return price;
}

export function setPrice(prices, day, price) {
  return [...prices.filter((p) => p.from !== day), { from: day, price }]
    .sort((a, b) => a.from.localeCompare(b.from));
}

/** Adds to each day how many cravings were beaten on it. */
export function withPassed(logs, cravings) {
  const days = { ...logs };
  for (const { at, result } of cravings) {
    if (result !== 'passed') continue;
    const day = toDay(new Date(at));
    const log = days[day] ?? { cigs: 0, done: false };
    days[day] = { ...log, passed: (log.passed ?? 0) + 1 };
  }
  return days;
}

/**
 * Never negative: smoking more than usual saves 0 and takes nothing from the total.
 * Each beaten craving saves one cigarette, with no upper limit: smoking them could have meant
 * another pack. A confirmed day takes the larger of the beaten cravings and the cigarettes below
 * the usual amount, so no cigarette is counted twice and a saved amount never shrinks.
 */
export function savedOn(plan, logs, day) {
  const log = logs[day];
  if (!log) return 0;
  const fewer = Math.max(log.passed ?? 0, log.done ? plan.cigsPerDay - log.cigs : 0);
  return (fewer * priceOn(plan, day)) / plan.packSize;
}

export function computeSavings(plan, logs, today) {
  const start = trackingStart(plan);
  const days = Object.keys(logs).filter((d) => d >= start && d <= today).sort();
  const total = days.reduce((sum, d) => sum + savedOn(plan, logs, d), 0);
  // An open day is only partly counted, so it would pull the forecast down.
  const recent = days.filter((d) => logs[d].done).slice(-7);
  const average = recent.length
    ? recent.reduce((sum, d) => sum + savedOn(plan, logs, d), 0) / recent.length
    : 0;
  return {
    today: savedOn(plan, logs, today),
    total,
    average,
    month: average * 30,
    halfYear: average * 180,
    year: average * 365,
  };
}

/** Only the next goal is shown. Badges stay once they are earned. */
export function goalProgress(streak) {
  const next = GOALS.find((g) => g > streak.current) ?? null;
  return {
    next,
    remaining: next ? next - streak.current : 0,
    earned: GOALS.filter((g) => g <= streak.longest),
  };
}

/** Earned badges, newest first, each with what was saved by the day it was reached. */
export function badgesFor(plan, logs, streak) {
  return goalProgress(streak).earned.reverse()
    .map((goal) => ({ goal, saved: computeSavings(plan, logs, streak.reachedOn[goal]).total }));
}

/** Past days the user has not told us about yet, oldest first. */
export function pendingDays(plan, logs, today) {
  const start = trackingStart(plan);
  if (start >= today) return [];
  return [...eachDay(start, addDays(today, -1))].filter((d) => !logs[d]?.done);
}

export function summary(plan, logs, today) {
  const start = trackingStart(plan);
  const hasQuit = today >= plan.quitDate;
  const flame = computeStreak(plan, logs, start, today);
  const clean = hasQuit ? computeStreak(plan, logs, plan.quitDate, today) : null;
  // On the gradual path, goals restart on the quit day and count smoke-free days only.
  const counted = clean ?? flame;
  return {
    phase: hasQuit ? 'quit' : plan.path === 'gradual' ? 'reducing' : 'countdown',
    daysToQuit: Math.max(0, daysBetween(today, plan.quitDate)),
    // Day of the current phase: on the gradual path it starts over on the quit day.
    dayNumber: daysBetween(hasQuit ? plan.quitDate : start, today) + 1,
    limit: dailyLimit(plan, today),
    // The first week without smoking, when staying away from smokers matters most.
    awayWeek: hasQuit && daysBetween(plan.quitDate, today) < 7,
    quitIsTomorrow: daysBetween(today, plan.quitDate) === 1,
    flame,
    clean,
    goals: goalProgress(counted),
    badges: badgesFor(plan, logs, counted),
    // Badges from before the quit day stay visible after it.
    reducingBadges: plan.path === 'gradual' && hasQuit && plan.quitDate > start
      ? badgesFor(plan, logs, computeStreak(plan, logs, start, addDays(plan.quitDate, -1)))
      : [],
    savings: computeSavings(plan, logs, today),
    pending: pendingDays(plan, logs, today),
    todayLog: logs[today] ?? { cigs: 0, done: false },
    todayStatus: dayStatus(plan, logs, today),
  };
}
