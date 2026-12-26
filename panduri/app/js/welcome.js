/* The instrument on the welcome screen: the picture (render/splash.cjs), and its three strings, which really play.
   A touch plucks the nearest string at the nearest fret, a sweep across the strings strums them. With a keyboard each
   string is a button and the arrows walk along the frets. The screen never waits for any of it: the strings come alive
   when the 3D model's geometry is here, and without it (offline, first launch) the picture stands alone. */
PD.i18n.add({ 'welcome.hint': ['შეეხე სიმებს და მოისმინე', 'Touch the strings and listen'], 'welcome.noRecording': ['ჩანაწერი ვერ ჩაიტვირთა — პირველად დაკვრას ინტერნეტი სჭირდება', 'Recording unavailable — the first play needs the internet'] });
PD.welcome = (() => {
  const h = PD.h, t = PD.i18n.t, NS = 'http://www.w3.org/2000/svg';
  // where the cut picture lies in the frame it was rendered in, % (left, top, right, bottom): lying and standing
  const CUT = { lie: [6.8229, 31.1574, 93.3073, 68.8426], stand: [31.8519, 8.4115, 68.1019, 91.5104] };
  const LONG = 3321 / 814, still = () => !!(PD.motion && !PD.motion.ok());
  const mm = f => f ? PD.instrument.fretMm(f) : 0;

  /** a point u mm down string s (0 = nut) → % of the picture, by the same camera that made it */
  function camera(X, G) {
    const b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity], tan = Math.tan(42 * Math.PI / 360);
    X.meshes.filter(m => m.visible && !m.local && !['shadow', 'ui', 'string'].includes(m.part) && !(m.mat.alpha < .6)).forEach(m => { for (let i = 0; i < m.pos.length; i += 3) for (let k = 0; k < 3; k++) { b[k] = Math.min(b[k], m.pos[i + k]); b[k + 3] = Math.max(b[k + 3], m.pos[i + k]); } });
    return (s, u, way) => {
      const lie = way === 'lie', asp = lie ? 16 / 9 : 9 / 16, w = b[3] - b[0], l = b[4] - b[1], d = Math.max((lie ? w : l) / (2 * tan * .84), (lie ? l : w) / (2 * tan * asp * .88)) + b[5];
      const dx = X.SX_NUT[s] + (X.SX_BR[s] - X.SX_NUT[s]) * u / G.L - (b[0] + b[3]) / 2, dy = -u - (b[1] + b[4]) / 2, z = X.SZ_NUT + (X.SZ_BR - X.SZ_NUT) * u / G.L, c = CUT[way];
      const x = 50 + 50 * (lie ? dy : dx) / ((d - z) * tan * asp), y = 50 - 50 * (lie ? -dx : dy) / ((d - z) * tan);
      return [(x - c[0]) / (c[2] - c[0]) * 100, (y - c[1]) / (c[3] - c[1]) * 100];
    };
  }

  /** the stage: fills the free middle of the screen and keeps the whole instrument in it, lying or standing, whichever is larger */
  function stage() {
    const ph = PD.assets && PD.assets.photos || {}, inst = h('div', { class: 'welcome-inst lie' }), hint = h('p', { class: 'welcome-hint', 'data-t': 'welcome.hint', 'aria-hidden': 'true' });
    const box = h('div', { class: 'welcome-stage' }, [inst]), wrap = h('div', { class: 'welcome-mid' }, [box, hint]);
    ['lie', 'stand'].forEach(k => { const src = ph[k === 'lie' ? 'splashL' : 'splashP']; if (src) inst.append(h('img', { class: 'welcome-pic ' + k, src, alt: '', draggable: 'false', decoding: 'async' })); });
    let way = 'lie';
    const fit = () => {
      const w = box.clientWidth, H = box.clientHeight; if (!w || !H) return;
      const lie = Math.min(w, H * LONG, 1240), stand = Math.min(H, w * LONG); way = lie >= stand ? 'lie' : 'stand';
      inst.classList.toggle('lie', way === 'lie'); inst.classList.toggle('stand', way === 'stand');
      inst.style.width = (way === 'lie' ? lie : stand / LONG) + 'px'; inst.style.height = (way === 'lie' ? lie / LONG : stand) + 'px';
    };
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else addEventListener('resize', fit);
    requestAnimationFrame(fit);
    PD.R3Dready.then(() => { const R = PD.R3D; if (wrap.isConnected && R && R.export && R.geometry) try { play(inst, wrap, camera(R.export, R.geometry), R.geometry.L, () => way); } catch (e) { console.warn('welcome', e); } }).catch(() => {});
    return wrap;
  }

  function play(inst, wrap, at, L, way) {
    const svg = document.createElementNS(NS, 'svg'), wires = {}, keys = []; let told = 0;
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true');
    for (let s = 1; s <= 3; s++) { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', 'welcome-wire'); svg.append(p); wires[s] = { p, raf: 0 }; }
    inst.append(svg);
    /** the string swings between the fret and the bridge and comes to rest */
    function swing(s, f, power) {
      const w = wires[s], k = way(), a = at(s, mm(f), k), b = at(s, L, k), px = (power || 1) * 3.2, t0 = performance.now(), dur = 1100, quiet = still(); cancelAnimationFrame(w.raf);
      const off = k === 'lie' ? [0, px / (inst.clientHeight || 1) * 100] : [px / (inst.clientWidth || 1) * 100, 0];
      (function draw(now) {
        const q = Math.min(1, Math.max(0, (now - t0) / dur)), e = quiet ? 0 : Math.exp(-4.2 * q) * Math.sin(now * .11) * 2;
        w.p.setAttribute('d', 'M' + a + 'Q' + ((a[0] + b[0]) / 2 + off[0] * e) + ' ' + ((a[1] + b[1]) / 2 + off[1] * e) + ' ' + b); w.p.style.opacity = (1 - q) * (power || 1);
        if (q < 1 && inst.isConnected) w.raf = requestAnimationFrame(draw);
      })(t0);
    }
    async function pluck(s, f) {
      PD.audio.ensure(); wrap.classList.add('touched'); swing(s, f);
      await PD.samples.waitFor(s, f).catch(() => {}); if (!inst.isConnected) return;
      if (!PD.samples.pick(s, f, 'pluck', .7)) { if (Date.now() - told > 5000) { told = Date.now(); PD.ui.toast(t('welcome.noRecording')); } return; }
      PD.audio.note(s, f, { vel: .7 });
      const midi = PD.theory.midi(s, f), p = at(s, f ? (mm(f - 1) + mm(f)) / 2 : L * .78, way());
      const pop = h('span', { class: 'welcome-note-pop', 'aria-hidden': 'true', style: 'left:' + p[0] + '%;top:' + p[1] + '%' }, [h('b', { text: PD.theory.pcName(midi) }), h('small', { text: (PD.theory.name(midi).match(/-?\d+$/) || [''])[0] }), h('span', { class: 'welcome-note-solfege', text: PD.theory.nameKa(midi) })]);
      inst.querySelectorAll('.welcome-note-pop').forEach(old => old.remove());   // one card at a time: a strum would pile them up
      inst.append(pop); setTimeout(() => pop.remove(), 1400);
    }
    /* the finger: how far along the strings it is (the fret), and between which strings */
    const spot = ev => {
      const r = inst.getBoundingClientRect(), lie = way() === 'lie', k = way(), x = (ev.clientX - r.left) / r.width * 100, y = (ev.clientY - r.top) / r.height * 100, i = lie ? 0 : 1, along = lie ? x : y, over = lie ? y : x;
      const nut = at(2, 0, k)[i], end = at(2, L, k)[i], u = (along - nut) / (end - nut) * L; if (u < -12) return null;
      let f = 0; if (u < mm(17) + 4) { f = 1; while (f < 17 && mm(f) < u) f++; } if (u < 0) f = 0;
      const px = (lie ? r.height : r.width) / 100, d = [1, 2, 3].map(s => (over - at(s, Math.min(L, Math.max(0, u)), k)[1 - i]) * px); return { f, d };
    };
    let last = null;
    inst.addEventListener('pointerdown', ev => {
      const p = spot(ev); if (!p) return; const near = p.d.map(Math.abs), m = Math.min(...near);
      if (m > (p.f ? 30 : 400)) return;   // beside the neck there is no string to touch
      ev.preventDefault(); last = p; try { inst.setPointerCapture(ev.pointerId); } catch (_) {}
      if (m < 26) pluck(near.indexOf(m) + 1, p.f);
    });
    inst.addEventListener('pointermove', ev => { if (!last) return; const p = spot(ev); if (!p) return; p.d.forEach((d, i) => { if (d * last.d[i] < 0) pluck(i + 1, p.f); }); last = p; });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => inst.addEventListener(n, () => { last = null; }));
    for (let s = 1; s <= 3; s++) {
      let f = 0; const name = () => PD.theory.stringName(s) + ' · ' + f, b = h('button', { type: 'button', class: 'welcome-key', 'aria-label': name() });
      const put = () => { const p = at(s, f ? (mm(f - 1) + mm(f)) / 2 : L * .78, way()); b.style.left = p[0] + '%'; b.style.top = p[1] + '%'; b.setAttribute('aria-label', name()); };
      b.onfocus = put; b.onclick = () => pluck(s, f);
      b.onkeydown = e => { const step = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (!step) return; e.preventDefault(); f = Math.max(0, Math.min(17, f + step)); put(); pluck(s, f); };
      put(); keys.push(b);
    }
    inst.append(...keys); wrap.classList.add('ready');
    // once, silently: the strings catch the light one after another, so it is seen that they are strings one can touch
    if (!still()) [1, 2, 3].forEach(s => setTimeout(() => { if (inst.isConnected && !wrap.classList.contains('touched')) swing(s, 0, .7); }, 900 + s * 170));
  }
  return { stage };
})();
