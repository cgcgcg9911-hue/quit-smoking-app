// Turns what the user recorded into the numbers of the analysis page. No screens, no storage.
import { addDays, daysBetween, eachDay, toDay } from './dates.js';
import { dayStatus, savedOn, trackingStart } from './logic.js';
import { knowledgeLevel } from './quiz.js';

export const RANGES = { week: 7, month: 30, all: Infinity };
// Below these counts the page says how many are left instead of drawing a conclusion.
export const ENOUGH = { times: 10, helpers: 10, reasons: 3 };
export const HELPERS = ['breathe', 'walk', 'game', 'quiz', 'hobby', 'challenge'];

export const TIMES = ['morning', 'afternoon', 'evening', 'night'];
export const timeOf = (hour) => (hour < 5 || hour >= 21 ? 'night' : hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening');

const sum = (list) => list.reduce((a, b) => a + b, 0);
const mean = (list) => (list.length ? sum(list) / list.length : null);

/** The single largest entry, or null when nothing stands out. */
export function top(rows, value) {
  const best = Math.max(0, ...rows.map(value));
  const winners = rows.filter((r) => value(r) === best);
  return best > 0 && winners.length === 1 ? winners[0] : null;
}

/** One point a day, or one a week or month when the days would not fit on a phone. */
function pointsOf(plan, logs, from, today) {
  if (from > today) return [];
  const all = [...eachDay(from, today)];
  const size = all.length <= 31 ? 1 : all.length <= 217 ? 7 : 30;
  const points = [];
  for (let i = 0; i < all.length; i += size) {
    const days = all.slice(i, i + size);
    const done = days.filter((d) => logs[d]?.done);
    // A day that is still open only shows on its own, never inside an average.
    const open = size === 1 && !done.length && logs[days[0]]?.cigs > 0;
    points.push({
      from: days[0], to: days.at(-1), open,
      cigs: open ? logs[days[0]].cigs : mean(done.map((d) => logs[d].cigs)),
      saved: sum(days.map((d) => savedOn(plan, logs, d))),
    });
  }
  return points;
}

/** logs must already hold the beaten cravings (withPassed). */
export function analyse({ plan, logs, cravings, slips, challenges, game }, today, range) {
  const since = Number.isFinite(RANGES[range]) ? addDays(today, 1 - RANGES[range]) : '';
  const start = trackingStart(plan);
  const from = start > since ? start : since;
  const inRange = (day) => day >= since && day <= today;

  const count = (perDay) => sum(Object.entries(perDay).filter(([day]) => inRange(day)).map(([, n]) => n));

  const days = from > today ? [] : [...eachDay(from, today)];
  const done = days.filter((d) => logs[d]?.done);
  const urges = cravings.filter((c) => inRange(toDay(new Date(c.at))));
  const passed = urges.filter((c) => c.result === 'passed').length;
  const helped = urges.filter((c) => HELPERS.includes(c.by));
  const reasons = slips.filter((s) => s.reason && inRange(s.day)).map((s) => s.reason);

  return {
    range,
    started: start <= today,
    daysIn: start <= today ? daysBetween(start, today) + 1 : 0,
    points: pointsOf(plan, logs, from, today),
    average: mean(done.map((d) => logs[d].cigs)),
    usual: plan.cigsPerDay,
    answered: done.length,
    success: days.filter((d) => dayStatus(plan, logs, d) === 'success').length,
    saved: sum(days.map((d) => savedOn(plan, logs, d))),
    urges: { total: urges.length, passed },
    times: TIMES.map((id) => ({ id, count: urges.filter((c) => timeOf(new Date(c.at).getHours()) === id).length })),
    helpers: {
      total: helped.length,
      rows: HELPERS.map((id) => {
        const used = helped.filter((c) => c.by === id);
        return { id, count: used.length, passed: used.filter((c) => c.result === 'passed').length };
      }),
    },
    reasons: {
      total: reasons.length,
      rows: [...new Set(reasons)].map((id) => ({ id, count: reasons.filter((r) => r === id).length }))
        .sort((a, b) => b.count - a.count),
    },
    puzzles: count(game.solves),
    challenges: challenges.done.filter((c) => inRange(toDay(new Date(c.at)))).length,
    quiz: { total: count(game.quiz.total), right: count(game.quiz.right) },
    knowledge: knowledgeLevel(game.quiz.score), // from every answer so far, whatever the period
  };
}
