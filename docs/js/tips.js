// Picks the tip the flame says each time the app is opened. No screens, no storage.
import { dayTip, TIPS } from './content.js';
import { goalName, money } from './format.js';
import { fingerprintText, shuffle } from './puzzles.js';

const SAVED_MARKS = [1000, 5000, 10000, 25000, 50000, 100000, 250000, 500000, 1000000];

/** Tips for what is going on right now, the most pressing first. Each id is said once. */
function fitting(s, rnd) {
  const list = [];
  const say = (id, text) => list.push({ id, text });
  const event = s.flame.lastEvent;
  if (event === 'freeze' || event === 'lost') say(`slip ${s.flame.lastDay}`, shuffle(TIPS.slip, rnd)[0]);
  if (s.goals.next > 1 && s.goals.remaining === 1 && s.counted.current > 0) {
    say(`near ${s.today}`, `باقي يوم واحد بس على وسام ${goalName(s.goals.next)}. قربت هواي!`);
  }
  const mark = SAVED_MARKS.findLast((m) => m <= s.savings.total);
  if (mark) say(`saved ${mark}`, `عبرت ${money(mark)} توفير. هاي چانت راح تصير دخان.`);
  const text = dayTip(s.phase, s.phase === 'countdown' ? s.daysToQuit : s.dayNumber, s.hour);
  if (text) say(text, text);
  return list;
}

const GROUP = { countdown: [TIPS.countdown[0]], reducing: TIPS.reducing, quit: TIPS.steady };

/**
 * seen holds the fingerprints of the tips already said, oldest first. Returns { text, seen }.
 * No general tip comes back before all the others of its stage were said.
 */
export function pickTip(s, seen, rnd = Math.random) {
  const said = new Set(seen);
  const now = fitting(s, rnd).find(({ id }) => !said.has(fingerprintText(id)));
  if (now) return { text: now.text, seen: [...seen, fingerprintText(now.id)].slice(-400) };
  const pool = [...GROUP[s.phase], ...TIPS.any];
  let fresh = pool.filter((text) => !said.has(fingerprintText(text)));
  if (!fresh.length) {
    // Start over, but keep the most recent ones away a little longer.
    const old = new Set(pool.map(fingerprintText));
    const recent = seen.filter((mark) => old.has(mark)).slice(-Math.floor(pool.length / 2));
    seen = seen.filter((mark) => !old.has(mark) || recent.includes(mark));
    fresh = pool.filter((text) => !recent.includes(fingerprintText(text)));
  }
  const text = fresh[Math.floor(rnd() * fresh.length)];
  return { text, seen: [...seen, fingerprintText(text)].slice(-400) };
}
