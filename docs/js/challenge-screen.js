import { flame } from './art.js';
import { minutes } from './format.js';
import { KINDS, PLACES } from './challenges.js';
import { drillView } from './drills.js';
import { closeButton, cravingFoot, hobbyTabs } from './screens.js';

const HINTS = {
  app: 'التطبيق يحسبها ويتأكد منها.',
  phone: 'سويها بتلفونك، وارجع هنا اضغط «سويته».',
  self: 'خلي التلفون على جهة، ومن تخلص اضغط «سويته».',
};
const CARE = 'وقف إذا تعبت أو حسيت بألم أو ضيق نفس.';

/** now: { challenge, accepted }, or null while the list is being fetched. */
export function challengeScreen(now, place) {
  const head = `<div class="head">${closeButton}${hobbyTabs('challenge')}<span></span></div>`;
  if (!now) return `<main class="full night">${head}<div class="middle"><p role="status">دا نجهز التحدي...</p></div>${cravingFoot(['breathe', 'smoked'])}</main>`;
  const { challenge: c, accepted } = now;
  const main = !accepted ? ['challengeTake', 'قبلت التحدي'] : c.place === 'app' ? ['challengeTake', 'ابدي التحدي'] : ['challengeDone', 'سويته'];
  return `<main class="full night">${head}
    <div class="middle">${accepted ? `${flame('calm', 90)}<p class="soft">تحديك هسه</p>` : `<div class="places" role="group" aria-label="نوع التحدي">${Object.entries({ all: 'الكل', ...PLACES }).map(([id, name]) =>
      `<button data-act="challengePlace" data-value="${id}" aria-pressed="${id === place}">${name}</button>`).join('')}</div>`}
      <section class="challenge" aria-live="polite">
        <p class="tags"><span class="place">${PLACES[c.place]}</span><span>${KINDS[c.kind]}</span><span>${minutes(c.minutes)}</span>${c.rare ? '<span class="rare">نادر</span>' : ''}</p>
        <h1>${c.text}</h1>
        ${accepted || c.place === 'app' ? `<p class="soft">${HINTS[c.place]}</p>` : ''}${c.kind === 'move' ? `<p class="soft">${CARE}</p>` : ''}</section>
      <div class="tiles"><button class="btn gold" data-act="${main[0]}">${main[1]}</button>
        <button class="btn tile" data-act="challengeNext">غيره</button></div></div>
    ${cravingFoot(['breathe', 'smoked'])}</main>`;
}

export const drillScreen = (drill, { text }) => `<main class="full night game" style="--tint:#FFC83D">
  <div class="head">${closeButton}<p class="goal">${drill.kind === 'memory' && drill.phase !== 'play' ? '' : `${drill.got} من ${drill.need}`}</p><span></span></div>
  ${drillView(drill, text.split(': ')[1])}
  ${cravingFoot(['breathe', 'smoked'], drill.phase === 'done' ? '<button class="btn gold" data-act="challengeDone">سجّل التحدي</button>' : '<button class="btn tile" data-act="urgeChallenge">ارجع للتحديات</button>')}</main>`;
