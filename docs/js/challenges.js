// Small challenges: do one, and prove to yourself that you can. Most are done away from the app or
// with the phone, so the user says when they are done. The app checks the ones in APP by itself.
import { fingerprintText } from './puzzles.js';
import { FIELDS } from './quiz.js';

export const KINDS = {
  create: 'إبداع', mind: 'ذهن', learn: 'تعلم', move: 'حركة', tidy: 'ترتيب', people: 'ناس وخير', calm: 'هدوء',
  will: 'إرادة', plan: 'تخطيط', health: 'عناية بنفسك', digital: 'ترتيب رقمي', music: 'موسيقى', odd: 'فكرة غريبة',
};
export const PLACES = { app: 'بالتطبيق', phone: 'بالتلفون', self: 'بدون تلفون' };
const SHARE = { app: 0.2, phone: 0.3, self: 0.5 }; // how often each place comes when the user has no preference

/**
 * What the app checks. game: quiz | puzzle | drill. need: how many, and row: without a mistake between them.
 * A quiz has a field, and a drill has the options of newDrill in drills.js.
 */
const inField = Object.entries(FIELDS).filter(([id]) => id !== 'english')
  .map(([field, name]) => [`جاوب 3 أسئلة صح من مجال «${name}».`, 4, { game: 'quiz', field, need: 3 }]);
const APP = [
  ...inField,
  ['اعرف معنى 5 كلمات إنكليزية.', 4, { game: 'quiz', field: 'english', need: 5 }],
  ['اعرف معنى 3 كلمات إنكليزية ورا بعض بدون غلطة.', 4, { game: 'quiz', field: 'english', need: 3, row: true }],
  ['جاوب 7 أسئلة صح من مجالات مخلوطة.', 6, { game: 'quiz', field: 'all', need: 7 }],
  ['جاوب 3 أسئلة صح ورا بعض من مجالات مخلوطة.', 5, { game: 'quiz', field: 'all', need: 3, row: true }],
  ['حل لغز واحد بدون تلميح.', 3, { game: 'puzzle', need: 1, clean: true }],
  ['حل 3 ألغاز.', 6, { game: 'puzzle', need: 3 }],
  ['حل لغزين ورا بعض بدون ما تغيّر أي واحد.', 5, { game: 'puzzle', need: 2, row: true }],
  ['ذاكرة: احفظ ترتيب 4 مربعات تضوي، وعيده.', 2, { game: 'drill', drill: 'memory', length: 4 }],
  ['ذاكرة: احفظ ترتيب 6 مربعات تضوي، وعيده.', 3, { game: 'drill', drill: 'memory', length: 6 }],
  ['تركيز: المس الأرقام من 1 لـ16 بالترتيب.', 2, { game: 'drill', drill: 'focus', order: 'up' }],
  ['تركيز: المس الأرقام بالعكس، من 16 لـ1.', 2, { game: 'drill', drill: 'focus', order: 'down' }],
  ['تركيز: المس مضاعفات 3 بالترتيب، من 3 لـ48.', 3, { game: 'drill', drill: 'focus', order: 'threes' }],
  ['سرعة انتباه: المس الشعلة 8 مرات قبل ما تختفي.', 2, { game: 'drill', drill: 'attention', decoys: false }],
  ['سرعة انتباه: المس الشعلة 8 مرات، ولا تلمس القطرة.', 2, { game: 'drill', drill: 'attention', decoys: true }],
];

let list = null; // every challenge, once loaded
let byId = null;

/** Safe to call again. Fails when offline and not saved yet. */
export async function loadChallenges() {
  if (list) return;
  const { GROUPS } = await import('./challenges-list.js');
  const made = [
    ...APP.map(([text, minutes, check]) => ({ text, minutes, check, kind: check.game === 'quiz' ? 'learn' : 'mind', rare: false, place: 'app', group: 'app' })),
    ...GROUPS.flatMap(([kind, minutes, rare, place, sentence, things], group) =>
      things.split('؛').map((thing) => ({ text: sentence.replace('{}', thing), minutes, kind, rare, place, group }))),
  ].map((c) => ({ ...c, id: fingerprintText(c.text) }));
  byId = new Map(made.map((c) => [c.id, c]));
  list = made;
}
export const allChallenges = () => list;
export const challengeOf = (id) => byId.get(id);

/**
 * seen holds the ids already suggested, oldest first. Returns { challenge, seen }.
 * Nothing comes back before the rest of its place was suggested, and two in a row are of different kinds.
 */
export function pickChallenge(seen, place = 'all', rnd = Math.random) {
  let left = rnd();
  const where = place === 'all' ? Object.keys(SHARE).find((p) => (left -= SHARE[p]) < 0) ?? 'self' : place;
  const when = new Map(seen.map((id, i) => [id, i]));
  const here = list.filter((c) => c.place === where);
  const fresh = here.filter((c) => !when.has(c.id));
  const last = byId.get(seen.at(-1));
  // When all were suggested, choose among the ones suggested longest ago.
  const pool = fresh.length ? fresh : here.sort((a, b) => when.get(a.id) - when.get(b.id)).slice(0, Math.ceil(here.length / 3));
  const other = pool.filter((c) => c.kind !== last?.kind);
  const byGroup = {}; // Object.groupBy is too new for older phones
  for (const c of other.length ? other : pool) (byGroup[c.group] ??= []).push(c);
  const groups = Object.values(byGroup);
  // A long group comes more often than a short one, but not so often that it hides the short ones.
  const weights = groups.map((g) => Math.sqrt(g.length));
  let at = rnd() * weights.reduce((a, b) => a + b);
  const group = groups.find((_, i) => (at -= weights[i]) < 0) ?? groups[0];
  const challenge = group[Math.floor(rnd() * group.length)];
  return { challenge, seen: [...seen.filter((id) => id !== challenge.id), challenge.id] };
}

/** Counts one more answer or puzzle towards an accepted challenge. */
export function countToward(goal, good) {
  if (goal.got >= goal.need) return;
  if (good) goal.got += 1;
  else if (goal.row) goal.got = 0;
}

const PROOF = [
  'گلت أسويه وسويته. ترك الجكاير نفس الشي: خطوة تگررها وتسويها.',
  'الرغبة چانت موجودة، وانت اللي اخترت شنو تسوي.',
  'اللي يكمل تحدي بنص الرغبة، يكدر يكمل يوم بدون جكارة.',
  'هاي الدقايق مرت بدون جكارة، وانت اللي عدّيتها.',
  'الثقة بالنفس تنبني من وعود صغيرة، وهذا وعد وفيت بيه.',
  'إيدك وعقلك انشغلوا، والرغبة ما لگت مكان.',
  'كل تحدي تخلصه دليل جديد إنك تكدر.',
  'بديت وكمّلت. هاي بالضبط المهارة اللي يحتاجها الترك.',
];
export const proofFor = (done) => PROOF[(done - 1) % PROOF.length];
