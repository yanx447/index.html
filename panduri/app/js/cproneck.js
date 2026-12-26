/* =====================================================================
   PANDURI Creator Pro — the panduri neck, drawn as the instrument.

   One component for every place that shows the neck (Piano Roll, the
   PANDURI VI window, the chord editor): a fingerboard of wood with a bone
   nut, metal fret wires at the instrument's own fret positions
   (PD.instrument.fretFrac — the explicit position map, so the spacing
   narrows towards the body exactly as on the profile), and three nylon
   strings (the profile's material) whose thickness follows their pitch.
   E (the thin string) on top, C♯, A (the bass) at the bottom — as the
   tablature everywhere in the app. Fret 0 is the open string, at the nut.

   What it shows is data, not decoration: the chosen position of a note
   (filled, with the finger), the other places the same pitch exists
   (rings, any of them can be clicked to move the note there), a hover
   ring, the recordings that exist for each position (coverage mode), and
   a short vibration of the string that is played.
   ===================================================================== */
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, I = () => PD.instrument, T = () => PD.theory;
  /* the teacher's fingers (theory.teacherFingers): T = thumb on the bass, 1–4 the fingers above */
  const FINGER = { T: '#E9A15D', 1: '#E8735F', 2: '#5FA8E8', 3: '#B48CF0', 4: '#62C98A' };
  const STR_Y = { 3: .22, 2: .5, 1: .78 };                  // E · C♯ · A, as a fraction of the board's height
  const STR_W = { 3: 1.7, 2: 2.2, 1: 2.9 };                 // nylon gauges, thicker for the lower pitch
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  C.neck = (host, o) => {
    o = o || {};
    const H0 = o.height || 150, cv = PD.h('canvas', { class: 'cpr-neck', role: 'img', 'aria-label': 'Panduri neck · A · C♯ · E · ' + I().fretCount }), g = cv.getContext('2d');
    cv.style.cssText = 'display:block;width:100%;height:' + H0 + 'px;cursor:pointer;touch-action:none';
    host.append(cv);
    let W = 0, H = H0, dpr = 1, dirty = true, wood = null, hover = null, cover = !!o.coverage;
    const S = { chosen: [], cand: [], lit: [] }, vib = new Map();      // vib: string → { f, t0 }
    const F = () => I().fretCount;
    /* geometry: the board starts at the nut; the open strings sit in the headstock gap left of it */
    const G = () => { const head = o.compact ? 34 : 46, x0 = head + 12, x1 = W - 10, top = o.compact ? 10 : 14, bot = H - (o.compact ? 18 : 24), last = I().fretFrac(F()) * 1.035; return { head, x0, x1, top, bot, last }; };
    const fx = (n, q) => q.x0 + (I().fretFrac(n) / q.last) * (q.x1 - q.x0);
    const cellX = (f, q) => f === 0 ? q.x0 - 22 : fx(f - 1, q) + (fx(f, q) - fx(f - 1, q)) * .58;
    const sy = (s, q) => q.top + (q.bot - q.top) * STR_Y[s];

    function makeWood(q) {
      const c = document.createElement('canvas'), w = Math.max(1, Math.round((q.x1 - q.x0) * dpr)), hh = Math.max(1, Math.round((q.bot - q.top) * dpr)); c.width = w; c.height = hh; const x = c.getContext('2d');
      const gr = x.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#3B2417'); gr.addColorStop(.18, '#2C1A10'); gr.addColorStop(.5, '#33200F'); gr.addColorStop(.82, '#2A180E'); gr.addColorStop(1, '#3A2316'); x.fillStyle = gr; x.fillRect(0, 0, w, hh);
      seed = 7; x.lineCap = 'round';                                  // the same grain every time
      for (let i = 0; i < 70; i++) { const y = rnd() * hh, a = .025 + rnd() * .06, amp = 1 + rnd() * 3 * dpr, ph = rnd() * 6; x.strokeStyle = rnd() > .5 ? 'rgba(255,214,170,' + a + ')' : 'rgba(0,0,0,' + (a * 1.6) + ')'; x.lineWidth = (.4 + rnd() * 1.2) * dpr; x.beginPath(); for (let px = 0; px <= w; px += 8 * dpr) { const yy = y + Math.sin(px / (60 * dpr) + ph) * amp; px ? x.lineTo(px, yy) : x.moveTo(px, yy); } x.stroke(); }
      for (let i = 0; i < 9; i++) { x.fillStyle = 'rgba(0,0,0,' + (.05 + rnd() * .06) + ')'; x.beginPath(); x.ellipse(rnd() * w, rnd() * hh, (8 + rnd() * 26) * dpr, (1 + rnd() * 2) * dpr, 0, 0, 7); x.fill(); }
      const sh = x.createLinearGradient(0, 0, 0, hh); sh.addColorStop(0, 'rgba(0,0,0,.35)'); sh.addColorStop(.12, 'rgba(0,0,0,0)'); sh.addColorStop(.88, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.4)'); x.fillStyle = sh; x.fillRect(0, 0, w, hh);
      return c;
    }
    function resize() { dpr = devicePixelRatio || 1; W = Math.max(200, cv.getBoundingClientRect().width); H = H0; cv.width = W * dpr; cv.height = H * dpr; wood = null; dirty = true; }
    const cov = () => { const c = {}; if (C.vi && C.vi.coverage) C.vi.coverage().forEach(x => { if (x.art === 'pluck') c[x.s + ':' + x.f] = x; }); return c; };

    function draw(now) {
      const q = G(); if (!wood) wood = makeWood(q);
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      /* headstock gap with the string names and the open-string seats */
      g.fillStyle = '#121214'; g.fillRect(0, q.top - 4, q.x0, q.bot - q.top + 8);
      g.font = '600 ' + (o.compact ? 10 : 11) + 'px var(--mono, ui-monospace), monospace'; g.textBaseline = 'middle';
      [3, 2, 1].forEach(s => { g.fillStyle = '#B9B9C0'; g.fillText(I().string(s).label, 8, sy(s, q)); });
      /* the board, its binding and the shadow it casts */
      g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 14; g.shadowOffsetY = 4; g.fillStyle = '#2C1A10'; g.fillRect(q.x0, q.top, q.x1 - q.x0, q.bot - q.top); g.restore();
      g.drawImage(wood, q.x0, q.top, q.x1 - q.x0, q.bot - q.top);
      g.fillStyle = 'rgba(232,206,166,.22)'; g.fillRect(q.x0, q.top, q.x1 - q.x0, 1.2); g.fillRect(q.x0, q.bot - 1.2, q.x1 - q.x0, 1.2);
      /* the frets: nickel wire with a lit edge and a shadow on the board */
      for (let n = 1; n <= F(); n++) { const x = fx(n, q); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x + 1.2, q.top, 2.2, q.bot - q.top); const mg = g.createLinearGradient(x - 1.6, 0, x + 1.6, 0); mg.addColorStop(0, '#6E6E74'); mg.addColorStop(.45, '#F4F4F6'); mg.addColorStop(1, '#7B7B82'); g.fillStyle = mg; g.fillRect(x - 1.5, q.top - 1, 3, q.bot - q.top + 2); }
      /* the bone nut */
      const ng = g.createLinearGradient(q.x0 - 5, 0, q.x0 + 2, 0); ng.addColorStop(0, '#CFC3A8'); ng.addColorStop(.5, '#F2EAD7'); ng.addColorStop(1, '#BFB296'); g.fillStyle = ng; g.fillRect(q.x0 - 5, q.top - 3, 7, q.bot - q.top + 6);
      /* fret numbers */
      g.font = (o.compact ? 9 : 10) + 'px var(--mono, ui-monospace), monospace'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      for (let f = 0; f <= F(); f++) { g.fillStyle = f === 0 ? '#8A8A93' : '#7A7A83'; g.fillText(String(f), cellX(f, q), H - (o.compact ? 4 : 7)); }
      g.textAlign = 'left';
      /* strings: nylon, with their shadow; the played one vibrates for a moment */
      [3, 2, 1].forEach(s => { const y = sy(s, q), w = STR_W[s], v = vib.get(s), x0 = q.x0 - 24;
        const path = (dy) => { g.beginPath(); if (v && now - v.t0 < 650) { const xa = v.f ? fx(v.f, q) : q.x0, k = Math.exp(-(now - v.t0) / 180) * 2.4, ph = (now - v.t0) / 16; g.moveTo(x0, y + dy); g.lineTo(xa, y + dy); for (let x = xa; x <= q.x1; x += 4) { const u = (x - xa) / (q.x1 - xa); g.lineTo(x, y + dy + Math.sin(u * Math.PI) * Math.sin(ph) * k); } } else { g.moveTo(x0, y + dy); g.lineTo(q.x1, y + dy); } };
        g.lineWidth = w; g.strokeStyle = 'rgba(0,0,0,.5)'; path(w * .9); g.stroke();
        g.strokeStyle = s === 1 ? '#E6DCC6' : '#EEE6D3'; path(0); g.stroke();
        g.lineWidth = Math.max(.6, w * .3); g.strokeStyle = 'rgba(255,255,255,.55)'; path(-w * .22); g.stroke(); });
      /* recordings per position */
      if (cover) { const cv2 = cov(); [1, 2, 3].forEach(s => { for (let f = 0; f <= F(); f++) { const c = cv2[s + ':' + f]; g.fillStyle = c && c.own ? '#45CB8A' : c && c.bank ? 'rgba(216,165,115,.9)' : '#EF6262'; g.beginPath(); g.arc(cellX(f, q), sy(s, q) - 9, 2.6, 0, 7); g.fill(); } }); }
      const R = o.compact ? 8 : 10;
      /* other places of the same pitch */
      S.cand.forEach(p => { const x = cellX(p.f, q), y = sy(p.s, q); g.lineWidth = 1.6; g.strokeStyle = '#D8A573'; g.fillStyle = 'rgba(216,165,115,.16)'; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); g.stroke(); });
      if (hover) { const x = cellX(hover.f, q), y = sy(hover.s, q); g.lineWidth = 1.2; g.strokeStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x, y, R + 1, 0, 7); g.stroke(); }
      /* the chosen positions, with the finger */
      S.chosen.forEach(p => { const x = cellX(p.f, q), y = sy(p.s, q), col = p.color || FINGER[p.fi] || '#D8A573', lit = S.lit.some(l => l.s === p.s && l.f === p.f);
        g.save(); if (lit) { g.shadowColor = col; g.shadowBlur = 16; } g.fillStyle = col; g.beginPath(); g.arc(x, y, R + 1, 0, 7); g.fill(); g.restore();
        g.lineWidth = 1.5; g.strokeStyle = 'rgba(0,0,0,.45)'; g.stroke();
        const lab = p.label != null ? String(p.label) : p.fi ? String(p.fi) : String(p.f); g.fillStyle = '#16100B'; g.font = '700 ' + (o.compact ? 10 : 11) + 'px var(--mono, ui-monospace), monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, x, y + .5); g.textAlign = 'left'; });
      S.lit.forEach(p => { if (S.chosen.some(c => c.s === p.s && c.f === p.f)) return; const x = cellX(p.f, q), y = sy(p.s, q), col = FINGER[p.fi] || '#F3C89E'; g.save(); g.shadowColor = col; g.shadowBlur = 14; g.fillStyle = col; g.beginPath(); g.arc(x, y, FINGER[p.fi] ? R + 1 : R - 2, 0, 7); g.fill(); g.restore();
        if (FINGER[p.fi]) { g.fillStyle = '#16100B'; g.font = '700 ' + (o.compact ? 10 : 11) + 'px var(--mono, ui-monospace), monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(p.fi), x, y + .5); g.textAlign = 'left'; } });
    }
    function at(ev) {
      const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = (ev.clientY - r.top) * (H / r.height), q = G();
      if (x < 4) return null;
      const s = [3, 2, 1].reduce((b, k) => Math.abs(sy(k, q) - y) < Math.abs(sy(b, q) - y) ? k : b, 3);
      let f = 0; if (x >= q.x0) { f = F(); for (let n = 1; n <= F(); n++) if (x <= fx(n, q) + 2) { f = n; break; } }
      return { s, f };
    }
    cv.addEventListener('pointermove', ev => { const p = at(ev); if ((p && hover && p.s === hover.s && p.f === hover.f) || (!p && !hover)) return; hover = p; dirty = true; cv.title = p ? I().string(p.s).label + ' · ' + p.f + ' · ' + T().name(T().midi(p.s, p.f)) : ''; });
    cv.addEventListener('pointerleave', () => { hover = null; dirty = true; });
    cv.addEventListener('pointerdown', ev => { const p = at(ev); if (!p) return; ev.preventDefault(); api.pluck(p.s, p.f); if (o.onPick) o.onPick(p.s, p.f, ev); });
    const ro = new ResizeObserver(resize); ro.observe(cv); resize();
    let raf = 0; const loop = now => { raf = requestAnimationFrame(loop); const anim = [...vib.values()].some(v => now - v.t0 < 700); if (dirty || anim) { dirty = false; draw(now); } };
    raf = requestAnimationFrame(loop);
    const api = {
      el: cv,
      get state() { return { chosen: S.chosen.slice(), cand: S.cand.slice(), lit: S.lit.slice() }; },
      /** the centre of a position in CSS pixels, relative to the canvas */
      pointOf(s, f) { const q = G(); return { x: cellX(f, q), y: sy(s, q) * (cv.getBoundingClientRect().height / H) }; },
      /** chosen: [{ s, f, fi?, label?, color? }] · cand: [{ s, f }] · lit: [{ s, f }] (sounding now) */
      show(x) { if (x.chosen) S.chosen = x.chosen; if (x.cand) S.cand = x.cand; if (x.lit) S.lit = x.lit; dirty = true; },
      clear() { S.chosen = []; S.cand = []; S.lit = []; dirty = true; },
      pluck(s, f) { vib.set(s, { f, t0: performance.now() }); dirty = true; },
      coverage(v) { cover = !!v; dirty = true; },
      mark() { dirty = true; },
      destroy() { cancelAnimationFrame(raf); ro.disconnect(); cv.remove(); }
    };
    return api;
  };
  C.neck.FINGER = FINGER;
})();
