import test from 'node:test';
import assert from 'node:assert/strict';
import { HOBBIES } from '../docs/js/content.js';
import { newGame } from '../docs/js/puzzles.js';
import { BANK, countAnswer, FIELDS, MATHS, nextQuestion } from '../docs/js/quiz.js';
import { upgrade } from '../docs/js/store.js';

const rows = Object.values(BANK).flat();
const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

test('every field but maths has questions, each complete and with four different answers', () => {
  assert.deepEqual([...Object.keys(BANK), 'math'].sort(), Object.keys(FIELDS).sort());
  for (const [text, answer, wrong, why, page] of rows) {
    assert.ok(text.endsWith('؟') && why && page, text);
    assert.equal(new Set([answer, ...wrong]).size, 4, text);
  }
  assert.equal(new Set(rows.map((r) => r[0])).size, rows.length);
});

test('a field shows all its questions before any comes back', () => {
  const game = newGame();
  game.quiz.field = 'history';
  const rnd = seeded(5);
  const asked = Array.from({ length: 24 }, () => nextQuestion(game, rnd).text);
  assert.equal(new Set(asked.slice(0, 12)).size, 12);
  assert.deepEqual(asked.slice(12), asked.slice(0, 12)); // then the one seen longest ago
});

test('all fields together: no question of the bank repeats before all were asked', () => {
  const game = newGame();
  const rnd = seeded(9);
  const asked = [];
  while (new Set(asked).size < rows.length) {
    const q = nextQuestion(game, rnd);
    if (q.field !== 'math') asked.push(q.text);
    assert.ok(asked.length <= rows.length);
  }
  assert.ok(nextQuestion(game, rnd).options.length === 4);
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
      } else assert.ok(Math.abs(check[make.name](digits(text)) - digits(answer)[0]) < 1e-6, `${text} ${answer}`);
    }
  }
});

test('only right answers give sparks', () => {
  const game = newGame();
  countAnswer(game, false, '2026-01-01');
  countAnswer(game, true, '2026-01-01');
  assert.deepEqual([game.sparks, game.quiz.total, game.quiz.right], [2, { '2026-01-01': 2 }, { '2026-01-01': 1 }]);
});

test('damaged quiz data goes back to its start value', () => {
  const quiz = (q) => upgrade({ game: { quiz: q } }).game.quiz;
  assert.deepEqual(quiz(undefined), newGame().quiz);
  assert.deepEqual(quiz({ field: 'toString', seen: 'x', total: [], right: { a: 1 } }), newGame().quiz);
  assert.equal(quiz({ field: 'wars' }).field, 'wars');
});

test('hobbies are all different and each says how to start', () => {
  assert.equal(new Set(HOBBIES.map((h) => h[0])).size, HOBBIES.length);
  assert.ok(HOBBIES.every((h) => h[1].endsWith('.')));
});
