// Tone generator: any note, held for as long as it is needed, with a fine shift in cents.
import { h, esc } from './ui.js';

const L = {
  ka: { title: 'ბგერის გენერატორი', play: 'ჩართე ბგერა', stop: 'გააჩერე', down: 'ნახევარტონით დაბლა', up: 'ნახევარტონით მაღლა',
    octave: 'ოქტავა', strings: 'ფანდურის ღია სიმები', fine: 'წვრილი გადაწევა', zero: 'ნულზე დაბრუნება', hz: 'ჰც',
    note: 'ააჟღერე ნოტი და საკრავი მასთან ერთად დაუკარი: რაც უფრო ახლოსაა, მით უფრო ნელდება ტალღა, ზუსტ აწყობაზე კი ქრება.' },
  en: { title: 'Tone generator', play: 'Play the tone', stop: 'Stop', down: 'A semitone lower', up: 'A semitone higher',
    octave: 'Octave', strings: 'Open strings of the fanduri', fine: 'Fine shift', zero: 'Back to zero', hz: 'Hz',
    note: 'Let the note sound and play your instrument along with it: the closer they are, the slower the beating, and in tune it disappears.' },
};
const LO = 36, HI = 84; // C2 … C6

export function create(ctx) {
  const tr = (k, v) => ctx.tr(L, k, v);
  let midi = 69, cents = 0;
  const el = h(`<div class="tool tone">
    <div class="tn-card">
      <button type="button" class="round" data-step="-1">−</button>
      <div class="tn-read" aria-live="polite"><strong></strong><span></span></div>
      <button type="button" class="round" data-step="1">+</button>
    </div>
    <div class="tn-notes" role="radiogroup"></div>
    <div class="field-row"><span class="lab tn-ol"></span><div class="chips tn-oct" role="radiogroup"></div></div>
    <div class="field-row"><label class="lab tn-fl" for="tnFine"></label><button type="button" class="val tn-fv"></button></div>
    <input type="range" id="tnFine" min="-50" max="50" step="1" value="0">
    <button type="button" class="btn-primary wide-btn" data-act="play"></button>
    <h3 class="sub-h"></h3>
    <div class="chips tn-strs"></div>
    <p class="fine-note"></p>
  </div>`);
  const $ = (s) => el.querySelector(s);
  const freq = () => ctx.S.a4 * Math.pow(2, (midi - 69 + cents / 100) / 12);
  const near = () => ctx.model.strings.reduce((b, s) => (Math.abs(s.midi - midi) < Math.abs(ctx.model.strings[b].midi - midi) ? s.index : b), 0);
  const label = (m) => { const n = ctx.model.name(m); return ctx.lang() === 'ka' ? n.ka : n.latin; };
  const signed = (c) => (c > 0 ? '+' : c < 0 ? '−' : '') + Math.abs(c) + ' ¢';

  function render() {
    const n = ctx.model.name(midi), on = ctx.drone.on, f = $('#tnFine');
    el.classList.toggle('on', on);
    $('.tn-read strong').innerHTML = `${esc(label(midi))}<i>${n.octave}</i>`;
    $('.tn-read span').textContent = `${freq().toFixed(2)} ${tr('hz')}`;
    $('[data-step="-1"]').setAttribute('aria-label', tr('down')); $('[data-step="1"]').setAttribute('aria-label', tr('up'));
    $('[data-step="-1"]').disabled = midi <= LO; $('[data-step="1"]').disabled = midi >= HI;
    $('.tn-notes').innerHTML = Array.from({ length: 12 }, (_, p) => `<button type="button" role="radio" aria-checked="${midi % 12 === p}" data-pc="${p}">${esc(label(60 + p))}</button>`).join('');
    $('.tn-ol').textContent = tr('octave');
    $('.tn-oct').innerHTML = [2, 3, 4, 5].map((o) => `<button type="button" role="radio" aria-checked="${n.octave === o}" data-oct="${o}">${o}</button>`).join('');
    $('.tn-fl').textContent = tr('fine'); $('.tn-fv').textContent = signed(cents); $('.tn-fv').setAttribute('aria-label', `${signed(cents)} · ${tr('zero')}`);
    f.value = cents; f.style.setProperty('--fill', cents + 50 + '%');
    $('[data-act="play"]').textContent = on ? '■ ' + tr('stop') : '▶ ' + tr('play');
    $('.sub-h').textContent = tr('strings');
    $('.tn-strs').innerHTML = ctx.model.strings.map((s) => `<button type="button" aria-pressed="${s.midi === midi}" data-midi="${s.midi}">${esc(ctx.lang() === 'ka' ? s.ka : s.latin)}${s.octave}</button>`).join('');
    $('.fine-note').textContent = tr('note');
  }
  function go(m) { midi = Math.max(LO, Math.min(HI, m)); if (ctx.drone.on) ctx.drone.to(freq(), near()); }
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset; let again = null;
    if (d.step) go(midi + +d.step);
    else if (d.pc) { go(Math.floor(midi / 12) * 12 + +d.pc); again = `[data-pc="${d.pc}"]`; }
    else if (d.oct) { go((+d.oct + 1) * 12 + (midi % 12)); again = `[data-oct="${d.oct}"]`; }
    else if (d.midi) { cents = 0; go(+d.midi); again = `[data-midi="${d.midi}"]`; }
    else if (b.classList.contains('tn-fv')) { cents = 0; go(midi); }
    else if (d.act === 'play') { if (ctx.drone.on) ctx.drone.stop(); else ctx.drone.start(freq(), near()); }
    render();
    const f = again && el.querySelector(again); if (f) f.focus({ preventScroll: true });
  });
  $('#tnFine').addEventListener('input', (e) => { cents = +e.target.value; go(midi); render(); });
  return { el, title: () => tr('title'), open() { render(); }, close() { ctx.drone.stop(); render(); } };
}
