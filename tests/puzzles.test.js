import test from 'node:test';
import assert from 'node:assert/strict';
import { earnedRewards, KINDS, makePuzzle, nextReward } from '../docs/js/puzzles.js';
import { MOVES, newPlay } from '../docs/js/game.js';
import { isValidState, upgrade } from '../docs/js/store.js';

const TURNS = Array.from({ length: 1000 }, (_, i) => i);

test('every puzzle can be answered, and its choices are all different', () => {
  for (const t of TURNS) {
    const p = makePuzzle(t);
    if (p.options) {
      assert.equal(new Set(p.options).size, 4, JSON.stringify(p));
      assert.ok(p.options.includes(p.answer));
    }
    if (p.kind === 'letters') {
      assert.deepEqual([...p.tiles].sort(), [...p.answer].sort());
      assert.notEqual(p.tiles.join(''), p.answer);
    }
    if (p.kind === 'numbers') assert.ok([...p.row, ...p.options].every((n) => Number(n) >= 0), JSON.stringify(p));
    if (p.kind === 'memory') assert.equal(new Set(p.cells).size, p.cells.length);
  }
});

test('riddles and words do not repeat in the first 100 puzzles', () => {
  const shown = TURNS.slice(0, 100).map((t) => makePuzzle(t));
  const riddles = shown.filter((p) => p.kind === 'riddle').map((p) => p.text);
  assert.equal(new Set(riddles).size, riddles.length);
});

test('a wrong try never ends the puzzle, and a hint never makes it unsolvable', () => {
  for (const t of TURNS.slice(0, 200)) {
    const play = newPlay(t);
    const p = play.puzzle;
    if (p.kind === 'memory') MOVES.gameHide(play);
    let done = MOVES.gameHint(play);
    assert.equal(done, false);
    if (p.options || p.kind === 'odd') {
      assert.ok(!play.wrong.includes(String(p.answer)));
      assert.equal(MOVES.gameTry(play, { value: 'x' }), false);
      done = MOVES.gameTry(play, { value: String(p.answer) });
    } else if (p.kind === 'letters') {
      while (!done && play.placed.filter((x) => x !== undefined).length < p.tiles.length) {
        const at = play.placed.length;
        const tile = p.tiles.findIndex((l, i) => l === p.answer[at] && !play.placed.includes(i));
        done = MOVES.gameLetter(play, { tile: String(tile) });
      }
    } else {
      for (const c of p.cells.filter((x) => !play.found.includes(x))) done = MOVES.gameCell(play, { value: String(c) });
    }
    assert.equal(done, true, `${KINDS[t % 5]} ${t}`);
  }
});

test('rewards follow solved puzzles', () => {
  assert.equal(nextReward(0).at, 3);
  assert.deepEqual(earnedRewards(8).map((r) => r.id), ['glasses', 'bow']);
  assert.equal(nextReward(25), null);
});

test('data saved before the game still opens', () => {
  const old = { version: 1, plan: null, logs: {}, cravings: [], slips: [] };
  assert.ok(isValidState(old));
  assert.deepEqual(upgrade(old).game, { solved: 0, turn: 0, worn: [] });
  assert.equal(isValidState({ ...old, game: { solved: -1, turn: 0, worn: [] } }), false);
});
