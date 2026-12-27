/* =====================================================================
   PD.moreLessons — more units and levels for the Learn page.
   Levels 1–3 keep the course they had (with its exams and certificate)
   and get extra units; levels 4–6 are new: the whole neck, harmony, jazz.
   Every unit here is marked plus:true, so the course, its exams and the
   certificate never depend on it, and "what next" on Home finishes the
   course first.
   Nothing about panduri technique is invented here:
     · notes and places come from the tuning (PD.shapes.scalePath);
     · a finger for a single note is the plain one-finger-per-fret rule;
     · chord fingers are the teacher's rule (PD.theory.teacherFingers) or
       the fingers he gave by hand (PD.curriculum.teacherShapeFingers);
     · source 'general' = ordinary practice material of any fretted
       instrument; 'fact' = follows from the tuning; 'draft' = his chords
       or rhythms put together into an exercise by the app — shown on the
       page as waiting for his check.
   In the app only (APP_ONLY).
   ===================================================================== */
PD.moreLessons = (() => {
  const { N, chord, strum, sec } = PD.build, TH = PD.theory;
  /** a title whose words are translated and whose tail (note and chord names) is not */
  const T = (ka, en, tail) => {
    const o = { ka: ka + (tail || ''), en: en + (tail || '') };
    if (tail) (PD.LANGS || []).forEach(l => { const c = l.id; if (c !== 'ka' && c !== 'en') Object.defineProperty(o, c, { enumerable: false, get: () => PD.i18n.tr(en) + tail }); });
    return o;
  };
  const same = s => ({ ka: s, en: s });
  const UP = () => ['ზევით', 'Up'], DOWN = () => ['ქვევით', 'Down'];
  const out = [];
  const add = (id, level, bpm, title, desc, events, o) => { out.push(Object.assign({ id, type: 'exercise', plus: true, demo: false, level, bpm, title, desc, events, meter: [4, 4] }, o, { source: (o && o.source) || 'general' })); };

  /* ---------- builders ---------- */
  /** notes one after another: [string, fret, finger, length, accent] */
  const line = (list, alt) => { let t = 0; return list.map(([s, f, fi, d, acc]) => { const n = N(+t.toFixed(6), s, f, fi || 0, alt && Math.abs(t - Math.round(t)) > .01 ? 'up' : 'down', d || 1, acc); t += d || 1; return n; }); };
  /** one finger per fret, the hand moving up only when the next fret is out of its reach */
  const oneString = (s, frets) => { let base = 0; return frets.map(f => { if (f === 0) return [s, 0, 0]; if (!base || f < base || f > base + 3) base = f; return [s, f, f - base + 1]; }); };
  const path = (root, kind) => PD.shapes.scalePath(root, kind).notes.map(n => [n.s, n.f, n.fi]);
  /** up and back; the last note fills its bar */
  function scale(id, level, bpm, title, desc, root, kind, d, swing) {
    const up = path(root, kind), seq = up.concat(up.slice(0, -1).reverse()); let t = 0;
    const ev = seq.map(([s, f, fi], i) => {
      const len = swing ? (i % 2 ? 1 / 3 : 2 / 3) : d || 1, last = i === seq.length - 1, end = last ? Math.max(len, Math.ceil((t + len) / 4 - 1e-6) * 4 - t) : len;
      const n = N(+t.toFixed(6), s, f, fi, len < 1 && i % 2 ? 'up' : 'down', +end.toFixed(6), i === 0 || i === up.length - 1); t += end; return n;
    });
    const turn = ev[up.length - 1].t + ev[up.length - 1].d;
    add(id, level, bpm, title, desc, ev, { sections: [sec(...UP(), 0, turn), sec(...DOWN(), turn, Math.round(t))] });
  }
  /* the shapes: the teacher's (Am, Em, F, G, Dm), the song's (B♭, C) and the library's first form of every other chord —
     qa/more-lessons.cjs checks that each one is still in the chord library */
  const SH = { Am: [3, 3, 5], Em: [2, 3, 3], F: [3, 4, 5], G: [2, 1, 3], Dm: [0, 1, 1], 'B♭': [1, 1, 1], C: [3, 3, 3], A: [0, 0, 0], D: [0, 1, 2], E: [2, 3, 4], Bm: [2, 1, 2],
    A7: [0, 0, 3], D7: [3, 1, 2], E7: [5, 3, 4], Dm7: [3, 1, 1], G7: [2, 4, 3], Cmaj7: [7, 10, 8], Am7: [3, 6, 5], Gmaj7: [2, 5, 3], Bm7: [5, 8, 7], Amaj7: [0, 0, 4] };
  const fing = fr => PD.curriculum.teacherShapeFingers(fr) || TH.teacherFingers(fr).fingers;
  const hit = (t, n, st, d, acc) => chord(t, n, SH[n], fing(SH[n]), st, d, acc, 'strum');
  /** the same change first with four strokes on a chord, then with two */
  function change(id, level, bpm, names, desc, source) {
    const ev = [], n = names.length; let t = 0;
    for (let r = 0; r < 2; r++) names.forEach(c => { for (let k = 0; k < 4; k++) ev.push(...hit(t++, c, 'down', 1, k === 0)); });
    const mid = t;
    for (let r = 0; r < 4; r++) names.forEach(c => { for (let k = 0; k < 2; k++) ev.push(...hit(t++, c, 'down', 1, k === 0)); });
    add(id, level, bpm, same(names.join(' → ')), desc, ev, { source, skills: ['chords', 'strumming'], sections: [sec('ოთხი ჩაკვრა აკორდზე', 'Four strokes per chord', 0, mid), sec('ორი ჩაკვრა აკორდზე', 'Two strokes per chord', mid, t)] });
  }
  /** a chord progression: four strokes in a bar, one chord a bar */
  function prog(id, level, bpm, names, rounds, desc, title) {
    const ev = []; let t = 0;
    for (let r = 0; r < rounds; r++) names.forEach(c => { for (let k = 0; k < 4; k++) ev.push(...hit(t++, c, 'down', 1, k === 0)); });
    add(id, level, bpm, title || same(names.join(' – ')), desc, ev, { skills: ['chords', 'strumming'] });
  }
  /** a held chord, string by string */
  function broken(id, level, bpm, names, order, d, bar, title, desc, source) {
    const ev = []; let t = 0;
    for (let r = 0; r < 2; r++) names.forEach(c => { const fr = SH[c], fi = fing(fr);
      for (let g = 0; g < 2; g++) order.forEach((s, k) => { ev.push(N(+t.toFixed(6), s, fr[s - 1], fi[s - 1], d < 1 && k % 2 ? 'up' : 'down', d, g === 0 && k === 0)); t += d; }); });
    add(id, level, bpm, title, desc, ev, { source, meter: [bar, 4], skills: ['notes', 'chords', 'fingering'] });
  }
  /** open strings, only the right hand and the count: [time in the bar, direction, length, accent] */
  function beat(id, level, bpm, title, desc, bars) {
    const ev = []; bars.forEach((b, i) => b.forEach(([t, st, d, acc]) => strum(+(i * 4 + t).toFixed(6), st === 'D' ? 'down' : 'up', d, !!acc).forEach(e => { e.wait = false; ev.push(e); })));
    add(id, level, bpm, title, desc, ev, { metro: true, skills: ['rhythm', 'strumming', 'accents'] });
  }
  /** the teacher's chords in the teacher's rhythm: one beat of the lesson = one whole rhythm, two rhythms on a chord */
  function inRhythm(id, level, bpm, names, rid, title, desc) {
    const R = PD.curriculum.anyRhythm(rid); if (!R) return;
    const D = R.timing.durations, sum = D.reduce((a, b) => a + b, 0), ev = [];
    for (let r = 0, t = 0; r < 4; r++) names.forEach(c => { for (let g = 0; g < 2; g++, t++) { let at = t; R.strokes.forEach((k, j) => { const d = D[j] / sum; ev.push(...hit(+at.toFixed(6), c, k.direction, +d.toFixed(6), k.accent)); at += d; }); } });
    add(id, level, bpm, title, desc, ev, { source: 'draft', meter: [2, 4], skills: ['chords', 'strumming', 'rhythm'] });
  }

  /* ---------- the lessons ---------- */
  function lessons() {
    out.length = 0;
    const rep = (a, n) => [].concat(...Array.from({ length: n }, () => a));
    /* level 1 — open strings */
    add('pl-open-each', 1, 60, T('თითო სიმი ოთხჯერ', 'Each string four times'), T('ჯერ A, მერე C♯, ბოლოს E. დაელოდე, სანამ ბგერა ბოლომდე გაიხსნება.', 'First A, then C♯, then E. Let every note ring before the next one.'),
      line([].concat(...[1, 2, 3].map(s => [0, 1, 2, 3].map(k => [s, 0, 0, 1, !k])))), { sections: [1, 2, 3].map((s, i) => sec(TH.stringName(s), TH.stringName(s), i * 4, i * 4 + 4)) });
    add('pl-open-pairs', 1, 60, T('მეზობელი სიმები', 'Neighbouring strings'), T('ერთი სიმიდან მეზობელზე გადასვლა და უკან. მესამე სიმს არ შეეხო.', 'From one string to the next one and back. Leave the third string alone.'),
      line([].concat(rep([[1], [2]], 4), rep([[2], [3]], 4)).map(([s], i) => [s, 0, 0, 1, i % 4 === 0])));
    add('pl-open-skip', 1, 60, T('შუა სიმის გადახტომა', 'Skipping the middle string'), T('A-დან პირდაპირ E-ზე. შუა სიმი უნდა გაჩუმდეს და არ აჟღერდეს.', 'Straight from A to E. The middle string has to stay silent.'),
      line([1, 3, 1, 3, 3, 1, 3, 1, 1, 2, 3, 1, 3, 2, 1, 3].map((s, i) => [s, 0, 0, 1, i % 4 === 0])));
    add('pl-open-long', 1, 66, T('გრძელი და მოკლე ბგერა', 'Long and short notes'), T('ერთი ბგერა ოთხ თვლაზე, მერე ორზე, მერე ყოველ თვლაზე. ითვალე ხმამაღლა.', 'One note for four counts, then for two, then on every count. Count out loud.'),
      line([].concat(...[1, 3].map(s => [[s, 0, 0, 4, 1], [s, 0, 0, 2, 1], [s, 0, 0, 2], [s, 0, 0, 1, 1], [s, 0, 0, 1], [s, 0, 0, 1], [s, 0, 0, 1], [s, 0, 0, 4, 1]]))));
    add('pl-open-rest', 1, 66, T('ბგერა და პაუზა', 'Note and rest'), T('უკრავ 1-სა და 3-ზე, 2 და 4 ცარიელია. შემდეგ უკრავ 1-სა და 2-ზე და ორ თვლას ელოდები.', 'Play on 1 and 3, leave 2 and 4 empty. Then play on 1 and 2 and wait two counts.'),
      [].concat(...[0, 1, 2, 3].map(b => (b < 2 ? [0, 2] : [0, 1]).map((k, i) => N(b * 4 + k, b % 2 ? 3 : 1, 0, 0, 'down', 1, !i)))), { metro: true });
    add('pl-open-bass', 1, 66, T('ერთი სიმი, მერე სამივე', 'One string, then all three'), T('პირველ თვლაზე მხოლოდ A სიმი, დანარჩენ სამზე — სამივე სიმი ერთად.', 'Only the A string on the first count, all three strings together on the other three.'),
      [].concat(...[0, 1, 2, 3].map(b => [N(b * 4, 1, 0, 0, 'down', 1, true)].concat(strum(b * 4 + 1, 'down', 1), strum(b * 4 + 2, 'down', 1), strum(b * 4 + 3, 'down', 1)))));
    /* level 1 — the first frets */
    const FR = T('ღია სიმიდან მე-4 ლადამდე და უკან. ერთი თითი — ერთი ლადი.', 'From the open string to fret 4 and back. One finger for each fret.');
    [1, 2, 3].forEach(s => add('pl-fr-' + 'ace'[s - 1], 1, 60, T('ლადები 0–4 · სიმი', 'Frets 0–4 · string', ' ' + TH.stringName(s)), FR, line([0, 1, 2, 3, 4, 3, 2, 1, 0, 2, 4, 2, 0, 3, 1, 0].map((f, i) => [s, f, f, 1, i % 4 === 0]))));
    const PR = T('ორი თითი რიგრიგობით სამივე სიმზე. ერთ თითს რომ უშვებ, მეორე უკვე ადგილზეა.', 'Two fingers in turn on all three strings. When one lets go, the other is already in place.');
    [[1, 2], [1, 3], [2, 4], [3, 4]].forEach(([a, b]) => add('pl-fg-' + a + b, 1, 60, T('თითები', 'Fingers', ' ' + a + ' · ' + b), PR, line([].concat(...[1, 2, 3].map(s => [a, b, a, b].map((f, i) => [s, f, f, 1, !i]))))));
    add('pl-same', 1, 60, T('ერთი ბგერა ორ ადგილას', 'One note in two places'), T('A სიმის მე-4 ლადი იგივეა, რაც ღია C♯. C♯ სიმის მე-3 ლადი იგივეა, რაც ღია E. შეადარე ყურით.', 'Fret 4 on the A string is the same note as open C♯. Fret 3 on the C♯ string is the same as open E. Compare them by ear.'),
      line([].concat(rep([[1, 4, 4], [2, 0, 0]], 4), rep([[2, 3, 3], [3, 0, 0]], 4))), { source: 'fact' });

    /* level 2 — scales in one position */
    const SC = T('ზევით და ქვევით თანაბარი ტემპით. თითები: ერთ პოზიციაში ერთი თითი — ერთი ლადი.', 'Up and down at an even tempo. Fingers: within one position, one finger for each fret.');
    const MAJ = r => T('მაჟორული გამა', 'Major scale', ' · ' + r), MIN = r => T('მინორული გამა', 'Minor scale', ' · ' + r);
    scale('pl-sc-a', 2, 66, MAJ('A'), SC, 9, 'major'); scale('pl-sc-am', 2, 66, MIN('Am'), SC, 9, 'minor');
    scale('pl-sc-ap', 2, 66, T('მაჟორული პენტატონიკა', 'Major pentatonic', ' · A'), SC, 9, 'penta'); scale('pl-sc-amp', 2, 66, T('მინორული პენტატონიკა', 'Minor pentatonic', ' · Am'), SC, 9, 'mpenta');
    scale('pl-sc-c', 2, 66, MAJ('C'), SC, 0, 'major'); scale('pl-sc-d', 2, 66, MAJ('D'), SC, 2, 'major'); scale('pl-sc-dm', 2, 66, MIN('Dm'), SC, 2, 'minor');
    scale('pl-sc-em', 2, 66, MIN('Em'), SC, 4, 'minor'); scale('pl-sc-g', 2, 66, MAJ('G'), SC, 7, 'major');
    scale('pl-sc-a8', 2, 60, T('გამა მერვედებით', 'Scale in eighth notes', ' · A'), T('ორი ბგერა ერთ თვლაზე: ჩაკვრა თვლაზე, ამოკვრა „და“-ზე.', 'Two notes to a count: down on the number, up on “and”.'), 9, 'major', .5);
    /* level 2 — from chord to chord */
    const CG = T('ეს გადასვლა მასწავლებლის მოძრაობიდანაა: Am → Em → F → G. ფორმები მისია, სავარჯიშო — აპის. ჯერ ოთხი ჩაკვრა აკორდზე, მერე ორი.', 'This change comes from the teacher’s chord turn: Am → Em → F → G. The shapes are his, the exercise is the app’s. First four strokes per chord, then two.');
    change('pl-ch-amem', 2, 60, ['Am', 'Em'], CG, 'draft'); change('pl-ch-emf', 2, 60, ['Em', 'F'], CG, 'draft'); change('pl-ch-fg', 2, 60, ['F', 'G'], CG, 'draft'); change('pl-ch-gam', 2, 60, ['G', 'Am'], CG, 'draft');
    const CB = T('გადასვლა „ბანი-აჭარულის“ აკორდებიდან. აქ მხოლოდ გადასვლას სწავლობ, რითმის გარეშე.', 'A change from the chords of “Bani-Acharuli”. Here you learn only the change, without the rhythm.');
    change('pl-ch-dmbb', 2, 60, ['Dm', 'B♭'], CB, 'draft'); change('pl-ch-bbc', 2, 60, ['B♭', 'C'], CB, 'draft'); change('pl-ch-cdm', 2, 60, ['C', 'Dm'], CB, 'draft');
    change('pl-ch-ade', 2, 60, ['A', 'D', 'E'], T('სამი მაჟორული აკორდი დაბალ ლადებზე. ჯერ ოთხი ჩაკვრა აკორდზე, მერე ორი.', 'Three major chords on the low frets. First four strokes per chord, then two.'));

    /* level 3 — a chord note by note */
    const AR = T('აკორდს მთლიანად იჭერ, სიმებს კი სათითაოდ უკრავ. თითები აკორდის ბოლომდე ადგილზე რჩება.', 'Hold the whole chord and play its strings one at a time. The fingers stay down until the chord changes.');
    broken('pl-ar-up', 3, 66, ['Am', 'Em', 'F', 'G'], [1, 2, 3, 2], .5, 4, T('აკორდი ნოტ-ნოტ: ზევით და უკან', 'Chord note by note: up and back'), AR, 'draft');
    broken('pl-ar-dn', 3, 66, ['Am', 'Em', 'F', 'G'], [3, 2, 1, 2], .5, 4, T('აკორდი ნოტ-ნოტ: ქვევით და უკან', 'Chord note by note: down and back'), AR, 'draft');
    broken('pl-ar-34', 3, 80, ['Dm', 'B♭', 'C', 'Dm'], [1, 2, 3], 1, 3, T('აკორდი ნოტ-ნოტ: სამ თვლაზე', 'Chord note by note: in three'), AR, 'draft');
    broken('pl-ar-ade', 3, 72, ['A', 'D', 'E', 'A'], [1, 3, 2, 3], .5, 4, T('აკორდი ნოტ-ნოტ: ბანი და ორი ხმა', 'Chord note by note: the bass and two voices'), AR);
    broken('pl-ar-min', 3, 66, ['Am', 'Dm', 'E', 'Am'], [1, 2, 3, 2], .5, 4, T('აკორდი ნოტ-ნოტ', 'Chord note by note', ': Am – Dm – E'), AR);
    /* level 3 — accents and syncopation (open strings) */
    const E8 = acc => Array.from({ length: 8 }, (_, i) => [i / 2, i % 2 ? 'U' : 'D', .5, acc.includes(i)]);
    beat('pl-rh-off', 3, 66, T('მხოლოდ „და“-ზე', 'Only on “and”'), T('ჯერ თვლაც და „და“-ც, მერე მხოლოდ ამოკვრა „და“-ზე. ხელი თვლაზე ჰაერში ჩადის.', 'First both the number and the “and”, then only the up stroke on “and”. On the number the hand goes down in the air.'),
      rep([E8([0]), [.5, 1.5, 2.5, 3.5].map(t => [t, 'U', .5])], 3));
    beat('pl-rh-acc', 3, 66, T('მოძრავი აქცენტი', 'The moving accent'), T('მერვედები თანაბარია, აქცენტი კი ყოველ ტაქტში ერთი თვლით გვიან მოდის: 1, 2, 3, 4.', 'The eighths stay even while the accent comes one count later in every bar: 1, 2, 3, 4.'), rep([E8([0]), E8([2]), E8([4]), E8([6])], 2));
    beat('pl-rh-332', 3, 66, T('აქცენტი 3 + 3 + 2', 'Accents 3 + 3 + 2'), T('რვა მერვედი დაჯგუფებულია ასე: სამი, სამი, ორი. ითვალე 1-2-3, 1-2-3, 1-2.', 'Eight eighths grouped as three, three and two. Count 1-2-3, 1-2-3, 1-2.'), rep([E8([0, 3, 6])], 6));
    beat('pl-rh-dot', 3, 66, T('წერტილიანი მეოთხედი', 'The dotted quarter'), T('გრძელი ბგერა თვლანახევარს გრძელდება, მოკლე „და“-ზე მოდის.', 'The long note lasts a count and a half, the short one comes on “and”.'), rep([[[0, 'D', 1.5, 1], [1.5, 'U', .5], [2, 'D', 1.5, 1], [3.5, 'U', .5]]], 6));
    beat('pl-rh-one', 3, 66, T('ცარიელი პირველი თვლა', 'The empty first count'), T('პირველ თვლაზე სიჩუმეა, შენ „და“-ზე შემოდიხარ. მეტრონომი თვლას გიჩვენებს.', 'The first count is silent and you come in on “and”. The metronome shows the count.'), rep([[[.5, 'U', .5], [1, 'D', 1, 1], [2, 'D', .5], [2.5, 'U', .5], [3, 'D', 1, 1]]], 6));
    beat('pl-rh-tri', 3, 60, T('ორი და სამი ერთ თვლაზე', 'Two and three to a count'), T('ერთ ტაქტში თვლა ორად იყოფა, მეორეში — სამად. თვლის სიჩქარე არ იცვლება.', 'In one bar the count splits in two, in the next one in three. The count itself keeps its speed.'),
      rep([E8([0, 2, 4, 6]), Array.from({ length: 12 }, (_, i) => [i / 3, i % 2 ? 'U' : 'D', 1 / 3, i % 3 === 0])], 3));
    /* level 3 — the teacher's chord turn in his rhythms */
    const GE = T('აკორდებიც და რითმიც მასწავლებლისაა. ერთად სავარჯიშოდ აპმა ააწყო: ერთ აკორდზე ორი რითმი.', 'Both the chords and the rhythm are the teacher’s. The app put them together as an exercise: two rhythms on every chord.');
    inRhythm('pl-ge-ach', 3, 60, ['Am', 'Em', 'F', 'G'], 'acharuli', T('აჭარული', 'Acharuli', ' · Am → Em → F → G'), GE);
    inRhythm('pl-ge-mti', 3, 44, ['Am', 'Em', 'F', 'G'], 'mtiuluri', T('მთიულური', 'Mtiuluri', ' · Am → Em → F → G'), GE);

    /* level 4 — the whole neck */
    const OS = T('მთელი ოქტავა ერთ სიმზე. ხელი მხოლოდ მაშინ გადააქვს, როცა შემდეგი ლადი თითებს ვეღარ სწვდება.', 'A whole octave on one string. Move the hand only when the next fret is out of reach.');
    [1, 2, 3].forEach(s => { const u = oneString(s, [0, 2, 4, 5, 7, 9, 11, 12]); add('pl-nk-' + 'ace'[s - 1], 3, 66, T('გამა ერთ სიმზე', 'Scale on one string', ' · ' + TH.stringName(s)), OS, line(u.concat(u.slice(0, -1).reverse()).map((n, i, a) => n.concat(i === a.length - 1 ? 2 : 1, i % 4 === 0))), { sections: [sec(...UP(), 0, 8), sec(...DOWN(), 8, 16)] }); });
    add('pl-nk-oct', 3, 60, T('ღია სიმი და მე-12 ლადი', 'The open string and fret 12'), T('მე-12 ლადი იმავე ნოტს ერთი ოქტავით მაღლა იძლევა. დაუკარი ორივე და შეადარე.', 'Fret 12 gives the same note one octave higher. Play both and compare.'),
      line([].concat(...[1, 2, 3].map(s => [[s, 0, 0, 1, 1], [s, 12, 1], [s, 0, 0], [s, 12, 1]]))), { source: 'fact' });
    add('pl-nk-same', 3, 60, T('ერთი ბგერა სამ ადგილას', 'One note in three places'), T('E, F♯ და A სამივე სიმზე. ბგერა ერთი და იგივეა, ხელის ადგილი — სხვადასხვა.', 'E, F♯ and A on all three strings. The note is the same, the place of the hand is not.'),
      line([].concat(...[[0, 3, 7], [2, 5, 9], [5, 8, 12]].map(([e, c, a]) => [[3, e, e ? 1 : 0, 1, 1], [2, c, 1], [1, a, 1], [2, c, 1]]))), { source: 'fact' });
    const PS = T('ოთხი თითი ოთხ ლადზე, მერე მთელი ხელი შემდეგ პოზიციაზე გადადის: ლადები 1–4, 5–8, 9–12.', 'Four fingers on four frets, then the whole hand moves to the next position: frets 1–4, 5–8, 9–12.');
    [1, 3].forEach(s => add('pl-nk-pos' + s, 3, 66, T('სამი პოზიცია', 'Three positions', ' · ' + TH.stringName(s)), PS, line(Array.from({ length: 12 }, (_, i) => [s, i + 1, i % 4 + 1, 1, i % 4 === 0])), { sections: [0, 1, 2].map(k => sec(['I', 'V', 'IX'][k], ['I', 'V', 'IX'][k], k * 4, k * 4 + 4)) }));
    const A = path(9, 'major'), pick = (idx, last) => line(idx.map((k, i) => A[k].concat(i === idx.length - 1 ? last : .5, i % 4 === 0)), true);
    add('pl-nk-3rd', 4, 60, T('გამა ტერციებით', 'Scale in thirds', ' · A'), T('გამის ყოველ საფეხურს მისი ტერცია მოჰყვება: 1–3, 2–4, 3–5 …', 'Every degree of the scale is followed by its third: 1–3, 2–4, 3–5 …'), pick([0, 2, 1, 3, 2, 4, 3, 5, 4, 6, 5, 7, 7, 5, 6, 4, 5, 3, 4, 2, 3, 1, 2, 0, 0], 4));
    add('pl-nk-4s', 4, 60, T('გამა ოთხეულებით', 'Scale in groups of four', ' · A'), T('ოთხი ბგერა ყოველი საფეხურიდან: 1-2-3-4, 2-3-4-5, 3-4-5-6 …', 'Four notes from every degree: 1-2-3-4, 2-3-4-5, 3-4-5-6 …'), pick([].concat(...[0, 1, 2, 3, 4].map(k => [k, k + 1, k + 2, k + 3]), [7]), 2));
    /* level 4 — the colours of the scales */
    const MO = T('ზევით და ქვევით ნელა. მოუსმინე, რომელი საფეხური აძლევს გამას თავის ხასიათს.', 'Slowly up and down. Listen for the degree that gives the scale its character.');
    [['dor', 2, 'dorian', 'დორიული', 'Dorian', 'D'], ['phr', 4, 'phrygian', 'ფრიგიული', 'Phrygian', 'E'], ['lyd', 2, 'lydian', 'ლიდიური', 'Lydian', 'D'], ['mix', 4, 'mixo', 'მიქსოლიდიური', 'Mixolydian', 'E'], ['har', 9, 'harm', 'ჰარმონიული მინორი', 'Harmonic minor', 'A'], ['mel', 9, 'mel', 'მელოდიური მინორი', 'Melodic minor', 'A'], ['who', 9, 'whole', 'მთელტონიანი გამა', 'Whole-tone scale', 'A'], ['chr', 9, 'chrom', 'ქრომატიული გამა', 'Chromatic scale', 'A']]
      .forEach(([k, r, kind, ka, en, nm]) => scale('pl-md-' + k, 3, 66, T(ka, en, ' · ' + nm), MO, r, kind));

    /* level 5 — chord progressions */
    const FN = T('ტონიკა, სუბდომინანტა, დომინანტა და ისევ ტონიკა — ჰარმონიის მთავარი წრე. ყოველ აკორდზე ერთი ტაქტი.', 'Tonic, subdominant, dominant and the tonic again — the main circle of harmony. One bar on every chord.');
    prog('pl-pg-a', 3, 66, ['A', 'D', 'E', 'A'], 3, FN); prog('pl-pg-d', 3, 66, ['D', 'G', 'A', 'D'], 3, FN); prog('pl-pg-g', 3, 66, ['G', 'C', 'D', 'G'], 3, FN); prog('pl-pg-am', 3, 66, ['Am', 'Dm', 'E', 'Am'], 3, FN);
    const PP = T('ოთხი აკორდი, რომელზეც ბევრი სიმღერაა აგებული. ყოველ აკორდზე ერთი ტაქტი.', 'Four chords that many songs are built on. One bar on every chord.');
    prog('pl-pg-pop', 3, 72, ['Am', 'F', 'C', 'G'], 3, PP); prog('pl-pg-50', 3, 72, ['C', 'Am', 'F', 'G'], 3, PP);
    prog('pl-pg-and', 4, 72, ['Am', 'G', 'F', 'E'], 3, T('ანდალუსიური კადანსი: აკორდები საფეხურ-საფეხურ ქვევით ჩადის და დომინანტაზე ჩერდება.', 'The Andalusian cadence: the chords step down one degree at a time and stop on the dominant.'));
    prog('pl-pg-sec', 4, 66, ['C', 'A7', 'Dm', 'G7'], 3, T('A7 მეორადი დომინანტაა: ის Dm-ისკენ მიდის, როგორც G7 — C-სკენ.', 'A7 is a secondary dominant: it leads to Dm just as G7 leads to C.'));

    /* level 6 — jazz */
    const JZ = T('ჯაზის მთავარი გადასვლა ii – V – I. ბოლო აკორდზე ორი ტაქტია.', 'The main jazz progression, ii – V – I. The last chord gets two bars.');
    [['c', ['Dm7', 'G7', 'Cmaj7', 'Cmaj7']], ['g', ['Am7', 'D7', 'Gmaj7', 'Gmaj7']], ['a', ['Bm7', 'E7', 'Amaj7', 'Amaj7']]].forEach(([k, c]) => prog('pl-jz-251' + k, 4, 66, c, 3, JZ, same('ii – V – I · ' + k.toUpperCase())));
    prog('pl-jz-turn', 4, 66, ['Cmaj7', 'Am7', 'Dm7', 'G7'], 3, T('წრე, რომელიც თავიდან იწყება: G7 ისევ პირველ აკორდთან გაბრუნებს.', 'A circle that starts over: G7 leads you back to the first chord.'), same('I – vi – ii – V · C'));
    prog('pl-jz-blues', 4, 76, ['A7', 'A7', 'A7', 'A7', 'D7', 'D7', 'A7', 'A7', 'E7', 'D7', 'A7', 'E7'], 1, T('ბლუზის თორმეტი ტაქტი სამი აკორდით: A7, D7, E7.', 'The twelve bars of the blues with three chords: A7, D7, E7.'), T('12-ტაქტიანი ბლუზი', 'Twelve-bar blues', ' · A'));
    const SW = T('სვინგი: პირველი ბგერა გრძელია, მეორე მოკლე. თვლა სამად იყოფა და შუა ნაწილს გამოტოვებ.', 'Swing: the first note is long, the second short. The count splits in three and you leave out the middle part.');
    scale('pl-jz-bl', 4, 76, T('ბლუზის გამა სვინგით', 'Blues scale with swing', ' · A'), SW, 9, 'mblues', 0, true); scale('pl-jz-pe', 4, 76, T('პენტატონიკა სვინგით', 'Pentatonic with swing', ' · A'), SW, 9, 'penta', 0, true);
    scale('pl-jz-mx', 4, 76, T('მიქსოლიდიური სვინგით', 'Mixolydian with swing', ' · E'), SW, 4, 'mixo', 0, true);
    return out.map(l => Object.assign({}, l));
  }

  /* ---------- the units ---------- */
  const LSN = ids => ids.split(' ').map(id => ({ kind: 'lesson', id: 'pl-' + id })), TIPS = ids => ids.split(' ').map(id => ({ kind: 'tip', id }));
  const ADV = ids => ids.split(' ').map(id => ({ kind: 'adv', id })), EAR = ids => ids.split(' ').map(id => ({ kind: 'ear', id })), RH = ids => ids.split(' ').map(id => ({ kind: 'rhythm', id }));
  const U = (id, lv, ka, en, steps, o) => Object.assign({ id, lv, plus: true, title: { ka, en }, steps }, o);
  /* premium: the same rule as the course — level 1 practice and all the theory are free, practice from level 2 up is Premium.
     The teacher's other rhythms were free before they came onto the path, so their unit stays free. */
  const units = () => [
    U('p-open', 1, 'ღია სიმები', 'Open strings', LSN('open-each open-pairs open-skip open-long open-rest open-bass')),
    U('p-frets', 1, 'პირველი ლადები', 'The first frets', LSN('fr-a fr-c fr-e fg-12 fg-13 fg-24 fg-34 same')),
    U('p-how', 1, 'როგორ ვივარჯიშო', 'How to practise', TIPS('press nails sore listen tempo loop record daily'), { theory: true }),
    U('p-scales', 2, 'გამები ერთ პოზიციაში', 'Scales in one position', LSN('sc-a sc-am sc-ap sc-amp sc-c sc-d sc-dm sc-em sc-g sc-a8'), { premium: true }),
    U('p-chtips', 2, 'აკორდის აღება', 'Taking a chord', TIPS('shapefirst change minute wrist zone barre'), { theory: true }),
    U('p-changes', 2, 'აკორდიდან აკორდზე', 'From chord to chord', LSN('ch-amem ch-emf ch-fg ch-gam ch-dmbb ch-bbc ch-cdm ch-ade'), { premium: true }),
    U('p-rhythms', 3, 'მასწავლებლის სხვა რითმები', 'More of the teacher’s rhythms', RH('tushuri tushuri-pause khorumi-2 mtiuluri-2')),
    U('p-broken', 3, 'აკორდი ნოტ-ნოტ', 'Chord note by note', LSN('ar-up ar-dn ar-34 ar-ade ar-min'), { premium: true }),
    U('p-accents', 3, 'აქცენტი და სინკოპა', 'Accents and syncopation', LSN('rh-off rh-acc rh-332 rh-dot rh-one rh-tri'), { premium: true }),
    U('p-turn', 3, 'ქართული მოძრაობა რითმით', 'The Georgian turn in rhythm', LSN('ge-ach ge-mti'), { premium: true }),
    U('p-depth', 4, 'გამები და ინტერვალები სიღრმეში', 'Scales and intervals in depth', ADV('iv2 modes metre').concat(EAR('iv:1 iv:2 iv:3 mode:1 mode:2 tri:1')), { theory: true }),
    U('p-neck', 4, 'ტარი თავიდან ბოლომდე', 'The neck from end to end', LSN('nk-a nk-c nk-e nk-oct nk-same nk-pos1 nk-pos3 nk-3rd nk-4s'), { premium: true }),
    U('p-colours', 4, 'გამების ფერები', 'The colours of the scales', LSN('md-dor md-phr md-lyd md-mix md-har md-mel md-who md-chr'), { premium: true }),
    U('p-harmony', 5, 'ჰარმონიის კურსი', 'The harmony course', ADV('sevenths function voice nct modulation chromatic form counterpoint'), { theory: true }),
    U('p-harmear', 5, 'სმენა: აკორდები და კადანსები', 'Ear: chords and cadences', EAR('tri:2 tri:3 cad:1 cad:2 cad:3 dict:1'), { theory: true }),
    U('p-progs', 5, 'აკორდების მოძრაობა', 'Chord progressions', LSN('pg-a pg-d pg-g pg-am pg-pop pg-50 pg-and pg-sec'), { premium: true }),
    U('p-jazz', 6, 'ჯაზის სკოლა', 'The jazz school', ADV('symbols iivi chordscale voicings subs blues bebop swing forms improv'), { theory: true }),
    U('p-jazzear', 6, 'სმენა: ჯაზი', 'Ear: jazz', EAR('sev:1 sev:2 sev:3 mode:3 prog:1 prog:2 prog:3 dict:2 dict:3'), { theory: true }),
    U('p-jazzplay', 6, 'ჯაზი ფანდურზე', 'Jazz on the fanduri', LSN('jz-251c jz-251g jz-251a jz-turn jz-blues jz-pe jz-bl jz-mx'), { premium: true })
  ];
  PD.curriculum.extend(units);
  PD.lessons.provide(lessons);
  return { units, lessons, SHAPES: SH };
})();
