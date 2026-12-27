import { cigs, dayLabel, days, daysWord, esc, goalName, minutes, money, num, sparks } from './format.js';
import { AWAY_IDEAS, AWAY_MESSAGE, familyIdea, MEDICINES, MEET_IDEAS, SLIP_REASONS, sloganFor } from './content.js';
import { badge, flame, icon } from './art.js';
import { proofFor } from './challenges.js';
import { HOBBIES } from './hobbies.js';
import { priceOn } from './logic.js';
import { earnedRewards, nextReward } from './puzzles.js';

const TABS = [['home', 'الرئيسية', 'home'], ['savings', 'التوفير', 'wallet'], ['analysis', 'التحليل', 'chart'], ['goals', 'الأهداف', 'target']];

export const dock = (page) => `<div class="dock">
  ${page === 'home' ? `<a class="urge" href="#craving">${icon('wind')}أحتاج سيجارة الآن</a>` : ''}
  <nav aria-label="الأقسام">${TABS.map(([id, label, name]) =>
    `<a href="#${id}"${id === page ? ' aria-current="page"' : ''}><span>${icon(name)}</span>${label}</a>`).join('')}</nav></div>`;

export const chip = (act, label, on, data = '') => `<button class="chip" data-act="${act}" ${data} aria-pressed="${on}">${label}</button>`;
const dayCost = (s) => (s.plan.cigsPerDay * priceOn(s.plan, s.today)) / s.plan.packSize;
const kindOf = (s) => (s.phase === 'reducing' ? 'ضمن حدك' : 'بدون تدخين');

/** One circle a day for the goals of the first week, a bar for longer ones. */
function goalPath(current, goal) {
  if (goal > 7) {
    return `<div class="track" role="img" aria-label="${current} من ${goal} يوم"><i style="width:${(current / goal) * 100}%"></i></div>`;
  }
  const dots = Array.from({ length: goal }, (_, i) => {
    const mark = i < current ? icon('check') : i === goal - 1 ? icon('target') : i + 1;
    return `<li class="${i < current ? 'on' : ''}">${mark}</li>`;
  }).join('');
  return `<ul class="path${goal < 7 ? ' short' : ''}" role="img" aria-label="${current} من ${goal}">${dots}</ul>`;
}

const bubble = ({ tip }) => (tip ? `<p class="bubble">${tip}</p>` : '');

function hero(s) {
  if (s.phase === 'countdown') {
    return `<header class="hero">${flame('calm', 164, 0.75, s.game.worn)}<div><h1 class="huge">${s.daysToQuit === 1 ? 'باجر' : days(s.daysToQuit)}</h1>
      <p class="soft">${s.daysToQuit === 1 ? 'يومك الأول' : 'وتبدي'}</p></div></header>${bubble(s)}`;
  }
  const n = s.counted.current;
  const mood = n === 0 ? 'low' : s.todayStatus === 'slip' ? 'protected' : 'calm';
  return `<header class="hero">${flame(mood, 164, Math.min(1, 0.75 + n / 28), s.game.worn)}
    <div><h1 class="huge${n === 1 ? ' words' : ''}">${n === 0 ? '0' : days(n)}</h1><p class="soft">${n === 0 ? `${daysWord(3)} ` : ''}${kindOf(s)}</p></div></header>${bubble(s)}
    ${s.goals.next ? `<div class="stack" style="gap:10px">${goalPath(n, s.goals.next)}
      <p class="centered strong">${s.goals.next === 1 ? 'هدفك الأول يوم واحد بس' : `باقي ${days(s.goals.remaining)} لهدف ${goalName(s.goals.next)}`}</p></div>`
      : '<p class="centered strong">وصلت كل الأهداف</p>'}`;
}

