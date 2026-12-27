// Tuning journal: when each string was last tuned and how far it had moved by the next time.
// Everything comes from the tuner's own readings and stays on the device.
import { h, esc, dateLabel } from './ui.js';
import { drifts, mostRestless } from '../journal.js';

const L = {
  ka: { title: 'აწყობის დღიური', empty: 'ჯერ ცარიელია. ააწყე ფანდური ტიუნერით და აქ გამოჩნდება, როდის ააწყე და რამდენით გადავიდა სიმი შემდეგ ჯერამდე.',
    last: 'ბოლოს აეწყო', never: 'ჯერ არა', moved: 'საშუალოდ გადადის', few: 'ცოტა მონაცემია', list: 'ბოლო აწყობები', found: 'დახვდა', kept: 'დარჩა',
    most: 'ყველაზე მეტად სიმი {n} გადადის: საშუალოდ {c}.', legend: 'ზედა რიცხვი — როგორ დახვდა სიმი, ქვედა — როგორ დატოვე (ცენტი).',
    clear: 'დღიურის გასუფთავება', sure: 'შეეხე კიდევ ერთხელ დასადასტურებლად', device: 'დღიური მხოლოდ ამ მოწყობილობაზე ინახება.', string: 'სიმი {n}' },
  en: { title: 'Tuning journal', empty: 'Nothing here yet. Tune your fanduri with the tuner, and this page will show when you tuned it and how far each string had moved by the next time.',
    last: 'Last tuned', never: 'not yet', moved: 'Moves on average', few: 'not enough data', list: 'Recent tunings', found: 'found at', kept: 'left at',
    most: 'String {n} moves the most: {c} on average.', legend: 'The upper number is how the string was found, the lower one how you left it (cents).',
    clear: 'Clear the journal', sure: 'Tap again to confirm', device: 'The journal is kept on this device only.', string: 'String {n}' },
};

export function create(ctx) {
  const tr = (k, v) => ctx.tr(L, k, v);
  let sure = 0;
  const el = h('<div class="tool journal"></div>');
  const fmt = (c) => (c == null ? '—' : `${c > 0 ? '+' : c < 0 ? '−' : ''}${Math.abs(c).toFixed(Math.abs(c) < 10 ? 1 : 0)}`);
  const when = (t, long) => dateLabel(t, { time: true, short: !long });
  function render() {
    const list = ctx.journal.entries;
    if (!list.length) { el.innerHTML = `<div class="jr-empty"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></svg><p>${esc(tr('empty'))}</p></div><p class="fine-note">${esc(tr('device'))}</p>`; return; }
    const name = (i) => { const s = ctx.model.strings[i]; return ctx.lang() === 'ka' ? s.ka : s.latin; };
    const most = mostRestless(list);
    el.innerHTML = `<div class="jr-strs">${[0, 1, 2].map((i) => {
      const done = [...list].reverse().find((e) => e.e[i] != null), d = drifts(list, i), avg = d.length ? d.reduce((n, x) => n + x.c, 0) / d.length : null;
      return `<div><strong>${esc(name(i))}</strong><small>${esc(tr('string', { n: i + 1 }))}</small><span>${esc(tr('last'))}</span><b>${done ? esc(when(done.u)) : esc(tr('never'))}</b><span>${esc(tr('moved'))}</span><b>${avg == null ? esc(tr('few')) : fmt(avg) + '¢'}</b></div>`;
    }).join('')}</div>
    ${most ? `<p class="jr-most">${esc(tr('most', { n: most.i + 1, c: fmt(most.avg) + '¢' }))}</p>` : ''}
    <h3 class="sub-h">${esc(tr('list'))}</h3>
    <ul class="jr-list">${[...list].reverse().slice(0, 30).map((e) => `<li><time>${esc(when(e.t, true))}</time>${[0, 1, 2].map((i) => `<span aria-label="${esc(name(i))}: ${esc(tr('found'))} ${fmt(e.s[i])}, ${esc(tr('kept'))} ${fmt(e.e[i])}"><i>${fmt(e.s[i])}</i><b class="${e.e[i] != null ? 'ok' : ''}">${fmt(e.e[i])}</b></span>`).join('')}</li>`).join('')}</ul>
    <p class="fine-note">${esc(tr('legend'))} ${esc(tr('device'))}</p>
    <button type="button" class="btn-ghost bordered sm" data-act="clear">${esc(tr(sure ? 'sure' : 'clear'))}</button>`;
  }
  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-act="clear"]')) return;
    if (!sure) sure = 1; else { sure = 0; ctx.journal.clear(); }
    render();
  });
  return { el, title: () => tr('title'), open() { sure = 0; render(); }, close() {} };
}
