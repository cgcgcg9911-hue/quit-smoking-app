import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { dayTip, SLOGANS, TIPS } from '../docs/js/content.js';
import { addDays } from '../docs/js/dates.js';
import { summary } from '../docs/js/logic.js';
import { pickTip } from '../docs/js/tips.js';

const HOURS = [8, 14, 21];
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);

const visit = (over = {}) => ({
  phase: 'reducing', today: '2026-01-05', hour: 8, dayNumber: 5, daysToQuit: 50, savings: { total: 0 },
  goals: { next: 7, remaining: 3 }, counted: { current: 4 }, flame: { lastEvent: 'success', lastDay: '2026-01-04' }, ...over,
});

test('the days before and the first 8 days after the quit day have their own tips, all different', () => {
  const first = range(8).flatMap((d) => HOURS.map((h) => dayTip('quit', d, h)));
  const before = range(6).map((d) => dayTip('countdown', d, 8));
  assert.ok([...first, ...before].every(Boolean));
  assert.equal(new Set([...first, ...before]).size, 30);
  assert.equal(dayTip('quit', 9, 8), null);
  assert.equal(dayTip('countdown', 40, 8), null);
});

test('every opening says something else, and nothing repeats before all were said', () => {
  for (const [phase, own] of [['reducing', TIPS.reducing], ['quit', TIPS.steady], ['countdown', [TIPS.countdown[0]]]]) {
    const pool = own.length + TIPS.any.length;
    let seen = [];
    const said = range(pool * 4).map(() => {
      const tip = pickTip(visit({ phase, dayNumber: 30, daysToQuit: 30 }), seen);
      seen = tip.seen;
      return tip.text;
    });
    assert.equal(new Set(said.slice(0, pool)).size, pool);
    for (let i = 10; i < said.length; i++) assert.ok(!said.slice(i - 10, i).includes(said[i]), `${phase} ${i}`);
  }
});

test('the tip fits what happened: a slip first, then a close goal, then savings, each once', () => {
  const s = visit({ flame: { lastEvent: 'freeze', lastDay: '2026-01-04' }, goals: { next: 7, remaining: 1 }, savings: { total: 6200 } });
  const texts = [];
  let seen = [];
  for (let i = 0; i < 4; i++) {
    const tip = pickTip(s, seen);
    ({ seen } = tip);
    texts.push(tip.text);
  }
  assert.ok(TIPS.slip.includes(texts[0]));
  assert.match(texts[1], /يوم واحد/);
  assert.match(texts[2], /5,000 دينار/);
  assert.ok([...TIPS.reducing, ...TIPS.any].includes(texts[3]));
});

test('no text is written twice, and slogans fit in a notification title', () => {
  const all = Object.values(TIPS).flat();
  assert.equal(new Set(all).size, all.length);
  assert.equal(new Set(SLOGANS).size, SLOGANS.length);
  assert.ok(SLOGANS.every((s) => s.length <= 40));
});

test('after a gradual plan, the first quit day gets the first-week tips', () => {
  const start = '2026-01-01';
  const plan = { path: 'gradual', startDate: start, quitDate: addDays(start, 84), cigsPerDay: 20, packSize: 20, prices: [{ from: start, price: 1000 }] };
  assert.equal(summary(plan, {}, addDays(start, 84)).dayNumber, 1);
  assert.equal(summary(plan, {}, addDays(start, 83)).dayNumber, 84);
});

test('every script of the site is saved for use without internet', () => {
  const worker = readFileSync(new URL('../docs/sw.js', import.meta.url), 'utf8');
  for (const folder of ['js/', 'js/questions/']) {
    for (const file of readdirSync(new URL(`../docs/${folder}`, import.meta.url)).filter((f) => f.endsWith('.js'))) {
      assert.ok(worker.includes(`'${folder}${file}'`), folder + file);
    }
  }
});
