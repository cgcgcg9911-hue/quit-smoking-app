import { flame, icon } from './art.js';
import { points, sparks } from './format.js';
import { closeButton, cravingFoot } from './screens.js';
import { FIELDS, QUIZ_SPARKS } from './quiz.js';
import { blow, LEVELS, nextReward, REWARDS, touching } from './puzzles.js';

const COLOR = { gold: '#FFC83D', sky: '#8FD3F4', pink: '#F7A8C4' };
const DRAW = {
  moon: 'M13 3a9 9 0 100 14A11 11 0 0113 3z',
  leaf: 'M10 1c6 5 7 10 1 15v3H9v-3C3 11 4 6 10 1z',
  flag: 'M4 2h2l11 4.5L6 11v8H4z',
  fish: 'M2 10c4-7 9-6 12-1l4-4v10l-4-4c-3 5-8 6-12-1z',
};
const TURN_NAMES = { right: 'ربع لفة ويا عقرب الساعة', left: 'ربع لفة عكس عقرب الساعة', half: 'نص لفة', mirror: 'انعكست بالمراية، يمينها صار يسار' };
const LETTERS = ['أ', 'ب', 'ج', 'د'];
const range = (n) => Array.from({ length: n }, (_, i) => i);

/* ---- Small drawings ---- */

const card = ({ shape, color, count, turn = 0, hollow = false }) => {
  const width = count === 4 ? 2 : count;
  return `<svg class="card-art" viewBox="0 0 66 44" aria-hidden="true">${range(count).map((i) => {
    const x = 33 - width * 10.5 + (i % width) * 21;
    const y = count === 4 ? 1 + Math.floor(i / 2) * 21 : 12;
    return `<path transform="translate(${x} ${y}) rotate(${turn * 90} 10 10)" d="${DRAW[shape]}" fill="${hollow ? 'none' : COLOR[color]}" stroke="${COLOR[color]}" stroke-width="2" stroke-linejoin="round"/>`;
  }).join('')}</svg>`;
};
const picture = (size, cells) => `<svg class="picture" viewBox="0 0 ${size * 10} ${size * 10}" aria-hidden="true">${range(size * size).map((c) =>
  `<rect x="${(c % size) * 10 + 0.7}" y="${Math.floor(c / size) * 10 + 0.7}" width="8.6" height="8.6" rx="2" class="${cells.includes(c) ? 'lit' : 'dim'}"/>`).join('')}</svg>`;
const ARROWS = { up: 0, right: 90, down: 180, left: 270 };
const arrow = (dir) => `<svg class="arrow" viewBox="0 0 20 20" aria-hidden="true"><path transform="rotate(${ARROWS[dir]} 10 10)" d="M10 16V4M5 9l5-5 5 5"/></svg>`;

function roadMap({ size, winds, row, options }) {
  const at = (n) => 30 + n * 40;
  const cells = range(size * size).map((c) => {
    const [x, y] = [at(c % size), at(Math.floor(c / size))];
    const wind = winds[c] && `<path class="wind" d="${winds[c] === '/' ? `M${x + 9} ${y + 31}L${x + 31} ${y + 9}` : `M${x + 9} ${y + 9}L${x + 31} ${y + 31}`}"/>`;
    return `<rect class="dim" x="${x + 1}" y="${y + 1}" width="38" height="38" rx="7"/>${wind || ''}`;
  }).join('');
  const mark = ([r, c], text, kind) => {
    const place = (n) => (n < 0 ? 15 : n >= size ? at(size) + 15 : at(n) + 20);
    return `<circle class="${kind}" cx="${place(c)}" cy="${place(r)}" r="13"/><text x="${place(c)}" y="${place(r) + 5}">${text}</text>`;
  };
  const side = size * 40 + 60;
  return `<svg class="road" viewBox="0 0 ${side} ${side}" role="img" aria-label="لوحة طريق الشرارة">${cells}
    ${options.map((o, i) => mark(o, LETTERS[i], 'exit')).join('')}
    <circle class="spark" cx="${at(size) + 15}" cy="${at(row) + 20}" r="13"/><path class="go" d="M${at(size) + 21} ${at(row) + 20}h-12m5-5l-5 5 5 5"/></svg>`;
}

const answers = ({ puzzle, wrong }, draw) => `<div class="answers ${puzzle.kind}">${puzzle.options.map((o, i) =>
  `<button data-act="gameTry" data-value="${i}" aria-label="جواب ${LETTERS[i]}"${wrong.includes(i) ? ' disabled' : ''}>${draw(o, i)}</button>`).join('')}</div>`;
