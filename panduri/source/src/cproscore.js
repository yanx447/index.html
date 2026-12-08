/* =====================================================================
   PANDURI CREATOR PRO — the staff: the melody's notes in notation.

   The same notes the Piano Roll and the tablature edit (one store): a
   click selects a note there too, ↑ ↓ move it a semitone (Shift: an
   octave) and the tablature follows (note.transpose → tabFor), Delete
   removes it, a double click on the staff writes a natural note at the
   grid. Treble clef at sounding pitch, sharps spelled; the panduri's
   range (A3 – A5) needs at most two ledger lines below. Lengths are
   shown rounded to the nearest of 1/16 … 1/1 (the exact length is in the
   Inspector); the place of a note is its exact time.
   ===================================================================== */
PD.i18n.add({
  'cps.dock': ['სანოტო', 'Notation'], 'cps.hint': ['დააწკაპე ნოტს · ↑ ↓ ნახევარტონი · Shift+↑ ↓ ოქტავა · Delete · ორმაგი დაწკაპება — ახალი ნოტი', 'Click a note · ↑ ↓ semitone · Shift+↑ ↓ octave · Delete · double-click — a new note'],
  'cps.none': ['ამ ტრეკზე ნოტები არ არის. ორმაგი დაწკაპებით დაწერე, ან Piano Roll-ში.', 'No notes on this track. Double-click to write one, or use the Piano Roll.'],
  'cps.round': ['ხანგრძლივობა დამრგვალებულია; ზუსტი — Inspector-ში.', 'Lengths are rounded; the exact one is in the Inspector.'], 'cps.track': ['ტრეკი', 'Track'], 'cps.bars': ['ტაქტები {a}–{b}', 'Bars {a}–{b}']
});

