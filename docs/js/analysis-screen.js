import { cigs, days, esc, money, num, points, puzzles, questions, shortDay, sparks, urges } from './format.js';
import { ENOUGH, top } from './analysis.js';
import { ENOUGH_ANSWERS, FIELDS, IQ_NAMES } from './quiz.js';
import { chip } from './screens.js';

const RANGE_NAMES = { week: 'أسبوع', month: 'شهر', all: 'الكل' };
const TIME_NAMES = { morning: 'الصبح', afternoon: 'الظهر والعصر', evening: 'المسا', night: 'بالليل' };
const HELPER_NAMES = { breathe: 'التنفس', walk: 'المشي', game: 'الألغاز', quiz: 'المعلومات العامة', hobby: 'الهوايات', challenge: 'التحديات' };
const oneDigit = (n) => (Math.round(n * 10) / 10).toLocaleString('en-US');

const pointName = (p, today) => (p.from === today ? 'اليوم' : p.from === p.to ? shortDay(p.from) : `${shortDay(p.from)} لحد ${p.to === today ? 'اليوم' : shortDay(p.to)}`);

/** A column for each point. Tapping one writes its number under the chart. */
function columns(points, today, { value, text, line, kind = '' }) {
  const max = Math.max(line?.at ?? 0, ...points.map((p) => value(p) ?? 0), 1);
  const bars = points.map((p) => {
    const v = value(p);
    const label = `${pointName(p, today)}: ${v === null ? 'ما مسجل' : text(p)}`;
    return `<button data-act="point" data-text="${label}" aria-label="${label}"><i class="${v === null ? 'none' : v === 0 ? 'zero' : p.open ? 'open' : ''}" style="height:${((v ?? 0) / max) * 100}%"></i></button>`;
  }).join('');
  return `<div class="plot ${kind}">
    <div class="bars">${line ? `<hr style="bottom:${(line.at / max) * 100}%">` : ''}${bars}</div>
    <div class="ends"><span>${pointName({ from: points[0].from, to: points[0].from }, today)}</span>${points.length > 1 ? '<span>اليوم</span>' : ''}</div>
    <p class="readout" role="status">اضغط على عمود حتى تشوف رقمه.</p></div>`;
}

const rows = (list) => `<ul class="hbars">${list.map(({ name, text, share }) =>
  `<li><div><span>${name}</span><b>${text}</b></div><div class="rail"><i style="width:${share * 100}%"></i></div></li>`).join('')}</ul>`;
const waiting = (left, what) => `<p class="soft">${left} ${what}</p>`;
const section = (title, body) => `<section class="card"><h2>${title}</h2>${body}</section>`;

function smoking(a, today) {
  if (!a.started) return section('جكايرك باليوم', '<p class="soft">تبدي تظهر هنا من يومك الأول.</p>');
  if (!a.points.some((p) => p.cigs !== null)) return section('جكايرك باليوم', '<p class="soft">سجل يومك بالرئيسية، ويظهر هنا.</p>');
  const less = a.average === null ? 0 : a.usual - a.average;
  const compare = less > 0 ? `أقل من معتادك بـ${oneDigit(less)}` : less < 0 ? `أكثر من معتادك بـ${oneDigit(-less)}` : 'مثل معتادك';
  return section('جكايرك باليوم', `${a.average === null ? '<p class="soft">يطلع معدلك من تختم أول يوم.</p>'
    : `<p><b class="figure">${oneDigit(a.average)}</b> معدلك باليوم، ${compare}.</p>`}
    <p class="soft small key">الخط المتقطع هو معتادك، ${cigs(a.usual)}.${a.points.some((p) => p.open) ? ' العمود الفاتح يوم بعده ما مختوم.' : ''}</p>
    ${columns(a.points, today, { value: (p) => p.cigs, line: { at: a.usual },
    text: (p) => (p.from === p.to ? `${p.cigs === 0 ? 'ما دخنت' : cigs(p.cigs)}${p.open ? ' لحد الآن' : ''}` : `معدل ${oneDigit(p.cigs)} باليوم`) })}`);
}

function cravings({ urges: { total, passed }, times }) {
  if (!total) return section('رغباتك', '<p class="soft">من تستعمل زر «أحتاج سيجارة الآن»، تظهر رغباتك هنا.</p>');
  const hardest = top(times, (t) => t.count);
  const most = Math.max(...times.map((t) => t.count));
  return section('رغباتك', `<p>عدّيت <b class="figure">${num(passed)}</b> من ${num(total)}</p>
    <div class="rail big" role="img" aria-label="عدّيت ${num(passed)} من ${num(total)}"><i style="width:${(passed / total) * 100}%"></i></div>
    <h3>أصعب أوقاتك</h3>
    ${total < ENOUGH.times ? waiting(`باقي ${urges(ENOUGH.times - total)}`, 'حتى نعرف أصعب أوقاتك.')
    : `<p>${hardest ? `أكثر رغباتك تجيك ${TIME_NAMES[hardest.id]}.` : 'ماكو وقت أصعب من غيره لهسه.'}</p>
      ${rows(times.map((t) => ({ name: TIME_NAMES[t.id], text: num(t.count), share: t.count / most })))}`}`);
}

