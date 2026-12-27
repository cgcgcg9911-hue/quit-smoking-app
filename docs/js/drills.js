// Short exercises for memory, focus and attention. A drill is one try; it is not saved.
import { flame } from './art.js';
import { shuffle } from './puzzles.js';

const range = (n) => Array.from({ length: n }, (_, i) => i);
const int = (rnd, n) => Math.floor(rnd() * n);
const HITS = 8;
const LIT = 650; // milliseconds a square of the pattern stays lit
const DARK = 200;
const STAY = 1700; // milliseconds the flame or the drop stays

const FOCUS = {
  up: { numbers: range(16).map((i) => i + 1), say: 'ابدي من 1.' },
  down: { numbers: range(16).map((i) => 16 - i), say: 'ابدي من 16.' },
  threes: { numbers: range(16).map((i) => (i + 1) * 3), say: 'ابدي من 3.' },
};

/** phase: ready | show (only watching) | play | done. got counts the steps done right. */
export function newDrill({ drill: kind, length, order, decoys }, rnd = Math.random) {
  const base = { kind, phase: 'ready', note: '', got: 0 };
  if (kind === 'memory') {
    const pattern = [];
    while (pattern.length < length) {
      const next = int(rnd, 9);
      if (next !== pattern.at(-1)) pattern.push(next);
    }
    return { ...base, size: 3, pattern, need: length, at: 0, lit: null };
  }
  if (kind === 'focus') return { ...base, size: 4, order: FOCUS[order].numbers, cells: shuffle(FOCUS[order].numbers, rnd), need: 16, say: FOCUS[order].say };
  return { ...base, size: 3, decoys, need: HITS, target: null, decoy: false };
}

/** Moves a drill on by itself. Returns the milliseconds until the next call, or null when it waits for the user. */
export function tick(drill, rnd = Math.random) {
  if (drill.kind === 'memory' && drill.phase === 'show') {
    if (drill.lit !== null) { drill.lit = null; drill.at += 1; return DARK; }
    if (drill.at < drill.pattern.length) { drill.lit = drill.pattern[drill.at]; return LIT; }
    drill.phase = 'play';
    drill.note = 'دورك، المسهن بنفس الترتيب.';
  }
  if (drill.kind === 'attention' && drill.phase === 'play') {
    if (drill.target !== null) {
      drill.note = drill.decoy ? 'زين، خليت القطرة تروح.' : 'راحت، انطر الجاية.';
      drill.target = null;
      return 500 + int(rnd, 900);
    }
    drill.target = int(rnd, 9);
    drill.decoy = drill.decoys && rnd() < 0.35;
    return STAY;
  }
  return null;
}

export function start(drill, rnd) {
  Object.assign(drill, { phase: drill.kind === 'memory' ? 'show' : 'play', at: 0, got: 0, lit: null, note: drill.kind === 'memory' ? 'شوف الترتيب...' : drill.say ?? 'انطرها تطلع.' });
  return drill.kind === 'attention' ? 700 : tick(drill, rnd);
}

/** A tap on square i. Returns like tick. */
export function tap(drill, i, rnd = Math.random) {
  if (drill.phase !== 'play') return null;
  let right;
  if (drill.kind === 'memory') right = drill.pattern[drill.got] === i;
  if (drill.kind === 'focus') right = drill.cells[i] === drill.order[drill.got];
  if (drill.kind === 'attention') right = drill.target === i && !drill.decoy;
  if (right) {
    drill.got += 1;
    drill.note = '';
    if (drill.got === drill.need) { drill.phase = 'done'; drill.target = null; return null; }
    if (drill.kind !== 'attention') return null;
    drill.target = null;
    return 400 + int(rnd, 900);
  }
  if (drill.kind === 'memory') { drill.phase = 'again'; drill.note = 'مو هذا. شوف الترتيب مرة ثانية.'; }
  if (drill.kind === 'focus') drill.note = 'مو هذا. دوّر اللي عليه الدور.';
  if (drill.kind === 'attention' && drill.target === i) {
    drill.got = Math.max(0, drill.got - 1);
    drill.note = 'هاي القطرة، راحت منك وحدة.';
    drill.target = null;
    return 700;
  }
  return drill.kind === 'attention' ? undefined : null;
}

const NAMES = { memory: 'ذاكرة', focus: 'تركيز', attention: 'سرعة انتباه' };
const drop = '<svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true"><path fill="#8FD3F4" d="M12 2c4 5.5 7 8.8 7 12.5a7 7 0 01-14 0C5 10.8 8 7.5 12 2z"/></svg>';

export function drillView(drill, text) {
  const { kind, phase, size } = drill;
  const square = (i) => {
    const gone = kind === 'focus' && drill.order.indexOf(drill.cells[i]) < drill.got;
    const lit = (kind === 'memory' && drill.lit === i) || gone;
    const here = kind === 'attention' && drill.target === i;
    const inside = kind === 'focus' ? drill.cells[i] : here ? (drill.decoy ? drop : flame('happy', 40)) : '';
    const label = kind === 'focus' ? `رقم ${drill.cells[i]}` : `مربع ${i + 1}${lit ? '، مضوي' : here ? (drill.decoy ? '، قطرة' : '، شعلة') : ''}`;
    return `<button data-act="drillTap" data-value="${i}" class="${lit ? 'lit' : ''}" aria-label="${label}"${phase !== 'play' || gone ? ' disabled' : ''}>${inside}</button>`;
  };
  return `<div class="play"><h1>${phase === 'done' ? 'خلّصته!' : NAMES[kind]}</h1><p class="ask-text">${text}</p>
    <div class="grid" style="--n:${size}">${range(size * size).map(square).join('')}</div>
    <p class="note" role="status">${drill.note}</p>
    ${phase === 'ready' || phase === 'again' ? `<button class="btn gold" data-act="drillStart">${phase === 'ready' ? 'ابدي' : 'شوفه مرة ثانية'}</button>` : ''}</div>`;
}
