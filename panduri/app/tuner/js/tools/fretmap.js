// Fret map: every fret of every string against its own open string. A fret n must sound exactly
// n semitones above the open string, so the instrument does not have to be in tune: only the
// difference between the two readings matters.
import { h, esc, median, Ring, dateLabel } from './ui.js';

const L = {
  ka: { title: 'ლადების რუკა', start: 'დაწყება', stop: 'გაჩერება', resume: 'გაგრძელება', skip: 'გამოტოვება', clear: 'რუკის გასუფთავება', sure: 'შეეხე კიდევ ერთხელ დასადასტურებლად',
    hint: 'ჯერ ღია სიმი, მერე ლადები რიგრიგობით. ყოველ ლადზე ერთხელ ჩამოკარი და აცადე ჟღერა. ნებისმიერ უჯრას რომ შეეხო, იმ ლადს თავიდან გაზომავს.',
    press: 'დააჭირე ლადს მსუბუქად, მის გვერდით: ძლიერი დაჭერა ბგერას ამაღლებს.',
    now_open: 'სიმი {n}: ჩამოკარი ღია სიმი', now_fret: 'სიმი {n}: ლადი {f}', wrong: 'სხვა ნოტი ისმის — ველოდები ლადს {f}', done: 'სამივე სიმი გაზომილია',
    within: 'ზუსტი ლადები (±5¢)', worst: 'ყველაზე დიდი გადახრა', at: 'სიმი {n}, ლადი {f}', saved: 'გაზომილია: {d}', of: '{a} / {b}',
    grows: 'სიმი {n}: გადახრა ლადიდან ლადამდე იზრდება. ჯერ ხარაკი შეამოწმე ხელსაწყოში „ინტონაცია“.' },
  en: { title: 'Fret map', start: 'Start', stop: 'Stop', resume: 'Continue', skip: 'Skip', clear: 'Clear the map', sure: 'Tap again to confirm',
    hint: 'First the open string, then fret after fret. Pluck each one once and let it ring. Tap any cell to measure that fret again.',
    press: 'Press lightly, close to the fret: pressing hard makes the note sharp.',
    now_open: 'String {n}: pluck the open string', now_fret: 'String {n}: fret {f}', wrong: 'I hear another note — waiting for fret {f}', done: 'All three strings are measured',
    within: 'Accurate frets (±5¢)', worst: 'Largest deviation', at: 'string {n}, fret {f}', saved: 'Measured: {d}', of: '{a} / {b}',
    grows: 'String {n}: the deviation grows from fret to fret. Check the bridge first, with the “Intonation” tool.' },
};
const FRETS = 17, OK = 5, WARN = 12, NEAR = 70 /* cents: hand-set frets are up to 50 off */, KEY = 'sami-simi:frets';
const blank = () => [0, 1, 2].map(() => Array(FRETS + 1).fill(null));

/** the next cell without a reading, along the string and then on the next one */
export function nextCell(cells, s, f) {
  for (let k = 0; k < 3 * (FRETS + 1); k++) {
    if (++f > FRETS) { f = 0; s = (s + 1) % 3; }
    if (cells[s][f] == null) return { s, f };
  }
  return null;
}
/** summary of the frets measured so far (cents relative to each open string) */
export function summary(cells) {
  let all = 0, ok = 0, worst = null; const grows = [];
  cells.forEach((row, s) => {
    const v = row.map((c, f) => ({ c, f, s })).filter((x) => x.f > 0 && x.c != null);
    all += v.length; ok += v.filter((x) => Math.abs(x.c) <= OK).length;
    for (const x of v) if (!worst || Math.abs(x.c) > Math.abs(worst.c)) worst = x;
    const low = v.filter((x) => x.f <= 5), high = v.filter((x) => x.f >= 13);
    if (low.length >= 3 && high.length >= 3) {
      const d = median(high.map((x) => x.c)) - median(low.map((x) => x.c));
      if (Math.abs(d) >= 10) grows.push(s);
    }
  });
  return { all, ok, worst, grows };
}