const board = (size, draw) => `<div class="grid" style="--n:${size}">${range(size * size).map(draw).join('')}</div>`;
const cell = (act, i, { on, off, look = '', inside = '', label = '' }) =>
  `<button data-act="${act}" data-value="${i}" class="${on ? 'lit ' : ''}${look}" aria-label="مربع ${i + 1}${label}"${off ? ' disabled' : ''}>${inside}</button>`;

/* ---- What each kind of puzzle says and shows ---- */

const VIEWS = {
  taste: {
    title: 'ذوق الشعلة', text: () => 'لاحظ شنو يعجبها وشنو ما يعجبها. أي بطاقة راح تعجبها؟',
    draw: (play) => `<div class="clues"><b>تعجبها</b>${play.puzzle.liked.map(card).join('')}<b>ما تعجبها</b>${play.puzzle.disliked.map(card).join('')}</div>${answers(play, card)}`,
  },
  layers: {
    title: 'طبقات الضوء', text: () => 'حط الصور فوق بعض. كل ضوين يوكعون بنفس المربع يطفون. شنو يبقى؟',
    draw: (play) => `<div class="sheets">${play.puzzle.sheets.map((s) => picture(play.puzzle.size, s)).join('<span>+</span>')}</div>${answers(play, (o) => picture(play.puzzle.size, o))}`,
  },
  turning: {
    title: 'اللوحة الدوّارة', text: ({ moves }) => `اللوحة ${moves[0] === 'mirror' ? '' : 'لفّت '}${moves.map((m) => TURN_NAMES[m]).join('، وبعدين ')}. شلون صارت؟`,
    draw: (play) => `<div class="sheets">${picture(play.puzzle.size, play.puzzle.cells)}</div>${answers(play, (o) => picture(play.puzzle.size, o))}`,
  },
  machines: {
    title: 'مكائن الأشكال', text: ({ examples }) => (examples.length === 1
      ? 'شوف شنو تسوي الماكنة. شنو يطلع منها هالمرة؟' : 'شوف شنو تسوي كل ماكنة. شنو يطلع إذا مر عليهن بالترتيب؟'),
    draw: (play) => `<div class="pipes">${play.puzzle.examples.map((pairs, i) => `<div><b>${i + 1}</b>${pairs.map(([a, b]) =>
      `<span class="pair">${card(a)}<i>←</i>${card(b)}</span>`).join('')}</div>`).join('')}
      <div class="ask">${card(play.puzzle.input)}${play.puzzle.examples.map((_, i) => `<i>←</i><b>${i + 1}</b>`).join('')}<i>←</i><b>؟</b></div></div>${answers(play, card)}`,
  },
  road: {
    title: 'طريق الشرارة', text: () => 'الشرارة تمشي عدل، وكل حاجز مايل يغير اتجاهها. من وين تطلع؟',
    draw: (play) => `${roadMap(play.puzzle)}${answers(play, (_, i) => LETTERS[i])}`,
  },
  sky: {
    title: 'صفّي السما', text: () => 'كل ضغطة تقلب المربع والجار اللي يأشر عليه السهم. خلي السما بدون غيوم.',
    draw: ({ puzzle, clouds, tip }) => board(puzzle.size, (i) => cell('gameBlow', i, {
      on: clouds.includes(i), look: tip === i ? 'tip' : '', label: clouds.includes(i) ? '، غيمة' : '، صافي',
      inside: `${clouds.includes(i) ? '<svg class="cloud" viewBox="0 0 24 16" aria-hidden="true"><path d="M6 15a5 5 0 010-10 7 7 0 0113 2 4 4 0 010 8z"/></svg>' : ''}${arrow(puzzle.arrows[i])}`,
    })),
  },
  walk: {
    title: 'مشوار الشعلة', text: () => 'مشّي الشعلة على كل المربعات، وكل مربع مرة وحدة بس. حتى ترجع، اضغط على مربع قبله.',
    draw: ({ puzzle, path }) => board(puzzle.size, (i) => {
      const step = path.indexOf(i);
      return puzzle.open.includes(i)
        ? cell('gameStep', i, { on: step >= 0, inside: step === path.length - 1 ? flame('calm', 34) : step >= 0 ? step + 1 : '', label: step >= 0 ? `، خطوة ${step + 1}` : '' })
        : '<span class="gap"></span>';
    }),
  },
  memory: {
    title: 'ذاكرة تلف', text: ({ moves }, { hidden }) => (!hidden ? 'احفظ أماكن المربعات المضوية.'
      : moves.length ? `اللوحة لفّت ${TURN_NAMES[moves[0]]}، والنقطة لفّت وياها. وين صارت المربعات؟` : 'وين چانت المربعات؟'),
    draw: ({ puzzle, hidden, found, wrong }) => board(puzzle.size, (i) => {
      const on = (hidden ? found : puzzle.cells).includes(i);
      return cell('gameFind', i, { on, off: !hidden || on || wrong.includes(i), label: on ? '، مضوي' : '',
        inside: i === (hidden ? puzzle.corner : 0) ? '<span class="dot"></span>' : '' });
    }) + (hidden ? '' : '<button class="btn gold" data-act="gameHide">حفظتها</button>'),
  },
};