(() => {
  const C = PD.cpro, h = PD.h, t = PD.i18n.t;
  const U = () => C.ui, S = () => C.store, P = () => C.store.P, E = () => C.eng, tm = () => C.tm;
  const NS = 'http://www.w3.org/2000/svg', svg = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
  // pitch class → letter (C = 0 … B = 6) and a sharp
  const SPELL = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0]];
  const NAT = [0, 2, 4, 5, 7, 9, 11];
  /** the diatonic step of a MIDI pitch (C4 = 28, E4 = 30 — the bottom line) and whether it needs a sharp */
  C.staffStep = m => { const pc = ((m % 12) + 12) % 12, oct = Math.floor(m / 12) - 1, [l, sh] = SPELL[pc]; return { step: oct * 7 + l, sharp: !!sh }; };
  C.stepMidi = step => { const oct = Math.floor(step / 7), l = step - oct * 7; return (oct + 1) * 12 + NAT[l]; };
  const BOTTOM = 30, TOP = 38;   // E4 … F5
  const GAP = 9, BAR_PX = 220, LEFT = 46;
  /** the note value a length rounds to: whole · half · quarter · eighth · sixteenth */
  C.noteValue = beats => beats >= 3 ? 'w' : beats >= 1.5 ? 'h' : beats >= .75 ? 'q' : beats >= .375 ? 'e' : 's';

  function view(host) {
    const top = h('div', { class: 'cps-bar', style: 'display:flex;gap:8px;align-items:center;padding:4px 8px;flex-wrap:wrap;font-size:11.5px' });
    const scroller = h('div', { class: 'cps-sc', tabindex: '0', 'aria-label': t('cps.dock'), style: 'position:absolute;inset:34px 0 0 0;overflow:auto;outline:none' });
    host.style.position = 'relative'; host.append(top, scroller);
    let tr = null, svgEl = null, ph = null, xs = null, page0 = null;
    const tracks = () => P().tracks.filter(x => x.kind === 'melody' || x.kind === 'solo' || x.kind === 'midi');
    const pick = () => { const sel = S().track(C.sel.track); tr = sel && ['melody', 'solo', 'midi'].includes(sel.kind) ? sel : (tr && S().track(tr.id)) || tracks().find(x => S().of(x.id).some(e => e.type === 'note')) || tracks()[0] || null; };
    function bar() {
      top.innerHTML = ''; const L = tracks();
      top.append(h('b', { text: t('cps.dock') }), U().sel(L.map(x => [x.id, x.name || t('cpro.k.' + x.kind)]), tr ? tr.id : '', v => { tr = S().track(v); draw(); }), h('span', { class: 'dim', text: t('cps.hint') }), h('span', { class: 'dim', style: 'margin-left:auto', text: t('cps.round') }));
    }
    function draw() {
      pick(); bar(); const keepX = scroller.scrollLeft; scroller.innerHTML = ''; if (!P()) return;
      const T = tm(), notes = tr ? S().of(tr.id).filter(e => e.type === 'note' && !e.muted) : [];
      const end = Math.max(8, ...notes.map(e => C.ev.e(e))), bars = T.getGridPositions(0, end + .01, 'bar', 4000).map(q => q.s);
      if (!bars.length || bars[0] > 0) bars.unshift(0);
      // x: each bar the same width, a time inside it proportional (a tempo change keeps the bar lines straight)
      const xOf = s => { let i = 0; while (i + 1 < bars.length && bars[i + 1] <= s) i++; const a = bars[i], b = bars[i + 1] != null ? bars[i + 1] : a + (bars[i] - (bars[i - 1] || 0) || 2); return LEFT + i * BAR_PX + (s - a) / Math.max(1e-6, b - a) * BAR_PX; };
      const sOf = x => { const i = Math.max(0, Math.min(bars.length - 1, Math.floor((x - LEFT) / BAR_PX))), a = bars[i], b = bars[i + 1] != null ? bars[i + 1] : a + 2; return a + ((x - LEFT) - i * BAR_PX) / BAR_PX * (b - a); };
      xs = { xOf, sOf };
      const W = LEFT + bars.length * BAR_PX + 40, yTop = 34, yOf = step => yTop + (TOP - step) * GAP / 2, H = yOf(22) + 24;
      svgEl = svg('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, class: 'cps-svg', style: 'display:block;background:#141417' });
      for (let k = 0; k < 5; k++) { const y = yOf(BOTTOM + k * 2); svgEl.append(svg('line', { x1: 8, x2: W - 10, y1: y, y2: y, stroke: '#5E5E66', 'stroke-width': 1 })); }
      const clef = svg('text', { x: 10, y: yOf(BOTTOM) + 7, fill: '#C9C9CF', 'font-size': 44, 'font-family': 'serif' }); clef.textContent = '𝄞'; svgEl.append(clef);
      bars.forEach((s, i) => { const x = LEFT + i * BAR_PX; svgEl.append(svg('line', { x1: x, x2: x, y1: yOf(TOP), y2: yOf(BOTTOM), stroke: '#77777F', 'stroke-width': 1 })); const n = svg('text', { x: x + 3, y: yOf(TOP) - 8, fill: '#77777F', 'font-size': 10 }); n.textContent = String(i + 1); svgEl.append(n); });
      const sig = T.sigs[0], sgx = LEFT - 14; [sig.num, sig.den].forEach((v, i) => { const e = svg('text', { x: sgx + 4, y: yOf(i ? BOTTOM + 2 : BOTTOM + 6) + 5, fill: '#C9C9CF', 'font-size': 15, 'font-weight': 700, 'text-anchor': 'middle' }); e.textContent = v; svgEl.append(e); });
      notes.forEach(e => {
        const { step, sharp } = C.staffStep(e.m), x = xOf(C.ev.s(e)) + 10, y = yOf(step), bpm = T.getTempoAtTime(C.ev.s(e)), v = C.noteValue(C.ev.d(e) / (60 / bpm)), on = C.sel.ids.has(e.id);
        const col = on ? '#F3C89E' : e.src === 'ai' && !e.edited ? '#B3A0DC' : '#ECECEF', g = svg('g', { class: 'cps-n', 'data-id': e.id, 'data-c': e.src === 'ai' && !e.edited ? '#B3A0DC' : '#ECECEF', style: 'cursor:pointer' });
        for (let s2 = BOTTOM - 2; s2 >= step; s2 -= 2) g.append(svg('line', { x1: x - 8, x2: x + 8, y1: yOf(s2), y2: yOf(s2), stroke: '#77777F' }));
        for (let s2 = TOP + 2; s2 <= step; s2 += 2) g.append(svg('line', { x1: x - 8, x2: x + 8, y1: yOf(s2), y2: yOf(s2), stroke: '#77777F' }));
        if (sharp) { const a = svg('text', { x: x - 15, y: y + 4, fill: col, 'font-size': 13 }); a.textContent = '♯'; g.append(a); }
        g.append(svg('ellipse', { cx: x, cy: y, rx: 5.2, ry: 3.8, transform: 'rotate(-20 ' + x + ' ' + y + ')', fill: v === 'w' || v === 'h' ? 'none' : col, stroke: col, 'stroke-width': 1.6 }));
        if (v !== 'w') { const up = step < 34, sx = up ? x + 4.6 : x - 4.6, y2 = up ? y - 28 : y + 28; g.append(svg('line', { x1: sx, x2: sx, y1: y, y2, stroke: col, 'stroke-width': 1.3 }));
          const flags = v === 'e' ? 1 : v === 's' ? 2 : 0; for (let f = 0; f < flags; f++) { const fy = y2 + (up ? f * 6 : -f * 6); g.append(svg('path', { d: 'M' + sx + ' ' + fy + ' q 7 ' + (up ? 6 : -6) + ' 6 ' + (up ? 14 : -14), fill: 'none', stroke: col, 'stroke-width': 1.4 })); } }
        g.append(svg('title', {})); g.lastChild.textContent = PD.theory.name(e.m) + (e.str ? ' · ' + PD.instrument.profile.strings[e.str - 1].label + e.fret : '') + ' · ' + C.fmt(C.ev.s(e));
        svgEl.append(g);
      });
      ph = svg('line', { x1: LEFT, x2: LEFT, y1: 8, y2: H - 8, stroke: '#D7A574', 'stroke-width': 1.5, 'pointer-events': 'none' }); svgEl.append(ph);
      scroller.append(svgEl); scroller.scrollLeft = keepX; if (!notes.length) scroller.append(h('p', { class: 'dim', style: 'position:absolute;left:60px;top:' + (H + 4) + 'px;margin:0', text: t('cps.none') }));
      svgEl.addEventListener('click', ev => { const g = ev.target.closest('.cps-n'); if (!g) return; const e = S().ev(g.dataset.id); if (!e) return; C.sel.set([e.id], ev.shiftKey || ev.metaKey); C.sel.track = e.trackId; E().seek(C.ev.s(e)); scroller.focus(); });
      svgEl.addEventListener('dblclick', ev => {
        if (ev.target.closest('.cps-n') || !tr || tr.lock) return; const r = svgEl.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
        const step = Math.round(TOP - (y - yTop) / (GAP / 2)), m = C.stepMidi(step), s = T.getNearestGridPosition(Math.max(0, sOf(x - 10)), C.GRIDS['1/8']), tk = T.secondsToTicks(s), d = T.ticksToSeconds(tk + C.GRIDS['1/8']) - s;
        if (!(m >= 40 && m <= 96)) return;
        const e = S().tx('Add note', () => S().add(Object.assign({ type: 'note', trackId: tr.id, tb: 'abs', s, d, m, vel: 90, edited: true }, C.ed && C.ed.tabFor ? C.ed.tabFor(m) : {})));
        if (e) C.sel.set([e.id]);
      });
    }
    scroller.addEventListener('keydown', ev => {
      if (ev.code !== 'ArrowUp' && ev.code !== 'ArrowDown') return; if (!C.sel.events().some(e => e.type === 'note')) return;
      ev.preventDefault(); ev.stopPropagation(); C.cmd.run('note.transpose', (ev.code === 'ArrowUp' ? 1 : -1) * (ev.shiftKey ? 12 : 1));
    });
    const un1 = S().on(f => { if (f.ev || f.tempo || f.trk || f.all) draw(); }), un2 = C.sel.on(() => { if (svgEl) svgEl.querySelectorAll('.cps-n').forEach(g => { const on = C.sel.ids.has(g.dataset.id); g.querySelectorAll('ellipse,line,path,text').forEach(el => { if (el.getAttribute('stroke') === '#77777F' && el.tagName === 'line') return; ['fill', 'stroke'].forEach(k => { const v = el.getAttribute(k); if (v && v !== 'none') el.setAttribute(k, on ? '#F3C89E' : g.dataset.c); }); }); }); });
    draw();
    return {
      frame(pos) { if (!ph || !xs) return; const x = xs.xOf(pos) + 10; ph.setAttribute('x1', x); ph.setAttribute('x2', x); if (E().T.playing) { const L = scroller.scrollLeft, W = scroller.clientWidth; if (x < L + 30 || x > L + W - 60) scroller.scrollLeft = Math.max(0, x - 80); } },
      destroy() { un1(); un2(); host.innerHTML = ''; },
      redraw: draw
    };
  }
  C.ws.add('score', {
    dock(host) { const v = view(host); C.dockApi.set(host, { frame: p => v.frame(p), unmount: () => v.destroy() }); },
    mount(el) { const box = h('div', { style: 'position:absolute;inset:0' }); el.append(box); this._v = view(box); },
    unmount() { if (this._v) this._v.destroy(); this._v = null; }, frame(pos) { if (this._v) this._v.frame(pos); }
  });
  C.score = { view };
})();
