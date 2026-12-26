import { flame, icon } from './art.js';
import { sparks } from './format.js';
import { makePuzzle, nextReward, REWARDS } from './puzzles.js';

const SHAPES = {
  moon: '<path d="M27 6a15 15 0 100 28A17 17 0 0127 6z"/>',
  leaf: '<path d="M20 4C32 14 32 26 20 36 8 26 8 14 20 4z"/><path d="M20 14v22" stroke="#0D2B40" stroke-width="3"/><circle cx="20" cy="9" r="3" fill="#0D2B40"/>',
  clock: '<circle cx="20" cy="20" r="16"/><path d="M20 20V8M20 20h7" stroke="#0D2B40" stroke-width="4" stroke-linecap="round"/>',
};

/** play holds what the user did on the current puzzle; it is not saved. */
export const newPlay = (turn) => ({
  puzzle: makePuzzle(turn), note: '', hinted: false, solved: false,
  wrong: [], placed: [], found: [], hidden: false, reward: null,
});

const options = ({ puzzle, wrong }) => `<div class="answers">${puzzle.options.map((o) =>
  `<button data-act="gameTry" data-value="${o}"${wrong.includes(o) ? ' disabled' : ''}>${o}</button>`).join('')}</div>`;

const BOARDS = {
  riddle: options,
  numbers: (play) => `<ol class="row">${play.puzzle.row.map((n) => `<li>${n}</li>`).join('')}<li class="blank">؟</li></ol>${options(play)}`,
  letters: ({ puzzle, placed }) => `<div class="slots">${puzzle.tiles.map((_, i) =>
    `<button data-act="gameLetter" data-slot="${i}"${placed[i] === undefined ? ' disabled aria-label="فارغ"' : ''}>${puzzle.tiles[placed[i]] ?? ''}</button>`).join('')}</div>
    <div class="slots tiles">${puzzle.tiles.map((t, i) =>
    `<button data-act="gameLetter" data-tile="${i}"${placed.includes(i) ? ' disabled' : ''}>${t}</button>`).join('')}</div>`,
  odd: ({ puzzle, wrong }) => `<div class="grid">${Array.from({ length: 16 }, (_, i) =>
    `<button data-act="gameTry" data-value="${i}" aria-label="شكل ${i + 1}"${wrong.includes(String(i)) ? ' disabled' : ''}><svg viewBox="0 0 40 40" style="transform:rotate(${i === puzzle.answer ? puzzle.oddTurn : puzzle.turn}deg)">${SHAPES[puzzle.shape]}</svg></button>`).join('')}</div>`,
  memory: ({ puzzle, hidden, found, wrong }) => `<div class="grid">${Array.from({ length: 16 }, (_, i) => {
    const on = hidden ? found.includes(i) : puzzle.cells.includes(i);
    return `<button data-act="gameCell" data-value="${i}" class="${on ? 'lit' : ''}" aria-label="مربع ${i + 1}${on ? '، أصفر' : ''}"${!hidden || on || wrong.includes(i) ? ' disabled' : ''}></button>`;
  }).join('')}</div>${hidden ? '' : '<button class="btn gold" data-act="gameHide">حفظتها</button>'}`,
};

function solvedView(play, game) {
  const next = nextReward(game.solved);
  const from = REWARDS.filter((r) => r.at <= game.solved).pop()?.at ?? 0;
  return `<div class="solved">${flame('happy', 130, 1, game.worn)}
    <h1>${play.reward ? `شعلتك ربحت ${play.reward.name}!` : 'حلّيتها!'}</h1>
    <p>ربحت شرارة. صار عندك ${sparks(game.solved)}.</p>
    ${next ? `<div class="track" role="img" aria-label="${game.solved} من ${next.at}"><i style="width:${((game.solved - from) / (next.at - from)) * 100}%"></i></div>
      <p>باقي ${sparks(next.at - game.solved)} على ${next.name}</p>` : ''}
    <h2>شلون الرغبة هسه؟</h2></div>`;
}

export function gameScreen(play, game) {
  const { puzzle } = play;
  return `<main class="full night game">
    <div class="head"><a class="icon-btn" href="#home" aria-label="إغلاق">${icon('close')}</a>
      <span class="clock">${sparks(game.solved)}</span></div>
    ${play.solved ? solvedView(play, game) : `<div class="play"><h1>${puzzle.title}</h1>${puzzle.text ? `<p>${puzzle.text}</p>` : ''}
      ${BOARDS[puzzle.kind](play)}
      <p class="note" role="status">${play.note}</p>
      <div class="tools">${play.hinted || (puzzle.kind === 'memory' && !play.hidden) ? '' : '<button data-act="gameHint">تلميح</button>'}<button data-act="gameNext">غيّر اللغز</button></div></div>`}
    <div class="foot">${play.solved ? '<button class="btn gold" data-act="gameNext">لغز ثاني</button>' : ''}
      <button class="btn white" data-act="urgePassed">مرّت الرغبة</button>
      <div class="links two"><button class="btn plain" data-act="urgeBreathe">أرجع للتنفس</button>
      <button class="btn plain" data-act="urgeSmoked">دخنت</button></div></div></main>`;
}

const WRONG = 'مو هاي. جرب غيرها، ماكو خسارة.';

/** Each move changes play and returns true when the puzzle is solved. */
export const MOVES = {
  gameTry(play, { value }) {
    if (value === String(play.puzzle.answer)) return true;
    play.wrong.push(value);
    play.note = WRONG;
    return false;
  },
  gameLetter(play, { tile, slot }) {
    const { tiles, answer } = play.puzzle;
    play.note = '';
    if (slot !== undefined) play.placed[slot] = undefined;
    else {
      const free = tiles.findIndex((_, i) => play.placed[i] === undefined);
      play.placed[free] = Number(tile);
    }
    if (!tiles.every((_, i) => play.placed[i] !== undefined)) return false;
    if (play.placed.map((i) => tiles[i]).join('') === answer) return true;
    play.note = 'قربت. اضغط على حرف فوق حتى ترجعه.';
    return false;
  },
  gameHide(play) {
    play.hidden = true;
    play.note = `وين چانت؟ اختار ${play.puzzle.cells.length} مربعات.`;
    return false;
  },
  gameCell(play, { value }) {
    const cell = Number(value);
    const { cells } = play.puzzle;
    if (cells.includes(cell)) {
      play.found.push(cell);
      play.note = '';
      return play.found.length === cells.length;
    }
    play.wrong.push(cell);
    play.note = WRONG;
    return false;
  },
  gameHint(play) {
    const { kind, options: all, answer, hint, tiles, cells } = play.puzzle;
    play.hinted = true;
    if (kind === 'numbers') play.note = hint;
    if (kind === 'riddle') {
      play.wrong = all.filter((o) => o !== answer).slice(0, 2);
      play.note = 'شلنا جوابين غلط.';
    }
    if (kind === 'letters') {
      play.placed = [];
      [...answer].slice(0, 2).forEach((letter) => {
        play.placed.push(tiles.findIndex((t, i) => t === letter && !play.placed.includes(i)));
      });
      play.note = 'هاي أول حرفين.';
    }
    if (kind === 'odd') {
      const row = Math.floor(answer / 4);
      play.wrong = Array.from({ length: 16 }, (_, i) => i).filter((i) => Math.floor(i / 4) !== row).map(String);
      play.note = `بالصف رقم ${row + 1}.`;
    }
    if (kind === 'memory') {
      const left = cells.filter((c) => !play.found.includes(c));
      play.found.push(left[0]);
      play.note = 'هذا واحد منها.';
      return left.length === 1;
    }
    return false;
  },
};
