// Chromatic tuner: any note, any instrument, the voice too. Nothing is expected here, so the
// detector gets no hint about the strings; the nearest note of the scale is named.
import { h, esc, median } from './ui.js';
import { Meter } from '../view/meter.js';

const L = {
  ka: { title: 'ქრომატული ტიუნერი', start: 'ჩართე მიკროფონი', stop: 'გაჩერება',
    idle: 'დაუკარი ან იმღერე ნებისმიერი ნოტი', listening: 'გისმენ…', ok: 'ზუსტია', low: 'დაბალია', high: 'მაღალია',
    heard: 'ბოლო ნოტები', heardNone: 'აქ გამოჩნდება ნოტები, რომლებსაც დაიჭერ', graph: 'ბგერის სიმაღლე ბოლო 8 წამში', a4: 'A4 = {v} ჰც', hz: 'ჰც' },
  en: { title: 'Chromatic tuner', start: 'Turn on microphone', stop: 'Stop',
    idle: 'Play or sing any note', listening: 'Listening…', ok: 'In tune', low: 'Too low', high: 'Too high',
    heard: 'Last notes', heardNone: 'The notes you hold will appear here', graph: 'Pitch over the last 8 seconds', a4: 'A4 = {v} Hz', hz: 'Hz' },
};
const SPAN = 8000;        // ms of pitch kept on the graph
const HOLD = 260;         // ms a note must last to be listed
const SILENCE = 350;      // ms the last reading stays after the sound ends

