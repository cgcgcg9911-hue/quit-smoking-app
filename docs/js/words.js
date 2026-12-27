// English words: what does this word mean? The word lists are in questions/english.js.

const splitLines = (text) => text.trim().split('\n');

/** Every word as a question to build. words is { kind: [level 1, level 2, level 3] }. */
export function listWords(words, notTogether) {
  return Object.entries(words).flatMap(([kind, levels]) => {
    const close = {}; // word -> the words whose meaning is too close to stand beside it
    for (const line of splitLines(notTogether[kind])) {
      const group = line.split(' ');
      for (const word of group) close[word] = [...(close[word] ?? []), ...group];
    }
    return levels.flatMap((text, i) => {
      const peers = splitLines(text).map((line) => {
        const [word, meaning, en, ar] = line.split('|');
        return { word, meaning, en, ar, close: close[word] ?? [] };
      });
      return peers.map((word) => ({ id: `${kind}:${word.word}`, table: { id: `${kind}${i + 1}` }, level: i + 1, word, peers }));
    });
  });
}

/** The wrong answers are meanings of other words of the same kind and level, none close to another. */
export function buildWord({ word: { word, meaning, en, ar }, peers, level }, rnd = Math.random) {
  const answers = [];
  let left = peers;
  const add = (chosen) => {
    answers.push(chosen.meaning);
    left = left.filter((o) => o.meaning !== chosen.meaning && !chosen.close.includes(o.word));
  };
  add(peers.find((o) => o.word === word));
  while (answers.length < 4) add(left[Math.floor(rnd() * left.length)]);
  return { text: `شنو معنى كلمة \u2066${word}\u2069؟`, answer: meaning, wrong: answers.slice(1), why: ar, level, example: { word, en, ar } };
}