function askPastDay(s) {
  const day = s.pending[0];
  const clean = s.limitOn(day) === 0;
  return `<section class="card"><h2>شلون كان ${dayLabel(day)}؟</h2>
    <div class="chips">${clean ? chip('clean', 'ما دخنت', false, `data-day="${day}"`) : ''}
    ${chip('count', clean ? 'دخنت' : 'سجل كم جكارة', false, `data-day="${day}"`)}</div>
    ${clean && s.pending.length > 1 ? `<button class="btn plain" data-act="allClean">ما دخنت بكل الأيام اللي فاتت (${num(s.pending.length)})</button>` : ''}</section>`;
}

function askToday(s) {
  const { cigs: n, done } = s.todayLog;
  if (s.phase === 'countdown') {
    return '<button class="btn plain" data-act="quitToday">أريد أبدي من اليوم</button>';
  }
  const after = done && s.savings.average > 0 ? projectionText(s) : '';
  if (s.phase === 'reducing') {
    return `<section class="stack"><div class="target"><p>هدف اليوم <b class="figure">${cigs(s.limit)}</b></p><p>دخنت <b class="figure">${num(n)}</b></p></div>
      <div class="rail big${n > s.limit ? ' over' : ''}" role="img" aria-label="دخنت ${num(n)} من ${num(s.limit)}"><i style="width:${Math.min(1, n / s.limit) * 100}%"></i></div>
      <div class="chips">${chip('addOne', 'دخنت وحدة', false)}${done ? '' : chip('finish', 'اختم اليوم', false)}${done || n > 0 ? chip('count', 'عدّل العدد', false, `data-day="${s.today}"`) : ''}</div>
      <p class="soft">${done ? after : 'اضغط «دخنت وحدة» ويا كل جكارة، أو اكتب العدد من تختم يومك.'}</p></section>`;
  }
  return `<section class="stack"><p class="strong">شلون يومك لهسه؟</p>
    <div class="chips">${chip('clean', 'ما دخنت', done && n === 0, `data-day="${s.today}"`)}
    ${chip('count', done && n > 0 ? `دخنت ${num(n)}` : 'دخنت', done && n > 0, `data-day="${s.today}"`)}</div>
    ${after && `<p class="soft">${after}</p>`}</section>`;
}

const projectionText = (s) =>
  `إذا استمريت هيچ، راح توفر ${money(s.savings.month)} بشهر، و${num(s.savings.halfYear)} بستة أشهر، و${num(s.savings.year)} بسنة.`;

const bullets = (list) => `<ul class="bullets">${list.map((text) => `<li>${text}</li>`).join('')}</ul>`;

/** Around the quit day: a week away from smoky company, but not away from friends. */
function awayCard(s) {
  if (!s.awayWeek && !s.quitIsTomorrow) return '';
  const day = s.dayNumber;
  const top = s.awayWeek
    ? `<h2>أسبوع بعيد عن الدخان</h2><p>اليوم ${day} من 7. ابتعد عن قعدات المدخنين، مو عن أصدقائك.</p>
      <ul class="path" role="img" aria-label="اليوم ${day} من 7">${Array.from({ length: 7 }, (_, i) => `<li class="${i < day ? 'on' : ''}">${i + 1 < day ? icon('check') : i + 1}</li>`).join('')}</ul>`
    : '<h2>باجر يبدي أسبوع بعيد عن الدخان</h2><p>أول 7 أيام لا تكعد ويا أحد يدخن. كول لأصدقائك من اليوم، حتى يعرفون وما يعرضون عليك.</p>';
  return `<section class="card away">${top}
    <details><summary>رسالة جاهزة لأصدقائك</summary><p data-message>${AWAY_MESSAGE}</p><button class="chip" data-act="copyMessage">انسخ الرسالة</button></details>
    <details><summary>شلون تبقى وياهم بدون دخان</summary>${bullets(AWAY_IDEAS)}</details>
    <details><summary>إذا لازم تلتقي بيهم</summary>${bullets(MEET_IDEAS)}<p class="soft">إذا التقيت بيهم، شعلتك ما تتأثر.</p></details></section>`;
}

