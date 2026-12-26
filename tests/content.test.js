import test from 'node:test';
import assert from 'node:assert/strict';
import { SLOGANS, tipFor } from '../docs/js/content.js';
import { addDays } from '../docs/js/dates.js';
import { summary } from '../docs/js/logic.js';

const HOURS = [8, 14, 21];
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);

test('no tip repeats in the first 26 days after quitting', () => {
  const tips = range(26).flatMap((d) => (d <= 8 ? HOURS : [8]).map((h) => tipFor('quit', d, h)));
  assert.ok(tips.every(Boolean));
  assert.equal(new Set(tips).size, 24 + 18);
});

test('every day of every phase has a tip', () => {
  for (const phase of ['countdown', 'reducing', 'quit']) {
    for (const d of range(400)) for (const h of HOURS) assert.ok(tipFor(phase, d, h), `${phase} ${d} ${h}`);
  }
});

test('there are 61 different tips, and slogans fit in a notification title', () => {
  const all = new Set(['countdown', 'reducing', 'quit'].flatMap((p) => range(400).flatMap((d) => HOURS.map((h) => tipFor(p, d, h)))));
  assert.equal(all.size, 61);
  assert.equal(new Set(SLOGANS).size, SLOGANS.length);
  assert.ok(SLOGANS.every((s) => s.length <= 40));
});

test('after a gradual plan, the first quit day gets the first-week tips', () => {
  const start = '2026-01-01';
  const plan = { path: 'gradual', startDate: start, quitDate: addDays(start, 84), cigsPerDay: 20, packSize: 20, prices: [{ from: start, price: 1000 }] };
  assert.equal(summary(plan, {}, addDays(start, 84)).dayNumber, 1);
  assert.equal(summary(plan, {}, addDays(start, 83)).dayNumber, 84);
});
