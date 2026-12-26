import test from 'node:test';
import assert from 'node:assert/strict';
import { addDays, daysBetween, toDay } from '../docs/js/dates.js';
import * as L from '../docs/js/logic.js';

const D0 = '2026-01-01';
const day = (n) => addDays(D0, n);
const plan = (over = {}) => ({
  path: 'abrupt', startDate: D0, quitDate: D0, cigsPerDay: 20, packSize: 20,
  prices: [{ from: D0, price: 1000 }], ...over,
});
// 0 = smoke-free day, number = cigarettes, null = not answered
const logs = (arr) => Object.fromEntries(
  arr.map((c, i) => [day(i), { cigs: c, done: true }]).filter(([, l]) => l.cigs !== null));
const streak = (arr, p = plan()) => L.computeStreak(p, logs(arr), D0, day(arr.length - 1));

test('savings match the examples in the feature document', () => {
  const half = L.computeSavings(plan(), logs([10]), D0);
  assert.deepEqual([half.today, half.month, half.halfYear, half.year], [500, 15000, 90000, 182500]);
  const full = L.computeSavings(plan(), logs([0]), D0);
  assert.deepEqual([full.today, full.month, full.halfYear, full.year], [1000, 30000, 180000, 365000]);
});

test('smoking more than usual saves 0 and does not reduce the total', () => {
  const s = L.computeSavings(plan(), logs([0, 30]), day(1));
  assert.equal(s.today, 0);
  assert.equal(s.total, 1000);
});

test('projection uses the last 7 answered days', () => {
  const s = L.computeSavings(plan(), logs([20, 20, 20, 0, 0, 0, 0, 0, 0, 0]), day(9));
  assert.equal(s.average, 1000);
});

test('a new pack price counts only from the day it changed', () => {
  const p = plan();
  p.prices = L.setPrice(p.prices, day(1), 2000);
  assert.equal(L.computeSavings(p, logs([0, 0]), day(1)).total, 3000);
  assert.equal(L.setPrice(p.prices, day(1), 1500).length, 2);
});

test('an unconfirmed day saves nothing', () => {
  assert.equal(L.computeSavings(plan(), { [D0]: { cigs: 3, done: false } }, D0).total, 0);
});

test('streak grows, and a freeze holds it without adding', () => {
  assert.equal(streak([0, 0, 0]).current, 3);
  const s = streak([0, 0, 2, 0]);
  assert.equal(s.current, 3);
  assert.deepEqual(s.frozenDays, [day(2)]);
});

test('two freezes a week at first, the third slip ends the streak but keeps the record', () => {
  const s = streak([0, 0, 1, 1, 1, 0]);
  assert.equal(s.current, 1);
  assert.equal(s.longest, 2);
  assert.equal(s.successDays, 3);
});

test('unused freezes do not carry over, and week 2 gets its own two', () => {
  const s = streak([0, 0, 0, 0, 0, 1, 1, 1, 1, 0]);
  assert.equal(s.frozenDays.length, 4);
  assert.equal(s.current, 6);
});

test('after two weeks there is one freeze every 30 days', () => {
  const base = Array(20).fill(0);
  assert.equal(streak([...base, 1, 0]).current, 21);
  assert.equal(streak([...base, 1, 1, 0]).current, 1);
  const later = [...base, 1, ...Array(24).fill(0), 1, 0]; // slips on day 20 and day 45
  assert.equal(streak(later).frozenDays.length, 2);
});

test('a slip with no streak to protect does not use a freeze', () => {
  assert.equal(streak([1, 1, 0, 1, 1, 0]).current, 2);
});

test('missed answers are asked about and never counted as smoking', () => {
  const l = logs([0, null, null, 0]);
  const s = L.summary(plan(), l, day(3));
  assert.equal(s.flame.current, 2);
  assert.deepEqual(s.pending, [day(1), day(2)]);
});

test('gradual limit reaches half by week 4, a quarter by week 8, zero after 12', () => {
  const p = plan({ path: 'gradual', quitDate: day(L.GRADUAL_DAYS) });
  assert.equal(L.dailyLimit(p, day(0)), 18);
  assert.equal(L.dailyLimit(p, day(21)), 10);
  assert.equal(L.dailyLimit(p, day(49)), 5);
  assert.equal(L.dailyLimit(p, day(83)), 5);
  assert.equal(L.dailyLimit(p, day(84)), 0);
  for (const c of [1, 2, 3, 7, 40]) {
    let last = Infinity;
    for (let i = 0; i < 84; i++) {
      const lim = L.dailyLimit({ ...p, cigsPerDay: c }, day(i));
      assert.ok(lim >= 1 && lim <= last);
      last = lim;
    }
  }
});