export const homeScreen = (s) => `<a class="icon-btn settings-link" href="#more" aria-label="الإعدادات">${icon('gear')}</a>${hero(s)}
  ${s.phase === 'countdown'
    ? `<section class="saved"><div><p class="small">من تبدي، توفر كل يوم</p><p class="figure">${money(dayCost(s))}</p></div></section>`
    : `<section class="saved"><div><p class="small">وفّرت اليوم</p><p class="figure">${money(s.savings.today)}</p></div>
      <div><p class="small">المجموع</p><p class="figure">${money(s.savings.total)}</p></div></section>`}
  ${s.pending.length ? askPastDay(s) : askToday(s)}
  ${awayCard(s)}`;

function ideaCard(s) {
  const { idea } = s.plan;
  const { total, month } = s.savings;
  let body;
  if (idea.type === 'item') {
    const share = Math.min(1, total / idea.price);
    body = `<div>${icon('heart')}<p>${esc(idea.name)}: ${share >= 1 ? 'المبلغ كامل، تكدر تشتريه.' : `باقي ${money(idea.price - total)} من ${money(idea.price)}`}</p></div>
      <div class="track cash" role="img" aria-label="${Math.floor(share * 100)}%"><i style="width:${share * 100}%"></i></div>`;
  } else {
    const what = idea.type === 'donate' ? 'تكدر تتبرع لمرضى السرطان.' : `تكدر تسوي ${familyIdea(month)}.`;
    body = `<div>${icon('heart')}<p>${month > 0 ? `بتوفير شهر، ${money(month)}، ${what}` : 'سجل أول يوم، ونقترحلك شنو تسوي بالمبلغ.'}</p></div>`;
  }
  const kind = (type, label) => chip('idea', label, idea.type === type, `data-type="${type}"`);
  return `<section class="idea" aria-label="فكرة للمبلغ">${body}<div class="chips">${kind('donate', 'تبرع')}${kind('item', 'سلعة')}${kind('family', 'ويا العائلة')}</div></section>`;
}

export function savingsScreen(s) {
  const { month, halfYear, year } = s.savings;
  const row = (label, amount) => `<li><div><span class="strong">${label}</span><span class="figure money">${money(amount)}</span></div><i style="width:${(amount / year) * 100}%"></i></li>`;
  return `<header><p class="soft">مجموع اللي وفّرته</p><h1 class="huge money">${money(s.savings.total)}</h1>
    <p class="soft">منها ${money(s.savings.today)} اليوم</p></header>
  <section class="stack"><h2>إذا استمريت هيچ</h2>
    ${year > 0 ? `<ul class="forecast">${row('بشهر', month)}${row('بـ6 أشهر', halfYear)}${row('بسنة', year)}</ul>
      <p class="soft small">محسوبة على معدل آخر 7 أيام سجلتها.</p>`
      : '<p class="soft">من تسجل يوم تدخن بيه أقل من المعتاد، تطلع التوقعات هنا.</p>'}</section>
  ${ideaCard(s)}`;
}

const badgeList = (list, note = '') => `<ul class="badges">${list.map(({ goal, saved }) =>
  `<li>${badge(goal, 60)}<b class="figure">${goalName(goal)}${note}</b>${saved > 0 ? `<span class="money">وفّرت ${money(saved)}</span>` : ''}</li>`).join('')}</ul>`;

function rewardsPanel({ sparks: total, worn }) {
  const earned = earnedRewards(total);
  const next = nextReward(total);
  return `<section class="stack"><h2>مكافآت اللعب</h2>
    <p class="soft">عندك ${sparks(total)}.${next ? ` باقي ${sparks(next.at - total)} على ${next.name}.` : ''}</p>
    ${earned.length ? `<p>اختار شنو تلبس شعلتك:</p><div class="chips">${earned.map((r) => chip('wear', r.name, worn.includes(r.id), `data-id="${r.id}"`)).join('')}</div>` : ''}</section>`;
}

