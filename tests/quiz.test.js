import test from 'node:test';
import assert from 'node:assert/strict';
import { HOBBIES } from '../docs/js/content.js';
import { newGame } from '../docs/js/puzzles.js';
import {
  bankOf, bankSize, build, countAnswer, ENOUGH_ANSWERS, FIELDS, IQ_NAMES, knowledgeLevel, loadField, MATHS, nextField, nextQuestion,
} from '../docs/js/quiz.js';
import { explain } from '../docs/js/glossary.js';
import { givesAway } from '../docs/js/tables.js';
import { upgrade } from '../docs/js/store.js';

const BANKS = Object.keys(FIELDS).filter((f) => f !== 'math');
await Promise.all(BANKS.map(loadField));
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

test('every question is complete, with four different answers and no answer inside its text', () => {
  const rnd = seeded(11);
  for (const field of BANKS) {
    for (const item of bankOf(field)) {
      const q = build(item, rnd);
      assert.ok(q.text.endsWith('؟') && q.why && [1, 2, 3].includes(q.level), `${field}: ${q.text}`);
      assert.equal(new Set([q.answer, ...q.wrong]).size, 4, `${field}: ${q.text} ${q.answer} ${q.wrong}`);
      assert.doesNotMatch([q.text, q.why, q.answer, ...q.wrong].join(' '), /undefined|NaN|[{}<>&]/);
    }
  }
});

test('there are more than 9,500 questions besides maths, and at least 650 in each field', () => {
  assert.ok(BANKS.reduce((sum, f) => sum + bankSize(f), 0) > 9500);
  for (const f of BANKS) assert.ok(bankSize(f) >= 650, `${f} ${bankSize(f)}`);
});

test('a field shows all its questions before any comes back, even after closing the site', () => {
  for (const field of ['politics', 'wars']) {
    let game = newGame();
    const rnd = seeded(5);
    for (let i = 1; i <= bankSize(field); i++) {
      nextQuestion(game, field, rnd);
      assert.equal(new Set(game.quiz.seen[field]).size, i);
      if (i % 100 === 0) ({ game } = upgrade(JSON.parse(JSON.stringify({ game }))));
    }
    nextQuestion(game, field, rnd);
    assert.equal(game.quiz.seen[field].length, 1); // starts over
  }
});

test('all fields together draws from every field', () => {
  const rnd = seeded(9);
  const game = newGame();
  assert.equal(new Set(Array.from({ length: 300 }, () => nextField(game, rnd))).size, Object.keys(FIELDS).length);
  game.quiz.field = 'wars';
  assert.equal(nextField(game, rnd), 'wars');
});

test('explaining hard words keeps the text whole and never says the answer', () => {
  const rnd = seeded(2);
  let explained = 0;
  for (const field of BANKS) {
    for (const item of bankOf(field)) {
      const q = build(item, rnd);
      const parts = explain(q);
      assert.equal(parts.map((p) => p.text).join(''), q.text);
      for (const { meaning } of parts) if (meaning) { explained += 1; assert.ok(!givesAway(meaning, q.answer), `${q.text} ${meaning}`); }
    }
  }
  assert.ok(explained > 1000);
  const [, word] = explain({ text: 'شنو أعلى عنصر بالكهروسلبية؟', answer: 'الفلور' });
  assert.ok(word.text === 'بالكهروسلبية' && word.meaning);
});

