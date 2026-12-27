// General knowledge. Most questions come from the fact tables in questions/, one file for each
// field, loaded when it is first needed. Maths questions are made here, so the answer is always right.
import { days } from './format.js';
import { fingerprintText, REMEMBERED, shuffle } from './puzzles.js';
import { buildQuestion, listQuestions } from './tables.js';
import { buildWord, listWords } from './words.js';

export const FIELDS = {
  history: 'التاريخ', math: 'الرياضيات', science: 'العلوم', politics: 'السياسة', wars: 'الحروب',
  sports: 'الرياضة', geography: 'الجغرافية', countries: 'دول العالم', medicine: 'الطب', chemistry: 'الكيمياء', english: 'الإنكليزي',
};
export const QUIZ_SPARKS = 2;
const POINTS = [10, 20, 30]; // for a level of 1, 2 or 3

/* ---- Loading ---- */

const banks = {}; // field -> { id: question to build }

/** Fills in the questions of a field. Safe to call again. Fails when offline and not saved yet. */
export async function loadField(field) {
  if (field === 'math' || banks[field]) return;
  const { ROWS = [], TABLES = [], WORDS, NOT_TOGETHER } = await import(`./questions/${field}.js`);
  const written = ROWS.map(([text, answer, wrong, why]) => ({ id: text, table: { id: 'written' }, ready: { text, answer, wrong, why, level: 2 } }));
  const list = [...written, ...TABLES.flatMap(listQuestions), ...(WORDS ? listWords(WORDS, NOT_TOGETHER) : [])];
  banks[field] = new Map(list.map((q) => [fingerprintText(q.id), q]));
}
export const bankSize = (field) => banks[field].size;
export const bankOf = (field) => [...banks[field].values()];
export const build = (q, rnd = Math.random) => q.ready ?? (q.word ? buildWord(q, rnd) : buildQuestion(q, rnd));

/* ---- Maths ---- */

const int = (rnd, from, to) => from + Math.floor(rnd() * (to - from + 1));
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const n = (x) => x.toLocaleString('en-US');
const PRIMES = [83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173];
const LOOK_PRIME = [[91, 7], [119, 7], [133, 7], [143, 11], [161, 7], [169, 13], [187, 11], [203, 7], [209, 11], [217, 7], [221, 13], [247, 13]];

