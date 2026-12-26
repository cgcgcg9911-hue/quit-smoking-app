// Turns a table of facts into questions. Each row is "a|b" and, if needed, a third part that
// groups similar rows, so the wrong answers come from the same group and look possible.
//
// What a table can ask:
//   ask    a is given, the answer is b          back   b is given, the answer is a
//   first  which of these has the smallest b    last   which of these has the largest b
//   odd    which of these is not in group {g} (b is the group; oddOf fixes the group)
//   pairs  b is a list of neighbours: ask picks one of them, notAsk picks one that is not
// near: 'year' | 'number' | 'rough' keeps the wrong numbers close. 'rough' numbers are only
// approximate, so any two shown together differ by at least 15%.
import { shuffle } from './puzzles.js';

const PARTS = ['ask', 'back', 'first', 'last', 'odd', 'notAsk'];
const uniq = (list) => [...new Set(list)];
const amount = (text) => Number(text.replaceAll(',', ''));
const pick = (rnd, list) => list[Math.floor(rnd() * list.length)];

/** Joins Arabic prefixes to the next word: بـ + العراق = بالعراق, لـ + العراق = للعراق. */
const fuse = (text) => text
  .replace(/لـال/g, 'لل')
  .replace(/([بل])ـ(?=[ء-ي])/g, '$1');
// Keeps Latin letters and formulas in their own direction inside an Arabic sentence.
const isolate = (text) => (/^[A-Za-z.]/.test(text) ? `\u2068${text}\u2069` : text);
const fill = (template, values) =>
  fuse(template.replace(/\{(\w)\}/g, (_, key) => isolate(values[key])));

const WORD = /[ء-ي]+/g;
const bare = (word) => word.replace(/^(?:وال|بال|لل|ال)/, '');
const words = (text) => (text.match(WORD) ?? []).map(bare).filter((w) => w.length > 2);
/** True when the question already says the answer, like "جيبوتي" for Djibouti's capital. */
export const givesAway = (given, answer) => {
  const known = words(given);
  return words(answer).some((w) => known.includes(w));
};

function rowsOf(table) {
  table.parsed ??= table.rows.trim().split('\n').map((line) => {
    const [a, b, group = '', avoid = ''] = line.split('|');
    return { a, b, group, avoid: avoid.split(';') };
  });
  return table.parsed;
}

const clashes = (table, x, y) => x === y || (table.clash ?? []).some((set) => set.includes(x) && set.includes(y));
/** Far enough apart that nobody can argue about which number is larger. */
const apart = (table, x, y) => (table.near === 'rough' ? Math.max(x, y) / Math.min(x, y) >= 1.15 : x !== y);

/** The answers a question of this kind can show as wrong. The first ones are the best. */
function wrongFor(table, kind, row, rnd) {
  const all = rowsOf(table);
  const similar = (list, value) => uniq([
    ...shuffle(list.filter((r) => r.group === row.group), rnd), ...shuffle(list.filter((r) => r.group !== row.group), rnd),
  ].map(value));
  if (kind === 'ask' && table.near) {
    const right = amount(row.b);
    const own = all.filter((r) => r.a === row.a).map((r) => r.b);
    const close = uniq(all.map((r) => r.b)).filter((b) => !own.includes(b) && apart(table, amount(b), right))
      .sort((x, y) => Math.abs(amount(x) - right) - Math.abs(amount(y) - right));
    return [...shuffle(close.slice(0, 6), rnd), ...close.slice(6)];
  }
  if (kind === 'ask') {
    const own = all.filter((r) => r.a === row.a).map((r) => r.b);
    return similar(all.filter((r) => !own.some((b) => clashes(table, b, r.b))), (r) => r.b);
  }
  if (kind === 'back') {
    const own = all.filter((r) => clashes(table, r.b, row.b)).map((r) => r.a);
    return similar(all.filter((r) => !own.includes(r.a)), (r) => r.a);
  }
  const x = amount(row.b);
  const right = kind === 'first' ? (y) => y > x : (y) => y < x;
  const others = all.filter((r) => r.a !== row.a && right(amount(r.b)) && apart(table, amount(r.b), x))
    .sort((p, q) => Math.abs(amount(p.b) - x) - Math.abs(amount(q.b) - x)).map((r) => r.a);
  return [...shuffle(others.slice(0, 7), rnd), ...others.slice(7)];
}

const groupsFor = (table, row) => {
  if (table.oddOf) return row.b === table.oddOf ? [] : [table.oddOf];
  const all = rowsOf(table);
  return uniq(all.map((r) => r.b)).filter((g) => g !== row.b && all.filter((r) => r.b === g).length >= 3);
};
const neighbours = (row) => row.b.split(';');
const strangers = (table, row) => rowsOf(table)
  .filter((r) => r.a !== row.a && r.group === row.group && !neighbours(row).includes(r.a) && !row.avoid.includes(r.a)
    && !neighbours(r).includes(row.a)).map((r) => r.a);

/** Every question of a table, as { id, kind, row }. The id stays the same if other rows are added. */
export function listQuestions(table) {
  const all = rowsOf(table);
  const list = [];
  const seen = new Set();
  for (const kind of PARTS) {
    if (!table[kind]) continue;
    for (const row of all) {
      const given = kind === 'back' ? row.b : row.a; // for the rest, the row is what makes it one question
      const id = `${table.id}/${kind}/${given}`;
      if (seen.has(id)) continue;
      let enough;
      if (table.pairs) enough = (kind === 'ask' ? strangers(table, row) : neighbours(row)).length >= 3 && strangers(table, row).length > 0;
      else if (kind === 'odd') enough = groupsFor(table, row).length > 0;
      else {
        const answer = kind === 'ask' ? row.b : row.a;
        enough = !(['ask', 'back'].includes(kind) && givesAway(given, answer))
          && wrongFor(table, kind, row, Math.random).length >= 3;
      }
      if (!enough) continue;
      seen.add(id);
      list.push({ id, kind, row, table });
    }
  }
  return list;
}

export function buildQuestion({ kind, row, table }, rnd) {
  const all = rowsOf(table);
  const level = ['first', 'last', 'odd'].includes(kind) ? Math.min(2, table.level) : table.level;
  let answer = kind === 'ask' ? row.b : row.a;
  let values = row;
  let wrong;
  if (table.pairs) {
    const [yes, no] = [neighbours(row), strangers(table, row)].map((list) => shuffle(list, rnd));
    [answer, wrong] = kind === 'ask' ? [yes[0], no.slice(0, 3)] : [no[0], yes.slice(0, 3)];
    values = { a: row.a, b: neighbours(row).join('، ') };
  } else if (kind === 'odd') {
    const g = pick(rnd, groupsFor(table, row));
    values = { ...row, g };
    wrong = shuffle(all.filter((r) => r.b === g), rnd).slice(0, 3).map((r) => r.a);
  } else {
    wrong = wrongFor(table, kind, row, rnd).filter((w) => w !== answer).slice(0, 3);
  }
  return { text: fill(table[kind], values), answer, wrong, why: fill(table.why, values), level };
}
