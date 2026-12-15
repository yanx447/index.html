/* =====================================================================
   Note lanes — the "when" of the practice screen.
   Three wide lanes in the same order as the strings on the neck below
   (E top, C♯ middle, A bottom). Notes are big rounded tokens: colour =
   finger, lane = string, number = finger, small label = note name.
   They glide right → left to the play line. In WAIT the clock stops,
   so the note simply waits on the line until the microphone hears it.
   Rhythm lessons use one big beat track (↓ / ↑, accents bolder).
   Every position is a pure function of engine.visualNow().
   ===================================================================== */
PD.Lanes = function (canvas, opt) {
  opt = opt || {};
  const ctx = canvas.getContext('2d'), E = PD.engine, S = E.S, TH = PD.theory;
  const G = { W: 1, H: 1 }, self = { mirror: false, rhythm: !!opt.rhythm, song: !!opt.song, G };
  const fx = {};   // per step: { hit, wrong, grade, gradeT }
  let dpr = 1, count = 0, countT = 0;
  const FONT = "'Noto Sans Georgian', system-ui, sans-serif";
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x, easeOut = x => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
  const ACC = '#ff6b5b', NORM = '#7fb2ff';

  function layout() {
    const r = canvas.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false;
    const q = PD.store.get('quality', 'auto');
    dpr = Math.min(q === 'low' ? 1 : q === 'medium' ? 1.5 : q === 'ultra' ? 3 : 2, window.devicePixelRatio || 1);
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    const W = G.W = r.width, H = G.H = r.height;
    G.px = Math.round(Math.max(64, Math.min(170, W * .2)));
    G.beats = W < 520 ? 4 : W < 900 ? 5.5 : 7;
    G.ppb = Math.max(56, (W - G.px - 16) / G.beats);
    if (self.song) { G.beats = W < 520 ? 3.6 : W < 900 ? 5 : 7; G.ppb = Math.max(40, (W - G.px - 16) / G.beats); G.cy = H * .5; G.bh = Math.max(64, Math.min(150, H * .56)); }
    else if (self.rhythm) {
      G.cy = H * .46; G.R = Math.max(20, Math.min(46, H * .2, G.ppb * .36));
      // played along with a recording, one beat is a whole cycle of the rhythm (spb strokes): the road widens so each stroke keeps its room
      const spb = S.lesson && S.lesson.spb; if (spb > 1) { G.ppb *= spb; G.beats /= spb; }
    }
    else {
      const top = 10, bot = H - 10, gap = (bot - top) / 3;
      G.lane = { 3: top + gap * .5, 2: top + gap * 1.5, 1: top + gap * 2.5 }; G.gap = gap;
      G.R = Math.max(14, Math.min(28, gap * .36));
    }
    return true;
  }
  const X0 = t => G.px + (t - E.visualNow()) * G.ppb;
  const X = t => self.mirror ? G.W - X0(t) : X0(t);
  const PX = () => self.mirror ? G.W - G.px : G.px;
  function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a.toFixed(3) + ')'; }
  function mix(a, b, k) { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16); const c = i => Math.round(((p >> i) & 255) * (1 - k) + ((q >> i) & 255) * k); return 'rgb(' + c(16) + ',' + c(8) + ',' + c(0) + ')'; }
  const OPEN = '#dcdcde';
  const colOf = n => n.f > 0 && n.fi ? PD.fingers.color(n.fi) : OPEN;
  const inkOf = n => n.f > 0 && n.fi ? PD.fingers.ink(n.fi) : '#171718';
  function text(s, x, y, size, col, weight) { ctx.font = (weight || 600) + ' ' + size + 'px ' + FONT; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
  function arrow(x, y, up, size, col, w) {
    const d = up ? -1 : 1; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - d * size); ctx.lineTo(x, y + d * size); ctx.moveTo(x - size * .55, y + d * size * .4); ctx.lineTo(x, y + d * size); ctx.lineTo(x + size * .55, y + d * size * .4); ctx.stroke();
  }

  function token(n, x, y, R, a, st) {
    const col = colOf(n);
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.arc(x + 1, y + 2.5, R, 0, 7); ctx.fill();
    const gr = ctx.createRadialGradient(x - R * .35, y - R * .4, R * .1, x, y, R); gr.addColorStop(0, mix(col, '#ffffff', .3)); gr.addColorStop(.7, col); gr.addColorStop(1, mix(col, '#000000', .22));
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 1.3; ctx.stroke();
    text(n.f > 0 ? String(n.fi || '·') : '0', x, y + .5, Math.round(R * 1.05), inkOf(n), 700);
    ctx.restore();
  }

  function drawNotes(t) {
    const A = E.flags(), now = E.visualNow(), px = PX();
    // lanes
    [3, 2, 1].forEach(s => {
      const y = G.lane[s];
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(G.W, y); ctx.stroke();
      text(TH.stringName(s), self.mirror ? G.W - 18 : 18, y, 13, 'rgba(214,214,218,.55)', 600);
    });
    // bar lines
    const bpb = E.bpb(), b0 = Math.floor(now) - 1, b1 = now + G.beats + 1;
    for (let b = Math.max(0, b0); b <= b1; b++) { const x = X(b); if ((self.mirror ? x > px : x < px) ) continue; ctx.strokeStyle = b % bpb === 0 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.03)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x, G.H - 4); ctx.stroke(); }
    // play line + landing rings
    const cur = S.steps[S.cur], waitHere = cur && (S.waiting || (cur.t - now) < .02);
    const pg = ctx.createLinearGradient(0, 0, 0, G.H); pg.addColorStop(0, 'rgba(255,255,255,0)'); pg.addColorStop(.15, 'rgba(255,255,255,.55)'); pg.addColorStop(.85, 'rgba(255,255,255,.55)'); pg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = 'rgba(206,138,86,.10)'; ctx.fillRect(px - 10, 0, 20, G.H);
    ctx.fillStyle = pg; ctx.fillRect(px - 1, 0, 2, G.H);
    [3, 2, 1].forEach(s => { const on = waitHere && cur.notes.some(n => n.s === s); ctx.strokeStyle = on ? 'rgba(255,255,255,.6)' : 'rgba(255,255,255,.12)'; ctx.lineWidth = on ? 2 : 1.2; ctx.beginPath(); ctx.arc(px, G.lane[s], G.R + 5 + (on ? Math.sin(t / 260) * 1.5 : 0), 0, 7); ctx.stroke(); });
    // tokens
    const vis0 = now - 1.5, vis1 = now + G.beats + .5;
    for (let i = 0; i < S.steps.length; i++) {
      const st = S.steps[i]; if (st.t + st.d < vis0 || st.t > vis1) continue;
      const f = fx[i] || {}, res = S.res[i] || {}, done = res.ok || res.missed;
      let x = X(st.t);
      // past the line: hits burst away, misses dim and slide on
      let a = 1, sc = 1;
      if (f.hit) { const k = (t - f.hit) / 360; if (k >= 1) continue; a = 1 - k; sc = 1 + .45 * easeOut(k); x = px; }
      else if (done) { a = Math.max(0, .35 - (now - st.t) * .4); if (a <= 0) continue; }
      if (f.wrong && t - f.wrong < 340) { const p = (t - f.wrong) / 340; x += Math.sin(p * Math.PI * 6) * 6 * (1 - p); }
      const R = G.R * sc;
      if (st.kind === 'note') {
        const n = st.notes[0], y = G.lane[n.s];
        if (st.d > .5 && !f.hit) { const x2 = X(st.t + st.d) - (self.mirror ? -R : R) * .6; ctx.fillStyle = hexA(colOf(n).startsWith('#') ? colOf(n) : OPEN, .2 * a); const l = Math.min(x, x2), w = Math.abs(x2 - x); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(l, y - R * .32, w, R * .64, R * .32) : ctx.rect(l, y - R * .32, w, R * .64); ctx.fill(); }
        token(n, x, y, R, a, st);
        if (A.names && !f.hit) text(TH.name(TH.midi(n.s, n.f)), x, y + R + 10, 11, 'rgba(230,232,238,' + (.75 * a).toFixed(3) + ')', 600);
        if (f.wrong && t - f.wrong < 500) { ctx.strokeStyle = 'rgba(255,107,91,' + (1 - (t - f.wrong) / 500).toFixed(3) + ')'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, R + 4, 0, 7); ctx.stroke(); }
      } else {
        // chord / strum across the lanes
        const y0 = G.lane[3] - R * .9, y1 = G.lane[1] + R * .9, w = R * 1.25;
        ctx.save(); ctx.globalAlpha = a;
        ctx.fillStyle = st.acc ? 'rgba(255,107,91,.22)' : 'rgba(255,255,255,.08)'; ctx.strokeStyle = st.acc ? 'rgba(255,107,91,.8)' : 'rgba(255,255,255,.35)'; ctx.lineWidth = st.acc ? 2.4 : 1.4;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - w / 2, y0, w, y1 - y0, w / 2) : ctx.rect(x - w / 2, y0, w, y1 - y0); ctx.fill(); ctx.stroke();
        st.notes.forEach(n => { if (n.f > 0) token(n, x, G.lane[n.s], R * .62, 1, st); });
        if (!st.notes.some(n => n.f > 0)) arrow(x, G.lane[2], st.st === 'up', R * .9, st.acc ? ACC : '#ffffff', st.acc ? 4 : 2.6);
        ctx.restore();
      }
      if (f.hit && t - f.hit < 360) { const k = (t - f.hit) / 360; ctx.strokeStyle = 'rgba(255,255,255,' + (.9 * (1 - k)).toFixed(3) + ')'; ctx.lineWidth = 2.5; const ys = st.kind === 'note' ? [G.lane[st.notes[0].s]] : [G.lane[2]]; ys.forEach(y => { ctx.beginPath(); ctx.arc(px, y, G.R * (1.1 + 1.2 * easeOut(k)), 0, 7); ctx.stroke(); }); }
      if (f.grade && t - f.gradeT < 900) { const k = (t - f.gradeT) / 900, y = st.kind === 'note' ? G.lane[st.notes[0].s] - G.R - 12 : G.lane[3] - G.R - 10; text(t2(f.grade), px, Math.max(10, y - 8 * k), 11, gcol(f.grade, 1 - k), 600); }
    }
  }

  /* ---------- the note road (Yousician-style): the three strings run away from the play line in perspective,
     each note is a pill as long as it sounds with its FRET number inside and its FINGER on a small badge above,
     coloured by the finger. A ball hops from note to note and lands on each one exactly when it should be played;
     the dotted arc shows where it goes next. In WAIT the clock stops, so the ball rests on the note until the
     microphone hears it — then the note flashes and a big grade („ზუსტი!“) rises from the line. ---------- */
  const SC = { 1: '#7cc2ae', 2: '#84a8dc', 3: '#e2d3b5' };
  function drawRoad(t) {
    const A = E.flags(), now = E.visualNow(), px = PX(), dir = self.mirror ? -1 : 1, W = G.W, H = G.H;
    const foot = H > 150 ? 16 : 8, top = Math.max(10, H * .08), bot = H - foot - Math.max(6, H * .04), gap = (bot - top) / 3;
    const LY = { 3: top + gap * .5, 2: top + gap * 1.5, 1: top + gap * 2.5 }, cy = LY[2];
    const reach = Math.max(80, self.mirror ? px : W - px), far = px + dir * reach, back = self.mirror ? W : 0;
    const depth = x => clamp((x - px) * dir / reach, 0, 1);
    const pk = clamp((H - 110) / 320, 0, 1), P = (x, y) => { const d = depth(x), sc = 1 - (.14 + .26 * pk) * d; return { x: px + (x - px) * (1 - .08 * d), y: cy - H * .05 * pk * d + (y - cy) * sc, s: sc }; };
    const eT = LY[3] - gap * .5, eB = LY[1] + gap * .5;
    // the deck
    const q = [{ x: back, y: eT }, P(px, eT), P(far, eT), P(far, eB), P(px, eB), { x: back, y: eB }];
    const dg = ctx.createLinearGradient(0, eT, 0, eB); dg.addColorStop(0, 'rgba(32,32,35,.92)'); dg.addColorStop(1, 'rgba(18,18,20,.96)');
    ctx.fillStyle = dg; ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(226,174,132,.16)'; ctx.lineWidth = 1; ctx.stroke();
    // beats across the deck (bar starts brighter)
    const bpb = E.bpb(), b0 = Math.floor(now) - 2, b1 = now + G.beats + 1.5;
    for (let b = Math.max(0, b0); b <= b1; b++) {
      const x = X(b); if ((x - px) * dir < -px) continue; const a = P(x, eT), c = P(x, eB), d = depth(x);
      ctx.strokeStyle = b % bpb === 0 ? 'rgba(238,240,245,' + (.2 * (1 - d * .6)).toFixed(3) + ')' : 'rgba(238,240,245,' + (.07 * (1 - d * .6)).toFixed(3) + ')'; ctx.lineWidth = b % bpb === 0 ? 1.4 : 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
    }
    // strings
    [3, 2, 1].forEach(sn => {
      const y = LY[sn], p1 = P(px, y), p2 = P(far, y), g2 = ctx.createLinearGradient(px, 0, far, 0);
      g2.addColorStop(0, hexA(SC[sn], .75)); g2.addColorStop(1, hexA(SC[sn], .22));
      ctx.lineCap = 'round';
      ctx.strokeStyle = hexA(SC[sn], .45); ctx.lineWidth = 3.4 - sn * .5; ctx.beginPath(); ctx.moveTo(back, y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      ctx.strokeStyle = g2; ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      const lx = self.mirror ? W - 20 : 20; ctx.fillStyle = 'rgba(13,13,14,.9)'; ctx.beginPath(); ctx.arc(lx, y, 12, 0, 7); ctx.fill(); ctx.strokeStyle = SC[sn]; ctx.lineWidth = 1.6; ctx.stroke();
      text(TH.stringName(sn), lx, y + .5, 11, SC[sn], 700);
    });
    // play line
    const cur = S.steps[S.cur], waitHere = cur && (S.waiting || (cur.t - now) < .02);
    const pt = P(px, eT - 6), pb = P(px, eB + 6), pl = ctx.createLinearGradient(0, pt.y, 0, pb.y);
    pl.addColorStop(0, 'rgba(221,176,138,0)'); pl.addColorStop(.2, 'rgba(221,176,138,.85)'); pl.addColorStop(.8, 'rgba(221,176,138,.85)'); pl.addColorStop(1, 'rgba(221,176,138,0)');
    ctx.fillStyle = 'rgba(199,139,94,.10)'; ctx.fillRect(px - 16, pt.y, 32, pb.y - pt.y);
    ctx.fillStyle = pl; ctx.fillRect(px - 1.5, pt.y, 3, pb.y - pt.y);
    const RR = Math.max(10, Math.min(21, gap * .27));
    [3, 2, 1].forEach(sn => { const on = waitHere && cur.notes.some(n => n.s === sn); ctx.strokeStyle = on ? hexA(SC[sn], .95) : 'rgba(245,245,247,.16)'; ctx.lineWidth = on ? 2.4 : 1.2; ctx.beginPath(); ctx.ellipse(px, LY[sn], RR * .72 + (on ? Math.sin(t / 240) * 1.5 : 0), RR + (on ? Math.sin(t / 240) * 1.5 : 0), 0, 0, 7); ctx.stroke(); });
    // notes (far ones first so near ones sit on top)
    const vis0 = now - 1.6, vis1 = now + G.beats + 1, pill = (st, n, x0, x1, a, glow, f) => {
      const y = LY[n.s], p0 = P(x0, y), p1 = P(x1, y), r0 = RR * p0.s, r1 = RR * p1.s, col = n.f > 0 && n.fi ? colOf(n) : SC[n.s];   // open string: the string's own colour
      ctx.save(); ctx.globalAlpha = a;
      if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 22; }
      const gr = ctx.createLinearGradient(0, p0.y - r0, 0, p0.y + r0); gr.addColorStop(0, mix(col, '#ffffff', .28)); gr.addColorStop(.55, col); gr.addColorStop(1, mix(col, '#000000', .3));
      ctx.fillStyle = gr; ctx.beginPath();
      const L = p0.x < p1.x ? [p0, r0, p1, r1] : [p1, r1, p0, r0];
      ctx.arc(L[0].x, L[0].y, L[1], Math.PI / 2, Math.PI * 1.5); ctx.lineTo(L[2].x, L[2].y - L[3]); ctx.arc(L[2].x, L[2].y, L[3], -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2; ctx.stroke();
      text(String(n.f), p0.x + (self.mirror ? -1 : 1) * Math.min(r0 * .1, Math.abs(p1.x - p0.x) * .3), p0.y + .5, Math.round(r0 * 1.15), inkOf(n), 800);
      if (n.f > 0 && n.fi) {   // the finger on a small badge above the note
        const br = Math.max(7, r0 * .5), bx = p0.x, by = p0.y + r0 + br + 2;   // below the note: the ball lands on its top
        ctx.fillStyle = 'rgba(13,13,14,.92)'; ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
        text(String(n.fi), bx, by + .5, Math.round(br * 1.15), '#ffffff', 800);
      }
      if (A.names && !(f && f.hit)) text(TH.name(TH.midi(n.s, n.f)), p0.x + (n.f > 0 && n.fi ? (self.mirror ? -1 : 1) * Math.max(7, r0 * .5) * 2.6 : 0), p0.y + r0 + Math.max(7, r0 * .5) + 2, Math.round(10 + p0.s * 2), 'rgba(230,232,238,' + (.7 * a).toFixed(3) + ')', 600);
      ctx.restore();
    };
    const idx = []; for (let i = 0; i < S.steps.length; i++) { const st = S.steps[i]; if (st.t + st.d < vis0 || st.t > vis1) continue; idx.push(i); }
    idx.sort((i, j) => S.steps[i].t - S.steps[j].t);   // near first: a far pill never hides the number at the start of the next one
    idx.forEach(i => {
      const st = S.steps[i], f = fx[i] || {}, res = S.res[i] || {}, done = res.ok || res.missed;
      let x = X(st.t), a = 1, glow = null;
      if (f.hit) { const k = (t - f.hit) / 520; if (k >= 1) return; a = 1 - k * k; x = (x - px) * dir < 0 ? px : x; glow = 'rgba(142,240,180,.95)'; }
      else if (done) { a = Math.max(0, .4 - (now - st.t) * .45); if (a <= 0) return; }
      if (f.wrong && t - f.wrong < 340) { const p = (t - f.wrong) / 340; x += Math.sin(p * Math.PI * 6) * 6 * (1 - p); }
      const nx = S.steps[i + 1], room = nx ? nx.t - st.t : st.d, len = clamp(Math.min(st.d, room), .1, 2.5), xe = X(st.t + len) - dir * RR * 2.3, x1 = ((xe - x) * dir > 0 ? xe : x) + (f.hit ? (px - X(st.t)) : 0);
      if (st.kind === 'note') pill(st, st.notes[0], x, x1, a, glow, f);
      else {   // a chord: a bar across the deck, every fretted note on its string
        const p0 = P(x, eT + gap * .12), p1 = P(x, eB - gap * .12), w = RR * 1.5 * p0.s;
        ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = st.acc ? 'rgba(255,107,91,.18)' : 'rgba(245,245,247,.07)'; ctx.strokeStyle = st.acc ? 'rgba(255,107,91,.75)' : 'rgba(245,245,247,.3)'; ctx.lineWidth = st.acc ? 2.2 : 1.2;
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(p0.x - w / 2, p0.y, w, p1.y - p0.y, w / 2) : ctx.rect(p0.x - w / 2, p0.y, w, p1.y - p0.y); ctx.fill(); ctx.stroke(); ctx.restore();
        st.notes.forEach(n => pill(st, n, x, x + (x1 - x) * .5, a, glow, f));
        if (!st.notes.some(n => n.f > 0)) { const pm = P(x, LY[2]); arrow(pm.x, pm.y, st.st === 'up', RR * .8 * pm.s, st.acc ? ACC : '#ffffff', st.acc ? 4 : 2.6); }
      }
      if (f.grade && t - f.gradeT < 1000) {
        const k = (t - f.gradeT) / 1000, big = f.grade === 'perfect' || f.grade === 'good', fs = big ? Math.round(Math.min(30, Math.max(18, gap * .42))) : 14;
        ctx.save(); ctx.globalAlpha = 1 - k * k; const yy = eT - 4 - 18 * easeOut(k), sc2 = 1 + .25 * Math.max(0, 1 - k * 4);
        ctx.translate(px, Math.max(fs * .6, yy)); ctx.scale(sc2, sc2); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 8;
        text(tr('g.' + f.grade) + (big ? '!' : ''), 0, 0, fs, gcol(f.grade, 1), 800); ctx.restore();
      }
    });
    // the ball: lands on every note at its time; between notes it flies in an arc
    const ns = S.steps; let j = 0; while (j < ns.length && ns[j].t <= now + 1e-6) j++;
    const yOf = st => { if (!st) return LY[2]; const n = st.kind === 'note' ? st.notes[0] : st.notes.reduce((m, n2) => n2.s > m.s ? n2 : m, st.notes[0] || { s: 3 }); return LY[n.s] - RR * 1.45; };
    const ballY = tau => {
      let k = 0; while (k < ns.length && ns[k].t <= tau + 1e-6) k++;
      const a2 = ns[k - 1], b2 = ns[k]; if (!b2) return yOf(a2); if (!a2) return yOf(b2) - Math.min(gap * 1.1, 60) * Math.max(0, Math.min(1, (b2.t - tau) / 1.5));
      const dt = Math.max(.05, b2.t - a2.t), u = clamp((tau - a2.t) / dt, 0, 1), hgt = Math.min(gap * .95, 14 + 30 * Math.min(2, dt));
      return yOf(a2) + (yOf(b2) - yOf(a2)) * u - hgt * 4 * u * (1 - u);
    };
    if (ns.length && !self.rhythm) {
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      for (let tau = now + .08; tau < now + G.beats; tau += .085) { const p = P(X(tau), ballY(tau)), d = depth(X(tau)); ctx.globalAlpha = .7 * (1 - d * .8); ctx.beginPath(); ctx.arc(p.x, p.y, 1.7 * p.s, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      const by = ballY(now), bp = P(px, by), br = Math.max(6, RR * .42);
      const sh = P(px, Math.min(eB, (ns[j] ? yOf(ns[j]) : by) + RR)); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(sh.x, sh.y, br * 1.1, br * .35, 0, 0, 7); ctx.fill();
      const bg = ctx.createRadialGradient(bp.x - br * .35, bp.y - br * .4, br * .1, bp.x, bp.y, br); bg.addColorStop(0, '#ffffff'); bg.addColorStop(1, '#d9d9db');
      ctx.save(); ctx.shadowColor = 'rgba(245,245,247,.8)'; ctx.shadowBlur = 14; ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(bp.x, bp.y, br, 0, 7); ctx.fill(); ctx.restore();
    }
    // the whole piece in one strip: every note as a tick (green = heard, red = missed), the cursor = now
    if (foot > 8 && ns.length) {
      const total = Math.max(1, ns[ns.length - 1].t + ns[ns.length - 1].d), x0 = 16, x2 = W - 16, yy = H - foot / 2;
      ctx.fillStyle = 'rgba(245,245,247,.08)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x0, yy - 3, x2 - x0, 6, 3) : ctx.rect(x0, yy - 3, x2 - x0, 6); ctx.fill();
      for (let i = 0; i < ns.length; i++) { const r = S.res[i] || {}, xx = x0 + (x2 - x0) * (ns[i].t / total); ctx.fillStyle = r.ok ? '#8ef0b4' : r.missed ? '#ff8a7d' : 'rgba(245,245,247,.3)'; ctx.fillRect(xx - .75, yy - 3, 1.5, 6); }
      const xc = x0 + (x2 - x0) * clamp(now / total, 0, 1); ctx.fillStyle = '#c89670'; ctx.fillRect(xc - 1, yy - 6, 2, 12);
    }
  }
  const tr = (k, v) => PD.i18n.t(k, v), t2 = g => tr('g.' + g);
  function gcol(g, a) { const c = g === 'perfect' ? '#8ef0b4' : g === 'good' ? '#dedee0' : g === 'miss' ? '#ff8a7d' : '#e0b072'; return hexA(c, clamp(a, 0, 1)); }

  function drawRhythm(t) {
    const now = E.visualNow(), px = PX(), cy = G.cy;
    ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(G.W, cy); ctx.stroke();
    const bpb = E.bpb(), b0 = Math.floor(now) - 1, b1 = now + G.beats + 1;
    for (let b = Math.max(0, b0); b <= b1; b++) { const x = X(b); ctx.fillStyle = b % bpb === 0 ? 'rgba(255,255,255,.35)' : 'rgba(255,255,255,.14)'; ctx.beginPath(); ctx.arc(x, cy + G.R * 1.75, b % bpb === 0 ? 3 : 2, 0, 7); ctx.fill(); text(String(b % bpb + 1), x, cy + G.R * 1.75 + 14, 11, 'rgba(214,214,218,.45)', 500); }
    const pg = ctx.createLinearGradient(0, 0, 0, G.H); pg.addColorStop(0, 'rgba(255,255,255,0)'); pg.addColorStop(.2, 'rgba(255,255,255,.6)'); pg.addColorStop(.8, 'rgba(255,255,255,.6)'); pg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = 'rgba(206,138,86,.10)'; ctx.fillRect(px - 14, 0, 28, G.H); ctx.fillStyle = pg; ctx.fillRect(px - 1, 0, 2, G.H);
    const vis0 = now - 2, vis1 = now + G.beats + .5;
    for (let i = 0; i < S.steps.length; i++) {
      const st = S.steps[i]; if (st.t < vis0 || st.t > vis1) continue;
      const f = fx[i] || {}, res = S.res[i] || {};
      let x = X(st.t), a = 1, sc = 1;
      if (f.hit) { const k = (t - f.hit) / 420; a = Math.max(.25, 1 - k * .75); sc = 1 + .2 * Math.max(0, 1 - k * 2); }
      else if (res.missed) a = .3;
      else if (st.t < now - .3) a = .45;
      const R = G.R * (st.acc ? 1.2 : .9) * sc, col = st.acc ? ACC : NORM;
      ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = hexA(col, st.acc ? .2 : .12); ctx.beginPath(); ctx.arc(x, cy, R, 0, 7); ctx.fill();
      ctx.strokeStyle = hexA(col, .7); ctx.lineWidth = st.acc ? 2.6 : 1.6; ctx.stroke();
      arrow(x, cy, st.st === 'up', R * .58, col, st.acc ? 6 : 3.4);
      ctx.restore();
      const gname = f.grade || (res.missed ? 'miss' : null);
      if (gname) text(tr('g.' + gname), x, cy - R - 14, 12, gcol(gname, f.grade ? 1 : .8), 600);
    }
  }


  /* ---------- song: chord blocks per bar, stroke arrows inside, section names above ---------- */
  const CHC = ['#b9784a', '#8e3b22', '#7f7f88', '#6e8b5a', '#b4573a', '#6f6f79'];
  const chordCol = {};
  function ccol(n) { if (!chordCol[n]) chordCol[n] = CHC[Object.keys(chordCol).length % CHC.length]; return chordCol[n]; }
  /* ---------- a song whose chords repeat (Dm Dm B♭ C): the whole cycle on ONE still line ----------
     Chord blocks as wide as their rhythms (Dm = 2 rhythms, B♭ = 1, C = 1), every stroke of every rhythm (↓ ↓ ↑),
     and a cursor that walks through it exactly with the music. Nothing scrolls, so the eye can rest on the pattern;
     each stroke turns green when the microphone heard it in time, red when it was missed. */
  let cyIdx = null, cyFor = null;
  function drawCycle(tm) {
    const L = S.lesson, C = L.cycle.length, now = E.visualNow(), Wd = G.W, H = G.H;
    if (cyFor !== S.steps) {   // first step index of every cycle
      cyFor = S.steps; cyIdx = []; let i = 0; const last = S.steps.length ? S.steps[S.steps.length - 1].t : 0, n = Math.floor(last / C) + 2;
      for (let k = 0; k <= n; k++) { while (i < S.steps.length && S.steps[i].t < k * C - 1e-6) i++; cyIdx[k] = i; }
    }
    const k = Math.max(0, Math.min(cyIdx.length - 2, Math.floor(now / C + 1e-6))), c0 = k * C, i0 = cyIdx[k], i1 = cyIdx[k + 1];
    const pad = Wd < 520 ? 12 : 28, rowW = Math.min(Wd - pad * 2, 1000), x0 = (Wd - rowW) / 2;
    const low = H < 170, top = low ? 18 : Math.round(Math.max(24, Math.min(40, H * .12))), bh = Math.max(56, Math.min(H - top - (low ? 8 : 30), 210)), y0 = top + 4;   // short screens (landscape phones): no legend line
    const oy = Math.max(0, Math.round((H - (y0 + bh + (low ? 8 : 30))) * .5)); ctx.save(); ctx.translate(0, oy);   // a tall screen: the line sits in the middle of its area, not stuck to the top
    // the chords of this cycle (from its strokes; the teacher's cycle where a rhythm has none)
    const nameAt = r => { for (let i = i0; i < i1; i++) if (Math.floor(S.steps[i].t - c0 + 1e-6) === r) return S.steps[i].name; return L.cycle[r]; };
    const runs = []; for (let r = 0; r < C; r++) { const c = nameAt(r), q = runs[runs.length - 1]; if (q && q.c === c) q.n++; else runs.push({ c, r0: r, n: 1 }); }
    const G1 = Math.max(6, Math.min(12, rowW * .015)), RW = (rowW - G1 * (runs.length - 1)) / C;
    const runOf = r => Math.max(0, runs.findIndex(q => r >= q.r0 && r < q.r0 + q.n));
    const rx = r => x0 + r * RW + runOf(r) * G1;
    const per = {}; for (let i = i0; i < i1; i++) { const r = Math.floor(S.steps[i].t - c0 + 1e-6); per[r] = (per[r] || 0) + 1; }
    const lead = low ? 34 : 0;   // low: room for the chord name before the first stroke of a chord
    const sx = st => { const u = st.t - c0, r = Math.floor(u + 1e-6), q = runs[runOf(r)], first = q && r === q.r0, x = first ? rx(r) + lead : rx(r), w = first ? RW - lead : RW; return x + w * ((u - r) + 1 / (2 * (per[r] || 3))); };
    const sc = E.sectionAt(now), listen = sc && sc.kind === 'listen';
    // header: the part of the song · which time round
    ctx.textBaseline = 'middle';
    if (sc && sc.name) { ctx.font = '600 ' + (low ? 11 : 13) + 'px ' + FONT; ctx.fillStyle = 'rgba(245,245,247,.7)'; ctx.textAlign = 'left'; ctx.fillText(PD.i18n.pick(sc.name), x0 + 2, top / 2 + 2); }
    if (sc && sc.to - sc.from >= 2 * C) { const a = Math.floor((c0 - sc.from) / C) + 1, b = Math.round((sc.to - sc.from) / C); ctx.font = '600 ' + (low ? 11 : 13) + 'px ' + FONT; ctx.fillStyle = 'rgba(245,245,247,.55)'; ctx.textAlign = 'right'; ctx.fillText(tr('cy.round', { a: Math.max(1, Math.min(a, b)), b }), x0 + rowW - 2, top / 2 + 2); }
    // chord blocks
    runs.forEach(q => {
      const x = rx(q.r0), w = q.n * RW, col = ccol(q.c), active = now >= c0 + q.r0 - 1e-6 && now < c0 + q.r0 + q.n;
      const g = ctx.createLinearGradient(0, y0, 0, y0 + bh); g.addColorStop(0, hexA(col, active ? .62 : .3)); g.addColorStop(1, hexA(col, active ? .3 : .12));
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y0, w, bh, 16) : ctx.rect(x, y0, w, bh); ctx.fill();
      ctx.strokeStyle = hexA(col, active ? 1 : .45); ctx.lineWidth = active ? 2.5 : 1.2; ctx.stroke();
      const fs = low ? Math.round(Math.max(14, Math.min(18, bh * .24))) : Math.round(Math.max(18, Math.min(32, bh * .2, w * .34)));
      ctx.fillStyle = active ? '#ffffff' : 'rgba(245,245,247,.85)'; ctx.font = '700 ' + fs + 'px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = low ? 'middle' : 'top'; ctx.fillText(q.c, x + 9, low ? y0 + bh * .55 : y0 + 8);
      if (w > 96 && !low) { ctx.font = '600 11px ' + FONT; ctx.fillStyle = 'rgba(245,245,247,.6)'; ctx.textAlign = 'right'; ctx.fillText(tr('sg.rhythms', { n: q.n }), x + w - 10, y0 + 12); }
      // the rhythms inside the chord: a dashed line between them and their number at the bottom (Dm: 1 · 2)
      ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(245,245,247,.28)'; ctx.lineWidth = 1;
      for (let r = q.r0 + 1; r < q.r0 + q.n; r++) { const xr = rx(r); ctx.beginPath(); ctx.moveTo(xr, y0 + bh * .3); ctx.lineTo(xr, y0 + bh - 8); ctx.stroke(); }
      ctx.setLineDash([]);
      if (!low) for (let r = q.r0; r < q.r0 + q.n; r++) { const on = active && now >= c0 + r && now < c0 + r + 1; ctx.font = (on ? '700 ' : '600 ') + '12px ' + FONT; ctx.fillStyle = on ? '#dbdbde' : 'rgba(245,245,247,.4)'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(String(r - q.r0 + 1), rx(r) + RW / 2, y0 + bh - 6); }
    });
    // strokes
    const yA = low ? y0 + bh * .64 : y0 + bh * .56;
    for (let i = i0; i < i1; i++) {
      const st = S.steps[i], x = sx(st), r = Math.floor(st.t - c0 + 1e-6), slot = RW / (per[r] || 3), f = fx[i] || {}, res = S.res[i] || {}, up = st.st === 'up';
      let size = Math.min(bh * (low ? .17 : .2), slot * .4) * (st.acc ? 1.12 : 1), col = st.acc ? ACC : '#eeeeef', a = 1;
      const isCur = !S.autoplay && i === S.cur, sounding = S.autoplay && now >= st.t - .02 && now < st.t + st.d - .02;
      let miss = false;
      if (S.autoplay) { if (st.t + st.d <= now) a = .45; }
      else if (res.ok) col = '#8ef0b4';
      else if (res.missed) { a = .32; miss = true; }   // missed: faded, with a small × (red is the accent colour)
      if (f.wrong && tm - f.wrong < 500) { col = '#ffffff'; miss = true; }
      if (miss) text('×', x, yA + Math.max(16, size * 1.5), 15, '#ff8a7d', 800);
      if (isCur || sounding) { size *= 1.22; ctx.fillStyle = 'rgba(245,245,247,.16)'; ctx.beginPath(); ctx.arc(x, yA, size * 1.45, 0, 7); ctx.fill(); if (isCur) col = '#ffffff'; }
      if (f.hit && tm - f.hit < 260) size *= 1 + .3 * (1 - (tm - f.hit) / 260);
      ctx.globalAlpha = listen ? .35 : a; arrow(x, yA, up, size, col, Math.max(2.2, size * (st.acc ? .2 : .15))); ctx.globalAlpha = 1;
    }
    // the cursor: where the music is now, between the strokes of this cycle
    const pts = []; for (let i = i0; i < i1; i++) pts.push([S.steps[i].t - c0, sx(S.steps[i])]);
    if (pts.length) {
      pts.push([C + pts[0][0], x0 + rowW + 2]);
      const u = now - c0; let cx = pts[0][1];
      for (let j = 0; j < pts.length - 1; j++) if (u >= pts[j][0]) cx = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * Math.min(1, (u - pts[j][0]) / Math.max(1e-6, pts[j + 1][0] - pts[j][0]));
      ctx.fillStyle = 'rgba(199,139,94,.14)'; ctx.fillRect(cx - 9, y0 - 2, 18, bh + 4);
      ctx.fillStyle = 'rgba(245,245,247,.95)'; ctx.fillRect(cx - 1.25, y0 - 4, 2.5, bh + 8);
      ctx.beginPath(); ctx.moveTo(cx - 6, y0 - 9); ctx.lineTo(cx + 6, y0 - 9); ctx.lineTo(cx, y0 - 2); ctx.closePath(); ctx.fill();
    }
    if (listen) { ctx.fillStyle = 'rgba(10,10,11,.62)'; ctx.fillRect(x0, y0, rowW, bh); if (low) text('♪ ' + tr('p.listenPart'), Wd / 2, top / 2 + 2, 12, 'rgba(245,245,247,.9)', 600); else text('♪ ' + tr('p.listenPart'), Wd / 2, y0 + bh / 2, 18, 'rgba(245,245,247,.9)', 600); }
    // below: what the arrows mean · the next part of the song
    const yb = y0 + bh + 14;
    if (!low && yb < H - 4) {
      ctx.font = '500 12px ' + FONT; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(245,245,247,.45)'; ctx.fillText(tr('cy.legend'), x0 + 2, yb);
      const nx = (S.lesson.sections || []).find(s2 => s2.from >= c0 + C - 1e-6 && s2.from < c0 + 2 * C);
      if (nx && sc && nx !== sc) { ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(245,245,247,.8)'; ctx.fillText(tr('cy.next', { s: PD.i18n.pick(nx.name) }), x0 + rowW - 2, yb); }
    }
    ctx.restore();
  }
  /* ---------- the same cycle, running DOWN (portrait phone, beside the upright neck) ----------
     One block per chord, as tall as its rhythms (Dm = 2 rows, B♭ = 1, C = 1); each row is one rhythm ↓ ↓ ↑,
     read left to right; the cursor walks along the row with the music, then drops to the next one. */
  function drawCycleV(tm) {
    const L = S.lesson, C = L.cycle.length, now = E.visualNow(), Wd = G.W, H = G.H;
    if (cyFor !== S.steps) { cyFor = S.steps; cyIdx = []; let i = 0; const last = S.steps.length ? S.steps[S.steps.length - 1].t : 0, n = Math.floor(last / C) + 2; for (let k = 0; k <= n; k++) { while (i < S.steps.length && S.steps[i].t < k * C - 1e-6) i++; cyIdx[k] = i; } }
    const k = Math.max(0, Math.min(cyIdx.length - 2, Math.floor(now / C + 1e-6))), c0 = k * C, i0 = cyIdx[k], i1 = cyIdx[k + 1];
    const nameAt = r => { for (let i = i0; i < i1; i++) if (Math.floor(S.steps[i].t - c0 + 1e-6) === r) return S.steps[i].name; return L.cycle[r]; };
    const runs = []; for (let r = 0; r < C; r++) { const c = nameAt(r), q = runs[runs.length - 1]; if (q && q.c === c) q.n++; else runs.push({ c, r0: r, n: 1 }); }
    const runOf = r => Math.max(0, runs.findIndex(q => r >= q.r0 && r < q.r0 + q.n));
    const pad = 10, x0 = pad, rowW = Wd - pad * 2, head = 40, legend = 48, G1 = 10;
    const rh = Math.max(54, Math.min(92, (H - head - legend - G1 * (runs.length - 1)) / C));
    const used = head + rh * C + G1 * (runs.length - 1) + legend, oy = Math.max(0, Math.round((H - used) * .45));
    ctx.save(); ctx.translate(0, oy);
    const ry = r => head + r * rh + runOf(r) * G1;   // top of rhythm row r
    const per = {}; for (let i = i0; i < i1; i++) { const r = Math.floor(S.steps[i].t - c0 + 1e-6); per[r] = (per[r] || 0) + 1; }
    const nameW = Math.max(54, Math.min(84, rowW * .3)), ax0 = x0 + nameW, aw = rowW - nameW - 8;
    const pos = st => { const u = st.t - c0, r = Math.floor(u + 1e-6); return [ax0 + aw * ((u - r) + 1 / (2 * (per[r] || 3))), ry(r) + rh / 2]; };
    const sc = E.sectionAt(now), listen = sc && sc.kind === 'listen';
    ctx.textBaseline = 'middle';
    if (sc && sc.name) { ctx.font = '600 13px ' + FONT; ctx.fillStyle = 'rgba(245,245,247,.7)'; ctx.textAlign = 'left'; ctx.fillText(PD.i18n.pick(sc.name), x0 + 2, head / 2); }
    if (sc && sc.to - sc.from >= 2 * C) { const a = Math.floor((c0 - sc.from) / C) + 1, b = Math.round((sc.to - sc.from) / C); ctx.font = '600 13px ' + FONT; ctx.fillStyle = 'rgba(245,245,247,.55)'; ctx.textAlign = 'right'; ctx.fillText(tr('cy.round', { a: Math.max(1, Math.min(a, b)), b }), x0 + rowW - 2, head / 2); }
    runs.forEach(q => {
      const y = ry(q.r0), hh = q.n * rh, col = ccol(q.c), active = now >= c0 + q.r0 - 1e-6 && now < c0 + q.r0 + q.n;
      const g = ctx.createLinearGradient(x0, 0, x0 + rowW, 0); g.addColorStop(0, hexA(col, active ? .62 : .3)); g.addColorStop(1, hexA(col, active ? .28 : .1));
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x0, y, rowW, hh, 16) : ctx.rect(x0, y, rowW, hh); ctx.fill();
      ctx.strokeStyle = hexA(col, active ? 1 : .45); ctx.lineWidth = active ? 2.5 : 1.2; ctx.stroke();
      const fs = Math.round(Math.max(20, Math.min(34, rh * .42, nameW * .42)));
      ctx.fillStyle = active ? '#ffffff' : 'rgba(245,245,247,.85)'; ctx.font = '700 ' + fs + 'px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(q.c, x0 + 12, y + Math.min(hh / 2, rh / 2));
      if (q.n > 1) { ctx.font = '600 11px ' + FONT; ctx.fillStyle = 'rgba(245,245,247,.6)'; ctx.fillText(tr('sg.rhythms', { n: q.n }), x0 + 12, y + rh / 2 + fs * .75); }
      ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(245,245,247,.28)'; ctx.lineWidth = 1;
      for (let r = q.r0 + 1; r < q.r0 + q.n; r++) { const yr = ry(r); ctx.beginPath(); ctx.moveTo(ax0 - 4, yr); ctx.lineTo(x0 + rowW - 8, yr); ctx.stroke(); }
      ctx.setLineDash([]);
      for (let r = q.r0; r < q.r0 + q.n; r++) { const on = active && now >= c0 + r && now < c0 + r + 1; ctx.font = (on ? '700 ' : '600 ') + '11px ' + FONT; ctx.fillStyle = on ? '#dbdbde' : 'rgba(245,245,247,.4)'; ctx.textAlign = 'right'; ctx.fillText(String(r - q.r0 + 1), x0 + rowW - 7, ry(r) + 12); }
    });
    for (let i = i0; i < i1; i++) {
      const st = S.steps[i], [x, yA] = pos(st), r = Math.floor(st.t - c0 + 1e-6), slot = aw / (per[r] || 3), f = fx[i] || {}, res = S.res[i] || {}, up = st.st === 'up';
      let size = Math.min(rh * .26, slot * .36) * (st.acc ? 1.12 : 1), col = st.acc ? ACC : '#eeeeef', a = 1, miss = false;
      const isCur = !S.autoplay && i === S.cur, sounding = S.autoplay && now >= st.t - .02 && now < st.t + st.d - .02;
      if (S.autoplay) { if (st.t + st.d <= now) a = .45; }
      else if (res.ok) col = '#8ef0b4';
      else if (res.missed) { a = .32; miss = true; }
      if (f.wrong && tm - f.wrong < 500) { col = '#ffffff'; miss = true; }
      if (miss) text('×', x + size * 1.1, yA + size * .9, 13, '#ff8a7d', 800);
      if (isCur || sounding) { size *= 1.2; ctx.fillStyle = 'rgba(245,245,247,.16)'; ctx.beginPath(); ctx.arc(x, yA, size * 1.45, 0, 7); ctx.fill(); if (isCur) col = '#ffffff'; }
      if (f.hit && tm - f.hit < 260) size *= 1 + .3 * (1 - (tm - f.hit) / 260);
      ctx.globalAlpha = listen ? .35 : a; arrow(x, yA, up, size, col, Math.max(2.2, size * (st.acc ? .2 : .15))); ctx.globalAlpha = 1;
    }
    // cursor: along the current row, then down to the next
    const pts = []; for (let i = i0; i < i1; i++) { const [x, y] = pos(S.steps[i]); pts.push([S.steps[i].t - c0, x, y]); }
    if (pts.length) {
      pts.push([C + pts[0][0], ax0 + aw, pts[pts.length - 1][2]]);
      const u = now - c0; let cx = pts[0][1], cyy = pts[0][2];
      for (let j = 0; j < pts.length - 1; j++) if (u >= pts[j][0]) { const p0 = pts[j], p1 = pts[j + 1], e = Math.min(1, (u - p0[0]) / Math.max(1e-6, p1[0] - p0[0])); cyy = p0[2]; cx = p1[2] === p0[2] ? p0[1] + (p1[1] - p0[1]) * e : p0[1] + (ax0 + aw - p0[1]) * e; }
      ctx.fillStyle = 'rgba(199,139,94,.14)'; ctx.fillRect(cx - 9, cyy - rh / 2 + 4, 18, rh - 8);
      ctx.fillStyle = 'rgba(245,245,247,.95)'; ctx.fillRect(cx - 1.25, cyy - rh / 2 + 2, 2.5, rh - 4);
    }
    if (listen) { const yy = ry(0), hh = ry(C - 1) + rh - yy; ctx.fillStyle = 'rgba(10,10,11,.55)'; ctx.fillRect(x0, yy, rowW, hh); text('♪ ' + tr('p.listenPart'), Wd / 2, yy + hh / 2, 17, 'rgba(245,245,247,.92)', 600); }
    const yb = ry(C - 1) + rh + 16;
    ctx.font = '500 11.5px ' + FONT; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(245,245,247,.45)';
    const lines = []; tr('cy.legend').split(' · ').forEach(part => { const l = lines.length ? lines[lines.length - 1] + ' · ' + part : null; if (l && ctx.measureText(l).width <= rowW - 4) lines[lines.length - 1] = l; else lines.push(part); });   // wraps in a narrow column
    lines.forEach((l, j) => ctx.fillText(l, x0 + 2, yb + j * 15));
    const nx = (S.lesson.sections || []).find(s2 => s2.from >= c0 + C - 1e-6 && s2.from < c0 + 2 * C);
    if (nx && sc && nx !== sc) { ctx.fillStyle = 'rgba(245,245,247,.8)'; ctx.fillText(tr('cy.next', { s: PD.i18n.pick(nx.name) }), x0 + 2, yb + lines.length * 15 + 2); }
    ctx.restore();
  }
  function drawSong(tm) {
    const now = E.visualNow(), px = PX(), bpb = E.bpb(), cy = G.cy, bh = G.bh, y0 = cy - bh / 2;
    const v0 = now - 2, v1 = now + G.beats + 1;
    // listen sections and section names
    (S.lesson.sections || []).forEach(sc => {
      if (sc.to < v0 || sc.from > v1) return;
      const xa = X(sc.from), xb = X(sc.to);
      if (sc.kind === 'listen') { const l = Math.min(xa, xb), w = Math.abs(xb - xa); ctx.fillStyle = 'rgba(245,245,247,.05)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(l + 2, y0, w - 4, bh, 14) : ctx.rect(l, y0, w, bh); ctx.fill();
        const lx = Math.max(Math.min(xa, xb) + 16, px + 16); if (lx < Math.max(xa, xb) - 40) { ctx.fillStyle = 'rgba(245,245,247,.55)'; ctx.font = '600 14px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('♪ ' + tr('p.listenPart'), lx, cy); } }
      // section names: upcoming ones at their start; the current one pinned at the play line until the next name arrives
      const nm = PD.i18n.pick(sc.name), nextX = X(sc.to);
      if (!self.mirror && Math.abs(xb - xa) > 30) {
        let lx = xa >= px ? xa + 4 : px + 6;
        if (xa < px && nextX - lx < 150) lx = null;
        if (lx != null) { ctx.fillStyle = 'rgba(245,245,247,.62)'; ctx.font = '600 11px ' + FONT; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(nm, lx, y0 - 6); }
      }
    });
    // chord blocks: consecutive steps with the same chord inside one bar
    const runs = []; const melody = []; let cur = null;
    for (let i = 0; i < S.steps.length; i++) {
      const st = S.steps[i]; if (st.t + st.d < v0) continue; if (st.t > v1) break;
      if (S.lesson.visualMelody && st.kind === 'note') { melody.push(st); cur = null; continue; }
      const bar = Math.floor(st.t / bpb + 1e-6);
      if (cur && cur.name === st.name && cur.bar === bar) { cur.to = st.t + st.d; cur.steps.push(st); }
      else { cur = { name: st.name, bar, from: st.t, to: st.t + st.d, steps: [st] }; runs.push(cur); }
    }
    runs.forEach(r => {
      const xa = X(r.from), xb = X(r.to), l = Math.min(xa, xb) + 2, w = Math.abs(xb - xa) - 4, col = ccol(r.name);
      const past = r.to <= now, active = r.from <= now + 1e-6 && r.to > now;
      ctx.save(); ctx.globalAlpha = past ? .35 : 1;
      const g = ctx.createLinearGradient(0, y0, 0, y0 + bh); g.addColorStop(0, hexA(col, active ? .55 : .32)); g.addColorStop(1, hexA(col, active ? .28 : .14));
      ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(l, y0, w, bh, 14) : ctx.rect(l, y0, w, bh); ctx.fill();
      ctx.strokeStyle = hexA(col, active ? .95 : .5); ctx.lineWidth = active ? 2 : 1.2; ctx.stroke();
      // chord name: stays readable at the play line while its block passes
      const nxp = self.mirror ? Math.min(xa, px - 8) - 4 : Math.max(l + 10, Math.min(px + 10, l + w - 40));
      ctx.fillStyle = '#eeeeef'; ctx.font = '700 ' + Math.round(Math.min(30, bh * .28)) + 'px ' + FONT; ctx.textAlign = self.mirror ? 'right' : 'left'; ctx.textBaseline = 'top';
      if (w > 24) ctx.fillText(r.name, nxp, y0 + 8);
      // a faint line between rhythms inside one chord (Dm = 2 rhythms)
      ctx.strokeStyle = 'rgba(245,245,247,.18)'; ctx.lineWidth = 1;
      for (let k = Math.floor(r.from) + 1; k < r.to - 1e-6; k++) { const xk = X(k) - (self.mirror ? -1 : 1) * G.ppb * .08; ctx.beginPath(); ctx.moveTo(xk, y0 + bh * .42); ctx.lineTo(xk, y0 + bh * .9); ctx.stroke(); }
      // strokes
      r.steps.forEach(st => {
        const x = X(st.t), f = fx[st.i] || {}, res = S.res[st.i] || {}, up = st.st === 'up';
        const sp = Math.max(8, G.ppb * st.d);
        let c = st.acc ? ACC : '#eeeeef', a = 1, s2 = Math.min(st.acc ? bh * .2 : bh * .15, sp * (st.acc ? .62 : .5)), w2 = Math.min(st.acc ? 4.2 : 2.6, sp * .22);
        if (f.hit && tm - f.hit < 260) { const k = (tm - f.hit) / 260; s2 *= 1 + .35 * (1 - k); c = '#ffffff'; }
        else if (res.ok) a = .55; else if (res.missed) { c = '#ff8a7d'; a = .6; }
        ctx.globalAlpha = (past ? .35 : 1) * a;
        arrow(x, y0 + bh * .66, up, s2, c, w2);
      });
      ctx.restore();
    });
    melody.forEach(st => {
      const n = st.notes[0], x = X(st.t), y = y0 + bh * (.28 + (3 - n.s) * .22);
      const w = Math.max(38, Math.min(Math.abs(X(st.t + st.d) - x), G.ppb * 1.5));
      const left = self.mirror ? x - w : x, active = now + 1e-6 >= st.t && now < st.t + st.d;
      ctx.save(); ctx.globalAlpha = st.t + st.d <= now ? .45 : 1;
      ctx.fillStyle = active ? '#ECC098' : '#282726'; ctx.strokeStyle = active ? '#FFF1DB' : '#8C78A8';
      ctx.beginPath(); ctx.roundRect(left, y - 11, w, 22, 5); ctx.fill(); ctx.stroke();
      text(TH.name(TH.midi(n.s, n.f)) + (w >= 77 ? ' · ' + TH.stringName(n.s) + n.f : ''), left + w / 2, y, 11, active ? '#20150D' : '#F3EBF7', 700); ctx.restore();
    });
    // play line
    const pg = ctx.createLinearGradient(0, 0, 0, G.H); pg.addColorStop(0, 'rgba(245,245,247,0)'); pg.addColorStop(.15, 'rgba(245,245,247,.7)'); pg.addColorStop(.85, 'rgba(245,245,247,.7)'); pg.addColorStop(1, 'rgba(245,245,247,0)');
    ctx.fillStyle = 'rgba(199,139,94,.10)'; ctx.fillRect(px - 12, 0, 24, G.H); ctx.fillStyle = pg; ctx.fillRect(px - 1, 0, 2, G.H);
    // beat dots under the blocks
    for (let b = Math.max(0, Math.floor(v0)); b <= v1; b++) { const x = X(b); ctx.fillStyle = b % bpb === 0 ? 'rgba(245,245,247,.45)' : 'rgba(245,245,247,.18)'; ctx.beginPath(); ctx.arc(x, y0 + bh + 10, b % bpb === 0 ? 3 : 2, 0, 7); ctx.fill(); }
  }

  function draw() {
    const t = performance.now();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, G.W, G.H);
    if (!S.lesson) return;
    if (self.song && S.lesson.cycle && S.lesson.cycle.length) (G.H > G.W * 1.15 ? drawCycleV : drawCycle)(t); else if (self.song) drawSong(t); else if (self.rhythm) drawRhythm(t); else if (PD.store.get('lanes.style', 'road') === 'road') drawRoad(t); else drawNotes(t);
    if (countT && t - countT < 900) {   // count-in: the number sits on its own round badge (never mixed into the chart behind it), pops in and drains a ring
      const k = (t - countT) / 900, big = count > 0, fs = big ? Math.min(72, G.H * .36) : Math.min(30, G.H * .16), r = big ? fs * .95 : Math.max(fs * 2.4, 60), pop = 1 + .18 * Math.max(0, 1 - k * 5);
      ctx.save(); ctx.globalAlpha = Math.min(1, (1 - k) * 2.2); ctx.translate(G.W / 2, G.H / 2); ctx.scale(pop, pop);
      ctx.fillStyle = 'rgba(12,12,14,.86)'; ctx.beginPath(); if (big) ctx.arc(0, 0, r, 0, 7); else if (ctx.roundRect) ctx.roundRect(-r, -fs, r * 2, fs * 2, fs); else ctx.rect(-r, -fs, r * 2, fs * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(226,174,132,.25)'; ctx.lineWidth = 4; ctx.stroke();
      if (big) { ctx.strokeStyle = '#c89670'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - k)); ctx.stroke(); }
      text(big ? String(count) : tr('ci.start'), 0, 2, fs, '#ffffff', 800); ctx.restore(); }
  }

  Object.assign(self, {
    layout, draw,
    hit(i, grade) { fx[i] = Object.assign(fx[i] || {}, { hit: performance.now() }); if (grade) { fx[i].grade = grade; fx[i].gradeT = performance.now(); } },
    wrong(i) { fx[i] = Object.assign(fx[i] || {}, { wrong: performance.now() }); },
    miss(i) { fx[i] = Object.assign(fx[i] || {}, { grade: 'miss', gradeT: performance.now() }); },
    reset() { Object.keys(fx).forEach(k => delete fx[k]); },
    /** forget hit/miss marks for steps at or after beat b (after a seek or loop jump) */
    resetFrom(b) { S.steps.forEach((st, i) => { if (st.t >= b - 1e-6) delete fx[i]; }); },
    count(k) { count = k; countT = performance.now(); }
  });
  return self;
};
