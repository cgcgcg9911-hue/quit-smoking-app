import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../docs/js/puzzles.js';
import { gameScreen, MOVES, newPlay } from '../docs/js/game.js';
import { isValidState, upgrade } from '../docs/js/store.js';

// Repeatable random numbers, so a failure can be reproduced.
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const LEVELS = [0, 1, 2];
const each = (fn, n = 150) => {
  for (const kind of P.KINDS) for (const level of LEVELS) for (let i = 0; i < n; i++) fn(P.build(kind, level, seeded(i * 31 + level)), kind, level);
};

/** Plays like a person who knows the answer. */
function solve(play) {
  const p = play.puzzle;
  if (p.options) return MOVES.gameTry(play, { value: String(p.answer) });
  let done = false;
  if (p.kind === 'memory') {
    if (!play.hidden) MOVES.gameHide(play);
    for (const c of p.answer.filter((x) => !play.found.includes(x))) done = MOVES.gameFind(play, { value: c });
  }
  if (p.kind === 'sky') for (const c of [...play.left]) done = MOVES.gameBlow(play, { value: c });
  if (p.kind === 'walk') {
    MOVES.gameStep(play, { value: p.start });
    for (const c of p.answer.slice(1)) done = MOVES.gameStep(play, { value: c });
  }
  return done;
}

test('every kind can be solved at every level, and draws without gaps', () => {
  each((p, kind, level) => {
    const play = newPlay({ ...p, tint: '#fff' });
    const html = gameScreen(play, P.newGame());
    assert.ok(!/undefined|NaN|null/.test(html), `${kind} ${level}`);
    assert.equal(solve(play), true, `${kind} ${level}`);
  });
});

test('choice puzzles have four different options and exactly one right answer', () => {
  each((p) => {
    if (!p.options) return;
    assert.equal(new Set(p.options.map((o) => JSON.stringify(o))).size, 4);
    for (const i of LEVELS.concat(3)) assert.equal(MOVES.gameTry(newPlay(p), { value: i }), i === p.answer);
  });
});

test('light layers: the answer is what an independent count gives', () => {
  for (let i = 0; i < 300; i++) {
    const p = P.build('layers', i % 3, seeded(i));
    const count = Array(p.size ** 2).fill(0);
    p.sheets.flat().forEach((c) => { count[c] += 1; });
    assert.deepEqual(p.options[p.answer], count.flatMap((n, c) => (n % 2 ? [c] : [])));
  }
});

test('turning board: a quarter turn clockwise sends the top row to the right side', () => {
  for (let i = 0; i < 100; i++) {
    const p = P.build('turning', 0, seeded(i));
    const want = p.cells.map((c) => [Math.floor(c / 3), c % 3]).map(([r, c]) => c * 3 + (2 - r)).sort((a, b) => a - b);
    assert.deepEqual(p.options[p.answer], want);
  }
});

test('spark road: bends the right way', () => {
  // Moving left into "/" goes down; into "\" goes up.
  assert.deepEqual(P.follow(3, { 4: '/' }, 1).exit, [3, 1]);
  assert.deepEqual(P.follow(3, { 4: '\\' }, 1).exit, [-1, 1]);
  assert.deepEqual(P.follow(3, {}, 1).exit, [1, -1]);
});

test('hints never spoil a puzzle, even after wrong moves', () => {
  each((p, kind, level) => {
    const play = newPlay(p);
    if (kind === 'memory') MOVES.gameHide(play);
    if (kind === 'sky') [0, 3, 5].forEach((c) => MOVES.gameBlow(play, { value: c }));
    if (kind === 'walk') p.open.filter((c) => P.touching(p.size, p.start, c)).slice(-1).forEach((c) => MOVES.gameStep(play, { value: c }));
    assert.equal(MOVES.gameHint(play), false, `${kind} ${level}`);
    if (p.options) assert.ok(!play.wrong.includes(p.answer));
    assert.equal(solve(play), true, `${kind} ${level}`);
  }, 40);
});

test('hints alone finish the walk and the sky', () => {
  for (const level of LEVELS) {
    const walk = newPlay(P.build('walk', level, seeded(level)));
    let done = false;
    for (let i = 0; i < 30 && !done; i++) done = MOVES.gameHint(walk);
    assert.equal(done, true);
    const sky = newPlay(P.build('sky', level, seeded(level)));
    done = false;
    for (let i = 0; i < 30 && !done; i++) { MOVES.gameHint(sky); done = MOVES.gameBlow(sky, { value: sky.tip }); }
    assert.equal(done, true);
  }
});

test('1500 puzzles in a row: none repeats, and no kind comes back within five', () => {
  for (const level of LEVELS) {
    const game = { ...P.newGame(), level };
    const rnd = seeded(level + 7);
    const marks = new Set();
    const kinds = [];
    for (let i = 0; i < 500; i++) {
      const p = P.nextPuzzle(game, rnd);
      marks.add(P.fingerprint((({ tint, ...rest }) => rest)(p)));
      assert.ok(!kinds.slice(-5).includes(p.kind));
      kinds.push(p.kind);
    }
    assert.equal(marks.size, 500, `level ${level}`);
  }
});

test('puzzles are made fast enough not to be noticed', () => {
  const start = performance.now();
  each(() => {}, 20);
  assert.ok((performance.now() - start) / (P.KINDS.length * 3 * 20) < 50);
});

test('levels: three clean solves go up, a hint resets, two skips go down', () => {
  const g = P.newGame();
  const p = { level: 0 };
  assert.deepEqual([P.countSolved(g, p, false), P.countSolved(g, p, true), P.countSolved(g, p, false), P.countSolved(g, p, false)], [false, false, false, false]);
  assert.equal(P.countSolved(g, p, false), true);
  assert.equal(g.level, 1);
  P.countSolved(g, { level: 2 }, false);
  assert.equal(g.sparks, 8);
  P.countSkipped(g); P.countSkipped(g);
  assert.equal(g.level, 0);
  P.countSkipped(g); P.countSkipped(g);
  assert.equal(g.level, 0);
});

test('data from before the game, or from its first version, still opens', () => {
  const old = { version: 1, plan: null, logs: {}, cravings: [], slips: [] };
  assert.ok(isValidState(old));
  assert.deepEqual(upgrade(old).game, P.newGame());
  const first = upgrade({ ...old, game: { solved: 9, turn: 12, worn: ['glasses', 'constructor'] } }).game;
  assert.equal(first.sparks, 9);
  assert.deepEqual(first.worn, ['glasses']);
  assert.deepEqual(upgrade({ ...old, game: { sparks: -4, level: 99, seen: 'x' } }).game, P.newGame());
});