/** Each returns [question, answer, wrong answers (may repeat), explanation]. */
export const MATHS = [
  function percent(rnd) {
    const price = 10000 * int(rnd, 1, 20);
    const p = pick(rnd, [10, 20, 30, 40, 50]);
    const end = price * (1 - (p / 100) ** 2);
    const up = price * (1 + p / 100);
    return [`سلعة سعرها ${n(price)} دينار، زاد ${p}% وبعدين نزل ${p}%. شكد صار سعرها؟`, n(Math.round(end)),
      [price, price * (1 - p / 100), price * (1 + (p / 100) ** 2), up].map((x) => n(Math.round(x))),
      `صعد لـ${n(Math.round(up))}، والنزول انحسب من السعر الأعلى.`];
  },
  function lastDigit(rnd) {
    const base = pick(rnd, [2, 3, 7, 8]);
    const power = int(rnd, 21, 99);
    const cycle = [1, 2, 3, 4].map((i) => base ** i % 10);
    return [`شنو آخر رقم بناتج ${base} أس ${power}؟`, String(cycle[(power - 1) % 4]), cycle.map(String),
      `آخر رقم يتكرر كل أربع مرات: ${cycle.join('، ')}.`];
  },
  function sumTo(rnd) {
    const k = int(rnd, 21, 99);
    return [`شكد مجموع كل الأعداد من 1 لحد ${k}؟`, n((k * (k + 1)) / 2), [(k * (k - 1)) / 2, k * k, ((k + 1) * (k + 2)) / 2].map(n),
      `اضرب ${k} بـ${k + 1} واقسم على 2.`];
  },
  function polygon(rnd) {
    const k = int(rnd, 7, 20);
    return [`شكد مجموع الزوايا الداخلية لشكل محدب عنده ${k} ${k <= 10 ? 'أضلاع' : 'ضلع'}؟`, `${n((k - 2) * 180)} درجة`, [k - 1, k, k - 3].map((x) => `${n(x * 180)} درجة`),
      `ينقسم الشكل لـ${k - 2} مثلث، وكل مثلث 180 درجة.`];
  },
  function twoNumbers(rnd) {
    const a = int(rnd, 11, 29);
    const b = int(rnd, 3, a - 2);
    return [`عددين مجموعهم ${a + b} والفرق بينهم ${a - b}. شنو حاصل ضربهم؟`, n(a * b), [(a + 1) * (b - 1), (a - 1) * (b + 1), a * b + 10, a * b - 6].map(n),
      `العددين هم ${a} و${b}.`];
  },
  function dice(rnd) {
    const ways = (s) => 6 - Math.abs(7 - s);
    const chance = (w) => `${w / gcd(w, 36)}/${36 / gcd(w, 36)}`;
    const s = int(rnd, 3, 11);
    return [`ترمي زارين سوية. شنو احتمال يطلع مجموعهم ${s}؟`, chance(ways(s)), shuffle([1, 2, 3, 4, 5, 6].filter((w) => w !== ways(s)), rnd).map(chance),
      `أكو ${ways(s)} من أصل 36 نتيجة مجموعها ${s}.`];
  },
  function workers(rnd) {
    const k = int(rnd, 2, 6);
    const [a, b] = pick(rnd, [[6, 4], [8, 6], [9, 6], [10, 4], [12, 8], [15, 6]]);
    const d = (b / gcd(a, b)) * k;
    const end = (a * d) / b;
    return [`${a} ${a <= 10 ? 'عمال' : 'عامل'} يخلصون شغل بـ${days(d)}. بنفس السرعة، بكم يوم يخلصه ${b} عمال؟`, days(end), [end + 2, end - 1, d, end + 5].map(days),
      `الشغل كله ${a * d} يوم عامل، نقسمه على ${b}.`];
  },
  function prime(rnd) {
    const p = pick(rnd, PRIMES);
    const others = shuffle(LOOK_PRIME, rnd).slice(0, 3);
    return ['أي عدد من هذولة أولي، يعني ما ينقسم إلا على نفسه وعلى 1؟', String(p), others.map(([x]) => String(x)),
      `الباقي ينقسم: ${others.map(([x, f]) => `${x} على ${f}`).join('، ')}.`];
  },
  function together(rnd) {
    const [a, b] = pick(rnd, [[12, 18], [14, 21], [16, 24], [18, 24], [15, 25], [20, 28], [24, 36], [18, 30], [21, 28], [16, 20], [24, 30], [27, 36]]);
    const start = (a * b) / gcd(a, b);
    return [`ضوه يومض كل ${a} ثانية، وضوه ثاني كل ${b} ثانية. إذا ومضوا سوية هسه، بعد كم ثانية يومضون سوية مرة ثانية؟`, String(start),
      [a * b, a + b, start * 2, start + a].map(String), `${start} أصغر عدد ينقسم على ${a} وعلى ${b}.`];
  },
  function sequence(rnd) {
    const start = int(rnd, 2, 12);
    const [times, plus] = [pick(rnd, [2, 3]), int(rnd, 1, 9)];
    const row = [start];
    while (row.length < 5) row.push(row.at(-1) * times + plus);
    const end = row.pop();
    return [`شنو العدد الجاي بالسلسلة: ${row.join('، ')}؟`, n(end), [end - plus, end + times, end + plus, end - 1].map(n),
      `كل عدد ينضرب بـ${times} وينضاف عليه ${plus}.`];
  },
  function clockAngle(rnd) {
    const [h, m] = [int(rnd, 1, 12), pick(rnd, [10, 20, 30, 40, 50])];
    const between = (hour) => { const d = Math.abs(((hour % 12) * 60 - 11 * m) / 2); return Math.min(d, 360 - d); };
    const right = between(h);
    const naive = Math.abs((h % 12) * 30 - m * 6);
    return [`شكد أصغر زاوية بين عقارب الساعة من تكون ${h}:${m}؟`, `${right} درجة`, [Math.min(naive, 360 - naive), right + 10, right - 10, right + 25, right - 25, right + 35, right - 35].filter((x) => x !== right && x > 0 && x <= 180).map((x) => `${x} درجة`),
      'عقرب الساعات يتحرك نص درجة بالدقيقة، وعقرب الدقايق 6 درجات.'];
  },
  function handshakes(rnd) {
    const k = int(rnd, 6, 30);
    return [`${k} ${k <= 10 ? 'أشخاص' : 'شخص'} كلهم يصافحون بعض مرة وحدة. كم مصافحة تصير؟`, n((k * (k - 1)) / 2), [k * (k - 1), (k * (k + 1)) / 2, k * k, ((k - 1) * (k - 2)) / 2].map(n),
      `كل واحد يصافح ${k - 1}، ونقسم على 2 لأن المصافحة بين اثنين.`];
  },
  function divisors(rnd) {
    const k = pick(rnd, [24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 54, 56, 60, 63, 64, 66, 70, 72, 75, 80, 81, 84, 88, 90, 96, 98, 99, 100, 108, 120, 144]);
    const count = Array.from({ length: k }, (_, i) => i + 1).filter((d) => k % d === 0).length;
    return [`كم عدد صحيح موجب ينقسم عليه ${k} بدون باقي؟`, String(count), [count - 1, count + 1, count - 2, count + 2].map(String),
      `عدد قواسم ${k} هو ${count}، ويا 1 والعدد نفسه.`];
  },
  function average(rnd) {
    const [k, mean, next] = [int(rnd, 4, 9), int(rnd, 12, 60), int(rnd, 2, 9)];
    const added = mean + next * (k + 1);
    return [`معدل ${k} أعداد هو ${mean}. انضاف عدد جديد وصار المعدل ${mean + next}. شنو العدد الجديد؟`, n(added), [mean + next, mean + next * k, added + mean, added - 1].map(n),
      `المجموع صار ${(mean + next) * (k + 1)} بعد ما چان ${mean * k}.`];
  },
  function speed(rnd) {
    const [a, b] = pick(rnd, [[60, 40], [90, 45], [120, 60], [100, 25], [60, 30], [80, 20], [90, 60], [120, 40], [120, 80], [150, 100], [60, 20], [140, 35]]);
    const mean = (2 * a * b) / (a + b);
    return [`سيارة راحت بسرعة ${a} كم بالساعة ورجعت بنفس الطريق بسرعة ${b}. شكد معدل سرعتها للرحلة كلها؟`, `${n(mean)} كم/ساعة`, [(a + b) / 2, a - b, mean + 4, mean - 6].map((x) => `${n(x)} كم/ساعة`),
      'المعدل مو نص المجموع، لأن الرجعة أخذت وقت أطول.'];
  },
  function binary(rnd) {
    const k = int(rnd, 17, 127);
    const show = (x) => x.toString(2);
    return [`شلون ينكتب العدد ${k} بالنظام الثنائي؟`, show(k), [k + 1, k - 1, k + 2, k ^ 4].map(show),
      `بالنظام الثنائي كل خانة ضعف اللي بعدها، ومجموع الخانات اللي بيها 1 هو ${k}.`];
  },
  function equation(rnd) {
    const [x, a, c] = [int(rnd, 3, 25), int(rnd, 3, 9), int(rnd, 1, 2)];
    const b = int(rnd, 5, 40);
    return [`إذا ${a}س + ${b} = ${c === 1 ? '' : c}س + ${(a - c) * x + b}، شكد قيمة س؟`, String(x), [x + 1, x - 1, x + a, x * 2].map(String),
      `ننقل السينات لجهة وحدة: ${a - c}س = ${(a - c) * x}.`];
  },
  function rightTriangle(rnd) {
    const [a, b, c] = pick(rnd, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]]);
    const k = int(rnd, 1, 6);
    return [`مثلث قائم ضلعيه القصار ${a * k} و${b * k} سم. شكد طول الوتر؟`, `${c * k} سم`, [(a + b) * k, c * k + 1, c * k - 1, c * k + 3].map((x) => `${x} سم`),
      `مربع الوتر يساوي مجموع مربعي الضلعين، حسب نظرية فيثاغورس.`];
  },
  function doubling(rnd) {
    const [start, hours, every] = [int(rnd, 2, 9) * 10, int(rnd, 3, 7), pick(rnd, [20, 30])];
    const end = start * 2 ** ((hours * 60) / every);
    return [`بكتريا عددها ${start} وتتضاعف كل ${every} دقيقة. شكد يصير عددها بعد ${hours} ساعات؟`, n(end), [end / 2, end * 2, end / 4, start * hours * 2].map(n),
      `تتضاعف ${(hours * 60) / every} مرة.`];
  },
];