export function goalsScreen(s) {
  const { next, remaining } = s.goals;
  return `<h1>${next ? 'هدفك الجاي' : 'وصلت كل الأهداف'}</h1>
  ${next ? `<section class="card"><div class="goal-top">${badge(next, 88, 'var(--flame-soft)')}<div><h1>${goalName(next)}</h1><p class="soft">باقي ${days(remaining)} ${kindOf(s)}</p></div></div>
    ${goalPath(s.counted.current, next)}
    ${s.savings.average > 0 ? `<p class="money strong">من توصل، تكون موفّر ${money(s.savings.total + remaining * s.savings.average)}.</p>` : ''}</section>` : ''}
  <section class="stack"><h2>أوسمتك</h2>
    ${s.badges.length ? badgeList(s.badges) : `<p class="soft">أول وسام بعد يوم واحد ${kindOf(s)}.</p>`}
    ${s.reducingBadges.length ? badgeList(s.reducingBadges, ' ضمن الحد') : ''}</section>
  ${s.game.sparks > 0 ? rewardsPanel(s.game) : ''}
  <div class="facts"><span>أطول شعلة: ${days(s.flame.longest)}</span><span>أيامك الناجحة: ${num(s.flame.successDays)}</span><span>رغبات عدّيتها: ${num(s.cravingsPassed)}</span></div>`;
}

export const moreScreen = (s) => `<h1>خطتك</h1>
  <dl class="card rows" style="gap:0">
    <div><dt>طريقة الترك</dt><dd>${s.plan.path === 'gradual' ? 'بالتدريج' : 'مرة وحدة'}</dd></div>
    ${s.phase === 'reducing' ? `<div><dt>هدف اليوم</dt><dd>${cigs(s.limit)}</dd></div>
    ${s.nextLimit ? `<div><dt>هدفك من ${dayLabel(s.nextLimit.day)}</dt><dd>${cigs(s.nextLimit.cigs)}</dd></div>` : ''}` : ''}
    <div><dt>يوم الترك</dt><dd>${dayLabel(s.plan.quitDate)}</dd></div>
    <div><dt>تدخينك المعتاد</dt><dd>${cigs(s.plan.cigsPerDay)} باليوم</dd></div>
    <div><dt>سعر الباكيت</dt><dd>${money(priceOn(s.plan, s.today))}</dd></div></dl>
  <div class="stack"><button class="btn" data-act="editPrice">غيّر سعر الباكيت</button>
    ${s.phase === 'reducing' ? '<button class="btn white" data-act="quitToday">أريد أترك هسه</button>' : ''}
    <a class="btn white" href="#medicine">دليل العلاج المساعد</a></div>
  <section class="stack"><h2>بياناتك</h2>
    <p class="soft">محفوظة على هذا الجهاز بس. نزّل نسخة حتى ما تضيع إذا انمسحت بيانات المتصفح.</p>
    <div class="chips"><button class="chip" data-act="export">نزّل نسخة</button><button class="chip" data-act="import">رجّع نسخة</button><button class="chip" data-act="reset">امسح كل شي</button></div></section>`;

export const medicineScreen = () => `<h1>دليل العلاج المساعد</h1>
  <p>العلاج يخفف الرغبة ويزيد فرصة الترك. الطبيب أو الصيدلي يحدد النوع والجرعة اللي تناسبك.</p>
  ${MEDICINES.map(([name, text]) => `<section><h2>${name}</h2><p>${text}</p></section>`).join('')}
  <section class="card"><h2>راجع الطبيب أولاً</h2><p>إذا حامل، أو عندك مرض مزمن أو نفسي، أو تاخذ أدوية ثانية.</p></section>
  <a class="small" href="https://www.cochrane.org/evidence/CD015226_how-effective-are-medications-and-e-cigarettes-quitting-smoking-and-what-works-best" target="_blank" rel="noopener">المصدر: مراجعة كوكرين للأدوية</a>
  <a class="btn white" href="#more">رجوع لخطتك</a>`;

