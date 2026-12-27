// The puzzle makers for the craving game. Every puzzle is built on the spot from random parts,
// so the game never runs out and works offline. No timers and no losing.
//
// Two forms:
//   choice puzzles: { options, answer }  answer is the position of the only right option
//   board puzzles:  the user changes a board until solved(board) is true
// Where a puzzle could be read in more than one way, the maker tries every reading and keeps
// the puzzle only if they all lead to the same answer.

export const LEVELS = ['سهل', 'وسط', 'صعب'];
export const SHAPES = ['moon', 'leaf', 'flag', 'fish'];
export const COLORS = ['gold', 'sky', 'pink'];

const int = (n, rnd) => Math.floor(rnd() * n);
const pick = (list, rnd) => list[int(list.length, rnd)];
const range = (n) => Array.from({ length: n }, (_, i) => i);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const unique = (list) => new Set(list.map((x) => JSON.stringify(x))).size === list.length;
export function shuffle(list, rnd = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = int(i + 1, rnd);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Puts the right option among the wrong ones. Null when two of them look the same. */
function choices(right, wrong, rnd) {
  const all = [right, ...wrong.slice(0, 3)];
  if (all.length < 4 || !unique(all)) return null;
  const options = shuffle(all, rnd);
  return { options, answer: options.findIndex((o) => same(o, right)) };
}

/* ---- Flame's taste: find what the liked cards share ---- */

const randomCard = (rnd) => ({ shape: pick(SHAPES, rnd), color: pick(COLORS, rnd), count: 1 + int(3, rnd), hollow: rnd() < 0.5 });
const TRAITS = [
  ...SHAPES.map((v) => (c) => c.shape === v), ...COLORS.map((v) => (c) => c.color === v),
  ...[1, 2, 3].map((v) => (c) => c.count === v), ...[true, false].map((v) => (c) => c.hollow === v),
];
const RULES = [
  TRAITS,
  TRAITS.map((t) => (c) => !t(c)),
  TRAITS.flatMap((a, i) => TRAITS.slice(i + 1).map((b) => (c) => a(c) && b(c))),
];
const ALL_RULES = RULES.flat();

function taste(level, rnd) {
  const rule = pick(RULES[level], rnd);
  const cards = range(40).map(() => randomCard(rnd));
  const liked = cards.filter(rule).slice(0, 3);
  const rest = cards.filter((c) => !rule(c));
  if (liked.length < 3 || rest.length < 6) return null;
  const disliked = rest.slice(0, 3);
  const right = cards.filter(rule)[3];
  if (!right || !unique([...liked, ...disliked, right, ...rest.slice(3, 6)])) return null;
  const made = choices(right, rest.slice(3, 6), rnd);
  if (!made) return null;
  const possible = ALL_RULES.filter((r) => liked.every(r) && !disliked.some(r));
  const clear = possible.every((r) => made.options.every((o, i) => r(o) === (i === made.answer)));
  return clear ? { liked, disliked, ...made } : null;
}

/* ---- Light layers: two lights on one square put each other out ---- */

const lights = (size, share, rnd) => range(size * size).filter(() => rnd() < share);
const flip = (cells, cell) => (cells.includes(cell) ? cells.filter((c) => c !== cell) : [...cells, cell]).sort((a, b) => a - b);

function layers(level, rnd) {
  const size = level === 2 ? 4 : 3;
  const sheets = range(level === 0 ? 2 : 3).map(() => lights(size, 0.42, rnd));
  const hits = range(size * size).map((c) => sheets.filter((s) => s.includes(c)).length);
  if (sheets.some((s) => s.length < 2) || hits.includes(3) || hits.filter((h) => h === 2).length < level + 1) return null;
  const right = range(size * size).filter((c) => hits[c] === 1);
  const together = range(size * size).filter((c) => hits[c] > 0);
  const near = shuffle(range(size * size), rnd).slice(0, 2).map((c) => flip(right, c));
  const made = right.length > 1 && choices(right, [together, ...near], rnd);
  return made ? { size, sheets, ...made } : null;
}

/* ---- Turning board: picture it after the move ---- */

const move = {
  right: (c, n) => (c % n) * n + (n - 1 - Math.floor(c / n)),
  left: (c, n) => (n - 1 - (c % n)) * n + Math.floor(c / n),
  half: (c, n) => n * n - 1 - c,
  mirror: (c, n) => Math.floor(c / n) * n + (n - 1 - (c % n)),
};
const moveAll = (cells, names, n) => names.reduce((now, name) => now.map((c) => move[name](c, n)), cells).sort((a, b) => a - b);

function turning(level, rnd) {
  const size = level === 0 ? 3 : 4;
  const cells = lights(size, 0.38, rnd);
  const moves = [['right'], [pick(['left', 'half'], rnd)], [pick(['right', 'left'], rnd), 'mirror']][level];
  const right = moveAll(cells, moves, size);
  const others = [['right'], ['left'], ['half'], ['mirror'], ['right', 'mirror'], ['left', 'mirror']]
    .map((m) => moveAll(cells, m, size));
  const made = cells.length > 2 && choices(right, shuffle(others.filter((o) => !same(o, right)), rnd), rnd);
  return made ? { size, cells, moves, ...made } : null;
}

/* ---- Shape machines: learn what each one does, then run them in a row ---- */

const MACHINES = [
  (t) => ({ ...t, count: Math.min(4, t.count + 1) }),
  (t) => ({ ...t, count: Math.min(4, t.count * 2) }),
  (t) => ({ ...t, turn: (t.turn + 1) % 4 }),
  (t) => ({ ...t, turn: (t.turn + 2) % 4 }),
  (t) => ({ ...t, turn: (t.turn + 3) % 4 }),
  ...COLORS.map((color) => (t) => ({ ...t, color })),
  ...SHAPES.map((shape) => (t) => ({ ...t, shape })),
  ...[1, 2, 3, 4].map((count) => (t) => ({ ...t, count })),
];
const randomToken = (rnd) => ({ shape: pick(SHAPES, rnd), color: pick(COLORS, rnd), count: 1 + int(3, rnd), turn: int(4, rnd) });
const run = (machines, token) => machines.reduce((t, m) => m(t), token);

function machines(level, rnd) {
  const chain = shuffle(MACHINES, rnd).slice(0, level + 1);
  const examples = chain.map((m) => range(2).map(() => { const from = randomToken(rnd); return [from, m(from)]; }));
  if (examples.flat().some(([a, b]) => same(a, b))) return null;
  const input = randomToken(rnd);
  const right = run(chain, input);
  // Every step must matter, or a machine could be ignored.
  if (chain.some((_, i) => same(run(chain.filter((__, j) => j !== i), input), right))) return null;
  // All the machines that fit the examples must give the same result.
  const readings = examples.map((pairs) => MACHINES.filter((m) => pairs.every(([a, b]) => same(m(a), b))));
  let results = [input];
  for (const fits of readings) results = results.flatMap((t) => fits.map((m) => m(t)));
  if (results.some((t) => !same(t, right))) return null;
  const wrong = shuffle(MACHINES, rnd).map((m) => m(right)).filter((t) => !same(t, right));
  const distinct = wrong.filter((t, i) => wrong.findIndex((x) => same(x, t)) === i);
  const made = choices(right, distinct, rnd);
  return made ? { examples, input, ...made } : null;
}

/* ---- Spark's road: follow the spark as the winds bend it ---- */

/** winds: { cell: '/' or '\\' }. Returns the exit as [row, column] just outside the board. */
export function follow(size, winds, row) {
  let [r, c, dr, dc] = [row, size - 1, 0, -1];
  let bends = 0;
  while (r >= 0 && c >= 0 && r < size && c < size) {
    const wind = winds[r * size + c];
    if (wind) {
      bends += 1;
      [dr, dc] = wind === '/' ? [-dc, -dr] : [dc, dr];
    }
    r += dr;
    c += dc;
  }
  return { exit: [r, c], bends };
}

function road(level, rnd) {
  const size = 3 + level;
  const winds = {};
  shuffle(range(size * size), rnd).slice(0, [3, 6, 10][level]).forEach((c) => { winds[c] = pick(['/', '\\'], rnd); });
  const row = int(size, rnd);
  const { exit, bends } = follow(size, winds, row);
  if (bends < level + 2) return null;
  const edge = range(size).flatMap((i) => [[-1, i], [size, i], [i, -1], [i, size]])
    .filter((e) => !same(e, exit) && !same(e, [row, size]));
  const made = !same(exit, [row, size]) && choices(exit, shuffle(edge, rnd), rnd);
  return made ? { size, winds, row, ...made } : null;
}

/* ---- Clear the sky: each square flips itself and the neighbour its arrow points to ---- */

const STEPS = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
export function neighbour(size, cell, arrow) {
  const [dr, dc] = STEPS[arrow];
  const [r, c] = [Math.floor(cell / size) + dr, (cell % size) + dc];
  return r >= 0 && c >= 0 && r < size && c < size ? r * size + c : null;
}
export const blow = (puzzle, clouds, cell) =>
  flip(flip(clouds, cell), neighbour(puzzle.size, cell, puzzle.arrows[cell]));

function sky(level, rnd) {
  const size = level === 2 ? 4 : 3;
  const arrows = range(size * size).map((c) => pick(Object.keys(STEPS).filter((a) => neighbour(size, c, a) !== null), rnd));
  const answer = shuffle(range(size * size), rnd).slice(0, [2, 4, 7][level]).sort((a, b) => a - b);
  const clouds = answer.reduce((now, c) => blow({ size, arrows }, now, c), []);
  return clouds.length > level + 1 ? { size, arrows, clouds, answer } : null;
}

/* ---- Flame's walk: visit every square once ---- */

export const touching = (size, a, b) => Object.keys(STEPS).some((s) => neighbour(size, a, s) === b);

function walk(level, rnd) {
  const size = [3, 4, 5][level];
  const goal = [7, 12, 19][level];
  const answer = [int(size * size, rnd)];
  while (answer.length < goal) {
    const free = (c) => range(size * size).filter((x) => touching(size, c, x) && !answer.includes(x));
    const next = free(answer.at(-1));
    if (!next.length) return null;
    // Prefer squares with few ways out, so the walk rarely traps itself.
    answer.push(shuffle(next, rnd).sort((a, b) => free(a).length - free(b).length)[rnd() < 0.7 ? 0 : next.length - 1]);
  }
  return { size, answer, open: [...answer].sort((a, b) => a - b), start: answer[0] };
}

/* ---- Spinning memory: remember the lights, then find them after the board turns ---- */

function memory(level, rnd) {
  const size = level === 0 ? 3 : 4;
  const cells = shuffle(range(size * size), rnd).slice(0, 3 + level).sort((a, b) => a - b);
  const moves = level === 0 ? [] : [pick(level === 1 ? ['right', 'half'] : ['right', 'left', 'half'], rnd)];
  return { size, cells, moves, answer: moveAll(cells, moves, size), corner: moveAll([0], moves, size)[0] };
}

/* ---- Picking the next puzzle ---- */

const MAKERS = { taste, layers, turning, machines, road, sky, walk, memory };
export const KINDS = Object.keys(MAKERS);
export const TINTS = ['#FFC83D', '#8FD3F4', '#F7A8C4', '#C9B8FF'];

export function build(kind, level, rnd = Math.random) {
  for (;;) {
    const made = MAKERS[kind](level, rnd);
    if (made) return { kind, level, ...made };
  }
}

/** A short number that stands for a puzzle, the same for the same puzzle in any option order. */
export const fingerprint = ({ options, answer, ...puzzle }) =>
  fingerprintText(JSON.stringify([puzzle, options ? options[answer] : answer]));

export function fingerprintText(text) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193) >>> 0;
  return hash;
}