/* ---- Picking the next question ---- */

function mathQuestion(game, rnd) {
  for (let tries = 0; ; tries++) {
    const [text, answer, wrong, why] = pick(rnd, MATHS)(rnd);
    const mark = fingerprintText(text + answer);
    if (tries < 60 && game.seen.includes(mark)) continue;
    game.seen = [...game.seen, mark].slice(-REMEMBERED);
    return { text, answer, wrong: [...new Set(wrong)].filter((w) => w !== answer).slice(0, 3), why, level: 2 };
  }
}

/** Which field comes next. Load it before asking for a question. */
export const nextField = (game, rnd = Math.random) => (game.quiz.field === 'all' ? pick(rnd, Object.keys(FIELDS)) : game.quiz.field);

/** A question of the field that was not asked before. When all were asked, the field starts over. */
function bankQuestion(quiz, field, rnd) {
  const bank = banks[field];
  let seen = new Set((quiz.seen[field] ?? []).filter((mark) => bank.has(mark)));
  if (seen.size === bank.size) seen = new Set();
  const tables = {};
  for (const [mark, q] of bank) if (!seen.has(mark)) (tables[q.table.id] ??= []).push(mark);
  // Large tables come more often, but not so often that they push the small ones out.
  const weights = Object.values(tables).map((list) => Math.sqrt(list.length));
  let left = rnd() * weights.reduce((a, b) => a + b);
  const group = Object.values(tables).find((_, i) => (left -= weights[i]) < 0) ?? Object.values(tables)[0];
  const mark = pick(rnd, group);
  quiz.seen[field] = [...seen, mark];
  return build(bank.get(mark), rnd);
}