const CRAVING_BUTTONS = {
  breathe: ['urgeBreathe', 'أرجع للتنفس', 'wind'],
  walk: ['urgeWalk', 'أتمشى شوية', 'walk'],
  play: ['urgePlay', 'العب لعبة', 'play'],
  hobby: ['urgeHobby', 'مارس هواية', 'hobby'],
  smoked: ['urgeSmoked', 'دخنت', 'cigarette'],
};
/** The bottom of every craving screen: one main button, then equal ones two in a row. */
export const cravingFoot = (names, first = '') => `<div class="foot">${first}
  <button class="btn white" data-act="urgePassed">مرّت الرغبة</button>
  <div class="tiles">${names.map((name) => {
    const [act, label, picture] = CRAVING_BUTTONS[name];
    return `<button class="btn tile" data-act="${act}">${icon(picture)}<span>${label}</span></button>`;
  }).join('')}</div></div>`;
export const closeButton = `<a class="icon-btn" href="#home" aria-label="إغلاق">${icon('close')}</a>`;

export const cravingScreen = (walking, worn) => `<main class="full night">
  <div class="head">${closeButton}<span class="clock" data-clock></span></div>
  <div class="rings ${walking ? 'still' : 'breathing'}">${flame(walking ? 'calm' : 'breathing', 150, 1, worn)}</div>
  <div class="say"><h1 data-lead></h1><p data-say aria-live="polite"></p></div>
  ${cravingFoot([walking ? 'breathe' : 'walk', 'play', 'hobby', 'smoked'])}</main>`;

export const playMenu = ({ sparks: total, worn }) => `<main class="full night">
  <div class="head">${closeButton}<span class="clock">${sparks(total)}</span></div>
  <div class="middle">${flame('happy', 120, 1, worn)}<h1>شنو تحب تلعب؟</h1>
    <div class="choices">
      <button data-act="urgePuzzle">${icon('puzzle')}<span><b>ألغاز</b><small>أشكال وتفكير، وكل مرة لغز جديد</small></span></button>
      <button data-act="urgeQuiz">${icon('quiz')}<span><b>معلومات عامة</b><small>آلاف الأسئلة بـ11 مجال</small></span></button></div></div>
  ${cravingFoot(['breathe', 'smoked'])}</main>`;

export const hobbyTabs = (open) => `<div class="switch" role="group" aria-label="هواية أو تحدي">
  <button data-act="urgeHobby" aria-pressed="${open === 'hobby'}">هواية</button><button data-act="urgeChallenge" aria-pressed="${open === 'challenge'}">تحدي</button></div>`;

export function hobbyScreen(ids, chosen) {
  const option = (id) => {
    const { name, step, minutes: time, level } = HOBBIES[id];
    return `<li><button data-act="hobbyPick" data-value="${id}" aria-pressed="${id === chosen}">
      <span><b>${name}</b><small>${minutes(time)}${level === 2 ? '، أصعب شوية' : ''}</small></span>${id === chosen ? `<span class="step">${step}</span>` : ''}</button></li>`;
  };
  return `<main class="full night"><div class="head">${closeButton}${hobbyTabs('hobby')}<span></span></div>
  <div class="middle"><h1>اختار وحدة وابدي بيها هسه</h1>
    <ul class="hobbies">${ids.map(option).join('')}</ul>
    <div class="tiles"><button class="btn gold" data-act="hobbyTry">سأجربها</button>
      <button class="btn tile" data-act="hobbyNext">غيرهن</button></div></div>
  ${cravingFoot(['breathe', 'smoked'])}</main>`;
}

