import test from 'node:test';
import assert from 'node:assert/strict';
import { allChallenges, challengeOf, countToward, KINDS, loadChallenges, pickChallenge, PLACES, proofFor } from '../docs/js/challenges.js';
import { newDrill, start, tap, tick } from '../docs/js/drills.js';
import { upgrade } from '../docs/js/store.js';

await loadChallenges();
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const plain = (text) => text.replace(/[\u064b-\u0652«»،:.؟!]/g, '').replace(/[إأآ]/g, 'ا').replace(/\s+/g, ' ').trim();

test('there are more than 3,000 challenges, all complete and all different', () => {
  const all = allChallenges();
  assert.ok(all.length > 3000, String(all.length));
  assert.equal(new Set(all.map((c) => c.id)).size, all.length);
  assert.equal(new Set(all.map((c) => plain(c.text))).size, all.length);
  for (const c of all) {
    assert.ok(KINDS[c.kind] && PLACES[c.place] && c.minutes >= 2 && c.minutes <= 10, c.text);
    assert.match(c.text, /[.؟]$/);
    assert.doesNotMatch(c.text, /[{}<>&؛]|undefined/);
    assert.equal(c.place === 'app', Boolean(c.check));
  }
});

test('no challenge differs from another only by a number', () => {
  const words = 'ثلاث|أربع|خمس|ست|سبع|ثمن|تسع|عشر|عشرين|ثلاثين';
  const shapes = allChallenges().filter((c) => c.place !== 'app').map((c) => plain(c.text).replace(new RegExp(`\\d+|(?<= )(${words})(?= )`, 'g'), '#'));
  const twice = shapes.filter((s, i) => shapes.indexOf(s) !== i);
  assert.deepEqual(twice, []);
});

test('no challenge uses cigarettes, lighters, held breath, fasting, driving, tea or coffee', () => {
  for (const { text } of allChallenges()) {
    assert.doesNotMatch(text, /قداحة|ولاعة|چاي|شاي(?![\u0621-\u064a])|قهوة|گهوة|كحول|لا تاكل|صوم|وانت تسوق|احبس|شعّل /, text);
  }
});

test('nothing comes back before its place runs out, even after closing the site, and kinds alternate', () => {
  const rnd = seeded(6);
  let seen = [];
  const count = { app: 0, phone: 0, self: 0 };
  let last = null;
  const shown = new Set();
  for (let i = 0; i < 1500; i++) {
    const next = pickChallenge(seen, 'all', rnd);
    ({ challenges: { seen } } = i % 100 ? { challenges: next } : upgrade(JSON.parse(JSON.stringify({ challenges: next }))));
    const { id, place, kind } = next.challenge;
    if (place !== 'app') assert.ok(!shown.has(id), next.challenge.text);
    if (last && place !== 'app') assert.notEqual(kind, last);
    shown.add(id);
    count[place] += 1;
    last = kind;
  }
  assert.ok(count.app > 200 && count.phone > 350 && count.self > 600, JSON.stringify(count));
  let few = [];
  const apps = allChallenges().filter((c) => c.place === 'app').length;
  for (let i = 0; i < apps; i++) ({ seen: few } = pickChallenge(few, 'app', rnd));
  assert.equal(new Set(few).size, apps);
  assert.equal(pickChallenge(few, 'app', rnd).seen.length, apps); // starts over
});

test('a damaged challenge record becomes a clean one', () => {
  const { challenges } = upgrade({ challenges: { seen: [1, 'x'], done: [{ id: 5, at: '2026-12-26T10:00:00Z' }, { id: 'a' }, null], place: 'moon', open: 'x' } });
  assert.deepEqual(challenges, { seen: [1], done: [{ id: 5, at: '2026-12-26T10:00:00Z' }], place: 'all', open: null });
  assert.deepEqual(upgrade({}).challenges, { seen: [], done: [], place: 'all', open: null });
  assert.equal(challengeOf(null), undefined);
  assert.ok(proofFor(1) && proofFor(9));
});

test('a goal in a row starts again after a mistake, and others keep what was right', () => {
  const row = { got: 0, need: 3, row: true };
  [true, true, false, true, true, true, false].forEach((r) => countToward(row, r));
  assert.equal(row.got, 3);
  const free = { got: 0, need: 2 };
  [true, false, true, true].forEach((r) => countToward(free, r));
  assert.equal(free.got, 2);
});

test('memory shows its pattern, then wants it in the same order', () => {
  const d = newDrill({ drill: 'memory', length: 4 }, seeded(3));
  const watch = () => { const seen = []; let wait = start(d); while (wait !== null) { if (d.lit !== null) seen.push(d.lit); wait = tick(d); } return seen; };
  assert.deepEqual(watch(), d.pattern);
  assert.equal(d.phase, 'play');
  tap(d, d.pattern[0]);
  tap(d, d.pattern[0]); // never the same square twice in a row, so this is wrong
  assert.equal(d.phase, 'again');
  watch();
  d.pattern.forEach((i) => tap(d, i));
  assert.equal(d.phase, 'done');
});

test('focus wants the numbers in order', () => {
  for (const order of ['up', 'down', 'threes']) {
    const d = newDrill({ drill: 'focus', order }, seeded(4));
    start(d);
    tap(d, d.cells.indexOf(d.order[1]));
    assert.equal(d.got, 0);
    d.order.forEach((n) => tap(d, d.cells.indexOf(n)));
    assert.equal(d.phase, 'done');
  }
});

test('attention counts flames only, and a drop takes one away', () => {
  const rnd = seeded(5);
  const d = newDrill({ drill: 'attention', decoys: true }, rnd);
  start(d, rnd);
  let drops = 0;
  for (let i = 0; i < 200 && d.phase !== 'done'; i++) {
    tick(d, rnd);
    if (d.target === null) continue;
    if (d.decoy) {
      drops += 1;
      const before = d.got;
      if (drops === 1) { tap(d, d.target, rnd); assert.equal(d.got, Math.max(0, before - 1)); }
      continue;
    }
    assert.equal(tap(d, (d.target + 1) % 9, rnd), undefined); // an empty square changes nothing
    tap(d, d.target, rnd);
  }
  assert.ok(d.phase === 'done' && drops > 0);
});