function helpers({ helpers: { total, rows: list } }) {
  const best = top(list, (h) => h.passed);
  return section('شنو ساعدك', total < ENOUGH.helpers
    ? waiting(`باقي ${urges(ENOUGH.helpers - total)}`, 'حتى نعرف شنو يساعدك أكثر.')
    : `<p>${best ? `أكثر رغبات عدّيتها چانت ويا ${HELPER_NAMES[best.id]}.` : 'ماكو شي ساعدك أكثر من غيره لهسه.'}</p>
      ${rows(list.map((h) => ({ name: HELPER_NAMES[h.id], text: h.count ? `عدّيت ${num(h.passed)} من ${num(h.count)}` : 'ما جربته', share: h.count ? h.passed / h.count : 0 })))}`);
}

function reasons({ reasons: { total, rows: list } }) {
  if (!total) return '';
  return section('أسباب الزلات', total < ENOUGH.reasons
    ? waiting('بعدها قليلة.', `تظهر الأسباب بعد ${num(ENOUGH.reasons)} زلات مسجل سببها.`)
    : rows(list.map((r) => ({ name: esc(r.id), text: num(r.count), share: r.count / list[0].count }))));
}

function savings(a, today) {
  if (!(a.saved > 0)) return section('توفيرك', '<p class="soft">أول رغبة تعدّيها أو يوم تقلل بيه، يظهر توفيره هنا.</p>');
  return section('توفيرك', `<p class="figure money">${money(a.saved)}</p>
    ${columns(a.points, today, { value: (p) => p.saved, text: (p) => money(p.saved), kind: 'cash' })}`);
}

/** Named levels only: a number here would look like the result of a real IQ test. */
function knowledge({ knowledge: k }) {
  if (!k.asked) return section('IQ المعلومات', '<p class="soft">جاوب على المعلومات العامة من زر «أحتاج سيجارة الآن»، ويطلع مستواك هنا.</p>');
  const steps = IQ_NAMES.map((name, i) => {
    const part = Math.min(1, Math.max(0, k.share * IQ_NAMES.length - i));
    return `<li${k.left === 0 && i === k.level ? ' class="now"' : ''}><div class="rail"><i style="width:${k.left ? 0 : part * 100}%"></i></div><span>${name}</span></li>`;
  }).join('');
  const all = k.fields.length === Object.keys(FIELDS).length;
  return section('IQ المعلومات', `<p>${k.left ? `عندك <b class="figure">${points(k.points)}</b>` : `مستواك <b class="figure">${IQ_NAMES[k.level]}</b>، وعندك ${points(k.points)}.`}</p>
    <ul class="iq"${k.left ? ' aria-hidden="true"' : ''}>${steps}</ul>
    ${k.left ? waiting(`باقي ${questions(k.left)}`, 'حتى يطلع مستواك.') : ''}
    ${k.fields.length ? `<h3>${k.fields.length > 1 ? 'من أقوى مجال لأضعف مجال' : 'مجالاتك'}</h3>
      ${rows(k.fields.map((f) => ({ name: FIELDS[f.id], text: `${num(f.right)} صح من ${num(f.asked)}`, share: f.share })))}` : ''}
    ${all ? '' : `<p class="soft small">كل مجال يطلع هنا بعد ${questions(ENOUGH_ANSWERS.field)} منه.</p>`}
    <p class="soft small">يقيس معلوماتك العامة من كل أجوبتك، والسؤال الأصعب وزنه أكثر. مو اختبار ذكاء رسمي.</p>`);
}

export const analysisScreen = (s) => {
  const a = s.analysis;
  return `<h1>التحليل</h1>
  <div class="chips" role="group" aria-label="الفترة">${Object.entries(RANGE_NAMES).map(([id, name]) => chip('range', name, a.range === id, `data-range="${id}"`)).join('')}</div>
  ${smoking(a, s.today)}${cravings(a)}${knowledge(a)}${helpers(a)}${reasons(a)}${savings(a, s.today)}
  <section class="card"><h2>الشعلة واللعب</h2><dl class="rows">
    <div><dt>أيامك الناجحة</dt><dd>${a.answered ? `${num(a.success)} من ${num(a.answered)} سجلتها` : 'بعدك ما سجلت يوم'}</dd></div>
    <div><dt>أطول شعلة من بديت</dt><dd>${s.flame.longest ? days(s.flame.longest) : '0'}</dd></div>
    <div><dt>تحديات خلّصتها</dt><dd>${num(a.challenges)}</dd></div>
    <div><dt>ألغاز حلّيتها</dt><dd>${a.puzzles ? puzzles(a.puzzles) : '0'}</dd></div>
    <div><dt>أسئلة جاوبتها صح</dt><dd>${a.quiz.total ? `${num(a.quiz.right)} من ${num(a.quiz.total)}` : '0'}</dd></div>
    <div><dt>كل شراراتك</dt><dd>${sparks(s.game.sparks)}</dd></div></dl></section>
  <p class="soft small">محسوب من اللي سجلته على هذا الجهاز بس.</p>`;
};
