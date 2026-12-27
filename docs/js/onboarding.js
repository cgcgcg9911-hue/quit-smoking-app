import { addDays } from './dates.js';
import { cigs, dayLabel, esc, money, num, parseNumber } from './format.js';
import { flame, icon } from './art.js';
import { dailyLimit, newSteps, STEPS_DAYS } from './logic.js';

export const counter = (name, value, unit, step, min) => `
  <div class="counter" data-counter data-step="${step}" data-min="${min}">
    <button type="button" data-by="1" aria-label="زيد">${icon('plus')}</button>
    <label><input name="${name}" inputmode="decimal" autocomplete="off" value="${esc(value)}" aria-label="${unit}"><span class="unit">${unit}</span></label>
    <button type="button" data-by="-1" aria-label="نقص">${icon('minus')}</button>
  </div>`;

/** Makes the + and − buttons of every counter work, wherever it is drawn. */
export function handleCounter(event) {
  const button = event.target.closest('[data-by]');
  if (!button) return;
  const box = button.closest('[data-counter]');
  const input = box.querySelector('input');
  const step = Number(box.dataset.step);
  const next = (parseNumber(input.value) || 0) + Number(button.dataset.by) * step;
  const value = Math.max(Number(box.dataset.min), next);
  input.value = value.toLocaleString('en-US');
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

const option = (name, value, title, note, checked) => `<label class="option">
  <input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span><b>${title}</b><small>${note}</small></span></label>`;
const chip = (group, value, label, on) =>
  `<button type="button" class="chip" data-${group}="${value}" aria-pressed="${on}">${label}</button>`;

const perDay = (d) => Math.round(d.unit === 'packs' ? d.amount * d.packSize : d.amount);

const STEPS = [
  {
    title: 'شكد تدخن باليوم؟',
    html: (d) => `<p class="soft">جاوب تقريباً. إذا تدخن نص باكيت، خليها 0.5</p>
      <div class="chips">${chip('unit', 'packs', 'باكيت', d.unit === 'packs')}${chip('unit', 'cigs', 'جكارة', d.unit === 'cigs')}</div>
      ${d.unit === 'packs' ? counter('amount', d.amount, 'باكيت', 0.5, 0.5) : counter('amount', d.amount, 'جكارة', 1, 1)}`,
    read(data, d) {
      const amount = parseNumber(data.get('amount'));
      const max = d.unit === 'packs' ? 10 : 200;
      if (!(amount > 0 && amount <= max) || (d.unit === 'cigs' && !Number.isInteger(amount))) {
        return { error: `اكتب رقم أكبر من صفر ولحد ${max}.` };
      }
      return { amount };
    },
  },
  {
    title: 'شكد سعر الباكيت؟',
    html: (d) => `${counter('price', num(d.price), 'دينار', 250, 250)}
      <h2>كم جكارة بالباكيت؟</h2>
      <div class="chips">${chip('size', 20, '20', d.packSize === 20 && !d.otherSize)}${chip('size', 10, '10', d.packSize === 10 && !d.otherSize)}${chip('size', 'other', 'عدد ثاني', d.otherSize)}</div>
      ${d.otherSize ? `<label class="field">عدد الجكاير<input name="packSize" inputmode="numeric" value="${esc(d.packSize)}"></label>` : ''}
      <div class="month-cost"><p>تصرف على الجكاير تقريباً</p><p class="figure" data-month></p></div>`,
    live(data, d) {
      const price = parseNumber(data.get('price'));
      const packSize = d.otherSize ? parseNumber(data.get('packSize')) : d.packSize;
      const cost = (perDay({ ...d, packSize }) * price * 30) / packSize;
      return cost > 0 && Number.isFinite(cost) ? `${money(cost)} بالشهر` : '';
    },
    read(data, d) {
      const price = parseNumber(data.get('price'));
      const packSize = d.otherSize ? parseNumber(data.get('packSize')) : d.packSize;
      if (!(price > 0)) return { error: 'اكتب السعر رقم أكبر من صفر.' };
      if (!Number.isInteger(packSize) || packSize < 1 || packSize > 100) return { error: 'عدد الجكاير بالباكيت بين 1 و100.' };
      return { price, packSize };
    },
  },
  {
    title: 'شلون تحب تترك؟',
    html: (d) => `<p class="soft">الدراسات لكت الطريقتين متقاربات. اختار اللي تناسبك.</p>
      ${option('path', 'abrupt', 'أوقف مرة وحدة', 'تختار يوم، ومن يبدي ما تدخن بيه ولا جكارة.', d.path === 'abrupt')}
      ${option('path', 'gradual', 'أقلل بالتدريج', 'هدفك اليومي ينزل للنص خلال أسبوعين، وبعدين درجة كل أسبوعين لحد يوم الترك.', d.path === 'gradual')}`,
    read: (data) => ({ path: data.get('path') }),
  },
  {
    title: (d) => (d.path === 'gradual' ? 'هاي خطتك' : 'شوكت يومك الأول؟'),
    button: 'ثبّت يومي',
    html(d, today) {
      if (d.path === 'gradual') {
        const plan = { path: 'gradual', startDate: today, cigsPerDay: Math.max(1, perDay(d)), ...newSteps(today) };
        const row = (label, n) => `<div><dt>${label}</dt><dd>${cigs(dailyLimit(plan, addDays(today, n)))}</dd></div>`;
        return `<p class="soft">تدخن هسه ${cigs(plan.cigsPerDay)} باليوم تقريباً. هذا أكثر شي تدخنه باليوم:</p>
          <dl class="card rows" style="gap:0">${row('اليوم', 0)}${row('بعد أسبوع', 7)}${row('بعد أسبوعين', 13)}${row('الأسبوع 3 و4', 14)}${row('الأسبوع 5 و6', 28)}${row('الأسبوع 7 و8', 42)}
          <div><dt>يوم الترك</dt><dd>${dayLabel(plan.quitDate)}</dd></div></dl>
          <p class="soft">إذا عبرت هدفك يومين ورا بعض، نعيدلك نفس الهدف وما ننزله. وإذا صرت جاهز قبلها، تكدر تقدم يوم الترك.</p>`;
      }
      const at = (n, title) => option('quitDate', addDays(today, n), title, dayLabel(addDays(today, n)), n === 1);
      return `<p class="soft">هدفك الأول يوم واحد بس.</p>
        ${at(1, 'باجر')}${at(3, 'بعد 3 أيام')}${at(7, 'بعد أسبوع')}
        ${option('quitDate', 'other', 'يوم ثاني', 'أختاره من التقويم، أو أبدي اليوم', false)}
        <label class="field" data-other hidden>اليوم<input type="date" name="otherDate" min="${today}" max="${addDays(today, 90)}" value="${today}"></label>`;
    },
    read(data, d, today) {
      if (d.path === 'gradual') return { quitDate: addDays(today, STEPS_DAYS) };
      if (data.get('quitDate') !== 'other') return { quitDate: data.get('quitDate') };
      const day = data.get('otherDate');
      return day >= today && day <= addDays(today, 90) ? { quitDate: day } : { error: 'اختار يوم من اليوم لحد 90 يوم.' };
    },
  },
];

export function startOnboarding(root, today, onDone) {
  const draft = { unit: 'packs', amount: 1, packSize: 20, otherSize: false, price: 1000, path: 'abrupt', quitDate: null };
  let step = -1;
  const formData = () => new FormData(root.querySelector('form'));

  function updateLive() {
    const box = root.querySelector('[data-month]');
    if (box) box.textContent = STEPS[step].live(formData(), draft);
  }

  function render() {
    if (step === -1) {
      root.innerHTML = `<main><form class="full"><div class="middle">${flame('happy', 220)}
        <h1>شعلتك تبدي من يوم واحد</h1><p class="soft">نعدّي الرغبة سوة، ونحسبلك كل دينار توفره.</p></div>
        <div class="foot"><button class="btn">يلا نبدي</button>
        <p class="small soft centered">4 أسئلة قصيرة. أجوبتك تنحفظ على جهازك بس.</p></div></form></main>`;
      return;
    }
    const s = STEPS[step];
    root.innerHTML = `<main><form class="full questions" novalidate>
      <div class="head"><button type="button" class="icon-btn" data-back aria-label="رجوع">${icon('back')}</button>
      <div class="steps" role="img" aria-label="سؤال ${step + 1} من ${STEPS.length}">${STEPS.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div></div>
      <h1 tabindex="-1">${typeof s.title === 'function' ? s.title(draft) : s.title}</h1>${s.html(draft, today)}
      <div class="foot"><p class="error" role="alert"></p><button class="btn">${s.button ?? 'التالي'}</button></div></form></main>`;
    updateLive();
  }
  function show() {
    render();
    window.scrollTo(0, 0);
    root.querySelector('h1').focus({ preventScroll: true });
  }

  root.onsubmit = (event) => {
    event.preventDefault();
    if (step >= 0) {
      const { error, ...values } = STEPS[step].read(formData(), draft, today);
      if (error) {
        root.querySelector('.error').textContent = error;
        return;
      }
      Object.assign(draft, values);
    }
    step += 1;
    if (step < STEPS.length) return show();
    root.onsubmit = root.onclick = root.oninput = null;
    onDone({
      path: draft.path, startDate: today, quitDate: draft.quitDate, ...(draft.path === 'gradual' && newSteps(today)),
      cigsPerDay: Math.max(1, perDay(draft)), packSize: draft.packSize,
      prices: [{ from: today, price: draft.price }], idea: { type: 'donate' },
    });
  };
  root.oninput = (event) => {
    updateLive();
    if (event.target.name === 'quitDate') root.querySelector('[data-other]').hidden = event.target.value !== 'other';
  };
  root.onclick = (event) => {
    const target = event.target.closest('[data-back], [data-unit], [data-size]');
    if (!target) return;
    if ('back' in target.dataset) { step -= 1; return show(); }
    if (target.dataset.unit && target.dataset.unit !== draft.unit) {
      draft.unit = target.dataset.unit;
      draft.amount = draft.unit === 'packs' ? 1 : 20;
    }
    if (target.dataset.size) {
      draft.price = parseNumber(formData().get('price')) || draft.price;
      draft.otherSize = target.dataset.size === 'other';
      if (!draft.otherSize) draft.packSize = Number(target.dataset.size);
    }
    render();
  };
  render();
}