export function create(ctx) {
  const tr = (k, v) => ctx.tr(L, k, v);
  let mic = null, det = null, timer = 0, raf = 0, last = 0, recent = [], track = [], heard = [], held = null, lastAt = 0, centre = 64;
  const el = h(`<div class="tool chromatic wide">
    <div class="cr-main">
      <div class="cr-dial"><svg class="gauge" viewBox="0 0 360 208" aria-hidden="true"></svg>
        <div class="cr-read"><strong class="cr-note"></strong><span class="cr-sub"></span></div></div>
      <p class="cr-status" aria-live="polite"></p>
      <button type="button" class="btn-primary wide-btn" data-act="mic"></button>
    </div>
    <div class="cr-side">
      <h3 class="sub-h cr-gh"></h3>
      <canvas class="cr-graph" aria-hidden="true"></canvas>
      <h3 class="sub-h cr-hh"></h3>
      <div class="cr-heard"></div>
    </div>
  </div>`);
  const $ = (s) => el.querySelector(s);
  const gauge = new Meter($('.gauge')), cv = $('.cr-graph'), g = cv.getContext('2d');
  const name = (m) => { const n = ctx.model.name(m); return { main: ctx.lang() === 'ka' ? n.ka : n.latin, oct: n.octave, sci: n.latin + n.octave }; };
  const cents = (c) => `${c > 0.05 ? '+' : c < -0.05 ? '−' : '±'}${Math.abs(c).toFixed(Math.abs(c) < 10 ? 1 : 0)}¢`;
  const tol = () => ctx.S.tol;

  function texts() {
    $('[data-act="mic"]').textContent = mic ? '■ ' + tr('stop') : tr('start');
    $('.cr-gh').textContent = tr('graph'); $('.cr-hh').textContent = tr('heard');
    if (!heard.length) $('.cr-heard').innerHTML = `<p class="fine-note">${esc(tr('heardNone'))}</p>`;
    else $('.cr-heard').innerHTML = heard.map((x) => `<span class="${Math.abs(x.c) <= tol() ? 'ok' : ''}"><b>${esc(name(x.m).sci)}</b>${cents(x.c)}</span>`).join('');
  }
  function quiet() {
    el.dataset.band = ''; gauge.set(null, mic ? 'dim' : 'idle', false);
    $('.cr-note').textContent = '—'; $('.cr-sub').textContent = tr('a4', { v: ctx.S.a4 });
    $('.cr-status').textContent = tr(mic ? 'listening' : 'idle');
  }
  function endHeld() {
    if (held && held.t1 - held.t0 >= HOLD) { heard.unshift({ m: held.m, c: median(held.c) }); heard.length = Math.min(heard.length, 8); texts(); }
    held = null;
  }
  function tick() {
    if (!mic) return;
    const now = performance.now(), r = det.analyze(mic.read());
    const good = r.freq > 0 && r.clarity > 0.9 && r.rms > 0.0015;
    if (!good) {
      recent = []; track.push({ t: now, m: null });
      if (now - lastAt > SILENCE && lastAt) { lastAt = 0; endHeld(); quiet(); }
      return;
    }
    recent.push(ctx.model.freqToMidi(r.freq)); if (recent.length > 5) recent.shift();
    if (recent.length < 3) return;                       // one odd frame never names a note
    const m = median(recent), note = Math.round(m), c = (m - note) * 100, a = Math.abs(c), n = name(note);
    lastAt = now; track.push({ t: now, m });
    if (!held || held.m !== note) { endHeld(); held = { m: note, t0: now, t1: now, c: [] }; }
    held.t1 = now; held.c.push(c);
    el.dataset.band = a <= tol() ? 'ok' : a <= 15 ? 'near' : 'far';
    gauge.set(c, 'live', a <= tol());
    $('.cr-note').innerHTML = `${esc(n.main)}<i>${n.oct}</i>`;
    $('.cr-sub').textContent = `${cents(c)} · ${r.freq.toFixed(1)} ${tr('hz')}`;
    $('.cr-status').textContent = (a <= tol() ? '✓ ' : c < 0 ? '↑ ' : '↓ ') + tr(a <= tol() ? 'ok' : c < 0 ? 'low' : 'high');
  }
  function draw(now) {
    const d = Math.min(3, window.devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), hh = Math.round(cv.clientHeight * d);
    if (!w || !hh) return;
    if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
    while (track.length && now - track[0].t > SPAN) track.shift();
    const live = track.filter((p) => p.m != null);
    if (live.length) centre += (median(live.slice(-40).map((p) => p.m)) - centre) * 0.08;
    const half = 6.5, left = 38 * d, y = (m) => hh / 2 - ((m - centre) / half) * (hh / 2), x = (t) => left + (1 - (now - t) / SPAN) * (w - left - 6 * d);
    g.clearRect(0, 0, w, hh); g.font = `${11 * d}px Inter, system-ui, sans-serif`; g.textBaseline = 'middle';
    for (let m = Math.ceil(centre - half); m <= centre + half; m++) {
      const n = name(m).sci, plain = n.length === 2;
      g.fillStyle = plain ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.05)'; g.fillRect(left, Math.round(y(m)), w - left, Math.max(1, d * 0.75));
      if (plain && y(m) > 8 * d && y(m) < hh - 8 * d) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText(n, 8 * d, y(m)); }
    }
    g.lineWidth = 2.5 * d; g.lineCap = g.lineJoin = 'round';
    for (let i = 1; i < track.length; i++) {
      const p = track[i - 1], q = track[i]; if (p.m == null || q.m == null || Math.abs(p.m - q.m) > 1.5 || q.t - p.t > 200) continue;
      g.strokeStyle = Math.abs(q.m - Math.round(q.m)) * 100 <= tol() ? '#62CC9B' : '#D5A778';
      g.beginPath(); g.moveTo(x(p.t), y(p.m)); g.lineTo(x(q.t), y(q.m)); g.stroke();
    }
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    gauge.step(Math.min(0.05, last ? (t - last) / 1000 : 0.016)); last = t; draw(performance.now());
  }
  async function toggle() {
    if (mic) { stop(); return; }
    const m = await ctx.mic(); if (!m) return;
    mic = m; det = ctx.detector(mic.sampleRate, { minFreq: 55, maxFreq: 1800 });
    recent = []; track = []; last = 0; ctx.keepAwake(true);
    timer = setInterval(tick, 33); raf = requestAnimationFrame(frame); texts(); quiet();
  }
  function stop() {
    clearInterval(timer); cancelAnimationFrame(raf); timer = raf = 0; endHeld();
    if (mic) { ctx.releaseMic(); ctx.keepAwake(false); } mic = null; lastAt = 0; texts(); quiet(); gauge.step(1);
  }
  $('[data-act="mic"]').addEventListener('click', toggle);
  return { el, title: () => tr('title'), open() { gauge.setTolerance(tol()); texts(); if (!mic) quiet(); requestAnimationFrame(() => draw(performance.now())); }, close() { stop(); } };
}