export function create(ctx) {
  const tr = (k, v) => ctx.tr(L, k, v);
  let cells = blank(), at = 0, cur = { s: 0, f: 0 }, open = [null, null, null], mic = null, det = null, timer = 0, slow = 0, peak = 0, skip = 0, wrong = 0, struck = false, sure = 0;
  // the open string may have moved since the last visit: in every listening session it is read again first
  const ring = new Ring();
  let fresh = [false, false, false], want = null;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (v && Array.isArray(v.c) && v.c.length === 3) {
      cells = v.c.map((r) => Array.from({ length: FRETS + 1 }, (_, f) => (Number.isFinite(r && r[f]) ? r[f] : null)));
      open = cells.map((r) => r[0]); at = +v.t || 0; cur = nextCell(cells, 2, FRETS);
    }
  } catch (e) { /* start with an empty map */ }
  const el = h(`<div class="tool fretmap wide">
    <p class="tool-hint"></p>
    <p class="fm-now" aria-live="polite"></p>
    <div class="fm-btns"><button type="button" class="btn-primary" data-act="mic"></button><button type="button" class="btn-ghost bordered" data-act="skip"></button></div>
    <div class="fm-neck"></div>
    <div class="fm-sum"></div>
    <p class="fine-note fm-grow"></p>
    <p class="fine-note fm-press"></p>
    <button type="button" class="btn-ghost bordered sm fm-clear" data-act="clear"></button>
  </div>`);
  const $ = (s) => el.querySelector(s);
  const sname = (i) => { const s = ctx.model.strings[i]; return ctx.lang() === 'ka' ? s.ka : s.latin; };
  const fmt = (c) => (Math.round(c) > 0 ? '+' : Math.round(c) < 0 ? '−' : '') + Math.abs(Math.round(c));
  const cls = (c) => (c == null ? '' : Math.abs(c) <= OK ? 'ok' : Math.abs(c) <= WARN ? 'warn' : 'bad');
  const base = (i) => ctx.model.strings[i].freq * Math.pow(2, (open[i] || 0) / 1200);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ t: at, c: cells })); } catch (e) { /* private mode */ } };

  function aim(c) {
    want = c; ring.reset(); wrong = 0;
    cur = c && c.f && mic && !fresh[c.s] ? { s: c.s, f: 0 } : c;
  }

  function neck() {
    let s = '<span class="fm-corner"></span>';
    for (let i = 0; i < 3; i++) s += `<span class="fm-str" style="--s:${i}">${esc(sname(i))}</span>`;
    for (let f = 0; f <= FRETS; f++) {
      s += `<span class="fm-num" style="--f:${f}">${f}</span>`;
      for (let i = 0; i < 3; i++) {
        const c = cells[i][f], here = cur && cur.s === i && cur.f === f;
        s += `<button type="button" class="fm-cell ${f ? cls(c) : c != null ? 'base' : ''}${here ? ' cur' : ''}" style="--s:${i};--f:${f}" data-s="${i}" data-f="${f}" aria-label="${esc(sname(i))} · ${f}${c != null && f ? ` · ${fmt(c)}¢` : ''}">${c == null ? '' : f ? fmt(c) : '✓'}</button>`;
      }
    }
    $('.fm-neck').innerHTML = s;
  }
  function render() {
    const any = cells.some((r) => r.some((c) => c != null)), sm = summary(cells);
    $('.tool-hint').textContent = tr('hint'); $('.fm-press').textContent = tr('press');
    $('.fm-now').textContent = !cur ? '✓ ' + tr('done') : wrong > 12 && cur.f ? tr('wrong', { f: cur.f }) : tr(cur.f ? 'now_fret' : 'now_open', { n: cur.s + 1, f: cur.f });
    const b = $('[data-act="mic"]'); b.textContent = mic ? '■ ' + tr('stop') : tr(any && cur ? 'resume' : 'start'); b.disabled = !cur && !mic;
    $('[data-act="skip"]').textContent = tr('skip'); $('[data-act="skip"]').hidden = !mic || !cur || !cur.f;
    neck();
    $('.fm-sum').hidden = !sm.all;
    if (sm.all) $('.fm-sum').innerHTML = `<div><span>${esc(tr('within'))}</span><b>${tr('of', { a: sm.ok, b: sm.all })}</b></div><div><span>${esc(tr('worst'))}</span><b class="${cls(sm.worst.c)}">${fmt(sm.worst.c)}¢</b><small>${esc(tr('at', { n: sm.worst.s + 1, f: sm.worst.f }))}</small></div>`;
    $('.fm-grow').textContent = [...sm.grows.map((s) => tr('grows', { n: s + 1 })), ...(at && any ? [tr('saved', { d: dateLabel(at, { year: true }) })] : [])].join(' ');
    $('.fm-clear').hidden = !any || !!mic; $('.fm-clear').textContent = tr(sure ? 'sure' : 'clear');
  }
  function put(c) {
    const { s, f } = cur;
    if (f === 0) { open[s] = c; fresh[s] = true; }
    cells[s][f] = Math.round(c * 10) / 10; at = Date.now(); save(); ctx.haptic(12);
    aim(want && want.f && f === 0 ? want : nextCell(cells, s, f)); peak = 0; struck = false;
    if (!cur) { stop(); ctx.haptic([14, 60, 14]); }
    render();
  }
  function tick() {
    if (!mic || !cur || ctx.refBusy()) return;
    const tf = (cur.f ? base(cur.s) : ctx.model.strings[cur.s].freq) * Math.pow(2, cur.f / 12);
    const r = det.analyze(mic.read(), (x) => Math.max(0.03, Math.exp(-0.5 * ((12 * Math.log2(x / tf)) / 2) ** 2)));
    if (r.rms > 0.004 && r.rms > slow * 1.8) { peak = r.rms; skip = 2; ring.reset(); struck = true; }
    slow = slow * 0.8 + r.rms * 0.2; peak = Math.max(peak, r.rms);
    if (!(r.freq > 0 && r.clarity > 0.85 && r.rms > Math.max(0.0008, peak * 0.012))) { const v = ring.quiet(); if (v != null) put(v); return; }
    if (skip > 0) { skip--; return; }                   // the attack is sharp; wait for the string to settle
    let c = 1200 * Math.log2(r.freq / tf);
    if (Math.abs(c + 1200) <= NEAR) {                   // high frets make a lower open string ring along: measure the fret itself
      const f = det.refineFundamental(r.freq * 2); if (f) c = 1200 * Math.log2(f / tf);
    }
    if (!struck) return;                                // the last note still ringing
    if (Math.abs(c) > NEAR) { ring.reset(); if (++wrong === 13) render(); return; }  // another fret
    if (wrong) { const shown = wrong > 12; wrong = 0; if (shown) render(); }
    const v = ring.push(c); if (v != null) put(v);
  }
  async function toggle() {
    if (mic) { stop(); render(); return; }
    const m = await ctx.mic(); if (!m) return;
    mic = m; det = ctx.detector(mic.sampleRate); slow = peak = skip = 0; struck = false; fresh = [false, false, false]; aim(cur); ctx.keepAwake(true);
    timer = setInterval(tick, 40); render();
  }
  function stop() { clearInterval(timer); timer = 0; if (mic) { ctx.releaseMic(); ctx.keepAwake(false); } mic = null; wrong = 0; }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act !== 'clear') sure = 0;
    if (b.dataset.f != null) {
      const s = +b.dataset.s, f = +b.dataset.f;
      aim({ s, f: cells[s][0] == null ? 0 : f }); render();
      el.querySelector(`[data-s="${s}"][data-f="${f}"]`).focus({ preventScroll: true });
    } else if (b.dataset.act === 'mic') toggle();
    else if (b.dataset.act === 'skip') { const n = nextCell(cells.map((r, i) => (i === cur.s ? r.map((c, k) => (k === cur.f ? 0 : c)) : r)), cur.s, cur.f); aim(n || cur); render(); }
    else if (b.dataset.act === 'clear') { if (!sure) sure = 1; else { sure = 0; cells = blank(); open = [null, null, null]; at = 0; aim({ s: 0, f: 0 }); save(); } render(); }
  });
  return { el, title: () => tr('title'), open() { sure = 0; render(); }, close() { stop(); } };
}