/** play holds what the user did on the current puzzle; it is not saved. */
export const newPlay = (puzzle) => ({
  puzzle, note: '', hinted: false, solved: false, reward: null, levelUp: false,
  wrong: [], found: [], hidden: false, tip: null,
  clouds: puzzle.clouds, left: puzzle.kind === 'sky' ? puzzle.answer : null,
  path: puzzle.kind === 'walk' ? [puzzle.start] : null,
});

function solvedView(play, game) {
  const next = nextReward(game.sparks);
  const from = REWARDS.filter((r) => r.at <= game.sparks).pop()?.at ?? 0;
  return `<div class="solved">${flame('happy', 130, 1, game.worn)}
    <h1>${play.reward ? `شعلتك ربحت ${play.reward.name}!` : 'حلّيتها!'}</h1>
    <p>ربحت ${sparks(play.puzzle.level + 1)}.${play.levelUp ? ` وصعدت لمستوى ${LEVELS[game.level]}.` : ''}</p>
    ${next ? `<div class="track" role="img" aria-label="${game.sparks} من ${next.at}"><i style="width:${((game.sparks - from) / (next.at - from)) * 100}%"></i></div>
      <p>باقي ${sparks(next.at - game.sparks)} على ${next.name}</p>` : ''}
    <h2>شلون الرغبة هسه؟</h2></div>`;
}

/* ---- While a challenge is counting ---- */

const goalHead = ({ got, need }) => `<div class="head">${closeButton}<p class="goal" role="status">التحدي: ${got} من ${need}</p><span></span></div>`;
const reached = (goal) => goal && goal.got >= goal.need;
const recordButton = '<button class="btn gold" data-act="challengeDone">سجّل التحدي</button>';
const leave = (goal) => (goal ? '<button data-act="urgeChallenge">ارجع للتحديات</button>' : '<button data-act="urgePlay">غيّر اللعبة</button>');

export function gameScreen(play, game, goal) {
  const { puzzle } = play;
  const view = VIEWS[puzzle.kind];
  const canHint = puzzle.options || puzzle.kind === 'memory' ? !play.hinted && (puzzle.kind !== 'memory' || play.hidden) : true;
  return `<main class="full night game" style="--tint:${puzzle.tint}">
    ${goal ? goalHead(goal) : `<div class="head">${closeButton}
      <div class="levels" role="group" aria-label="الصعوبة">${LEVELS.map((name, i) =>
        `<button data-act="gameLevel" data-value="${i}" aria-pressed="${i === game.level}">${name}</button>`).join('')}</div>
      <span class="clock">${sparks(game.sparks)}</span></div>`}
    ${play.solved ? solvedView(play, game) : `<div class="play"><h1>${view.title}</h1><p class="ask-text">${view.text(puzzle, play)}</p>
      ${view.draw(play)}
      <p class="note" role="status">${play.note}</p>
      <div class="tools">${canHint ? '<button data-act="gameHint">تلميح</button>' : ''}<button data-act="gameNext">غيّر اللغز</button>${leave(goal)}</div></div>`}
    ${cravingFoot(['breathe', 'smoked'], !play.solved ? '' : reached(goal) ? recordButton : '<button class="btn gold" data-act="gameNext">لغز ثاني</button>')}</main>`;
}

const fieldPicker = (game) => `<div class="head">${closeButton}
  <select data-change="quizField" aria-label="المجال"><option value="all">كل المجالات</option>${Object.entries(FIELDS).map(([id, name]) =>
    `<option value="${id}"${id === game.quiz.field ? ' selected' : ''}>${name}</option>`).join('')}</select>
  <span class="clock">${sparks(game.sparks)}</span></div>`;

/** Shown while the questions of a field are being fetched. */
export const quizLoading = (game, goal) => `<main class="full night game quiz">${goal ? goalHead(goal) : fieldPicker(game)}
  <div class="play"><p role="status">دا نجهز السؤال...</p></div>${cravingFoot(['breathe', 'smoked'])}</main>`;

/** The asked English word in a sentence. The word is marked, and the sentence reads left to right. */
const exampleOf = ({ word, en, ar }) => `<p class="example" lang="en" dir="ltr">${en.replace(new RegExp(`\\b${word}\\b`, 'i'), '<mark>$&</mark>')}</p><p>${ar}</p>`;

/**
 * ask: { question, parts, term, picked, reward }. One try, then the right answer and why.
 * parts is the question cut around its hard words, and term is the one whose meaning is open.
 * goal is the accepted challenge these questions count for, if any.
 */