export const REMEMBERED = 3000;

/** Makes a puzzle this user has not seen, of a kind they did not just play, and remembers it. */
export function nextPuzzle(game, rnd = Math.random) {
  const kinds = KINDS.filter((k) => !game.recent.includes(k));
  let puzzle;
  let mark;
  for (let tries = 0; tries < 60; tries++) {
    puzzle = build(pick(kinds, rnd), game.level, rnd);
    mark = fingerprint(puzzle);
    if (!game.seen.includes(mark)) break;
  }
  game.seen = [...game.seen, mark].slice(-REMEMBERED);
  game.recent = [puzzle.kind, ...game.recent].slice(0, 5);
  return { ...puzzle, tint: pick(TINTS, rnd) };
}

/* ---- Levels and rewards ---- */

export const newGame = () => ({
  sparks: 0, worn: [], level: 0, streak: 0, skips: 0, seen: [], recent: [], solves: {},
  quiz: { field: 'all', seen: {}, total: {}, right: {}, score: {} },
});

/** Harder puzzles give more. Three in a row without a hint raise the level. Returns true if it rose. */
export function countSolved(game, puzzle, hinted, day) {
  game.solves[day] = (game.solves[day] ?? 0) + 1;
  game.sparks += puzzle.level + 1;
  game.skips = 0;
  game.streak = hinted ? 0 : game.streak + 1;
  if (game.streak < 3 || game.level >= LEVELS.length - 1) return false;
  game.level += 1;
  game.streak = 0;
  return true;
}

/** Two skips in a row lower the level. */
export function countSkipped(game) {
  game.streak = 0;
  game.skips += 1;
  if (game.skips < 2 || game.level === 0) return;
  game.level -= 1;
  game.skips = 0;
}

/** Things the flame can wear. They depend on puzzles and questions only, never on days or money. */
export const REWARDS = [
  { id: 'glasses', name: 'نظارة شمسية', at: 3 },
  { id: 'bow', name: 'فيونكة', at: 10 },
  { id: 'crown', name: 'تاج', at: 25 },
  { id: 'stars', name: 'نجوم', at: 45 },
  { id: 'flower', name: 'وردة', at: 75 },
  { id: 'wings', name: 'أجنحة', at: 120 },
];
export const earnedRewards = (sparks) => REWARDS.filter((r) => r.at <= sparks);
export const nextReward = (sparks) => REWARDS.find((r) => r.at > sparks) ?? null;