export function nextQuestion(game, field, rnd = Math.random) {
  const { wrong, ...question } = field === 'math' ? mathQuestion(game, rnd) : bankQuestion(game.quiz, field, rnd);
  return { ...question, field, points: POINTS[question.level - 1], options: shuffle([question.answer, ...wrong], rnd) };
}

/* ---- Points and the knowledge level ---- */

export const newScore = () => ({ asked: 0, right: 0, won: 0, of: 0 });

/** A wrong answer takes nothing away: the user may be in the middle of a craving. */
export function countAnswer(game, { field, points }, right, day) {
  const { quiz } = game;
  const score = (quiz.score[field] ??= newScore());
  quiz.total[day] = (quiz.total[day] ?? 0) + 1;
  score.asked += 1;
  score.of += points;
  if (!right) return;
  quiz.right[day] = (quiz.right[day] ?? 0) + 1;
  score.right += 1;
  score.won += points;
  game.sparks += QUIZ_SPARKS;
}

export const IQ_NAMES = ['مستكشف', 'متابع', 'مطّلع', 'مثقف', 'موسوعة'];
export const ENOUGH_ANSWERS = { all: 20, field: 10 };

/** Pure guessing gets one in four right, so that share counts as zero. Harder questions weigh more. */
const knowledge = ({ won, of }) => (of ? Math.max(0, (won / of - 0.25) / 0.75) : 0);

/** This measures general knowledge. It is not an IQ test, so no number on an IQ scale is ever shown. */
export function knowledgeLevel(scores) {
  const total = newScore();
  for (const s of Object.values(scores)) for (const key of Object.keys(total)) total[key] += s[key];
  const share = knowledge(total);
  const fields = Object.entries(scores).filter(([, s]) => s.asked >= ENOUGH_ANSWERS.field)
    .map(([id, s]) => ({ id, share: knowledge(s), asked: s.asked, right: s.right }))
    .sort((a, b) => b.share - a.share);
  return {
    points: total.won, asked: total.asked, left: Math.max(0, ENOUGH_ANSWERS.all - total.asked), share, fields,
    level: Math.min(IQ_NAMES.length - 1, Math.floor(share * IQ_NAMES.length)),
  };
}
