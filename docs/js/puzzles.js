// Puzzles for the craving game. No timers and no losing: a wrong try costs nothing.
// Each puzzle is plain data; game.js draws it and checks the answers.

const RIDDLES = [
  ['شنو الشي اللي كل ما تاخذ منه يكبر؟', 'الحفرة', 'الكتاب', 'الجيب', 'الخبزة'],
  ['له أسنان وما يعض، شنو هو؟', 'المشط', 'السمكة', 'القطة', 'الحصان'],
  ['تمشي بلا رجلين وتبچي بلا عيون؟', 'الغيمة', 'السيارة', 'النجمة', 'الساعة'],
  ['بيت ما بيه أبواب ولا شبابيك؟', 'البيضة', 'الخيمة', 'المدرسة', 'الكراج'],
  ['يسمع بلا أذن ويحچي بلا لسان؟', 'التلفون', 'الباب', 'الكرسي', 'القلم'],
  ['شي إلك، بس غيرك يستخدمه أكثر منك؟', 'اسمك', 'إيدك', 'قميصك', 'سريرك'],
  ['شنو الشي اللي كل ما زاد نقص؟', 'العمر', 'الوزن', 'الطول', 'الصوت'],
  ['عندها عين وما تشوف؟', 'الإبرة', 'البومة', 'السمكة', 'النحلة'],
  ['شنو تكدر تكسره بدون ما تلمسه؟', 'الوعد', 'الكلاص', 'الصحن', 'القلم'],
  ['يعبر من الجام وما يكسره؟', 'الضوء', 'الحجر', 'المطر', 'العصفور'],
  ['ما يدخل إلا إذا دكيته على راسه؟', 'البسمار', 'المفتاح', 'الخيط', 'الضيف'],
  ['شنو اللي يصعد وما ينزل أبد؟', 'العمر', 'المصعد', 'الطيارة', 'الطوبة'],
  ['لها رقبة وما عندها راس؟', 'القنينة', 'الزرافة', 'السلحفاة', 'البطة'],
  ['أخت خالك، بس مو خالتك. منو؟', 'أمك', 'عمتك', 'بيبيتك', 'بنت خالك'],
  ['شنو تكدر تمسكه بإيدك اليسرى وما تكدر تمسكه باليمنى؟', 'إيدك اليمنى', 'التفاحة', 'المفتاح', 'القلم'],
  ['عنده أوراق ومو شجرة؟', 'الكتاب', 'النخلة', 'الوردة', 'الباب'],
  ['كل ما تنشّف أكثر، تتبلل أكثر؟', 'المنشفة', 'المروحة', 'الشمس', 'المدفأة'],
  ['بيها مدن وأنهار، وما بيها ناس ولا ماي؟', 'الخارطة', 'الجزيرة', 'السوق', 'الصحرا'],
  ['كم شهر بالسنة بيه 28 يوم؟', 'كل الشهور', 'شهر واحد', 'شهرين', 'ولا شهر'],
  ['شنو أثقل: كيلو حديد لو كيلو قطن؟', 'نفس الوزن', 'الحديد', 'القطن', 'حسب الحجم'],
  ['أبو أحمد عنده 3 أولاد: سعد وسعيد، ومنو الثالث؟', 'أحمد', 'مسعود', 'أسعد', 'سعدون'],
  ['بالسباق عبرت اللي بالمركز الثاني. بأي مركز صرت؟', 'الثاني', 'الأول', 'الثالث', 'الأخير'],
  ['ديچ باض بيضة على سطح مايل، وين توكع؟', 'الديچ ما يبيض', 'لليمين', 'لليسار', 'تبقى بمكانها'],
  ['يكتب وما يعرف يقرا؟', 'القلم', 'المعلم', 'الطالب', 'الصحفي'],
  ['أي حرف موجود 3 مرات بـ«الليل» ومرة بـ«النهار»؟', 'اللام', 'النون', 'الياء', 'الراء'],
];

