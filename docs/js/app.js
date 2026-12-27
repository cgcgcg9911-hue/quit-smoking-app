import { addDays, toDay } from './dates.js';
import { dailyLimit, dayStatus, holdSteps, priceOn, savedOn, setPrice, summary, withPassed } from './logic.js';
import { clear, isValidState, load, save, upgrade } from './store.js';
import { dayLabel, esc, parseNumber } from './format.js';
import { AWAY_MESSAGE, URGE_STEPS, WALK_STEPS } from './content.js';
import { counter, handleCounter, startOnboarding } from './onboarding.js';
import { gameScreen, MOVES, newPlay, quizLoading, quizScreen } from './game.js';
import { countSkipped, countSolved, earnedRewards, nextPuzzle } from './puzzles.js';
import { countAnswer, loadField, nextField, nextQuestion } from './quiz.js';
import { challengeOf, countToward, loadChallenges, pickChallenge } from './challenges.js';
import { challengeScreen, drillScreen } from './challenge-screen.js';
import { newDrill, start, tap, tick } from './drills.js';
import { explain } from './glossary.js';
import { pickHobbies } from './hobbies.js';
import { pickTip } from './tips.js';
import { analyse } from './analysis.js';
import { analysisScreen } from './analysis-screen.js';
import * as screens from './screens.js';

const root = document.getElementById('app');
const dialog = document.getElementById('dialog');
const toastBox = document.getElementById('toast');
const PAGES = {
  home: screens.homeScreen, savings: screens.savingsScreen, goals: screens.goalsScreen,
  analysis: analysisScreen, more: screens.moreScreen, medicine: screens.medicineScreen,
};
const BREATHE_SECONDS = 60;
const WALK_SECONDS = 300;
const NEW_VISIT = 5 * 60 * 1000; // coming back after this long counts as opening the app again

let state = load();
let shownDay = toDay();
let moment = null; // { type, ... }: a full screen shown on top of the current page
let craving = 'breathe'; // breathe | walk | play (the menu) | game | quiz | hobby | challenge | drill
let helper = 'breathe'; // the last thing really used against this craving, for the analysis
let ask = null; // the question on screen
let asking = null; // the question being fetched
let hobbies = []; // the three hobbies on screen
let hobby = null; // the chosen one of them
let dare = null; // { challenge, accepted }: the challenge on screen
let goal = null; // { got, need, ... }: what the accepted challenge counts inside the app
let drill = null; // the memory, focus or attention exercise on screen
let drillTimer;
let range = 'week'; // the period on the analysis page
let play = null; // the puzzle on screen
let tip = ''; // what the flame says since the app was opened
let leftAt = Date.now(); // when the app was last put away
let cravingTimer;
let toastTimer;

const route = () => location.hash.slice(1) || 'home';
const goHome = () => history.replaceState(null, '', '#home');

function view() {
  const today = toDay();
  const logs = withPassed(state.logs, state.cravings);
  const s = summary(state.plan, logs, today);
  const limitOn = (day) => dailyLimit(state.plan, day);
  return {
    ...s, tip, limitOn,
    tomorrow: addDays(today, 1),
    /** The first coming day with a lower limit, before the quit day. */
    get nextLimit() {
      for (let day = addDays(today, 1); day < state.plan.quitDate; day = addDays(day, 1)) {
        if (limitOn(day) < s.limit) return { day, cigs: limitOn(day) };
      }
      return null;
    },
    counted: s.clean ?? s.flame,
    plan: state.plan, game: state.game, today, hour: new Date().getHours(),
    savedOn: (day) => savedOn(state.plan, logs, day),
    get analysis() { return analyse({ ...state, logs }, today, range); },
    cravingsPassed: state.cravings.filter((c) => c.result === 'passed').length,
  };
}

function toast(text) {
  toastBox.textContent = text;
  toastBox.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBox.classList.remove('show'), 4500);
}

function persist() {
  if (!save(state)) toast('المتصفح ما قبل يحفظ. اطلع من التصفح الخاص وجرب مرة ثانية.');
}

