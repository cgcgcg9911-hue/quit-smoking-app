import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays } from '../docs/js/dates.js';
import { analyse, timeOf, top } from '../docs/js/analysis.js';
import { withPassed } from '../docs/js/logic.js';
import { upgrade } from '../docs/js/store.js';

const D0 = '2026-01-01';
const day = (n) => addDays(D0, n);
const plan = { path: 'gradual', startDate: D0, quitDate: day(84), cigsPerDay: 20, packSize: 20, prices: [{ from: D0, price: 1000 }] };
const urge = (d, hour, result = 'passed', by = 'breathe') =>
  ({ at: new Date(`${d}T${String(hour).padStart(2, '0')}:30:00`).toISOString(), result, by });
const run = (today, range, { logs = {}, cravings = [], slips = [], solves = {}, dares = [], p = plan } = {}) =>
  analyse({ plan: p, logs: withPassed(logs, cravings), cravings, slips, challenges: { done: dares }, game: { solves, quiz: { total: {}, right: {}, score: {} } } }, today, range);
const done = (cigs) => ({ cigs, done: true });

test('the average uses confirmed days only, and an open day still shows', () => {
  const a = run(day(2), 'week', { logs: { [D0]: done(10), [day(2)]: { cigs: 4, done: false } } });
  assert.equal(a.average, 10);
  assert.deepEqual(a.points.map((p) => [p.cigs, p.open]), [[10, false], [null, false], [4, true]]);
});

test('each range keeps its own days, and never starts before the plan', () => {
  const logs = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [day(i), done(i < 30 ? 20 : 10)]));
  assert.equal(run(day(39), 'week', { logs }).points.length, 7);
  assert.equal(run(day(39), 'week', { logs }).average, 10);
  assert.equal(run(day(39), 'month', { logs }).answered, 30);
  const all = run(day(39), 'all', { logs });
  assert.equal(all.answered, 40);
  assert.deepEqual([all.points.length, all.points[0].from, all.points.at(-1).to], [6, D0, day(39)]);
  assert.equal(run(day(2), 'month', { logs }).points.length, 3);
});

test('savings of the points add up to the total of the range', () => {
  const logs = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [day(i), done(i % 21)]));
  for (const range of ['week', 'month', 'all']) {
    const a = run(day(39), range, { logs, cravings: [urge(day(39), 9)] });
    assert.equal(a.points.reduce((t, p) => t + p.saved, 0), a.saved);
  }
});

test('cravings are split by result, time of day and what the user was doing', () => {
  const cravings = [urge(D0, 8), urge(D0, 22, 'smoked', 'walk'), urge(D0, 3, 'passed', 'game'), { ...urge(D0, 13), by: undefined }];
  const a = run(D0, 'week', { cravings });
  assert.deepEqual(a.urges, { total: 4, passed: 3 });
  assert.deepEqual(a.times.map((t) => t.count), [1, 1, 0, 2]);
  assert.equal(a.helpers.total, 3); // older cravings do not say what helped
  assert.deepEqual(a.helpers.rows.map((h) => [h.passed, h.count]), [[1, 1], [0, 1], [1, 1], [0, 0], [0, 0], [0, 0]]);
});

test('time of day has no gaps', () => {
  assert.deepEqual([0, 4, 5, 11, 12, 16, 17, 20, 21, 23].map(timeOf),
    ['night', 'night', 'morning', 'morning', 'afternoon', 'afternoon', 'evening', 'evening', 'night', 'night']);
});

test('a tie or an empty list has no winner', () => {
  const n = (x) => x;
  assert.equal(top([3, 3, 1], n), null);
  assert.equal(top([0, 0], n), null);
  assert.equal(top([1, 4], n), 4);
});

test('slip reasons and puzzles follow the range', () => {
  const slips = [{ day: D0, reason: 'ضغط' }, { day: day(20), reason: 'بعد الأكل' }, { day: day(20), reason: 'ضغط' }];
  const data = { slips, solves: { [D0]: 5, [day(20)]: 2 } };
  assert.equal(run(day(20), 'week', data).puzzles, 2);
  assert.equal(run(day(20), 'all', data).puzzles, 7);
  assert.deepEqual(run(day(20), 'all', data).reasons.rows[0], { id: 'ضغط', count: 2 });
});

test('finished challenges follow the range', () => {
  const dares = [D0, day(20), day(20)].map((d) => ({ id: 1, at: new Date(`${d}T12:00:00`).toISOString() }));
  assert.equal(run(day(20), 'week', { dares }).challenges, 2);
  assert.equal(run(day(20), 'all', { dares }).challenges, 3);
});

test('before the first day there is nothing to draw', () => {
  const a = run(D0, 'all', { p: { ...plan, path: 'abrupt', quitDate: day(3) }, cravings: [urge(D0, 9)] });
  assert.deepEqual([a.started, a.points, a.average, a.saved, a.urges.total], [false, [], null, 0, 1]);
});

test('older saves get an empty puzzle record and keep everything else', () => {
  const old = { version: 1, plan, logs: { [D0]: done(3) }, cravings: [urge(D0, 9)], slips: [], game: { sparks: 9 } };
  const s = upgrade(old);
  assert.deepEqual([s.game.solves, s.game.sparks, s.logs, s.cravings], [{}, 9, old.logs, old.cravings]);
  assert.deepEqual(upgrade({ ...old, game: { solves: { [D0]: 2, x: 4, [day(1)]: 'a' } } }).game.solves, { [D0]: 2 });
});