test('gradual: flame counts days within the limit, smoke-free days start on the quit day', () => {
  const p = plan({ path: 'gradual', quitDate: day(3) });
  const s = L.summary(p, logs([10, 18, 5, 0, 0]), day(4));
  assert.equal(s.flame.current, 5);
  assert.equal(s.clean.current, 2);
  assert.equal(s.goals.next, 3);
  assert.deepEqual(s.reducingBadges.map((b) => b.goal), [3, 1]);
});

test('going over the limit is known at once, being within it only when confirmed', () => {
  const p = plan({ path: 'gradual', quitDate: day(84) });
  assert.equal(L.dayStatus(p, { [D0]: { cigs: 19, done: false } }, D0), 'slip');
  assert.equal(L.dayStatus(p, { [D0]: { cigs: 5, done: false } }, D0), 'unknown');
});

test('only the next goal, and badges survive a lost streak', () => {
  assert.deepEqual(L.goalProgress({ current: 0, longest: 0 }), { next: 1, remaining: 1, earned: [] });
  assert.deepEqual(L.goalProgress({ current: 2, longest: 8 }), { next: 3, remaining: 1, earned: [1, 3, 7] });
  assert.equal(L.goalProgress({ current: 365, longest: 365 }).next, null);
});

test('countdown before a future quit day asks nothing', () => {
  const s = L.summary(plan({ quitDate: day(5) }), {}, D0);
  assert.equal(s.phase, 'countdown');
  assert.equal(s.daysToQuit, 5);
  assert.deepEqual(s.pending, []);
  assert.equal(s.flame.current, 0);
});

test('dates cross months and leap days', () => {
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(daysBetween('2026-12-31', '2027-01-01'), 1);
  assert.equal(toDay(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
});

test('each badge shows what was saved on the day it was reached', () => {
  const l = logs([0, 0, 0, 0, 0]);
  const s = L.summary(plan(), l, day(4));
  assert.deepEqual(s.badges, [{ goal: 3, saved: 3000 }, { goal: 1, saved: 1000 }]);
});

const beaten = (...days) => days.map((d) => ({ at: new Date(`${d}T12:00:00`).toISOString(), result: 'passed' }));
const savingsWith = (p, l, cravings, today) => L.computeSavings(p, L.withPassed(l, cravings), today);

test('each beaten craving adds one cigarette to today and to the total at once', () => {
  const p = plan({ path: 'gradual', quitDate: day(84) });
  const open = { [D0]: { cigs: 5, done: false } };
  assert.equal(savingsWith(p, open, beaten(D0), D0).today, 50);
  const two = savingsWith(p, open, beaten(D0, D0), D0);
  assert.deepEqual([two.today, two.total, two.average], [100, 100, 0]);
  assert.equal(savingsWith(plan(), {}, beaten(D0), D0).today, 50);
});

test('confirming the day does not count beaten cravings twice', () => {
  assert.equal(savingsWith(plan(), logs([5]), beaten(D0, D0), D0).today, 750);
  assert.equal(savingsWith(plan(), logs([0]), beaten(D0), D0).total, 1000);
});

test('beaten cravings have no upper limit, whatever was smoked', () => {
  const many = beaten(...Array(50).fill(D0));
  assert.equal(savingsWith(plan(), {}, many, D0).today, 2500);
  assert.equal(savingsWith(plan(), { [D0]: { cigs: 25, done: false } }, many, D0).today, 2500);
});

test('confirming the day never lowers what beaten cravings saved', () => {
  assert.equal(savingsWith(plan(), logs([18]), beaten(D0, D0, D0), D0).today, 150);
  assert.equal(savingsWith(plan(), logs([25]), beaten(D0), D0).today, 50);
});

test('beaten cravings stay in the total the next day, and do not confirm the day', () => {
  const l = L.withPassed({}, beaten(D0));
  const s = L.summary(plan(), l, day(1));
  assert.deepEqual([s.savings.today, s.savings.total], [0, 50]);
  assert.deepEqual(s.pending, [D0]);
  assert.equal(s.flame.current, 0);
});

test('only beaten cravings from the first day of the plan count', () => {
  const smoked = [{ at: new Date(`${D0}T12:00:00`).toISOString(), result: 'smoked' }];
  assert.equal(savingsWith(plan(), {}, smoked, D0).total, 0);
  assert.equal(savingsWith(plan({ quitDate: day(5) }), {}, beaten(D0), D0).total, 0);
});