/** The flame says something new each time the app is opened. */
function newVisit() {
  const next = pickTip(view(), state.tips);
  tip = next.text;
  state.tips = next.seen;
  persist();
}

function render() {
  clearInterval(cravingTimer);
  shownDay = toDay();
  if (!state.plan) {
    startOnboarding(root, shownDay, (plan) => {
      state.plan = plan;
      newVisit();
      navigator.storage?.persist?.();
      goHome();
      render();
      window.scrollTo(0, 0);
    });
  } else if (moment) {
    root.innerHTML = screens.MOMENTS[moment.type](view(), moment);
  } else if (route() === 'craving') {
    renderCraving();
  } else {
    const page = PAGES[route()] ? route() : 'home';
    root.innerHTML = `<main class="page${page === 'home' ? ' has-urge' : ''}">${PAGES[page](view())}</main>${screens.dock(page)}`;
  }
}

function showMoment(next) {
  moment = next;
  render();
  window.scrollTo(0, 0);
}

function renderCraving() {
  if (craving === 'game') {
    if (!play) newPuzzle();
    root.innerHTML = gameScreen(play, state.game, goal);
    return;
  }
  const { game } = state;
  if (craving === 'play') { root.innerHTML = screens.playMenu(game); return; }
  if (craving === 'hobby') { root.innerHTML = screens.hobbyScreen(hobbies, hobby); return; }
  if (craving === 'challenge') { root.innerHTML = challengeScreen(dare, state.challenges.place); return; }
  if (craving === 'drill') { root.innerHTML = drillScreen(drill, dare.challenge); return; }
  if (craving === 'quiz') {
    root.innerHTML = ask ? quizScreen(ask, game, goal) : quizLoading(game, goal);
    if (!ask && !asking) newQuestion();
    return;
  }
  const walking = craving === 'walk';
  root.innerHTML = screens.cravingScreen(walking, state.game.worn);
  const [clock, lead, say] = ['clock', 'lead', 'say'].map((n) => root.querySelector(`[data-${n}]`));
  const steps = walking ? WALK_STEPS : URGE_STEPS;
  const total = walking ? WALK_SECONDS : BREATHE_SECONDS;
  const started = Date.now();
  const set = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  const tick = () => {
    const t = Math.floor((Date.now() - started) / 1000);
    const left = Math.max(0, total - t);
    set(clock, `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`);
    if (left === 0) {
      set(lead, 'شلون الرغبة هسه؟');
      set(say, walking ? 'إذا بعدها موجودة، كمّل مشي أو ارجع للتنفس.' : 'إذا بعدها موجودة، كمّل تنفس أو اتمشى شوية.');
      return;
    }
    set(lead, walking ? 'امشي 5 دقايق' : t % 8 < 4 ? 'خذ نفس' : 'طلّعه على كيفك');
    set(say, steps[Math.floor(t / 16) % steps.length]);
  };
  tick();
  cravingTimer = setInterval(tick, 200);
}

/** onSubmit returns an error text to keep the dialog open. */
function openDialog(html, button, onSubmit) {
  dialog.innerHTML = `<form class="stack" novalidate>${html}<p class="error" role="alert"></p>
    <button class="btn">${button}</button><button type="button" class="btn plain" data-close>إلغاء</button></form>`;
  dialog.firstChild.onsubmit = (event) => {
    event.preventDefault();
    const error = onSubmit(new FormData(event.target));
    if (error) dialog.querySelector('.error').textContent = error;
    else dialog.close();
  };
  dialog.showModal();
}

/** Every change to a day goes through here, so no badge or slip message is missed. */
function updateLogs(changes) {
  const { plan, logs } = state;
  const before = view().goals.earned;
  const slipped = Object.keys(changes).find((day) =>
    dayStatus(plan, logs, day) !== 'slip' && dayStatus(plan, { ...logs, ...changes }, day) === 'slip');
  Object.assign(logs, changes);
  const held = plan.held?.length;
  state.plan = holdSteps(plan, logs, toDay());
  const waited = state.plan.held?.length > held;
  persist();
  const s = view();
  const goal = s.goals.earned.filter((g) => !before.includes(g)).pop();
  if (slipped) showMoment({ type: s.flame.frozenDays.includes(slipped) ? 'protected' : 'out', day: slipped, held: waited });
  else if (goal) showMoment({ type: 'goal', goal });
  else render();
  if (waited && !slipped) toast('نعيدلك نفس الهدف باجر، وما ننزله. ماكو عتب.');
}