export function quizScreen({ question, parts, term, picked, reward }, game, goal) {
  const done = picked !== null;
  const right = done && question.options[picked] === question.answer;
  const word = ({ text, meaning }, i) => (meaning
    ? `<button class="term" data-act="quizTerm" data-value="${i}" aria-expanded="${i === term}">${text}</button>` : text);
  const option = (text, i) => {
    const state = !done ? '' : text === question.answer ? 'right' : i === picked ? 'wrong' : 'other';
    const mark = state === 'right' ? icon('check') : state === 'wrong' ? icon('close') : '';
    return `<li><button data-act="quizPick" data-value="${i}" class="${state}"${done ? ' disabled' : ''}><bdi>${text}</bdi>${mark}</button></li>`;
  };
  return `<main class="full night game quiz">
    ${goal ? goalHead(goal) : fieldPicker(game)}
    <div class="play"><p class="field-name">${FIELDS[question.field]}، ${points(question.points)}</p><h2>${parts.map(word).join('')}</h2>
      <ul>${question.options.map(option).join('')}</ul>
      <div class="meaning" role="status">${term === null ? '' : `<p><b>${parts[term].text}:</b> ${parts[term].meaning}</p>`}</div>
      <div class="why" role="status">${done ? `<b>${right ? `صح! ربحت ${points(question.points)} و${sparks(QUIZ_SPARKS)}.` : 'مو هاي، وماكو خسارة.'}${reward ? ` وشعلتك ربحت ${reward.name}!` : ''}</b>${question.example ? exampleOf(question.example) : `<p>${question.why}</p>`}` : ''}</div>
      <div class="tools">${done ? '' : '<button data-act="quizNext">غيّر السؤال</button>'}${leave(goal)}</div></div>
    ${cravingFoot(['breathe', 'smoked'], !done ? '' : reached(goal) ? recordButton : '<button class="btn gold" data-act="quizNext">سؤال ثاني</button>')}</main>`;
}

const WRONG = 'مو هاي. جرب غيرها، ماكو خسارة.';
const walked = (play) => play.path.length === play.puzzle.open.length;

/** Each move changes play and returns true when the puzzle is solved. */
export const MOVES = {
  gameTry(play, { value }) {
    if (Number(value) === play.puzzle.answer) return true;
    play.wrong.push(Number(value));
    play.note = WRONG;
    return false;
  },
  gameBlow(play, { value }) {
    const i = Number(value);
    play.clouds = blow(play.puzzle, play.clouds, i);
    // Pressing a square twice cancels out, so what is left to press flips each time.
    play.left = play.left.includes(i) ? play.left.filter((x) => x !== i) : [...play.left, i];
    play.tip = null;
    play.note = '';
    return play.clouds.length === 0;
  },
  gameStep(play, { value }) {
    const { path, puzzle } = play;
    const i = Number(value);
    play.note = '';
    if (path.includes(i)) play.path = path.slice(0, path.indexOf(i) + 1);
    else if (touching(puzzle.size, path.at(-1), i)) play.path = [...path, i];
    else play.note = 'الشعلة تمشي للمربع اللي بصفها بس.';
    const stuck = !puzzle.open.some((c) => !play.path.includes(c) && touching(puzzle.size, play.path.at(-1), c));
    if (stuck && !walked(play)) play.note = 'انسد الطريق. ارجع كم خطوة وجرب غير طريق.';
    return walked(play);
  },
  gameHide(play) {
    play.hidden = true;
    return false;
  },
  gameFind(play, { value }) {
    const i = Number(value);
    const right = play.puzzle.answer.includes(i);
    (right ? play.found : play.wrong).push(i);
    play.note = right ? '' : WRONG;
    return play.found.length === play.puzzle.answer.length;
  },
  gameHint(play) {
    const { kind, options, answer } = play.puzzle;
    play.hinted = true;
    if (options) {
      play.wrong = options.map((_, i) => i).filter((i) => i !== answer).slice(0, 2);
      play.note = 'شلنا جوابين غلط.';
    } else if (kind === 'sky') {
      [play.tip] = play.left;
      play.note = 'اضغط على المربع المؤشر.';
    } else if (kind === 'walk') {
      let good = 0;
      while (good < play.path.length && play.path[good] === answer[good]) good += 1;
      play.path = answer.slice(0, good + 1);
      play.note = good < 2 ? 'هاي الخطوة الأولى.' : 'هاي خطوة على الطريق الصحيح.';
      return walked(play);
    } else {
      play.found.push(answer.find((c) => !play.found.includes(c)));
      play.note = 'هذا واحد منها.';
      return play.found.length === answer.length;
    }
    return false;
  },
};