test('maths answers are right, whatever the numbers', () => {
  const digits = (s) => s.replaceAll(',', '').match(/\d+/g).map(Number);
  const check = {
    percent: ([p, r]) => p * (1 + r / 100) * (1 - r / 100),
    lastDigit: ([b, e]) => Number(BigInt(b) ** BigInt(e) % 10n),
    sumTo: ([, k]) => Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a + b),
    polygon: ([k]) => 180 * k - 360,
    twoNumbers: ([s, d]) => (s * s - d * d) / 4,
    workers: ([a, d, b]) => (a * d) / b,
    handshakes: ([k]) => Array.from({ length: k }, (_, i) => i).reduce((a, b) => a + b),
    divisors: ([k]) => { let c = 0; for (let d = 1; d <= k; d++) c += k % d === 0; return c; },
    average: ([k, before, after]) => after * (k + 1) - before * k,
    speed: ([a, b]) => 2 / (1 / a + 1 / b),
    rightTriangle: ([a, b]) => Math.hypot(a, b),
    doubling: ([start, every, hours]) => { let c = start; for (let t = 0; t < hours * 60; t += every) c *= 2; return c; },
    clockAngle: ([h, m]) => { const d = Math.abs((h % 12) * 30 - 5.5 * m); return Math.min(d, 360 - d); },
    together: ([a, b]) => { let t = a; while (t % b) t += a; return t; },
  };
  const rnd = seeded(3);
  for (const make of MATHS) {
    for (let i = 0; i < 400; i++) {
      const [text, answer, wrong] = make(rnd);
      const others = [...new Set(wrong)].filter((w) => w !== answer);
      assert.ok(others.length >= 3, `${make.name}: ${text}`);
      if (make.name === 'dice') {
        const [sum] = digits(text);
        let hits = 0;
        for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) hits += a + b === sum;
        const [x, y] = digits(answer);
        assert.equal(x * 36, hits * y);
      } else if (make.name === 'prime') {
        const prime = (x) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
        assert.ok(prime(Number(answer)) && others.every((o) => !prime(Number(o))));
      } else if (make.name === 'binary') {
        assert.equal(parseInt(answer, 2), digits(text)[0]);
      } else if (make.name === 'sequence') {
        const row = [...digits(text), ...digits(answer)];
        const gaps = row.slice(1).map((x, k) => x - row[k]); // each gap grows by the same factor
        assert.ok(gaps.slice(2).every((g, k) => g / gaps[k + 1] === gaps[1] / gaps[0]), text);
      } else if (make.name === 'equation') {
        const [a, b, c, d] = text.match(/(\d*)س \+ (\d+) = (\d*)س \+ (\d+)/).slice(1).map((x) => Number(x || 1));
        assert.equal(a * Number(answer) + b, c * Number(answer) + d);
      } else assert.ok(Math.abs(check[make.name](digits(text)) - digits(answer)[0]) < 1e-6, `${text} ${answer}`);
    }
  }
});

test('only right answers give sparks and points, and a wrong one takes nothing', () => {
  const game = newGame();
  countAnswer(game, { field: 'wars', points: 30 }, false, '2026-01-01');
  countAnswer(game, { field: 'wars', points: 20 }, true, '2026-01-01');
  assert.deepEqual([game.sparks, game.quiz.total, game.quiz.right], [2, { '2026-01-01': 2 }, { '2026-01-01': 1 }]);
  assert.deepEqual(game.quiz.score.wars, { asked: 2, right: 1, won: 20, of: 50 });
});

test('the knowledge level follows the share of right answers, and guessing counts as zero', () => {
  const at = (right, asked = 100) => knowledgeLevel({ wars: { asked, right, won: right * 20, of: asked * 20 } });
  assert.deepEqual([25, 40, 60, 75, 100].map((r) => at(r).level), [0, 1, 2, 3, IQ_NAMES.length - 1]);
  assert.equal(at(10).share, 0);
  assert.equal(at(3, 5).left, ENOUGH_ANSWERS.all - 5);
  assert.deepEqual(at(3, 5).fields, []);
  assert.equal(knowledgeLevel({}).asked, 0);
  const score = (right) => ({ asked: 10, right, won: right * 10, of: 100 });
  assert.deepEqual(knowledgeLevel({ wars: score(3), math: score(9), sports: score(6) }).fields.map((f) => f.id), ['math', 'sports', 'wars']);
});

test('damaged quiz data goes back to its start value', () => {
  const quiz = (q) => upgrade({ game: { quiz: q } }).game.quiz;
  assert.deepEqual(quiz(undefined), newGame().quiz);
  assert.deepEqual(quiz({ field: 'toString', seen: [1, 2], total: [], right: { a: 1 }, score: 'x' }), newGame().quiz);
  assert.equal(quiz({ field: 'wars' }).field, 'wars');
  const q = quiz({ seen: { wars: [1, 'x'], nope: [2] }, score: { wars: { asked: 5, right: 9, won: 20, of: 50 }, math: null } });
  assert.deepEqual(q.seen, { wars: [1] });
  assert.deepEqual(q.score, { wars: { asked: 5, right: 0, won: 20, of: 50 }, math: { asked: 0, right: 0, won: 0, of: 0 } });
});

test('hobbies are all different and each says how to start', () => {
  assert.equal(new Set(HOBBIES.map((h) => h[0])).size, HOBBIES.length);
  assert.ok(HOBBIES.every((h) => h[1].endsWith('.')));
});