/** close: whether saving also ends the day. A day that was only corrected stays open. */
function askCount(day, close = true) {
  const s = view();
  const count = s.phase === 'reducing' && day === s.today ? s.todayLog.cigs : state.logs[day]?.cigs || Math.max(1, s.limitOn(day));
  openDialog(`<h2>كم جكارة دخنت ${day === toDay() ? 'اليوم' : dayLabel(day)}؟</h2>${counter('cigs', count, 'جكارة', 1, 0)}
    <p class="soft">اكتب الرقم الحقيقي. محد يشوفه غيرك، وماكو عتب.</p>`, close && s.phase === 'reducing' && day === s.today ? 'اختم اليوم' : 'احفظ', (data) => {
    const n = parseNumber(data.get('cigs'));
    if (!Number.isInteger(n) || n < 0 || n > 200) return 'اكتب عدد من 0 لحد 200.';
    updateLogs({ [day]: { cigs: n, done: close } });
  });
}

function smokedNow() {
  state.cravings.push({ at: new Date().toISOString(), result: 'smoked', by: helper });
  goHome();
  const s = view();
  if (s.phase === 'countdown') { // before the quit day there is no limit to break
    persist();
    render();
    toast('ماكو مشكلة، يومك الأول بعده جاي.');
    return;
  }
  addOne();
  if (!moment) toast('انحسبت، وبعدك ضمن حدك.');
}

/** On the gradual path the day stays open until the user closes it. */
function addOne() {
  const s = view();
  updateLogs({ [s.today]: { cigs: s.todayLog.cigs + 1, done: s.phase === 'quit' } });
}