/** Says so when the home total does not move, so the amount is never a false promise. */
function passedSavings(s, gained) {
  const note = gained > 0 ? '' : s.phase === 'countdown' ? 'المجموع يبدي ينحسب من يومك الأول.'
    : `محسوبة ضمن توفير اليوم، ${money(s.savings.today)}.`;
  return `<p class="pill"><span>وفّرت</span><span class="figure">${money(priceOn(s.plan, s.today) / s.plan.packSize)}</span></p>
    ${note && `<p class="soft">${note}</p>`}`;
}

const heldNote = (s, held) => (held ? `<p class="strong">ما ننزل هدفك باجر، يبقى ${cigs(s.limitOn(s.tomorrow))}. ويوم الترك صار ${dayLabel(s.plan.quitDate)}.</p>` : '');

/** Full-screen moments that answer something the user just did. */
export const MOMENTS = {
  passed: (s, { gained, hobby, challenges }) => {
    const [title, text, last] = challenges ? ['كدرت!', proofFor(challenges), `هذا التحدي رقم ${num(challenges)} اللي تخلصه.`]
      : [...(hobby === undefined ? ['عدّيتها!', 'هاي جكارة ما دخنتها.'] : [`يلا ${HOBBIES[hobby].name}!`, HOBBIES[hobby].step]), sloganFor(s.cravingsPassed)];
    return `<main class="full"><div class="middle">${flame('happy', 200, 1, s.game.worn)}<h1>${title}</h1><p class="soft">${text}</p>
    ${passedSavings(s, gained)}
    <p class="strong" style="margin-top:12px">${last}</p></div>
    <div class="foot"><button class="btn" data-act="closeMoment">رجوع للرئيسية</button><button class="btn plain" data-act="urgeAgain">بعدها موجودة، نعيد</button></div></main>`;
  },

  protected: (s, { day, held, reason }) => `<main class="full"><div class="middle" style="margin-block:0 28px">${flame('protected', 180)}
    <h1>شعلتك محمية على ${days(s.flame.current)}</h1>
    <p class="soft">زلة وحدة ما تمحي تعبك.${s.savedOn(day) > 0 ? `<br>${day === s.today ? 'اليوم' : 'ذاك اليوم'} وفّرت ${money(s.savedOn(day))}.` : ''}</p>${heldNote(s, held)}</div>
    <section class="stack"><h2>شنو صار وقتها؟</h2><div class="chips">${SLIP_REASONS.map((r) => chip('slipReason', r, r === reason, `data-reason="${r}"`)).join('')}</div></section>
    <div class="foot"><button class="btn" data-act="closeMoment">نكمل من اليوم</button></div></main>`,

  out: (s, { held }) => `<main class="full"><div class="middle">${flame('low', 200)}<h1>زلة وحدة ما تمحي تعبك</h1>
    <p class="soft">${s.flame.successDays > 0 ? `مجموع أيامك الناجحة ${days(s.flame.successDays)}، نكمل من اليوم؟` : 'زر المساعدة موجود من تجيك الرغبة. نكمل من اليوم؟'}</p>${heldNote(s, held)}
    <div class="kept"><div><p class="small soft">أطول شعلة</p><p class="figure">${days(s.flame.longest)}</p></div>
      <div><p class="small soft">أيامك الناجحة</p><p class="figure">${days(s.flame.successDays)}</p></div>
      <div><p class="small soft">وفّرت</p><p class="figure money">${money(s.savings.total)}</p></div></div></div>
    <div class="foot"><button class="btn" data-act="closeMoment">نكمل من اليوم</button></div></main>`,

  goal: (s, { goal }) => `<main class="full goal-moment"><div class="middle">${badge(goal, 240)}<h1 style="margin-top:20px">${goalName(goal)}!</h1>
    <p class="strong">${days(goal)} ${kindOf(s)}${s.savings.total > 0 ? `، ووفّرت ${money(s.savings.total)}` : ''}.</p></div>
    <div class="foot">${s.goals.next ? `<p class="centered strong">هدفك الجاي: ${goalName(s.goals.next)}</p>` : ''}<button class="btn dark" data-act="closeMoment">كمّل</button></div></main>`,
};