const WORDS = [
  ['رمان', 'فاكهة'], ['بغداد', 'مدينة'], ['غزال', 'حيوان'], ['مفتاح', 'شي بالبيت'], ['برتقال', 'فاكهة'],
  ['كربلاء', 'مدينة'], ['زرافة', 'حيوان'], ['شباك', 'شي بالبيت'], ['تفاح', 'فاكهة'], ['الموصل', 'مدينة'],
  ['عصفور', 'طير'], ['مروحة', 'شي بالبيت'], ['مشمش', 'فاكهة'], ['سامراء', 'مدينة'], ['سلحفاة', 'حيوان'],
  ['ثلاجة', 'شي بالبيت'], ['بطيخ', 'فاكهة'], ['البصرة', 'مدينة'], ['جاموس', 'حيوان'], ['مخدة', 'شي بالبيت'],
  ['ليمون', 'فاكهة'], ['دهوك', 'مدينة'], ['شلال', 'شي بالطبيعة'], ['جزيرة', 'شي بالطبيعة'],
];

const pick = (list, rnd) => list[Math.floor(rnd() * list.length)];
const between = (min, max, rnd) => min + Math.floor(rnd() * (max - min + 1));

export function shuffle(list, rnd = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const MAKERS = {
  riddle(round, rnd) {
    const [text, answer, ...wrong] = RIDDLES[round % RIDDLES.length];
    return { title: 'حزورة', text, answer, options: shuffle([answer, ...wrong], rnd) };
  },

  letters(round, rnd) {
    const [answer, about] = WORDS[round % WORDS.length];
    let tiles;
    do tiles = shuffle([...answer], rnd); while (tiles.join('') === answer);
    return { title: 'رتّب الحروف', text: `الكلمة: ${about}`, answer, tiles };
  },

  numbers(round, rnd) {
    const start = between(1, 9, rnd);
    const step = between(2, 9, rnd);
    const other = between(1, step - 1, rnd);
    const [next, hint] = pick([
      [(n) => n + step, `كل رقم يزيد ${step}.`],
      [(n) => n * 2, 'كل رقم ضعف اللي قبله.'],
      [(n, i) => n + i + 1, 'الزيادة تكبر واحد كل مرة.'],
      [(n, i) => (i % 2 ? n - other : n + step), `مرة يزيد ${step}، ومرة ينقص ${other}.`],
    ], rnd);
    const row = [start];
    for (let i = 0; i < 5; i++) row.push(next(row[i], i));
    const answer = row.pop();
    const wrong = shuffle([-3, -2, -1, 1, 2, 3].map((d) => answer + d).filter((n) => n > 0), rnd).slice(0, 3);
    return { title: 'شنو الرقم الجاي؟', row, hint, answer: String(answer), options: shuffle([answer, ...wrong], rnd).map(String) };
  },

  odd(round, rnd) {
    const turn = pick([0, 90, 180, 270], rnd);
    return {
      title: 'وين المختلف؟', text: 'شكل واحد اتجاهه يختلف عن الباقي.',
      shape: ['moon', 'leaf', 'clock'][round % 3], turn, oddTurn: turn + pick([-40, 40], rnd),
      answer: Math.floor(rnd() * 16),
    };
  },

  memory(round, rnd) {
    return {
      title: 'تذكّر الأماكن', text: 'احفظ أماكن المربعات الصفر، وبعدين اضغط عليها.',
      cells: shuffle(Array.from({ length: 16 }, (_, i) => i), rnd).slice(0, round < 3 ? 4 : 5),
    };
  },
};
export const KINDS = Object.keys(MAKERS);

/** turn counts every puzzle shown, so riddles and words do not repeat until all were used. */
export function makePuzzle(turn, rnd = Math.random) {
  const kind = KINDS[turn % KINDS.length];
  return { kind, ...MAKERS[kind](Math.floor(turn / KINDS.length), rnd) };
}

/** Things the flame can wear. They depend on solved puzzles only, never on days or money. */
export const REWARDS = [
  { id: 'glasses', name: 'نظارة شمسية', at: 3 },
  { id: 'bow', name: 'فيونكة', at: 8 },
  { id: 'crown', name: 'تاج', at: 15 },
  { id: 'stars', name: 'نجوم', at: 25 },
];
export const earnedRewards = (solved) => REWARDS.filter((r) => r.at <= solved);
export const nextReward = (solved) => REWARDS.find((r) => r.at > solved) ?? null;