function exportData() {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }));
  link.download = `quit-smoking-${toDay()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

function importData() {
  const input = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
  input.onchange = async () => {
    let data = null;
    try { data = JSON.parse(await input.files[0].text()); } catch { /* reported just below */ }
    if (!isValidState(data) || !data.plan) return toast('هذا الملف مو نسخة من التطبيق. اختار ملف نزلته من هنا.');
    openDialog('<h2>ترجّع هاي النسخة؟</h2><p>راح تاخذ مكان البيانات الموجودة هسه.</p>', 'رجّع النسخة', () => {
      state = upgrade(data);
      dare = null;
      persist();
      render();
      toast('رجعت بياناتك.');
    });
  };
  input.click();
}

function chooseIdea(type) {
  const setIdea = (idea) => { state.plan.idea = idea; persist(); render(); };
  if (type !== 'item') return setIdea({ type });
  const old = state.plan.idea;
  openDialog(`<h2>شنو تريد تشتري؟</h2>
    <label class="field">اسم السلعة<input name="name" maxlength="60" value="${esc(old.name ?? '')}"></label>
    <label class="field">سعرها بالدينار<input name="price" inputmode="numeric" value="${esc(old.price ?? '')}"></label>`, 'احفظ', (data) => {
    const name = data.get('name').trim();
    const price = parseNumber(data.get('price'));
    if (!name) return 'اكتب اسم السلعة.';
    if (!(price > 0)) return 'اكتب السعر رقم أكبر من صفر.';
    setIdea({ type, name, price });
  });
}

/** Leaves the game an accepted challenge was counting. The challenge itself stays accepted. */
function dropGoal() {
  if (goal?.game === 'quiz') ask = null;
  goal = null;
  drill = null;
  clearTimeout(drillTimer);
}

function endCraving() {
  craving = 'breathe';
  helper = 'breathe';
  dropGoal();
}

/** Saves a beaten craving and shows what it saved. */
function passCraving(extra = {}, challenges = 0) {
  const before = view().savings.total;
  state.cravings.push({ at: new Date().toISOString(), result: 'passed', by: helper, ...extra });
  persist();
  endCraving();
  goHome();
  showMoment({ type: 'passed', gained: view().savings.total - before, hobby: extra.hobby, challenges });
}

function showCraving(kind, nextGoal = null) {
  dropGoal();
  goal = nextGoal;
  if (goal?.game === 'drill') drill = newDrill(goal);
  craving = kind;
  // Opening a menu or looking at suggestions is not an activity yet.
  if (goal) helper = 'challenge';
  else if (!['play', 'hobby', 'challenge'].includes(kind)) helper = kind;
  render();
  window.scrollTo(0, 0);
}

function suggestHobbies() {
  const next = pickHobbies(state.hobbies);
  hobbies = next.chosen;
  [hobby] = hobbies;
  state.hobbies = next.seen;
  persist();
}

function suggestChallenge() {
  const { challenges } = state;
  const next = pickChallenge(challenges.seen, challenges.place);
  Object.assign(challenges, { seen: next.seen, open: null });
  dare = { challenge: next.challenge, accepted: false };
  persist();
}

/** Draws the exercise, and draws it again each time it moves on by itself. */
function runDrill(wait) {
  render();
  if (wait === undefined) return; // the running timer goes on
  clearTimeout(drillTimer);
  if (wait !== null) drillTimer = setTimeout(() => { if (drill) runDrill(tick(drill)); }, wait);
}

function newPuzzle() {
  play = newPlay(nextPuzzle(state.game));
  persist();
}

/** The questions of a field are fetched the first time it comes up, so this ends later than it starts. */
async function newQuestion() {
  const { game } = state;
  const mine = asking = {};
  let field = goal ? nextField({ quiz: { field: goal.field } }) : nextField(game);
  try {
    await loadField(field);
  } catch {
    field = 'math'; // these are made on the device
    toast('هذا المجال يحتاج إنترنت أول مرة. خذ سؤال رياضيات لهسه.');
  }
  if (asking !== mine) return; // another question was asked for meanwhile
  asking = null;
  if (state.game !== game) return;
  const question = nextQuestion(game, field);
  ask = { question, parts: explain(question), term: null, picked: null, reward: null };
  persist();
  if (route() === 'craving' && craving === 'quiz' && !moment) render();
}

/** Runs something that can add sparks, and returns the outfit it unlocked, if any. */
function withReward(earn) {
  const { game } = state;
  const before = earnedRewards(game.sparks).length;
  earn();
  const reward = earnedRewards(game.sparks)[before] ?? null;
  if (reward) game.worn = [...game.worn, reward.id];
  persist();
  return reward;
}

function playMove(name, el) {
  // Redrawing replaces the buttons, so put keyboard focus back where it was.
  const selector = Object.entries(el.dataset).map(([k, v]) => `[data-${k}="${v}"]`).join('');
  if (MOVES[name](play, el.dataset)) {
    play.solved = true;
    play.reward = withReward(() => { play.levelUp = countSolved(state.game, play.puzzle, play.hinted, toDay()); });
    if (goal && !(goal.clean && play.hinted)) countToward(goal, true);
  }
  render();
  root.querySelector(selector)?.focus({ preventScroll: true });
}

const ACTIONS = {
  clean: (el) => updateLogs({ [el.dataset.day]: { cigs: 0, done: true } }),
  allClean() {
    const { pending, limitOn } = view();
    updateLogs(Object.fromEntries(pending.filter((d) => limitOn(d) === 0).map((d) => [d, { cigs: 0, done: true }])));
  },
  count({ dataset: { day } }) {
    const s = view();
    askCount(day, s.phase !== 'reducing' || day !== s.today || s.todayLog.done);
  },
  addOne,
  finish: () => askCount(toDay()),
  async copyMessage(el) {
    try {
      await navigator.clipboard.writeText(AWAY_MESSAGE);
      toast('انسخت. الزقها بالواتساب أو بأي محادثة.');
    } catch {
      getSelection().selectAllChildren(el.closest('details').querySelector('[data-message]'));
      toast('المتصفح ما قبل ينسخ. حددنالك الرسالة، انسخها بإيدك.');
    }
  },
  quitToday() {
    // After smoking today, today cannot be the first smoke-free day.
    const later = view().todayLog.cigs > 0;
    const when = later ? 'باجر' : 'اليوم';
    openDialog(`<h2>تبدي الترك من ${when}؟</h2><p>من ${when} هدفك صفر جكاير، وتبدي أيامك بدون تدخين.</p>`, `أبدي من ${when}`, () => {
      state.plan.quitDate = later ? addDays(toDay(), 1) : toDay();
      persist();
      goHome();
      render();
    });
  },
  editPrice: () => openDialog(`<h2>سعر الباكيت الجديد</h2>${counter('price', priceOn(state.plan, toDay()).toLocaleString('en-US'), 'دينار', 250, 250)}
    <p class="soft small">ينحسب من اليوم، والأيام اللي فاتت تبقى على سعرها.</p>`, 'احفظ السعر', (data) => {
    const price = parseNumber(data.get('price'));
    if (!(price > 0)) return 'اكتب السعر رقم أكبر من صفر.';
    state.plan.prices = setPrice(state.plan.prices, toDay(), price);
    persist();
    render();
    toast('انحفظ السعر.');
  }),
  idea: (el) => chooseIdea(el.dataset.type),
  export: exportData,
  import: importData,
  reset: () => openDialog('<h2>تمسح كل شي؟</h2><p>تروح خطتك وأيامك وتوفيرك، وما ترجع إلا إذا نزلت نسخة.</p>', 'امسح كل شي', () => {
    state = clear();
    dare = null;
    goHome();
    render();
  }),
  closeMoment: () => showMoment(null),
  slipReason(el) {
    const { day } = moment;
    state.slips = [...state.slips.filter((x) => x.day !== day), { day, reason: el.dataset.reason }];
    persist();
    moment = { ...moment, reason: el.dataset.reason };
    render();
  },
  urgePassed: () => passCraving(),
  urgeAgain() {
    // It was not over yet, so do not count it as passed.
    state.cravings.pop();
    persist();
    moment = null;
    location.hash = '#craving';
  },
  urgeBreathe: () => showCraving('breathe'),
  urgeWalk: () => showCraving('walk'),
  urgePlay: () => showCraving('play'),
  urgePuzzle: () => showCraving('game'),
  urgeQuiz: () => showCraving('quiz'),
  urgeHobby() {
    suggestHobbies();
    showCraving('hobby');
  },
  hobbyNext() {
    suggestHobbies();
    render();
    root.querySelector('[data-act=hobbyNext]').focus({ preventScroll: true });
  },
  hobbyPick(el) {
    hobby = Number(el.dataset.value);
    render();
    root.querySelector(`[data-act=hobbyPick][data-value="${hobby}"]`).focus({ preventScroll: true });
  },
  async urgeChallenge() {
    showCraving('challenge');
    if (dare) return;
    try {
      await loadChallenges();
    } catch {
      toast('التحديات تحتاج إنترنت أول مرة. اختار هواية لهسه.');
      if (craving === 'challenge') ACTIONS.urgeHobby();
      return;
    }
    if (dare) return;
    // One accepted earlier waits until it is done or changed.
    const open = challengeOf(state.challenges.open);
    if (open) dare = { challenge: open, accepted: true };
    else suggestChallenge();
    if (route() === 'craving' && craving === 'challenge' && !moment) render();
  },
  challengeNext() {
    suggestChallenge();
    render();
    root.querySelector('[data-act=challengeNext]').focus({ preventScroll: true });
  },
  challengePlace(el) {
    const { value } = el.dataset;
    state.challenges.place = value;
    suggestChallenge();
    render();
    root.querySelector(`[data-act=challengePlace][data-value=${value}]`).focus({ preventScroll: true });
  },
  challengeTake() {
    const { id, check } = dare.challenge;
    dare.accepted = true;
    state.challenges.open = id;
    persist();
    if (!check) { render(); window.scrollTo(0, 0); return; }
    if (check.game === 'quiz') { ask = null; asking = null; } // the question on screen may be of another field
    if (check.game === 'puzzle') newPuzzle();
    const screen = { quiz: 'quiz', puzzle: 'game', drill: 'drill' }[check.game];
    showCraving(screen, { ...check, got: 0 });
  },
  challengeDone() {
    const { challenges } = state;
    challenges.done.push({ at: new Date().toISOString(), id: dare.challenge.id });
    challenges.open = null;
    dare = null;
    helper = 'challenge';
    passCraving({}, challenges.done.length);
  },
  drillStart: () => runDrill(start(drill)),
  drillTap(el) {
    const { value } = el.dataset;
    runDrill(tap(drill, Number(value)));
    root.querySelector(`[data-act=drillTap][data-value="${value}"]`)?.focus({ preventScroll: true });
  },
  hobbyTry() {
    helper = 'hobby';
    passCraving({ hobby });
  },
  quizPick(el) {
    const { question } = ask;
    ask.picked = Number(el.dataset.value);
    const right = question.options[ask.picked] === question.answer;
    ask.reward = withReward(() => countAnswer(state.game, question, right, toDay()));
    if (goal) countToward(goal, right);
    render();
    root.querySelector('.foot .gold').focus({ preventScroll: true });
  },
  quizTerm(el) {
    const i = Number(el.dataset.value);
    ask.term = ask.term === i ? null : i;
    render();
    root.querySelector('.meaning').scrollIntoView({ block: 'nearest' });
    root.querySelector(`[data-act=quizTerm][data-value="${i}"]`).focus({ preventScroll: true });
  },
  async quizNext() {
    await newQuestion();
    window.scrollTo(0, 0);
  },
  urgeSmoked() { smokedNow(); endCraving(); },
  range(el) { range = el.dataset.range; render(); root.querySelector(`[data-range=${range}]`).focus({ preventScroll: true }); },
  point(el) {
    const plot = el.closest('.plot');
    plot.querySelector('.on')?.classList.remove('on');
    el.classList.add('on');
    plot.querySelector('.readout').textContent = el.dataset.text;
  },
  gameNext() {
    if (!play.solved) {
      countSkipped(state.game);
      if (goal) countToward(goal, false);
    }
    newPuzzle();
    render();
    window.scrollTo(0, 0);
  },
  gameLevel(el) {
    Object.assign(state.game, { level: Number(el.dataset.value), streak: 0, skips: 0 });
    newPuzzle();
    render();
  },
  wear(el) {
    const { game } = state;
    const { id } = el.dataset;
    game.worn = game.worn.includes(id) ? game.worn.filter((x) => x !== id) : [...game.worn, id];
    persist();
    render();
  },
};

document.addEventListener('click', (event) => {
  handleCounter(event);
  if (event.target.closest('[data-close]')) return dialog.close();
  const el = event.target.closest('[data-act]');
  if (!el) return;
  const { act } = el.dataset;
  if (MOVES[act]) playMove(act, el);
  else ACTIONS[act](el);
});
document.addEventListener('change', async ({ target }) => {
  if (target.dataset.change !== 'quizField') return;
  state.game.quiz.field = target.value;
  await newQuestion();
  root.querySelector('select')?.focus({ preventScroll: true });
});
window.addEventListener('hashchange', () => {
  if (!state.plan) return;
  moment = null;
  if (route() !== 'craving') endCraving();
  render();
  window.scrollTo(0, 0);
});
// Left open and picked up again: a new tip, and the new day when it is one.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { leftAt = Date.now(); return; }
  if (!state.plan) return;
  const back = Date.now() - leftAt > NEW_VISIT;
  if (back) newVisit();
  if (!moment && !dialog.open && (back || toDay() !== shownDay) && route() !== 'craving') render();
});

if (state.plan) newVisit();
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
