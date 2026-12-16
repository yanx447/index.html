/* =====================================================================
   PANDURI Creator Pro — Arrangement: the multitrack timeline.

   Drawing  · one canvas for the lanes (only the rows and the seconds in
              view are drawn, and only when something changed), one for the
              ruler (time and bars, each can be hidden), one for the overview;
              the playhead is a single element moved each frame. Waveforms
              come from the peak cache at the level that fits the zoom, and
              from the samples themselves when zoomed in further.
   Rows     · the global tracks (tempo, time signature, key, markers,
              arrangement sections) and every track; headers are DOM and
              scroll vertically with the lanes, the lanes scroll horizontally
              with the ruler.
   Editing  · tools (pointer, pencil, eraser, scissors, glue, marquee, hand,
              zoom, fade, velocity, automation, beat mapping); a drag is one
              undo step and shows where from, where to, the bar position, the
              difference and the snap; the object stays under the cursor
              (the grab offset is kept). Esc cancels a drag.
   ===================================================================== */
PD.i18n.add({
  'cpro.desk.authoring': ['გაკვეთილის ნიშნები', 'Lesson annotations'],
  'cpro.desk.addChord': ['აკორდი', 'Chord'],
  'cpro.desk.addNote': ['ნოტი', 'Note'],
  'cpro.desk.addPart': ['მონაკვეთი', 'Section'],
  'cpro.desk.secondsRuler': ['წამების ხაზზე დაწკაპებით ირჩევ ზუსტ დროს', 'Click the seconds ruler to seek without snapping'],
  'cpro.a.moreTools': ['სხვა ხელსაწყოები', 'More tools'], 'cpro.a.addTrack': ['ტრეკის დამატება', 'Add track'],
  'cpro.a.tracks': ['ტრეკები', 'Tracks'], 'cpro.a.nudge': ['გადაადგილების ნაბიჯი', 'Nudge step'],
  'cpro.a.pencilStroke': ['ფანქრის დარტყმა', 'Pencil stroke'],
  'cpro.a.tools': ['ხელსაწყოები', 'Tools'], 'cpro.tool.pointer': ['Pointer — მონიშვნა და გადატანა', 'Pointer — select and move'], 'cpro.tool.pencil': ['Pencil — ახალი მოვლენა', 'Pencil — create'], 'cpro.tool.eraser': ['Eraser — წაშლა', 'Eraser — delete'], 'cpro.tool.scissors': ['Scissors — გაყოფა', 'Scissors — split'],
  'cpro.tool.glue': ['Glue — გაერთიანება', 'Glue — join'], 'cpro.tool.marquee': ['Marquee — მონაკვეთის მონიშვნა', 'Marquee — select a range'], 'cpro.tool.hand': ['Hand — გადაადგილება', 'Hand — scroll'], 'cpro.tool.zoom': ['Zoom', 'Zoom'], 'cpro.tool.fade': ['Fade — მილევა', 'Fade'], 'cpro.tool.velocity': ['Velocity — ძალა', 'Velocity'], 'cpro.tool.automation': ['Automation', 'Automation'], 'cpro.tool.beatmap': ['Beat Mapping — ბადის მიბმა აუდიოზე', 'Beat Mapping — pin the grid to the audio'],
  'cpro.g.tempo': ['ტემპი', 'Tempo'], 'cpro.g.sig': ['ზომა', 'Signature'], 'cpro.g.key': ['ტონალობა', 'Key'], 'cpro.g.marker': ['მარკერები', 'Markers'], 'cpro.g.section': ['ნაწილები', 'Sections'],
  'cpro.k.audio': ['აუდიო', 'Audio'], 'cpro.k.chords': ['აკორდები', 'Chords'], 'cpro.k.rhythm': ['რითმი', 'Rhythm'], 'cpro.k.melody': ['მელოდია', 'Melody'], 'cpro.k.solo': ['სოლო', 'Solo'], 'cpro.k.lyrics': ['ტექსტი', 'Lyrics'], 'cpro.k.midi': ['MIDI', 'MIDI'], 'cpro.k.bus': ['Group Bus', 'Group bus'], 'cpro.k.aux': ['FX / Aux', 'FX / Aux'],
  'cpro.r.original': ['ორიგინალი აუდიო', 'Original audio'], 'cpro.r.panduri': ['ფანდური', 'Panduri'], 'cpro.r.chonguri': ['ჩონგური', 'Chonguri'], 'cpro.r.doli': ['დოლი', 'Doli'], 'cpro.r.garmoni': ['გარმონი', 'Garmoni'], 'cpro.r.duduki': ['დუდუკი', 'Duduki'], 'cpro.r.salamuri': ['სალამური', 'Salamuri'], 'cpro.r.bass': ['ბასი', 'Bass'], 'cpro.r.vocals': ['ვოკალი', 'Vocals'], 'cpro.r.drums': ['დასარტყამი', 'Drums'], 'cpro.r.other': ['სხვა', 'Other'], 'cpro.r.recorded': ['ჩაწერილი', 'Recorded'],
  'cpro.a.empty': ['ჩააგდე აუდიო აქ ან დაამატე ტრეკი', 'Drop audio here or add a track'], 'cpro.a.drag': ['{a} → {b}  ·  {bbt}  ·  Δ {d}  ·  {snap}', '{a} → {b}  ·  {bbt}  ·  Δ {d}  ·  {snap}'], 'cpro.a.snapOff': ['თავისუფალი', 'free'],
  'cpro.a.chordQ': ['აკორდი', 'Chord'], 'cpro.a.lyricQ': ['ტექსტი', 'Text'], 'cpro.a.markerQ': ['მარკერი', 'Marker'], 'cpro.a.sectionQ': ['ნაწილის სახელი', 'Section name'], 'cpro.a.keyQ': ['ტონალობა (მაგ. Am, E)', 'Key (e.g. Am, E)'], 'cpro.a.sigQ': ['ზომა (მაგ. 6/8, 7/8 2+2+3)', 'Time signature (e.g. 6/8, 7/8 2+2+3)'], 'cpro.a.bpmQ': ['BPM ამ წერტილიდან', 'BPM from this point'],
  'cpro.a.badChord': ['„{n}" ფანდურისთვის ვერ წავიკითხე — მაგ. Em, F♯m7, B♭, C/E', 'Could not read “{n}” — e.g. Em, F♯m7, B♭, C/E'], 'cpro.a.locked': ['დაბლოკილია', 'Locked'], 'cpro.a.noGlue': ['გასაერთიანებელი მეზობელი არ არის', 'Nothing next to it to join'],
  'cpro.ctx.split': ['გაყოფა Playhead-ზე', 'Split at playhead'], 'cpro.ctx.color': ['ფერი', 'Color'], 'cpro.ctx.lock': ['დაბლოკვა / განბლოკვა', 'Lock / unlock'], 'cpro.ctx.tb': ['Time base: აბსოლუტური ⇄ მუსიკალური', 'Time base: absolute ⇄ musical'], 'cpro.ctx.change': ['შეცვლა…', 'Change…'], 'cpro.ctx.alts': ['ალტერნატივები', 'Alternatives'],
  'cpro.ctx.addHere': ['დამატება აქ', 'Add here'], 'cpro.ctx.paste': ['ჩასმა აქ', 'Paste here'], 'cpro.ctx.selTrack': ['ტრეკზე ყველას მონიშვნა', 'Select all on track'], 'cpro.ctx.inspector': ['Inspector-ში', 'Show in Inspector'], 'cpro.ctx.analyze': ['ამ მონაკვეთის ანალიზი (AI)', 'Analyze this region (AI)'], 'cpro.ctx.loopHere': ['Loop ამ მოვლენაზე', 'Loop this'],
  'cpro.ctx.addMarker': ['მარკერი აქ', 'Marker here'], 'cpro.ctx.addTempo': ['ტემპის წერტილი აქ', 'Tempo point here'], 'cpro.ctx.addSig': ['ზომის ცვლილება ამ ტაქტიდან', 'Signature change from this bar'], 'cpro.ctx.loopSel': ['Loop მონიშნულ მონაკვეთზე', 'Loop the selected range'], 'cpro.ctx.fadeReset': ['Fade-ების მოხსნა', 'Remove fades'], 'cpro.ctx.gain': ['Gain…', 'Gain…'],
  'cpro.ctx.height': ['სიმაღლე', 'Height'], 'cpro.ctx.route': ['გამოსავალი', 'Output'], 'cpro.ctx.showAuto': ['Automation-ის ჩვენება', 'Show automation'], 'cpro.ctx.chordSrc': ['აკორდები რომელი ტრეკიდან', 'Chords from which track']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), S = () => C.store, E = () => C.eng, ui = () => C.ui;
  const GLOBALS = [{ g: 'tempo', h: 40 }, { g: 'sig', h: 20 }, { g: 'key', h: 20 }, { g: 'marker', h: 22 }, { g: 'section', h: 26 }];
  const pianoTrack = tr => tr && ['melody', 'solo', 'midi'].includes(tr.kind);
  function openPiano(tr, at, note) {
    C.sel.track = tr.id;
    if (note) C.sel.set([note.id]); else C.sel.clear();
    E().seek(Math.max(0, at));
    ui().go('piano');
    if (note) C.pianoReveal?.(note);
  }
  const ICON = { audio: 'wave', chords: 'chords', rhythm: 'rhythm', melody: 'note', solo: 'note', lyrics: 'text', midi: 'piano', bus: 'mixer', aux: 'mixer' };
  const TOOLS = { pointer: 'ptr', pencil: 'pen', scissors: 'cut', marquee: 'marq', eraser: 'eras', glue: 'glue', hand: 'hand', zoom: 'zoom', fade: 'fade', velocity: 'vel', automation: 'auto', beatmap: 'beat' };
  const PRIMARY = ['pointer', 'pencil', 'scissors', 'marquee'];
  const A = C.arr = { x0: 0, pps: 60, tool: 'pointer', headW: 232, dirty: true, rows: [], clip: null, pencilK: 'd', nudge: PD.store.get('cpro.nudge', '10ms'), auto: 'vol' };
  let el = null, cv = null, g = null, rv = null, rg = null, ov = null, og = null, scroll = null, heads = null, hbar = null, hspace = null, ph = null, info = null, drag = null, W = 0, H = 0, dpr = 1, ro = null, bottom = null, right = null, left = null, unsub = [];
  let splits, paneSizes;
  const tm = () => C.tm, xOf = s => (s - A.x0) * A.pps, sOf = x => A.x0 + x / A.pps, P = () => S().P;
  const projEnd = C.projEnd = () => { const p = P(); if (!p) return 60; let e = 8; p.events.forEach(ev => { const x = C.ev.e(ev); if (isFinite(x) && x > e) e = x; }); p.assets.forEach(a => { if (a.dur > e) e = a.dur; }); return e; };
  A.mark = () => { A.dirty = true; };

  /* ---------------- snapping ---------------- */
  A.snapVal = () => (P() && P().prefs.snap) || '1/16';
  /** the snapped second (or the second itself with snap off / Alt held) */
  A.snap = (s, o) => {
    o = o || {}; const mode = A.snapVal(); if (mode === 'off' || o.free) return s;
    if (C.GRIDS[mode] != null) return tm().getNearestGridPosition(s, C.GRIDS[mode]);
    const cands = [], near = (L, max) => { let best = null, bd = (max || 12) / A.pps; L.forEach(x => { const d = Math.abs(x - s); if (d < bd) { bd = d; best = x; } }); return best; };
    if (mode === 'playhead') cands.push(E().position());
    if (mode === 'marker') P().events.filter(e => e.type === 'marker' || e.type === 'section').forEach(e => cands.push(C.ev.s(e), C.ev.e(e)));
    if (mode === 'region') P().events.filter(e => e.type === 'audio' && !(o.except && o.except.has(e.id))).forEach(e => cands.push(C.ev.s(e), C.ev.e(e)));
    if (mode === 'transient') { const T = C.transients ? C.transients(s - 2, s + 2) : []; T.forEach(x => cands.push(x)); }
    const b = near(cands, 14); return b != null ? b : s;
  };

  /* ---------------- rows ---------------- */
  function layoutRows() {
    const p = P(); A.rows = []; let y = 0; if (!p) return;
    if (ui().layout.globals) GLOBALS.forEach(G => { A.rows.push({ g: G.g, y, h: G.h }); y += G.h; });
    p.tracks.forEach(tr => { const hh = tr.collapsed ? 22 : C.clamp(tr.height || 52, 22, 400); A.rows.push({ t: tr, y, h: hh }); y += hh; });
    A.totalH = y;
  }
  const rowAt = y => A.rows.find(r => y >= r.y && y < r.y + r.h);
  const visibleRows = () => { const top = scroll ? scroll.scrollTop : 0; return A.rows.filter(r => r.y + r.h >= top && r.y <= top + H); };

  /* ---------------- mount ---------------- */
  A.mount = host => {
    el = h('div', { class: 'ar' }); host.append(el); css();
    left = h('aside', { class: 'ar-left', hidden: true, 'aria-label': t('cpro.library') });
    right = h('aside', { class: 'ar-right', hidden: true, 'aria-label': t('cpro.inspector') });
    bottom = h('section', { class: 'ar-bottom', hidden: true, 'aria-label': t('cpro.editor') });
    const center = h('div', { class: 'ar-center' });
    const action = (icon, cmd, text) => ui().btn({ icon, cmd, text, tip: t('cpro.c.' + cmd) });
    const group = (...children) => h('div', { class: 'ar-tool-group' }, children);
    const more = ui().menuButton({ icon: 'more', tip: t('cpro.a.moreTools') }, toolMenu);
    more.dataset.tool = 'more';
    const globals = action('beat', 'view.globals');
    globals.dataset.lay = 'globals';
    const tools = h('div', { class: 'ar-tools' }, [
      group(...PRIMARY.map(k => {
        const b = ui().btn({ icon: TOOLS[k], cmd: 'tool.' + k, tip: t('cpro.tool.' + k) });
        b.dataset.tool = k;
        return b;
      }), more),
      group(action('undo', 'edit.undo'), action('redo', 'edit.redo')),
      h('span', { class: 'sp' }),
      group(action('wave', 'audio.import', t('cpro.b.import')), globals),
      ui().panelToggles(),
      group(action('minus', 'view.zoomOut'), action('plus', 'view.zoomIn'), action('search', 'view.focusTime'), action(null, 'view.fit', PD.i18n.lang === 'ka' ? 'მორგება' : 'Fit')),
      group(action(null, 'view.vzoomOut', '↕−'), action(null, 'view.vzoomIn', '↕+')),
      group(action('exp', 'view.maxTimeline'), action('arrange', 'view.fullscreen'))
    ]);
    const annotations = h('div', { class: 'ar-annotations', role: 'group', 'aria-label': t('cpro.desk.authoring') }, [
      h('span', { class: 'ar-annotation-label', text: t('cpro.desk.authoring') }),
      h('div', { class: 'ar-tool-group ar-strokes', role: 'group', 'aria-label': t('cpro.guide.title') },
        ['down', 'up'].map(dir => ui().btn({
          text: t('cpro.guide.' + dir), aria: t('cpro.guide.' + dir), cmd: 'rhythm.' + dir, tip: t('cpro.guide.at')
        }))),
      group(ui().btn({ icon: 'chords', text: t('cpro.desk.addChord'), tip: t('cpro.c.chord.add'), cmd: 'chord.add' }),
        ui().btn({ icon: 'note', text: t('cpro.desk.addNote'), tip: t('cpro.c.note.addAt'), cmd: 'note.addAt' }),
        ui().btn({ icon: 'marq', text: t('cpro.desk.addPart'), tip: t('cpro.c.section.addAt'), cmd: 'section.addAt' }))
    ]);
    ov = h('canvas', { class: 'ar-ov', 'aria-label': 'Overview' });
    rv = h('canvas', { class: 'ar-ruler', 'aria-label': t('cpro.tr.time'), title: t('cpro.desk.secondsRuler') });
    const add = ui().menuButton({ icon: 'plus', tip: t('cpro.a.addTrack') }, () =>
      ['addAudio', 'addChords', 'addRhythm', 'addMelody', 'addSolo', 'addLyrics', 'addMidi', 'addBus', 'addAux'].map(k => ({ cmd: 'track.' + k })));
    const top = h('div', { class: 'ar-top' }, [h('div', { class: 'ar-corner' }, [h('span', { class: 'lbl', text: t('cpro.a.tracks') }), add]), h('div', { class: 'ar-rulers' }, [ov, rv])]);
    heads = h('div', { class: 'ar-heads' }); cv = h('canvas', { class: 'ar-cv' }); const host2 = h('div', { class: 'ar-lanes' }, [cv]);
    scroll = h('div', { class: 'ar-scroll' }, [heads, host2]); hbar = h('div', { class: 'ar-hbar' }); hspace = h('div', { style: 'height:1px' }); hbar.append(hspace);
    ph = h('div', { class: 'ar-ph' }); info = h('div', { class: 'ar-info', hidden: true });
    const tl = h('div', { class: 'ar-tl' }, [top, scroll, hbar, ph, info]);
    paneSizes = {};
    const split = (k, dir, sign, min, max) => {
      const s = ui().splitter({ dir, sign, min, max, get: () => paneSizes[k], set: v => { ui().layout[k] = v; } });
      s.dataset.pane = k;
      return s;
    };
    splits = {
      left: split('left', 'v', 1, 160, 520),
      right: split('right', 'v', -1, 180, 600),
      bottom: split('bottom', 'h', -1, 120, 1000)
    };
    center.append(h('div', { class: 'ar-actions' }, [annotations, tools]), tl); el.append(left, center, right, bottom, ...Object.values(splits));
    g = cv.getContext('2d'); rg = rv.getContext('2d'); og = ov.getContext('2d');
    scroll.addEventListener('scroll', () => { A.mark(); }, { passive: true });
    hbar.addEventListener('scroll', () => { if (hbar._set) { hbar._set = false; return; } A.x0 = hbar.scrollLeft / A.pps; A.mark(); }, { passive: true });
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', hover); cv.addEventListener('dblclick', dbl); cv.addEventListener('contextmenu', ctx);
    cv.addEventListener('wheel', wheel, { passive: false }); rv.addEventListener('wheel', wheel, { passive: false });
    rv.addEventListener('pointerdown', rulerDown); rv.addEventListener('contextmenu', rulerCtx); ov.addEventListener('pointerdown', ovDown);
    tl.addEventListener('dragover', e => { if ([...e.dataTransfer.types].includes('Files') || [...e.dataTransfer.types].includes('text/x-cpro')) { e.preventDefault(); tl.classList.add('drop'); } });
    tl.addEventListener('dragleave', () => tl.classList.remove('drop')); tl.addEventListener('drop', onDrop);
    ro = new ResizeObserver(() => { applyLayout(); resize(); });
    ro.observe(el); ro.observe(scroll);
    unsub.push(
      S().on(f => {
        if ((f.trk && !f.live) || f.all || f.tempo) { layoutRows(); paintHeads(); }
        if (!left.hidden && f.assets) C.ed.browser(left);
        A.mark();
      }),   // a fader or knob in motion (live) is not rebuilt under the pointer
      C.sel.on(() => { A.mark(); paintHeads(true); if (!right.hidden) C.ed.inspector(right); }),
      ui().on(k => {
        if (k === 'layout') {
          applyLayout();
          if (A.rows.some(r => r.g) !== !!ui().layout.globals) { layoutRows(); paintHeads(); }
          resize();
        }
        if (k === 'project') { layoutRows(); paintHeads(); A.fit(); paintSide(); }
        if (k === 'snap') A.mark();
      }),
      E().on(k => {
        if (k === 'peaks' || k === 'assets' || k === 'loop') A.mark();
        if (k === 'assets' && !left.hidden && !left.contains(document.activeElement)) C.ed.browser(left);
      })
    );
    layoutRows(); paintHeads(); applyLayout(); A.setTool(A.tool);
    if (!A._fitted) { A._fitted = true; setTimeout(() => A.fit(), 30); }
  };
  A.unmount = () => { unsub.forEach(f => f()); unsub = []; if (ro) ro.disconnect(); if (C.ed && C.ed.unmountDock) C.ed.unmountDock(); el = null; };
  function applyLayout() {
    if (!el) return;
    const Lo = ui().layout, maxE = Lo.max === 'editor';
    const l = ui().layoutOn('showLeft'), r = ui().layoutOn('showRight'), b = ui().layoutOn('showBottom');
    const requestedLeft = l ? Lo.left : 0, requestedRight = r ? Lo.right : 0;
    const scale = Math.min(1, el.clientWidth * .44 / (requestedLeft + requestedRight || 1));
    paneSizes.left = Math.round(requestedLeft * scale);
    paneSizes.right = Math.round(requestedRight * scale);
    paneSizes.bottom = b ? Math.min(Lo.bottom, Math.round(el.clientHeight * .54)) : 0;
    el.style.setProperty('--ar-left', paneSizes.left + 'px');
    el.style.setProperty('--ar-right', paneSizes.right + 'px');
    el.style.setProperty('--ar-bottom', paneSizes.bottom + 'px');
    el.classList.toggle('editor-full', maxE);
    el.classList.toggle('both-sides', l && r);
    const revealLeft = l && left.hidden, revealRight = r && right.hidden;
    const dockChanged = b === bottom.hidden;
    left.hidden = !l; right.hidden = !r; bottom.hidden = !b;
    splits.left.hidden = !l; splits.right.hidden = !r; splits.bottom.hidden = !b || maxE;
    if (revealLeft) C.ed.browser(left);
    if (revealRight) C.ed.inspector(right);
    if (dockChanged && b) C.ed.mountDock(bottom);
    if (dockChanged && !b) { C.ed.unmountDock(); bottom.replaceChildren(); }
  }
  function paintSide() { if (!el) return; if (C.ed && C.ed.inspector && !right.hidden) C.ed.inspector(right); if (C.ed && C.ed.browser && !left.hidden) C.ed.browser(left); }
  A.repaintSide = paintSide;
  function resize() {
    if (!cv || !scroll.clientWidth || !scroll.clientHeight) return;
    dpr = window.devicePixelRatio || 1;
    A.headW = heads.offsetWidth;
    W = Math.max(1, scroll.clientWidth - A.headW);
    H = scroll.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = W + 'px'; cv.style.height = H + 'px';
    [rv, ov].forEach(c => { const hh = c === rv ? rulerH() : 18; c.width = Math.round(W * dpr); c.height = Math.round(hh * dpr); c.style.width = W + 'px'; c.style.height = hh + 'px'; });
    A.mark();
  }
  const rulerH = () => (ui().layout.rulerTime ? 16 : 0) + (ui().layout.rulerBars ? 20 : 0) || 16;

  /* ---------------- headers ---------------- */
  function paintHeads(selOnly) {
    if (!heads || !P()) return;
    if (selOnly) { heads.querySelectorAll('.ah').forEach(x => x.classList.toggle('sel', x.dataset.id === C.sel.track)); return; }
    heads.innerHTML = ''; heads.style.height = A.totalH + 'px';
    A.rows.forEach(r => {
      if (r.g) { heads.append(h('div', { class: 'ah glob', style: 'height:' + r.h + 'px' }, [h('span', { class: 'lbl', text: t('cpro.g.' + r.g) })])); return; }
      const tr = r.t, mk = (txt, key, tip, cls) => { const b = h('button', { class: 'mini' + (tr[key] ? ' on ' + (cls || '') : ''), text: txt, 'data-tip': tip, 'aria-pressed': String(!!tr[key]) }); b.onclick = e => { e.stopPropagation(); S().setTrack(tr.id, { [key]: !tr[key] }, { noUndo: key !== 'lock' }); if (key === 'mon') E().monitor(tr.id, !tr.mon && false || S().track(tr.id).mon); paintHeads(); }; return b; };
      const name = h('span', { class: 'nm', text: tr.name || t('cpro.k.' + tr.kind) + (tr.role ? ' · ' + t('cpro.r.' + tr.role) : ''), title: tr.name || '' });
      name.ondblclick = async () => { const n = await ui().prompt(PD.i18n.lang === 'ka' ? 'სახელი' : 'Name', tr.name || ''); if (n != null) S().tx('Rename track', () => S().setTrack(tr.id, { name: n })); };
      /* a mini fader with the mixer's own law (drag sideways, Shift = fine, double-click = 0 dB, wheel ±1 dB) and a pan knob */
      const vol = h('div', { class: 'ah-vol', role: 'slider', tabindex: '0', 'aria-label': 'Volume', 'aria-valuemin': -60, 'aria-valuemax': 6 }, [h('i')]);
      const paintV = d => { vol.firstChild.style.width = ((1 - C.faderY(d)) * 100) + '%'; const txt = (d <= -60 ? '−∞' : (d > 0 ? '+' : '') + d.toFixed(1)) + ' dB'; vol.setAttribute('data-tip', 'Volume ' + txt); vol.setAttribute('aria-valuenow', d.toFixed(1)); };
      const setV = (d, live) => { d = Math.round(C.clamp(d, -60, 6) * 10) / 10; paintV(d); if (live) { S().setTrack(tr.id, { vol: d }, { noUndo: true, live: true }); E().autoTouch(tr.id, 'vol', d, 'move'); } else { E().autoTouch(tr.id, 'vol', d, 'end'); S().tx('Volume', () => S().setTrack(tr.id, { vol: d })); } };
      paintV(tr.vol || 0);
      vol.onpointerdown = e => { e.preventDefault(); e.stopPropagation(); vol.setPointerCapture(e.pointerId); const w = vol.getBoundingClientRect().width, x0 = e.clientX, y0 = C.faderY(tr.vol || 0); let d = tr.vol || 0, moved = false; vol.onpointermove = m => { moved = true; d = C.faderDb(y0 - (m.clientX - x0) / w * (m.shiftKey ? .25 : 1)); setV(d, true); }; vol.onpointerup = () => { vol.onpointermove = null; if (moved) setV(d, false); }; };
      vol.ondblclick = e => { e.stopPropagation(); setV(0, false); }; vol.onwheel = e => { e.preventDefault(); setV((S().track(tr.id).vol || 0) - Math.sign(e.deltaY) * (e.shiftKey ? .1 : 1), false); };
      vol.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setV((S().track(tr.id).vol || 0) + 1, false); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setV((S().track(tr.id).vol || 0) - 1, false); } };
      const pan = C.knob ? C.knob('Pan', tr.pan || 0, { min: -1, max: 1, step: .01, center: true, size: 20, fmt: v => Math.abs(v) < .005 ? 'C' : (v < 0 ? 'L' : 'R') + Math.round(Math.abs(v) * 100), on: (v, live) => { if (live) { S().setTrack(tr.id, { pan: v }, { noUndo: true, live: true }); E().autoTouch(tr.id, 'pan', v, 'move'); } else { E().autoTouch(tr.id, 'pan', v, 'end'); S().tx('Pan', () => S().setTrack(tr.id, { pan: v })); } } }) : h('span');
      pan.classList.add('ah-pan'); pan.addEventListener('pointerdown', e => e.stopPropagation());
      const meter = h('div', { class: 'mtr' }, [h('i'), h('i')]);
      const sw = h('span', { class: 'sw', style: 'background:' + C.trackColor(tr), 'data-tip': t('cpro.ctx.color') }); sw.onclick = e => { e.stopPropagation(); colorMenu(e.clientX, e.clientY, c => S().tx('Track color', () => S().setTrack(tr.id, { color: c }))); };
      const controls = [mk('M', 'mute', 'Mute', 'm'), mk('S', 'solo', 'Solo', 's'),
        ['audio', 'rhythm', 'melody', 'solo', 'midi', 'chords'].includes(tr.kind) ? mk('R', 'arm', 'Record arm', 'r') : null,
        tr.kind === 'audio' ? mk('I', 'mon', PD.i18n.lang === 'ka' ? 'მონიტორინგი' : 'Monitoring', 'i') : null];
      const twoRows = r.h >= 44;
      const box = h('div', { class: 'ah' + (C.sel.track === tr.id ? ' sel' : '') + (tr.collapsed ? ' col' : ''), 'data-id': tr.id, style: 'height:' + r.h + 'px;--tc:' + C.trackColor(tr), draggable: 'true' }, [
        h('div', { class: 'r1' }, [h('button', { class: 'mini tw', text: tr.collapsed ? '▸' : '▾', 'data-tip': PD.i18n.lang === 'ka' ? 'ჩაკეცვა' : 'Collapse', onclick: e => { e.stopPropagation(); S().setTrack(tr.id, { collapsed: !tr.collapsed }, { noUndo: true }); layoutRows(); paintHeads(); A.mark(); } }), sw, ui().icon(ICON[tr.kind] || 'wave'), name, h('span', { class: 'sp' }),
          ...(!twoRows ? controls : []), tr.lock ? h('span', { class: 'cu', text: '🔒' }) : null,
          tr.group ? h('span', { class: 'cpr-badge', text: tr.group }) : null,
          pianoTrack(tr) ? h('button', { class: 'mini', 'aria-label': t('cpro.pr.open'), 'data-tip': t('cpro.pr.open'), onclick: e => { e.stopPropagation(); openPiano(tr, E().position()); } }, [ui().icon('piano')]) : null,
          h('button', { class: 'mini', text: '⋯', 'data-tip': PD.i18n.lang === 'ka' ? 'ტრეკის პარამეტრები' : 'Track settings', onclick: e => { e.stopPropagation(); trackMenu(tr, e.clientX, e.clientY); } })]),
        twoRows ? h('div', { class: 'r2' }, [...controls, vol, pan, meter]) : null,
        h('div', { class: 'grip', 'data-tip': PD.i18n.lang === 'ka' ? 'სიმაღლე' : 'Height' })]);
      box.onclick = () => { C.sel.track = tr.id; };
      box.ondragstart = e => { e.dataTransfer.setData('text/x-cpro-track', tr.id); }; box.ondragover = e => { if ([...e.dataTransfer.types].includes('text/x-cpro-track')) { e.preventDefault(); box.classList.add('dover'); } }; box.ondragleave = () => box.classList.remove('dover');
      box.ondrop = e => { const id = e.dataTransfer.getData('text/x-cpro-track'); box.classList.remove('dover'); if (!id || id === tr.id) return; e.preventDefault(); const to = P().tracks.findIndex(x => x.id === tr.id); S().tx('Move track', () => S().moveTrack(id, to)); };
      const grip = box.querySelector('.grip'); grip.onpointerdown = e => { e.preventDefault(); e.stopPropagation(); grip.setPointerCapture(e.pointerId); const y0 = e.clientY, h0 = r.h; S().begin('Track height'); grip.onpointermove = m => { S().setTrack(tr.id, { height: C.clamp(h0 + m.clientY - y0, 24, 400), collapsed: false }); layoutRows(); A.mark(); box.style.height = C.clamp(h0 + m.clientY - y0, 24, 400) + 'px'; }; grip.onpointerup = () => { grip.onpointermove = null; S().commit(); paintHeads(); }; };
      heads.append(box);
    });
  }
  const COLORS = ['#D7A574', '#E58B88', '#91B5D7', '#8BC7A9', '#B3A0DC', '#E0B0E8', '#C9B48A', '#8FD0C2', '#FF7A70', '#A7A7AF'];
  function colorMenu(x, y, on) { ui().menu(x, y, COLORS.map(c => ({ label: '■ ' + c, run: () => on(c) }))); }
  function trackMenu(tr, x, y) {
    const P_ = P(), buses = P_.tracks.filter(b => (b.kind === 'bus' || b.kind === 'aux') && b.id !== tr.id), chordsT = P_.tracks.filter(b => b.kind === 'chords');
    ui().menu(x, y, [{ cmd: 'track.rename' }, { cmd: 'track.duplicate' }, { cmd: 'track.delete' }, { cmd: 'track.group' }, { cmd: 'track.lock' }, '-',
      { head: t('cpro.ctx.height') }, ...[[32, 'S'], [52, 'M'], [90, 'L'], [160, 'XL']].map(([v, l]) => ({ label: l + ' · ' + v + ' px', check: tr.height === v, run: () => { S().setTrack(tr.id, { height: v, collapsed: false }, { noUndo: true }); layoutRows(); paintHeads(); A.mark(); } })),
      '-', { head: t('cpro.ctx.route') }, { label: 'Master', check: (tr.out || 'master') === 'master', run: () => S().tx('Route', () => S().setTrack(tr.id, { out: 'master' })) }, ...buses.map(b => ({ label: b.name || t('cpro.k.' + b.kind), check: tr.out === b.id, run: () => S().tx('Route', () => S().setTrack(tr.id, { out: b.id })) })),
      tr.kind === 'rhythm' && chordsT.length > 1 ? '-' : null, tr.kind === 'rhythm' && chordsT.length > 1 ? { head: t('cpro.ctx.chordSrc') } : null, ...(tr.kind === 'rhythm' && chordsT.length > 1 ? chordsT.map(c => ({ label: c.name || t('cpro.k.chords'), check: (tr.chords || chordsT[0].id) === c.id, run: () => S().tx('Chord source', () => S().setTrack(tr.id, { chords: c.id })) })) : []),
      '-', { label: t('cpro.ctx.showAuto') + ' (Volume)', check: tr.showAuto === 'vol', run: () => { S().setTrack(tr.id, { showAuto: tr.showAuto === 'vol' ? null : 'vol' }, { noUndo: true }); A.mark(); } }, { label: t('cpro.ctx.showAuto') + ' (Pan)', check: tr.showAuto === 'pan', run: () => { S().setTrack(tr.id, { showAuto: tr.showAuto === 'pan' ? null : 'pan' }, { noUndo: true }); A.mark(); } },
      { head: 'Automation mode' }, ...['off', 'read', 'touch', 'latch', 'write'].map(m => ({ label: m[0].toUpperCase() + m.slice(1), check: (tr.autoMode || 'read') === m, run: () => S().setTrack(tr.id, { autoMode: m }, { noUndo: true }) }))]);
  }
  function toolMenu(anchor) {
    const submenu = items => ui().menuAt(anchor, [
      { label: '‹  ' + t('cpro.backMenu'), run: () => ui().menuAt(anchor, toolMenu(anchor)) }, '-', ...items
    ]);
    return [
      ...Object.keys(TOOLS).filter(k => !PRIMARY.includes(k)).map(k => ({
        label: t('cpro.tool.' + k), check: A.tool === k, run: () => C.cmd.run('tool.' + k)
      })),
      '-', { cmd: 'edit.duplicate' }, { cmd: 'edit.delete' }, '-',
      { label: t('cpro.a.pencilStroke') + '  ›', run: () => submenu(Object.entries(C.STROKES).map(([k, s]) => ({
        label: s.sym + ' ' + PD.i18n.pick(s), check: A.pencilK === k, run: () => { A.pencilK = k; }
      }))) },
      { label: t('cpro.a.nudge') + '  ›', run: () => submenu(['1ms', '10ms', '100ms', '1tick', '1/16', '1/8', 'beat'].map(k => ({
        label: k, check: A.nudge === k, run: () => { A.nudge = k; PD.store.set('cpro.nudge', k); }
      }))) }
    ];
  }

  /* ---------------- drawing ---------------- */
  const KC = { d: '#8BC7A9', u: '#91B5D7', D: '#FF6B61', U: '#FF6B61', r: '#8A8A92', t: '#E0B0E8', f: '#C9B48A', x: '#B0B0B8', g: '#6F8F80', tr: '#E0A06A', s: '#D7A574', c: '#B3A0DC' };
  A.frame = (pos, now) => {
    if (!el) return;
    C.ed.dockFrame(pos, now);
    if (el.classList.contains('editor-full')) return;
    // follow the playhead (a page at a time, smoothly)
    if (E().T.playing && ui().layout.follow && !drag) { const vw = W / A.pps; if (pos > A.x0 + vw * .85 || pos < A.x0) { A.target = Math.max(-1, pos - vw * .12); } }
    if (A.target != null) { const d = A.target - A.x0; if (Math.abs(d) * A.pps < 1) { A.x0 = A.target; A.target = null; } else A.x0 += d * .35; A.mark(); syncH(); }
    if (drag && drag.edge) { A.x0 += drag.edge / A.pps; A.mark(); syncH(); if (drag.move) drag.move(drag.lastE); }
    if (A.dirty) { A.dirty = false; draw(); drawRuler(); drawOverview(); }
    const x = xOf(pos); ph.style.transform = 'translateX(' + (A.headW + x) + 'px)'; ph.style.display = x < -2 || x > W + 2 ? 'none' : '';
    if (E().T.playing || ++A._mf % 6 === 0) meters();
  };
  A._mf = 0;
  function meters() { if (!heads) return; heads.querySelectorAll('.ah[data-id]').forEach(b => { const m = E().meter(b.dataset.id); if (!m) return; const is = b.querySelectorAll('.mtr i'); [0, 1].forEach(i => { const v = C.clamp((m.peak[i] + 60) / 66, 0, 1); if (is[i]) { is[i].style.transform = 'scaleX(' + v + ')'; is[i].style.background = m.peak[i] > -1 ? '#FF453A' : m.peak[i] > -9 ? '#E0C060' : '#30D158'; } }); }); }
  function syncH() { if (!hbar) return; const end = Math.max(projEnd() + 30, A.x0 + W / A.pps); hspace.style.width = Math.ceil(end * A.pps) + 'px'; const sl = Math.max(0, A.x0 * A.pps); if (Math.abs(hbar.scrollLeft - sl) > 1) { hbar._set = true; hbar.scrollLeft = sl; } }
  /** every Nth bar (1, 2, 4, 8 …) so that drawn bars are at least minPx apart: a whole song stays readable */
  function barStep(s0, s1, w, minPx) { const T = tm(), a = T.barAt(T.secondsToTicks(Math.max(s0, -30))).bar, b = T.barAt(T.secondsToTicks(s1)).bar, px = w / Math.max(1, b - a + 1); return [1, 2, 4, 8, 16, 32, 64, 128, 256].find(n => n * px >= minPx) || 512; }
  function gridRes() { const want = 14 / A.pps, tk = tm().secondsToTicks(A.x0 + W / A.pps / 2), q = 60 / tm().tempoAtTicks(tk) / C.PPQ; const steps = [C.PPQ / 16, C.PPQ / 8, C.PPQ / 4, C.PPQ / 2, C.PPQ, C.PPQ * 2]; for (const s of steps) if (s * q >= want) return s; return 'bar'; }
  function draw() {
    if (!g || !P()) return; syncH(); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); g.fillStyle = '#0C0C0E'; g.fillRect(0, 0, W, H);
    const top = scroll.scrollTop, s0 = A.x0, s1 = sOf(W), T = E().T;
    // grid
    const res = gridRes(), grid = tm().getGridPositions(Math.max(s0, -60), s1, res, 4000);
    const nB = barStep(s0, s1, W, 12), nB4 = nB * 4; grid.forEach(q => { let bar = 0; if (q.lvl === 0) { bar = tm().barAt(q.tk + .5).bar; if (bar % nB) return; } const x = Math.round(xOf(q.s)) + .5; g.strokeStyle = q.lvl === 0 ? (nB > 1 && bar % nB4 === 0 ? '#3E3E46' : '#373635') : q.lvl === 1 ? '#252423' : '#18181C'; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); });   // zoomed out: every Nth bar, not a solid curtain
    if (T.loop.on) { g.fillStyle = 'rgba(215,165,116,.05)'; g.fillRect(xOf(T.loop.a), 0, (T.loop.b - T.loop.a) * A.pps, H); }
    if (C.sel.range) { g.fillStyle = 'rgba(145,181,215,.12)'; g.fillRect(xOf(C.sel.range.a), 0, (C.sel.range.b - C.sel.range.a) * A.pps, H); }
    visibleRows().forEach(r => { const y = r.y - top; g.save(); g.beginPath(); g.rect(0, y, W, r.h); g.clip(); drawRow(r, y, s0, s1); g.restore(); g.strokeStyle = '#1D1D21'; g.beginPath(); g.moveTo(0, y + r.h - .5); g.lineTo(W, y + r.h - .5); g.stroke(); });
    if (!P().tracks.length) { g.fillStyle = '#67676F'; g.font = '13px system-ui'; g.fillText(t('cpro.a.empty'), 20, 40); }
    if (drag && drag.marq) { const m = drag.marq; g.strokeStyle = '#D7A574'; g.setLineDash([4, 3]); g.strokeRect(Math.min(m.x0, m.x1) + .5, Math.min(m.y0, m.y1) - top + .5, Math.abs(m.x1 - m.x0), Math.abs(m.y1 - m.y0)); g.setLineDash([]); g.fillStyle = 'rgba(215,165,116,.07)'; g.fillRect(Math.min(m.x0, m.x1), Math.min(m.y0, m.y1) - top, Math.abs(m.x1 - m.x0), Math.abs(m.y1 - m.y0)); }
  }
  const sel = id => C.sel.ids.has(id);
  function rr(x, y, w, hh, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, hh, r) : g.rect(x, y, w, hh); }
  function drawRow(r, y, s0, s1) {
    if (r.g) return drawGlobal(r, y, s0, s1);
    const tr = r.t, L = S().of(tr.id), hh = r.h, col = C.trackColor(tr);
    if (C.sel.track === tr.id) { g.fillStyle = 'rgba(215,165,116,.035)'; g.fillRect(0, y, W, hh); }
    if (tr.collapsed) { L.forEach(e => { const a = C.ev.s(e), b = C.ev.e(e); if (b < s0 || a > s1) return; g.fillStyle = col + '66'; g.fillRect(xOf(a), y + 6, Math.max(2, (b - a) * A.pps), hh - 12); }); return; }
    const mid = y + hh / 2, notes = L.filter(e => e.type === 'note'), lo = notes.length ? Math.min(...notes.map(e => e.m)) - 1 : 55, hi = notes.length ? Math.max(...notes.map(e => e.m)) + 1 : 80;
    for (const e of L) {
      const a = C.ev.s(e), b = C.ev.e(e); if (b < s0 - .5 || a > s1 + .5) continue;
      const x = xOf(a), w = Math.max(1, (b - a) * A.pps), sl = sel(e.id);
      if (e.type === 'audio') {
        rr(x, y + 2, w, hh - 4, 5); g.fillStyle = col + (sl ? '33' : '1C'); g.fill();
        g.save(); rr(x, y + 2, w, hh - 4, 5); g.clip(); g.fillStyle = col + (sl ? 'FF' : 'C8'); g.fillRect(x, y + 2, w, 14); g.restore();
        rr(x, y + 2, w, hh - 4, 5); g.strokeStyle = sl ? '#F3C89E' : col + '99'; g.lineWidth = sl ? 1.6 : 1; g.stroke(); g.lineWidth = 1;
        wave(e, x, y + 17, w, hh - 21, col);
        g.fillStyle = '#101113'; g.font = '600 10.5px system-ui'; g.fillText((e.lock ? '🔒 ' : '') + (e.name || '') + (e.gain ? '  ' + (e.gain > 0 ? '+' : '') + e.gain.toFixed(1) + ' dB' : ''), Math.max(x, 0) + 5, y + 12);
        const fin = (e.fin || 0) * A.pps, fout = (e.fout || 0) * A.pps; g.strokeStyle = '#F3C89E'; if (fin > 1) { g.beginPath(); g.moveTo(x, y + hh - 3); g.lineTo(x + fin, y + 3); g.stroke(); } if (fout > 1) { g.beginPath(); g.moveTo(x + w - fout, y + 3); g.lineTo(x + w, y + hh - 3); g.stroke(); }
        const asset = P().assets.find(z => z.id === e.asset); if (asset && asset.missing) { g.fillStyle = '#FF8A82'; g.fillText('⚠ ' + (PD.i18n.lang === 'ka' ? 'ფაილი არ არის — Relink' : 'file missing — Relink'), Math.max(x, 0) + 5, y + 26); }
      } else if (e.type === 'chord') {
        rr(x + .5, y + 3, w - 1, hh - 6, 4); g.fillStyle = e.src === 'ai' && !e.edited ? 'rgba(179,160,220,.20)' : col + '33'; g.fill(); g.strokeStyle = sl ? '#F3C89E' : e.src === 'ai' && !e.edited ? '#8C7BC0' : col + 'AA'; g.lineWidth = sl ? 1.6 : 1; g.stroke(); g.lineWidth = 1;
        g.fillStyle = '#F2EDE6'; g.font = '600 12px system-ui'; g.fillText((e.lock ? '🔒' : '') + (e.name || 'N.C.'), x + 6, mid + 4);
        if (hh > 40 && w > 60) { const v = e.voicing || (C.voicingsOf(e.name)[0] || {}).frets; g.fillStyle = '#9A9AA3'; g.font = '10px ui-monospace,monospace'; g.fillText(v ? v.join('-') : '—', x + 6, mid + 17); if (e.simplified) { g.fillStyle = '#F0C98A'; g.fillText('≈ ' + e.simplified, x + 50, mid + 17); } }
      } else if (e.type === 'rhythm') {
        const K = C.STROKES[e.k] || C.STROKES.d, c2 = (K.acc || e.acc) ? '#FF6B61' : e.guide ? '#F3C89E' : KC[e.k] || '#8BC7A9', bw = Math.max(9, Math.min(18, w));
        rr(x - .5, y + 4, bw, hh - 8, 3); g.fillStyle = c2 + (sl ? 'FF' : '44'); g.fill(); g.strokeStyle = c2; g.stroke();
        if (e.vel != null && hh > 30) { const vh = (hh - 10) * e.vel / 127; g.fillStyle = c2 + '66'; g.fillRect(x + 1, y + hh - 5 - vh, 2, vh); }
        g.fillStyle = sl ? '#111' : '#F5F5F7'; g.font = '700 11px system-ui'; g.textAlign = 'center'; g.fillText(K.sym, x + bw / 2, mid + 4); g.textAlign = 'left';
        if (e.sug && !e.edited) { g.fillStyle = '#B3A0DC'; g.fillRect(x, y + 2, bw, 2); }
        if (e.orig && Math.abs(e.orig.s - a) > .001 && hh > 30) { g.strokeStyle = '#ffffff33'; g.beginPath(); g.moveTo(xOf(e.orig.s), y + hh - 3); g.lineTo(x, y + hh - 3); g.stroke(); }
      } else if (e.type === 'note') {
        const ny = y + 4 + (hi - e.m) / (hi - lo) * (hh - 10), out = !PD.theory.positions(e.m).length;
        g.fillStyle = out ? '#FF8A82' : sl ? '#F3C89E' : col; g.fillRect(x, ny - 2, Math.max(2, w - 1), Math.max(3, Math.min(8, (hh - 10) / (hi - lo))));
        if ((hh >= 44 && w >= 26) || (sl && hh >= 44)) {
          const pitch = PD.theory.name(e.m), label = e.str && w >= 64 ? pitch + ' · ' + PD.theory.stringName(e.str) + ' ' + e.fret : pitch;
          g.fillStyle = '#EDE7DC'; g.font = '600 10px ui-monospace,monospace';
          g.fillText(label, x + 2, Math.max(y + 11, ny - 4));
        }
      } else if (e.type === 'lyric') {
        rr(x + .5, y + 4, w - 1, hh - 8, 3); g.fillStyle = col + (e.kind === 'line' ? '26' : '3A'); g.fill(); g.strokeStyle = sl ? '#F3C89E' : col + '99'; g.stroke(); g.fillStyle = '#EDE7DC'; g.font = '11.5px "Noto Sans Georgian",system-ui'; g.fillText(e.text || '', x + 5, mid + 4, Math.max(10, w - 8));
      }
    }
    if (tr.showAuto) autoLane(tr, y, hh, s0, s1);
    if (tr.kind === 'rhythm' && C.ed && C.ed.recShadow) C.ed.recShadow(g, tr, y, hh);
  }
  function autoLane(tr, y, hh, s0, s1) {
    const lane = (tr.auto || {})[tr.showAuto], pts = lane && lane.pts || [], val = v => tr.showAuto === 'vol' ? y + 4 + (1 - (C.clamp(v, -60, 6) + 60) / 66) * (hh - 8) : y + hh / 2 - C.clamp(v, -1, 1) * (hh / 2 - 4);
    g.strokeStyle = '#F3C89E'; g.lineWidth = 1.5; g.beginPath(); const base = tr.showAuto === 'vol' ? (tr.vol || 0) : (tr.pan || 0);
    if (!pts.length) { g.setLineDash([3, 3]); g.moveTo(0, val(base)); g.lineTo(W, val(base)); g.stroke(); g.setLineDash([]); g.lineWidth = 1; return; }
    g.moveTo(0, val(pts[0].v)); pts.forEach(p => g.lineTo(xOf(p.t), val(p.v))); g.lineTo(W, val(pts[pts.length - 1].v)); g.stroke(); g.lineWidth = 1;
    pts.forEach(p => { if (p.t < s0 || p.t > s1) return; g.fillStyle = '#F3C89E'; g.beginPath(); g.arc(xOf(p.t), val(p.v), 3, 0, 7); g.fill(); });
  }
  function wave(e, x, y, w, hh, col) {
    const b = E().buffers.get(e.asset), pk = E().peaks.get(e.asset); if (!b) return; const sr = b.sampleRate, rs = C.ev.s(e), mid = y + hh / 2, amp = hh / 2 * C.dbToGain(e.gain || 0);
    const xa = Math.max(0, Math.floor(x)), xb = Math.min(W, Math.ceil(x + w)), spp = sr / A.pps; g.fillStyle = col + '40'; g.fillRect(xa, Math.round(mid), xb - xa, 1); g.fillStyle = col + 'E6'; g.strokeStyle = col;
    if (spp < 64 || !pk) {   // close: from the samples themselves
      const ch = b.getChannelData(0);
      if (spp < 2) { g.beginPath(); for (let px = xa; px < xb; px++) { const i = Math.floor(((e.off || 0) + sOf(px) - rs) * sr); if (i < 0 || i >= ch.length) continue; const v = ch[i]; px === xa ? g.moveTo(px, mid - v * amp) : g.lineTo(px, mid - v * amp); } g.stroke(); return; }
      for (let px = xa; px < xb; px++) { const i0 = Math.floor(((e.off || 0) + sOf(px) - rs) * sr), i1 = Math.min(ch.length, i0 + Math.ceil(spp)); if (i0 < 0 || i0 >= ch.length) continue; let mn = 1, mx = -1; for (let i = i0; i < i1; i++) { const v = ch[i]; if (v < mn) mn = v; if (v > mx) mx = v; } g.fillRect(px, mid - mx * amp, 1, Math.max(1, (mx - mn) * amp)); }
      return;
    }
    const lv = [4096, 1024, 256, 64].find(l => l <= spp) || 64, d = pk.levels[lv]; if (!d) return; const n = d.length / 2;
    for (let px = xa; px < xb; px++) { const t0 = (e.off || 0) + sOf(px) - rs, i0 = Math.floor(t0 * sr / lv), i1 = Math.max(i0 + 1, Math.floor((t0 + 1 / A.pps) * sr / lv)); if (i0 < 0 || i0 >= n) continue; let mn = 1, mx = -1; for (let i = i0; i < Math.min(n, i1); i++) { if (d[2 * i] < mn) mn = d[2 * i]; if (d[2 * i + 1] > mx) mx = d[2 * i + 1]; } g.fillRect(px, mid - mx * amp, 1, Math.max(1, (mx - mn) * amp)); }
  }
  function drawGlobal(r, y, s0, s1) {
    const p = P(); g.fillStyle = '#101013'; g.fillRect(0, y, W, r.h);
    if (r.g === 'tempo') {
      const lo = 40, hi = 220, Y = b => y + r.h - 4 - (C.clamp(b, lo, hi) - lo) / (hi - lo) * (r.h - 8);
      g.strokeStyle = '#D7A574'; g.lineWidth = 1.5; g.beginPath(); const step = Math.max(2, 4); for (let px = 0; px <= W; px += step) { const b = tm().getTempoAtTime(sOf(px)); px ? g.lineTo(px, Y(b)) : g.moveTo(px, Y(b)); } g.stroke(); g.lineWidth = 1;
      { let lp = -99, ll = -99; tm().tempos.forEach(tp => { const s = tm().ticksToSeconds(tp.tk); if (s < s0 - 1 || s > s1) return; const x = xOf(s); if (x - lp >= 6) { g.fillStyle = tp.anc ? '#8BC7A9' : '#D7A574'; g.beginPath(); g.arc(x, Y(tp.bpm), 3.2, 0, 7); g.fill(); lp = x; } if (x - ll >= 48) { g.fillStyle = '#C9C9CF'; g.font = '10px ui-monospace,monospace'; g.fillText((Math.round(tp.bpm * 10) / 10) + (tp.ramp ? '↗' : ''), x + 5, y + 11); ll = x; } }); }   // points and numbers only where they have room
      { let la = -99; tm().anchors.forEach(an => { const x = xOf(an.s); if (x < -5 || x > W + 5 || x - la < 3) return; la = x; g.strokeStyle = an.ai ? '#9FB7E6' : '#8BC7A9'; g.beginPath(); g.moveTo(x, y + r.h - 6); g.lineTo(x, y + r.h); g.stroke(); }); }
    } else if (r.g === 'sig') {
      tm().sigs.forEach((sg, i) => { const s = tm().ticksToSeconds(tm().sigTk[i]); if (s > s1) return; const x = Math.max(0, xOf(s)); g.fillStyle = '#C9C9CF'; g.font = '600 11px ui-monospace,monospace'; g.fillText(sg.num + '/' + sg.den + (sg.groups ? ' (' + sg.groups.join('+') + ')' : ''), x + 4, y + 14); g.fillStyle = '#D7A574'; g.fillRect(xOf(s), y + 2, 2, r.h - 4); });
    } else {
      const type = r.g; p.events.filter(e => e.type === type).forEach(e => { const a = C.ev.s(e), b = C.ev.e(e); if (b < s0 || a > s1) return; const x = xOf(a), w = Math.max(2, (b - a) * A.pps), sl = sel(e.id);
        if (type === 'marker') { g.fillStyle = sl ? '#F3C89E' : '#D7A574'; g.beginPath(); g.moveTo(x, y + 3); g.lineTo(x + 8, y + 3); g.lineTo(x + 8, y + 13); g.lineTo(x, y + 18); g.fill(); g.fillStyle = '#E8E8EC'; g.font = '10.5px system-ui'; g.fillText(e.name || '', x + 11, y + 14); }
        else if (type === 'section') { rr(x + .5, y + 3, w - 1, r.h - 6, 4); g.fillStyle = sl ? 'rgba(179,160,220,.45)' : 'rgba(179,160,220,.22)'; g.fill(); g.strokeStyle = '#8C7BC0'; g.stroke(); g.fillStyle = '#EDE7F7'; g.font = '600 11px "Noto Sans Georgian",system-ui'; g.fillText((e.hard ? '★ ' : '') + (e.name || e.kind || ''), x + 6, y + 17, w - 10); }
        else if (type === 'key') { g.fillStyle = '#91B5D7'; g.font = '600 11px system-ui'; g.fillText((e.name || '?'), x + 4, y + 14); g.fillRect(x, y + 2, 2, r.h - 4); } });
    }
  }
  function drawRuler() {
    if (!rg || !P()) return; const w = rv.width / dpr, hh = rv.height / dpr; rg.setTransform(dpr, 0, 0, dpr, 0, 0); rg.clearRect(0, 0, w, hh); rg.fillStyle = '#181716'; rg.fillRect(0, 0, w, hh);
    const off = rv.getBoundingClientRect().left - cv.getBoundingClientRect().left, X = s => xOf(s) - off, Lo = ui().layout, s0 = sOf(off), s1 = sOf(off + w), T = E().T;
    let y = 0;
    if (Lo.rulerTime) { const step = [.01, .05, .1, .25, .5, 1, 2, 5, 10, 15, 30, 60, 120, 300].find(s => s * A.pps >= 70) || 600; rg.fillStyle = '#8A8A92'; rg.font = '10px ui-monospace,monospace'; rg.strokeStyle = '#31302F';
      for (let s = Math.floor(s0 / step) * step; s <= s1; s += step) { const x = Math.round(X(s)) + .5; rg.beginPath(); rg.moveTo(x, y + 9); rg.lineTo(x, y + 16); rg.stroke(); rg.fillText(C.fmt(s).replace(/^00:/, '').slice(0, step < 1 ? 9 : 5), x + 3, y + 10); } y += 16; }
    if (Lo.rulerBars) { const res = gridRes(); rg.fillStyle = '#16161A'; rg.fillRect(0, y, w, 20);
      if (T.loop.on || T.loop.b > T.loop.a) { rg.fillStyle = T.loop.on ? 'rgba(215,165,116,.55)' : 'rgba(215,165,116,.18)'; rg.fillRect(X(T.loop.a), y, (T.loop.b - T.loop.a) * A.pps, 6); }
      if (T.punch.on) { rg.fillStyle = 'rgba(255,69,58,.5)'; rg.fillRect(X(T.punch.a), y + 6, (T.punch.b - T.punch.a) * A.pps, 3); }
      const gp = tm().getGridPositions(Math.max(s0, -30), s1, res, 3000), nL = barStep(s0, s1, w, 10), nT = barStep(s0, s1, w, 46); let lastLab = -1e9;
      gp.forEach(q => { let bi = 0; if (q.lvl === 0) { bi = tm().barAt(q.tk + .5).bar; if (bi % nL) return; } const x = Math.round(X(q.s)) + .5; rg.strokeStyle = q.lvl === 0 ? '#6A6B75' : q.lvl === 1 ? '#41434B' : '#2A2928'; rg.beginPath(); rg.moveTo(x, y + (q.lvl === 0 ? 4 : q.lvl === 1 ? 11 : 15)); rg.lineTo(x, y + 20); rg.stroke();
        if (q.lvl === 0 && bi % nT === 0 && x - lastLab > 30) { const b = tm().ticksToBBT(q.tk); rg.fillStyle = '#D8D8DC'; rg.font = '600 10.5px ui-monospace,monospace'; rg.fillText(String(b.bar), x + 3, y + 14); lastLab = x; } }); }
    // markers and sections in the ruler (small)
    P().events.filter(e => e.type === 'marker').forEach(e => { const x = X(C.ev.s(e)); if (x < -4 || x > w) return; rg.fillStyle = '#D7A574'; rg.fillRect(x, 0, 2, hh); });
  }
  function drawOverview() {
    if (!og || !P()) return; const w = ov.width / dpr, hh = ov.height / dpr, end = Math.max(projEnd(), 10), k = w / end; og.setTransform(dpr, 0, 0, dpr, 0, 0); og.clearRect(0, 0, w, hh); og.fillStyle = '#0E0E10'; og.fillRect(0, 0, w, hh);
    const tracks = P().tracks, rh = Math.max(1, (hh - 2) / Math.max(1, tracks.length));
    tracks.forEach((tr, i) => { og.fillStyle = C.trackColor(tr) + '99'; S().of(tr.id).forEach(e => { const a = C.ev.s(e), b = C.ev.e(e); og.fillRect(a * k, 1 + i * rh, Math.max(1, (b - a) * k), Math.max(1, rh - .5)); }); });
    const vx = A.x0 * k, vw = W / A.pps * k; og.strokeStyle = '#D7A574'; og.lineWidth = 1.2; og.strokeRect(vx + .5, .5, Math.max(3, vw), hh - 1); og.lineWidth = 1;
    og.fillStyle = '#F5F5F7'; og.fillRect(E().position() * k, 0, 1, hh);
  }

  /* ---------------- hit testing ---------------- */
  function hit(x, y) {
    const top = scroll.scrollTop, r = rowAt(y + top); if (!r) return { row: null };
    const s = sOf(x), tol = 5 / A.pps;
    if (r.g) { if (r.g === 'tempo' || r.g === 'sig') return { row: r, s }; const L = P().events.filter(e => e.type === r.g); for (let i = L.length - 1; i >= 0; i--) { const e = L[i], a = C.ev.s(e), b = r.g === 'marker' ? a + 60 / A.pps : C.ev.e(e); if (s >= a - tol && s <= b + tol) return { row: r, ev: e, s, edge: r.g === 'section' ? (Math.abs(s - a) * A.pps < 6 ? 'l' : Math.abs(s - b) * A.pps < 6 ? 'r' : null) : null }; } return { row: r, s }; }
    const L = S().of(r.t.id), hh = r.h, yIn = y + top - r.y;
    const notes = pianoTrack(r.t) ? L.filter(z => z.type === 'note') : [];
    const lo = notes.reduce((m, e) => Math.min(m, e.m - 1), Infinity);
    const hi = notes.reduce((m, e) => Math.max(m, e.m + 1), -Infinity);
    for (let i = L.length - 1; i >= 0; i--) {
      const e = L[i], a = C.ev.s(e), b = C.ev.e(e); let x0 = xOf(a), x1 = xOf(b);
      if (e.type === 'rhythm') x1 = x0 + Math.max(9, Math.min(18, x1 - x0));
      if (e.type === 'note') { const ny = 4 + (hi - e.m) / (hi - lo) * (hh - 10); if (!r.t.collapsed && Math.abs(yIn - ny) > Math.max(4, Math.min(8, (hh - 10) / (hi - lo)))) continue; }
      if (x >= x0 - 2 && x <= x1 + 2) { const edge = e.type !== 'rhythm' && x1 - x0 > 14 ? (x - x0 < 6 ? 'l' : x1 - x < 6 ? 'r' : null) : null; return { row: r, ev: e, s, edge, top: yIn < 12 }; }
    }
    return { row: r, s };
  }
  function hover(e) { if (drag) return; const H2 = hit(e.offsetX, e.offsetY); let c = { pointer: 'default', pencil: 'crosshair', eraser: 'not-allowed', scissors: 'col-resize', glue: 'copy', marquee: 'text', hand: 'grab', zoom: 'zoom-in', fade: 'nesw-resize', velocity: 'ns-resize', automation: 'crosshair', beatmap: 'ew-resize' }[A.tool] || 'default'; if (A.tool === 'pointer' && H2.ev) c = H2.edge ? 'ew-resize' : 'grab'; cv.style.cursor = c; }

  /* ---------------- pointer ---------------- */
  function down(e) {
    if (e.button === 2) return; cv.setPointerCapture(e.pointerId); const x = e.offsetX, y = e.offsetY, H2 = hit(x, y), s = H2.s, tool = e.altKey && A.tool === 'pointer' && !H2.ev ? 'marquee' : A.tool;
    if (H2.row && H2.row.t) C.sel.track = H2.row.t.id;
    if (tool === 'hand') return dragHand(e);
    if (tool === 'zoom') { if (e.altKey) A.zoomAt(1 / 1.6, x); else A.zoomAt(1.6, x); return; }
    if (tool === 'beatmap') return C.beat && C.beat.dragGrid(e, s, { xOf, sOf, cv, mark: A.mark, info: showInfo, hide: hideInfo });
    if (tool === 'eraser') { if (H2.ev && !H2.ev.lock) S().tx('Delete', () => S().del(H2.ev.id)); dragErase(e); return; }
    if (tool === 'scissors') { if (H2.ev) A.split([H2.ev], A.snap(s, { free: e.altKey })); return; }
    if (tool === 'glue') { if (H2.ev) A.glue(H2.ev); return; }
    if (tool === 'automation' && H2.row && H2.row.t) return dragAuto(e, H2);
    if (tool === 'velocity' && H2.ev && H2.ev.vel != null) return dragVel(e, H2.ev);
    if (tool === 'fade' && H2.ev && H2.ev.type === 'audio') return dragFade(e, H2.ev, s);
    if (tool === 'pencil' && !H2.ev && H2.row) return A.create(H2.row, A.snap(s, { free: e.altKey }), y + scroll.scrollTop - H2.row.y, e);
    if (tool === 'marquee' || (!H2.ev && tool === 'pointer')) return dragMarq(e, tool === 'marquee');
    if (H2.row && H2.row.g === 'tempo') return dragTempo(e, s);
    if (!H2.ev) return;
    // pointer on an event: select, then move / trim / duplicate
    const ev = H2.ev;
    if (e.shiftKey) { C.sel.toggle(ev.id); return; }
    if (!sel(ev.id)) C.sel.set([ev.id].concat(ev.grp ? P().events.filter(z => z.grp === ev.grp && z.id !== ev.id && e.metaKey).map(z => z.id) : []));
    if (ev.lock || (H2.row.t && H2.row.t.lock)) { ui().toast(t('cpro.a.locked')); return; }
    if (H2.edge && (ev.type !== 'rhythm')) return dragEdge(e, ev, H2.edge);
    dragMove(e, ev, s, e.altKey);
  }
  function showInfo(x, y, txt) { info.hidden = false; info.textContent = txt; info.style.left = (A.headW + C.clamp(x + 14, 0, W - 260)) + 'px'; info.style.top = Math.max(0, y + 46) + 'px'; }
  function hideInfo() { info.hidden = true; }
  function edgeScroll(m) { const r = cv.getBoundingClientRect(); return m.clientX < r.left + 24 ? -(r.left + 24 - m.clientX) * .6 : m.clientX > r.right - 24 ? (m.clientX - r.right + 24) * .6 : 0; }
  const fmtD = d => (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(3) + ' s';
  /** move the selection; the grabbed event stays under the cursor; snap applies to the grabbed event's start */
  function dragMove(e0, ev, s0, dup) {
    const ids = [...C.sel.ids].filter(id => { const z = S().ev(id); return z && !z.lock; }), start = new Map(ids.map(id => [id, C.ev.s(S().ev(id))])), a0 = C.ev.s(ev), grabOff = s0 - a0, row0 = rowAt(e0.offsetY + scroll.scrollTop);
    let moved = false, copies = null; S().begin(dup ? 'Duplicate' : 'Move');
    drag = { lastE: e0, move: m => {
      const s = sOf(m.offsetX != null && m.target === cv ? m.offsetX : m.clientX - cv.getBoundingClientRect().left), want = s - grabOff, snapped = A.snap(want, { free: m.altKey && !dup || m.metaKey, except: new Set(ids) }), d = snapped - a0;
      if (!moved && Math.abs(m.clientX - e0.clientX) < 3 && Math.abs(m.clientY - e0.clientY) < 3) return; moved = true;
      if (dup && !copies) { copies = ids.map(id => { const z = C.clone(S().ev(id)); delete z.id; return S().add(z).id; }); }
      const targetIds = copies || ids, rowNow = rowAt((m.offsetY != null && m.target === cv ? m.offsetY : m.clientY - cv.getBoundingClientRect().top) + scroll.scrollTop);
      targetIds.forEach((id, i) => { const z = S().ev(id), st = start.get(ids[i]); if (!z) return; const p = C.ev.at(z, Math.max(-30, st + d)); if (rowNow && rowNow.t && row0 && row0.t && rowNow.t.id !== z.trackId && ids.length === 1 && rowNow.t.kind === row0.t.kind && !rowNow.t.lock) p.trackId = rowNow.t.id; if (z.orig) p.edited = true; if (z.src === 'ai') p.edited = true; S().set(id, p); });
      drag.edge = edgeScroll(m); A.mark();
      showInfo(xOf(snapped), m.clientY - cv.getBoundingClientRect().top, t('cpro.a.drag', { a: C.fmt(a0), b: C.fmt(snapped), bbt: tm().fmtBBT(snapped), d: fmtD(d), snap: A.snapVal() === 'off' || m.altKey ? t('cpro.a.snapOff') : 'Snap ' + A.snapVal() }));
    } };
    capture(e0, () => { hideInfo(); if (moved) S().commit(); else S().cancel(); });
  }
  function dragEdge(e0, ev, side) {
    const a0 = C.ev.s(ev), b0 = C.ev.e(ev), off0 = ev.off || 0, buf = ev.type === 'audio' ? E().buffers.get(ev.asset) : null; S().begin(side === 'l' ? 'Trim start' : 'Resize');
    drag = { lastE: e0, move: m => {
      const s = A.snap(sOf(m.clientX - cv.getBoundingClientRect().left), { free: m.altKey });
      if (side === 'l') { let na = Math.min(s, b0 - .01); if (ev.type === 'audio') { na = Math.max(na, a0 - off0); const p = C.ev.span(ev, na, b0); p.off = off0 + (na - a0); S().set(ev.id, p); } else S().set(ev.id, C.ev.span(ev, na, b0)); }
      else { let nb = Math.max(s, a0 + .01); if (buf) nb = Math.min(nb, a0 + buf.duration - off0); S().set(ev.id, C.ev.span(ev, a0, nb)); }
      showInfo(m.clientX - cv.getBoundingClientRect().left, m.clientY - cv.getBoundingClientRect().top, C.fmt(C.ev.s(S().ev(ev.id))) + ' – ' + C.fmt(C.ev.e(S().ev(ev.id))) + '  ·  ' + C.ev.d(S().ev(ev.id)).toFixed(3) + ' s'); drag.edge = edgeScroll(m); A.mark(); } };
    capture(e0, () => { hideInfo(); S().commit(); });
  }
  function dragMarq(e0, rangeOnly) {
    const top = scroll.scrollTop, x0 = e0.offsetX, y0 = e0.offsetY + top, add = e0.shiftKey, before = new Set(C.sel.ids); let moved = false;
    drag = { marq: { x0, y0, x1: x0, y1: y0 }, lastE: e0, move: m => { const r = cv.getBoundingClientRect(), x1 = m.clientX - r.left, y1 = m.clientY - r.top + scroll.scrollTop; if (Math.abs(x1 - x0) + Math.abs(y1 - y0) > 4) moved = true; drag.marq.x1 = x1; drag.marq.y1 = y1; drag.edge = edgeScroll(m);
      const a = Math.min(sOf(x0), sOf(x1)), b = Math.max(sOf(x0), sOf(x1)), ya = Math.min(y0, y1), yb = Math.max(y0, y1);
      C.sel.range = { a: A.snap(a), b: A.snap(b), rows: A.rows.filter(rw => rw.y + rw.h > ya && rw.y < yb).map(rw => rw.t ? rw.t.id : rw.g) };
      if (!rangeOnly) { const ids = []; A.rows.forEach(rw => { if (rw.y + rw.h <= ya || rw.y >= yb) return; const L = rw.t ? S().of(rw.t.id) : P().events.filter(z => z.type === rw.g); L.forEach(z => { if (C.ev.e(z) >= a && C.ev.s(z) <= b) ids.push(z.id); }); }); C.sel.set(add ? [...before, ...ids] : ids); }
      A.mark(); } };
    capture(e0, () => { if (!moved) { if (!add) C.sel.clear(); C.sel.range = null; E().seek(A.snap(sOf(x0), { free: e0.altKey })); } drag = null; A.mark(); });
  }
  function dragHand(e0) { const x0 = e0.clientX, s0 = A.x0, st = scroll.scrollTop, y0 = e0.clientY; cv.style.cursor = 'grabbing'; drag = { lastE: e0, move: m => { A.x0 = s0 - (m.clientX - x0) / A.pps; scroll.scrollTop = st - (m.clientY - y0); A.mark(); } }; capture(e0, () => { cv.style.cursor = 'grab'; }); }
  function dragErase(e0) { S().begin('Erase'); drag = { lastE: e0, move: m => { const r = cv.getBoundingClientRect(), H2 = hit(m.clientX - r.left, m.clientY - r.top); if (H2.ev && !H2.ev.lock) S().del(H2.ev.id); A.mark(); } }; capture(e0, () => S().commit()); }
  function dragVel(e0, ev) { const ids = sel(ev.id) ? [...C.sel.ids] : [ev.id], v0 = new Map(ids.map(id => [id, (S().ev(id) || {}).vel || 90])); S().begin('Velocity'); drag = { lastE: e0, move: m => { const d = Math.round((e0.clientY - m.clientY) * .8); ids.forEach(id => { if (S().ev(id) && S().ev(id).vel != null) S().set(id, { vel: C.clamp(v0.get(id) + d, 1, 127), edited: true }); }); showInfo(e0.offsetX, e0.offsetY, 'Velocity ' + (S().ev(ev.id) || {}).vel); A.mark(); } }; capture(e0, () => { hideInfo(); S().commit(); }); }
  function dragFade(e0, ev, s) { const a = C.ev.s(ev), b = C.ev.e(ev), side = s - a < (b - a) / 2 ? 'fin' : 'fout'; S().begin('Fade'); drag = { lastE: e0, move: m => { const x = sOf(m.clientX - cv.getBoundingClientRect().left), v = side === 'fin' ? C.clamp(x - a, 0, b - a) : C.clamp(b - x, 0, b - a); S().set(ev.id, { [side]: +v.toFixed(4) }); showInfo(m.clientX - cv.getBoundingClientRect().left, m.clientY - cv.getBoundingClientRect().top, (side === 'fin' ? 'Fade in ' : 'Fade out ') + v.toFixed(3) + ' s'); A.mark(); } }; capture(e0, () => { hideInfo(); S().commit(); }); }
  function dragTempo(e0, s) { const tk = tm().secondsToTicks(s), tp = tm().tempos.filter(q => !q.anc).reduce((b, q) => Math.abs(tm().ticksToSeconds(q.tk) - s) * A.pps < 8 ? q : b, null); if (!tp || tm().anchors.length) return; const b0 = tp.bpm, y0 = e0.clientY; S().begin('Tempo'); drag = { lastE: e0, move: m => { const nb = Math.round(C.clamp(b0 + (y0 - m.clientY) * .5, 20, 400) * 10) / 10; S().tempo(M => { const q = M.tempos.find(z => z.tk === tp.tk); if (q) q.bpm = nb; M.rebuild(); }); showInfo(e0.offsetX, e0.offsetY, nb + ' BPM'); A.mark(); } }; capture(e0, () => { hideInfo(); S().commit(); }); }
  function dragAuto(e0, H2) {
    const tr = H2.row.t, param = tr.showAuto || 'vol', y = (H2.row.y - scroll.scrollTop), hh = H2.row.h, vOf = yy => param === 'vol' ? Math.round((-60 + (1 - (yy - y - 4) / (hh - 8)) * 66) * 10) / 10 : Math.round(C.clamp((y + hh / 2 - yy) / (hh / 2 - 4), -1, 1) * 100) / 100;
    if (!tr.showAuto) S().setTrack(tr.id, { showAuto: param }, { noUndo: true });
    const lane = C.clone((tr.auto || {})[param]) || { pts: [] }, s = H2.s; let p = lane.pts.find(q => Math.abs(xOf(q.t) - e0.offsetX) < 6);
    if (p && e0.altKey) { lane.pts = lane.pts.filter(q => q !== p); S().tx('Automation', () => S().setTrack(tr.id, { auto: Object.assign({}, tr.auto, { [param]: lane }) })); return; }
    if (!p) { p = { t: +A.snap(s).toFixed(4), v: vOf(e0.offsetY) }; lane.pts.push(p); lane.pts.sort((a, b) => a.t - b.t); }
    S().begin('Automation'); drag = { lastE: e0, move: m => { const r = cv.getBoundingClientRect(); p.t = +A.snap(sOf(m.clientX - r.left)).toFixed(4); p.v = vOf(m.clientY - r.top); lane.pts.sort((a, b) => a.t - b.t); S().setTrack(tr.id, { auto: Object.assign({}, S().track(tr.id).auto, { [param]: C.clone(lane) }) }); showInfo(m.clientX - r.left, m.clientY - r.top, C.fmt(p.t) + ' · ' + p.v + (param === 'vol' ? ' dB' : '')); A.mark(); } };
    drag.move(e0); capture(e0, () => { hideInfo(); S().commit(); });
  }
  function capture(e0, end) {
    const mv = m => { if (drag) { drag.lastE = m; drag.move && drag.move(m); } }, up = () => { cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up); document.removeEventListener('keydown', esc, true); const d = drag; drag = null; if (d) end(); A.mark(); };
    const esc = k => { if (k.code === 'Escape' && drag) { k.stopPropagation(); k.preventDefault(); drag = null; S().cancel(); hideInfo(); cv.removeEventListener('pointermove', mv); cv.removeEventListener('pointerup', up); document.removeEventListener('keydown', esc, true); A.mark(); } };
    cv.addEventListener('pointermove', mv); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); document.addEventListener('keydown', esc, true);
  }

  /* ---------------- creating ---------------- */
  /** the pencil (or a double click) on an empty place: the event that row holds */
  A.create = async (row, s, yIn, e) => {
    if (row.g === 'marker') return C.cmd.run('marker.add', s);
    if (row.g === 'section') { const n = await ui().prompt(t('cpro.a.sectionQ'), 'Verse'); if (n == null) return; const B = tm().barAt(tm().secondsToTicks(s)); return S().tx('Add section', () => S().add({ type: 'section', trackId: '_sections', tb: 'mus', tk: B.tk, dk: B.len * 4, name: n, kind: /intro/i.test(n) ? 'intro' : /chorus|მისამღ/i.test(n) ? 'chorus' : /solo|სოლო/i.test(n) ? 'solo' : /outro/i.test(n) ? 'outro' : /bridge/i.test(n) ? 'bridge' : 'verse' })); }
    if (row.g === 'tempo') { const b = await ui().prompt(t('cpro.a.bpmQ'), Math.round(tm().getTempoAtTime(s))); if (b) C.cmd.run('tempo.add', { s, bpm: +b }); return; }
    if (row.g === 'sig') return C.cmd.run('tempo.setSig', { s });
    if (row.g === 'key') { const k = await ui().prompt(t('cpro.a.keyQ'), P().meta.key || 'Am'); if (k) S().tx('Key', () => S().add({ type: 'key', trackId: '_keys', tb: 'abs', s, d: 4, name: k })); return; }
    const tr = row.t; if (!tr || tr.lock) return; const tb = tr.tb || 'mus', B = tm().barAt(tm().secondsToTicks(s));
    const mk = (o, d) => Object.assign(tb === 'mus' ? { tb: 'mus', tk: tm().secondsToTicks(s), dk: tm().secondsToTicks(s + d) - tm().secondsToTicks(s) } : { tb: 'abs', s, d }, o, { trackId: tr.id, src: 'manual' });
    if (tr.kind === 'rhythm') {
      if (C.guideKinds.includes(A.pencilK)) {
        const guide = C.putGuide(tr, s, A.pencilK);
        if (guide) C.sel.set([guide.id]);
        return;
      }
      const grid = C.GRIDS[A.snapVal()] || C.PPQ / 4, d = tm().ticksToSeconds(tm().secondsToTicks(s) + (typeof grid === 'number' ? grid : C.PPQ / 4)) - s; const ev = S().tx('Add stroke', () => S().add(mk({ type: 'rhythm', k: A.pencilK, vel: /[DU]/.test(A.pencilK) ? 112 : 90 }, d))); C.sel.set([ev.id]); C.ed && C.ed.audition && C.ed.audition(ev); return; }
    if (tr.kind === 'chords') { const last = S().of(tr.id).filter(z => C.ev.s(z) < s).pop(), n = await ui().prompt(t('cpro.a.chordQ'), last ? last.name : 'Em'); if (!n) return; const p = C.parseChord(n); if (!p) return ui().toast(t('cpro.a.badChord', { n })); const next = S().of(tr.id).find(z => C.ev.s(z) > s + .01), end = next ? C.ev.s(next) : tm().ticksToSeconds(B.tk + B.len); const ev = S().tx('Add chord', () => S().add(mk({ type: 'chord', name: n, root: p.root, q: p.q }, Math.max(.1, end - s)))); C.sel.set([ev.id]); return; }
    if (pianoTrack(tr)) return openPiano(tr, s);
    if (tr.kind === 'lyrics') { const n = await ui().prompt(t('cpro.a.lyricQ'), ''); if (n) S().tx('Add lyrics', () => S().add(mk({ type: 'lyric', text: n, kind: n.includes(' ') ? 'line' : 'word' }, Math.max(.4, n.length * .18)))); return; }
  };
  function dbl(e) { const H2 = hit(e.offsetX, e.offsetY); if (pianoTrack(H2.row?.t)) return openPiano(H2.row.t, H2.ev ? C.ev.s(H2.ev) : H2.s, H2.ev); if (H2.ev) { if (C.ed && C.ed.edit) C.ed.edit(H2.ev); return; } if (H2.row) A.create(H2.row, A.snap(H2.s, { free: e.altKey }), e.offsetY + scroll.scrollTop - H2.row.y, e); }

  /* ---------------- editing operations (used by the commands too) ---------------- */
  /** split events at a second (audio keeps its offset, so nothing in the sound moves) */
  A.split = (evs, s) => { let n = 0; S().tx('Split', () => evs.forEach(e => { if (e.lock) return; const a = C.ev.s(e), b = C.ev.e(e); if (s <= a + .001 || s >= b - .001) return; const right = C.clone(e); delete right.id; S().set(e.id, Object.assign(C.ev.span(e, a, s), e.type === 'audio' ? { fout: 0 } : {})); const R = Object.assign(right, C.ev.span(e, s, b), e.type === 'audio' ? { off: (e.off || 0) + (s - a), fin: 0 } : {}); if (e.type === 'lyric' && e.text && e.text.includes(' ')) { const w = e.text.split(' '), k = Math.max(1, Math.round(w.length * (s - a) / (b - a))); S().set(e.id, { text: w.slice(0, k).join(' ') }); R.text = w.slice(k).join(' '); } S().add(R); n++; })); return n; };
  /** join an event with the next one of its kind on its track */
  A.glue = e => { const L = S().of(e.trackId), i = L.findIndex(z => z.id === e.id), nx = L.slice(i + 1).find(z => z.type === e.type); if (!nx || Math.abs(C.ev.s(nx) - C.ev.e(e)) > .05 || (e.type === 'audio' && (nx.asset !== e.asset || Math.abs((nx.off || 0) - ((e.off || 0) + C.ev.d(e))) > .01))) { ui().toast(t('cpro.a.noGlue')); return; } S().tx('Glue', () => { S().set(e.id, Object.assign(C.ev.span(e, C.ev.s(e), C.ev.e(nx)), e.type === 'lyric' ? { text: (e.text || '') + ' ' + (nx.text || '') } : {}, e.type === 'audio' ? { fout: nx.fout || 0 } : {})); S().del(nx.id); }); };
  A.nudgeAmount = big => { const k = A.nudge, ms = { '1ms': .001, '10ms': .01, '100ms': .1 }[k]; return { s: ms != null ? ms * (big ? 10 : 1) : null, tk: k === '1tick' ? (big ? 10 : 1) : k === '1/16' ? C.PPQ / 4 * (big ? 4 : 1) : k === '1/8' ? C.PPQ / 2 * (big ? 4 : 1) : k === 'beat' ? C.PPQ * (big ? 4 : 1) : null }; };
  A.nudge_ = (dir, big) => { const evs = C.sel.events().filter(e => !e.lock); if (!evs.length) { E().seek(E().position() + dir * (big ? 1 : .1)); return; } const n = A.nudgeAmount(big); S().tx('Nudge', () => evs.forEach(e => { const s = C.ev.s(e), ns = n.s != null ? s + dir * n.s : tm().ticksToSeconds(tm().secondsToTicks(s) + dir * n.tk); S().set(e.id, Object.assign(C.ev.at(e, ns), { edited: true })); })); };
  A.copy = cut => { const evs = C.sel.events(); if (!evs.length) return 0; const a = Math.min(...evs.map(C.ev.s)); A.clip = evs.map(e => ({ e: C.clone(e), rel: C.ev.s(e) - a, dur: C.ev.d(e) })); if (cut) S().tx('Cut', () => evs.forEach(e => { if (!e.lock) S().del(e.id); })); return evs.length; };
  A.paste = at => { if (!A.clip || !A.clip.length) return 0; const s0 = at != null ? at : E().position(), tid = C.sel.track, ids = []; S().tx('Paste', () => A.clip.forEach(c => { const z = C.clone(c.e); delete z.id; const tr = S().track(tid); if (tr && A.clip.every(q => q.e.trackId === A.clip[0].e.trackId) && compatible(tr.kind, z.type)) z.trackId = tid; Object.assign(z, C.ev.span(z, s0 + c.rel, s0 + c.rel + c.dur)); delete z.orig; ids.push(S().add(z).id); })); C.sel.set(ids); return ids.length; };
  const compatible = (kind, type) => ({ audio: ['audio'], chords: ['chord'], rhythm: ['rhythm'], melody: ['note'], solo: ['note'], midi: ['note'], lyrics: ['lyric'] }[kind] || []).includes(type);
  A.duplicate = () => { const evs = C.sel.events(); if (!evs.length) return 0; const a = Math.min(...evs.map(C.ev.s)), b = Math.max(...evs.map(C.ev.e)), ids = []; S().tx('Duplicate', () => evs.forEach(e => { const z = C.clone(e); delete z.id; delete z.orig; Object.assign(z, C.ev.span(z, C.ev.s(e) + (b - a), C.ev.e(e) + (b - a))); ids.push(S().add(z).id); })); C.sel.set(ids); return ids.length; };
  A.del = () => { const evs = C.sel.events().filter(e => !e.lock); if (!evs.length) return 0; S().tx('Delete', () => evs.forEach(e => S().del(e.id))); C.sel.clear(); return evs.length; };
  A.selectAll = () => { const tid = C.sel.track; C.sel.set(P().events.filter(e => !tid || e.trackId === tid || C.sel.ids.size).map(e => e.id)); };

  /* ---------------- zoom & scroll ---------------- */
  A.zoomAt = (k, x) => { if (x == null) {
    const cursor = xOf(E().position());
    x = cursor >= 0 && cursor <= W ? cursor : W / 2;
  } const s = sOf(x); A.pps = C.clamp(A.pps * k, 1.5, 24000); A.x0 = s - x / A.pps; A.target = null; A.mark(); };
  A.zoomTo = (a, b) => { if (!(b > a)) return; A.pps = C.clamp(W / ((b - a) * 1.06), 1.5, 24000); A.x0 = a - (b - a) * .03; A.target = null; A.mark(); };
  A.fit = () => A.zoomTo(0, projEnd());
  A.focusTime = () => {
    const pos = E().position();
    const from = Math.max(0, pos - 2);
    A.zoomTo(from, Math.max(from + 4, pos + 2));
  };
  A.vzoom = k => S().tx('Track heights', () => P().tracks.forEach(tr => S().setTrack(tr.id, { height: C.clamp(Math.round((tr.height || 52) * k), 22, 400) })));
  A.scrollTo = s => { A.target = Math.max(-1, s - W / A.pps * .2); };
  function wheel(e) {
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); const r = cv.getBoundingClientRect(); A.zoomAt(Math.exp(-e.deltaY * .0025), C.clamp(e.clientX - r.left, 0, W)); return; }
    if (e.altKey) { e.preventDefault(); const k = Math.exp(-e.deltaY * .002); P().tracks.forEach(tr => S().setTrack(tr.id, { height: C.clamp(Math.round((tr.height || 52) * k), 22, 400) }, { noUndo: true })); layoutRows(); paintHeads(); A.mark(); return; }   // vertical zoom
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) { e.preventDefault(); A.x0 += (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) / A.pps; A.target = null; A.mark(); return; }
    if (e.currentTarget === rv) { e.preventDefault(); A.x0 += e.deltaY / A.pps; A.mark(); }
  }
  /* ---- the ruler: click = seek, drag in the loop strip = cycle range, drag the strip's ends ---- */
  function rulerDown(e) {
    e.preventDefault(); rv.setPointerCapture(e.pointerId); const r = rv.getBoundingClientRect(), off = r.left - cv.getBoundingClientRect().left, s0 = A.snap(sOf(e.clientX - r.left + off)), T = E().T, inLoop = (ui().layout.rulerTime ? e.clientY - r.top > 16 : true) && (ui().layout.rulerBars);
    const ex = (x) => Math.abs(xOf(x) - (e.clientX - r.left + off)) < 6;
    if (inLoop && (ex(T.loop.a) || ex(T.loop.b))) { const which = ex(T.loop.a) ? 'a' : 'b'; rv.onpointermove = m => { const s = A.snap(sOf(m.clientX - r.left + off)); if (which === 'a') E().setLoop(Math.min(s, T.loop.b - .01), T.loop.b); else E().setLoop(T.loop.a, Math.max(s, T.loop.a + .01)); A.mark(); }; rv.onpointerup = () => { rv.onpointermove = null; }; return; }
    let moved = false; rv.onpointermove = m => { const s = A.snap(sOf(m.clientX - r.left + off)); if (Math.abs(m.clientX - e.clientX) > 4) moved = true; if (moved) { E().setLoop(Math.min(s0, s), Math.max(s0, s), true); A.mark(); } };
    rv.onpointerup = () => { rv.onpointermove = null; if (!moved) E().seek(inLoop ? s0 : sOf(e.clientX - r.left + off)); };
  }
  function rulerCtx(e) { e.preventDefault(); const r = rv.getBoundingClientRect(), s = A.snap(sOf(e.clientX - r.left + (r.left - cv.getBoundingClientRect().left))); ui().menu(e.clientX, e.clientY, [{ label: t('cpro.ctx.addMarker'), run: () => C.cmd.run('marker.add', s) }, { label: t('cpro.ctx.addTempo'), run: async () => { const b = await ui().prompt(t('cpro.a.bpmQ'), Math.round(tm().getTempoAtTime(s))); if (b) C.cmd.run('tempo.add', { s, bpm: +b }); } }, { label: t('cpro.ctx.addSig'), run: () => C.cmd.run('tempo.setSig', { s }) }, '-', { cmd: 'edit.loopSel' }, { cmd: 'transport.loop' }, { label: 'Punch In/Out = Loop', check: E().T.punch.on, run: () => { const T = E().T; T.punch = { on: !T.punch.on, a: T.loop.a, b: T.loop.b }; A.mark(); } }]); }
  function ovDown(e) { e.preventDefault(); ov.setPointerCapture(e.pointerId); const r = ov.getBoundingClientRect(), end = Math.max(projEnd(), 10), go = cx => { A.x0 = C.clamp((cx - r.left) / r.width * end - W / A.pps / 2, -1, end); A.target = null; A.mark(); }; go(e.clientX); ov.onpointermove = m => go(m.clientX); ov.onpointerup = () => { ov.onpointermove = null; }; }

  /* ---------------- context menus ---------------- */
  function ctx(e) {
    e.preventDefault(); const H2 = hit(e.offsetX, e.offsetY), x = e.clientX, y = e.clientY, s = A.snap(H2.s || 0);
    if (!H2.ev) { const items = [H2.row && !H2.row.g ? { label: t('cpro.ctx.addHere'), run: () => A.create(H2.row, s, e.offsetY + scroll.scrollTop - H2.row.y, e) } : null, A.clip ? { label: t('cpro.ctx.paste'), run: () => A.paste(s) } : null, H2.row && H2.row.t ? { label: t('cpro.ctx.selTrack'), run: () => C.sel.set(S().of(H2.row.t.id).map(z => z.id)) } : null, C.sel.range ? { label: t('cpro.ctx.loopSel'), run: () => C.cmd.run('edit.loopSel') } : null, C.sel.range ? { label: t('cpro.ctx.analyze'), run: () => C.cmd.run('ai.region') } : null, '-', { cmd: 'marker.add' }].filter(Boolean); ui().menu(x, y, items); return; }
    const ev = H2.ev; if (!sel(ev.id)) C.sel.set([ev.id]);
    const common = [{ cmd: 'edit.cut' }, { cmd: 'edit.copy' }, { cmd: 'edit.duplicate' }, { cmd: 'edit.delete' }, '-', { label: t('cpro.ctx.lock'), check: !!ev.lock, run: () => C.cmd.run('edit.lock') }, { label: t('cpro.ctx.tb') + ' (' + (ev.tb === 'mus' ? 'musical' : 'absolute') + ')', run: () => C.cmd.run('edit.timeBase') }, { label: t('cpro.ctx.loopHere'), run: () => E().setLoop(C.ev.s(ev), C.ev.e(ev), true) }, { label: t('cpro.ctx.inspector'), run: () => { ui().layout.showRight = true; } }];
    if (ev.type === 'audio') ui().menu(x, y, [{ label: t('cpro.ctx.split'), run: () => A.split([ev], E().position()) }, { cmd: 'edit.fadeIn' }, { cmd: 'edit.fadeOut' }, { cmd: 'edit.crossfade' }, { cmd: 'audio.stretch' }, { cmd: 'audio.quantize' }, { cmd: 'audio.sync' }, { label: t('cpro.ctx.fadeReset'), run: () => S().tx('Fades', () => S().set(ev.id, { fin: 0, fout: 0 })) }, { label: t('cpro.ctx.gain'), run: async () => { const v = await ui().prompt('Gain (dB)', ev.gain || 0); if (v != null && isFinite(+v)) S().tx('Gain', () => S().set(ev.id, { gain: C.clamp(+v, -60, 24) })); } }, { label: t('cpro.ctx.analyze'), run: () => { C.sel.range = { a: C.ev.s(ev), b: C.ev.e(ev) }; C.cmd.run('ai.region'); } }, '-'].concat(common));
    else if (ev.type === 'chord') ui().menu(x, y, [{ label: t('cpro.ctx.change'), run: () => C.ed && C.ed.edit(ev) }, ...(ev.alts && ev.alts.length ? [{ head: t('cpro.ctx.alts') }].concat(ev.alts.map(n => ({ label: n, run: () => { const p = C.parseChord(n) || {}; S().tx('Chord', () => S().set(ev.id, { name: n, root: p.root, q: p.q, voicing: null, edited: true, src: ev.src === 'ai' ? 'ai' : ev.src })); } }))) : []), '-', { cmd: 'edit.quantize' }].concat(common));
    else if (ev.type === 'rhythm') ui().menu(x, y, (ev.guide ? C.guideKinds : Object.keys(C.STROKES)).map(k => ({ label: C.STROKES[k].sym + '  ' + PD.i18n.pick({ ka: C.STROKES[k].ka, en: C.STROKES[k].en }), check: ev.k === k, run: () => C.sel.events().forEach(() => 0) || S().tx('Stroke', () => C.sel.events().forEach(z => z.type === 'rhythm' && S().set(z.id, { k, edited: true, sug: false }))) })).concat(['-', { cmd: 'edit.quantize' }, { cmd: 'edit.unquantize' }], common));
    else if (ev.type === 'note') ui().menu(x, y, [{ label: '+1 ' + (PD.i18n.lang === 'ka' ? 'ნახევარტონი' : 'semitone'), run: () => C.cmd.run('note.transpose', 1) }, { label: '−1', run: () => C.cmd.run('note.transpose', -1) }, { label: '+12', run: () => C.cmd.run('note.transpose', 12) }, { label: '−12', run: () => C.cmd.run('note.transpose', -12) }, '-', { cmd: 'edit.quantize' }, { cmd: 'edit.unquantize' }].concat(common));
    else ui().menu(x, y, [{ label: t('cpro.ctx.change'), run: () => C.ed && C.ed.edit(ev) }].concat(common));
  }

  /* ---------------- drop: audio, MIDI, .panduri files; patterns and chords from the browser ---------------- */
  async function onDrop(e) {
    e.preventDefault(); el.querySelector('.ar-tl').classList.remove('drop'); const r = cv.getBoundingClientRect(), x = e.clientX - r.left, row = rowAt(e.clientY - r.top + scroll.scrollTop), s = Math.max(0, A.snap(sOf(x)));
    const data = e.dataTransfer.getData('text/x-cpro'); if (data) { const d = JSON.parse(data); if (C.ed && C.ed.dropItem) C.ed.dropItem(d, s, row && row.t); return; }
    await C.project.openFiles([...e.dataTransfer.files], { at: s, trackId: row?.t?.kind === 'audio' ? row.t.id : null });
  }

  A.setTool = k => {
    A.tool = k;
    if (el) el.querySelectorAll('.ar-tools [data-tool]').forEach(b => {
      const active = b.dataset.tool === k || (b.dataset.tool === 'more' && !PRIMARY.includes(k));
      b.classList.toggle('on', active);
      if (b.dataset.tool !== 'more') b.setAttribute('aria-pressed', active);
    });
  };
  A.visible = () => !!el; A.width = () => W; A.view = () => ({ a: A.x0, b: sOf(W) }); A.rowAt = rowAt; A.layoutRows = layoutRows; A.paintHeads = () => { layoutRows(); paintHeads(); };

  function css() {
    if (document.getElementById('cpro-arr-css')) return;
    document.head.appendChild(h('style', { id: 'cpro-arr-css', text: `
.ar{position:absolute;inset:0;display:grid;--ar-head:clamp(174px,18vw,222px);grid-template-columns:var(--ar-left,0px) minmax(0,1fr) var(--ar-right,0px);grid-template-rows:minmax(0,1fr) var(--ar-bottom,0px)}
.ar-left,.ar-right,.ar-bottom{min-width:0;min-height:0;background:var(--panel)}
.ar-left{grid-row:1/3;grid-column:1;border-right:1px solid var(--line);display:flex;flex-direction:column;overflow:hidden}
.ar-right{grid-row:1;grid-column:3;border-left:1px solid var(--line);overflow:auto}
.ar-center{grid-row:1;grid-column:2;display:flex;flex-direction:column;min-width:0;min-height:0;container-type:inline-size}
.ar-bottom{grid-row:2;grid-column:2/4;border-top:1px solid var(--line);overflow:hidden;position:relative;display:flex;flex-direction:column}
.ar.editor-full{grid-template-rows:0 minmax(0,1fr)}.ar.editor-full .ar-center{visibility:hidden}
.ar [hidden]{display:none}
.ar>.cpr-split[data-pane=left]{left:var(--ar-left)}
.ar>.cpr-split[data-pane=right]{left:calc(100% - var(--ar-right));bottom:var(--ar-bottom)}
.ar>.cpr-split.h{top:calc(100% - var(--ar-bottom));left:var(--ar-left);right:0}
.ar.both-sides{--ar-head:clamp(150px,15vw,196px)}
.ar-library-search{display:block;width:calc(100% - 16px);margin:8px}
.ar-pane-library .cpr-bi{text-align:start;display:flex;flex-direction:column;align-items:stretch;gap:2px;width:100%;padding:7px 8px;border:1px solid #3a3938;border-radius:5px;background:#262524}
.ar-pane-library .cpr-bi[hidden],.ar-library-empty[hidden]{display:none}.ar-library-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:650}.ar-pane-library .cpr-bi small{white-space:normal;overflow-wrap:anywhere}.ar-pane-library .cpr-bi.draggable{cursor:grab}
.ar-actions{display:flex;align-items:stretch;flex-wrap:wrap;border-bottom:1px solid var(--line);background:#1a1918}
.ar-annotations{display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;padding:6px 10px;background:#21201f;border-right:1px solid var(--line)}
.ar-annotation-label{font-size:11px;color:#c7bec0;font-weight:650}.ar-annotations .ar-strokes button{color:#f3c89e;border-color:#645045;background:#2c2521}
@container(max-width:660px){.ar-annotation-label{display:none}}
.ar-tools{flex:1;display:flex;align-items:center;flex-wrap:wrap;gap:4px 9px;padding:6px 10px;background:#1A1918}
@container(max-width:1250px){.ar-actions>.ar-annotations,.ar-actions>.ar-tools{flex:1 0 100%;min-width:0}.ar-annotations{border-right:0;border-bottom:1px solid var(--line)}}
.ar-tool-group{display:flex;align-items:center;gap:3px;flex:none}
.ar-tool-group+.ar-tool-group{border-left:1px solid var(--line);padding-left:8px}
.ar-tools button{min-height:27px}
@container(max-width:530px){.ar-tools button[data-cmd="audio.import"] .caption{display:none}}
.ar-tl{position:relative;flex:1;display:flex;flex-direction:column;min-height:0;overflow:hidden}.ar-tl.drop{outline:2px dashed var(--c);outline-offset:-3px}
.ar-top,.ar-scroll{display:grid;grid-template-columns:var(--ar-head) minmax(0,1fr)}
.ar-top{border-bottom:1px solid var(--line);background:#181716}.ar-corner{display:flex;justify-content:space-between;align-items:center;padding:0 9px 0 12px;border-right:1px solid var(--line);gap:6px}.ar-corner .lbl{color:#C5C6CE;font-weight:600}.ar-rulers{display:flex;flex-direction:column;min-width:0;overflow:hidden}
.ar-ov{display:block;cursor:pointer;border-bottom:1px solid #222226;height:18px;width:100%}.ar-ruler{display:block;cursor:pointer;height:36px;width:100%}
.ar-scroll{flex:1;overflow-y:auto;overflow-x:hidden;min-height:0;position:relative}.ar-heads{position:relative;border-right:1px solid var(--line);background:#181716;z-index:2}
.ar-lanes{position:relative;min-width:0}.ar-cv{position:sticky;top:0;display:block}
.ar-hbar{height:12px;overflow-x:auto;overflow-y:hidden;margin-left:var(--ar-head);border-top:1px solid #222226;background:#0E0E10}
.ar-ph{position:absolute;top:0;bottom:12px;left:0;width:1.5px;background:#F5F5F7;box-shadow:0 0 6px rgba(255,255,255,.35);pointer-events:none;z-index:5;will-change:transform}
.ar-info{position:absolute;z-index:8;pointer-events:none;background:#232327;border:1px solid #4A4650;border-radius:6px;padding:4px 8px;font:11px var(--mono);color:#F3C89E;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.5)}
.ah{display:flex;flex-direction:column;justify-content:center;gap:3px;padding:2px 6px 2px 8px;border-bottom:1px solid #1D1D21;border-left:3px solid var(--tc,#777);position:relative;background:#141417;overflow:hidden;cursor:default}.ah.sel{background:#1E1B18}.ah.glob{border-left:3px solid #2D2C2B;background:#101013;flex-direction:row;align-items:center}.ah.dover{box-shadow:inset 0 2px 0 var(--c)}
.ah .r1,.ah .r2{display:flex;align-items:center;gap:3px;min-width:0}.ah .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:550;min-width:0;cursor:text}.ah .sw{width:9px;height:9px;border-radius:2px;flex:none;cursor:pointer}
.ah .mini{min-height:18px!important;height:18px;width:20px;padding:0!important;font:600 10px var(--mono);display:inline-grid;place-items:center;border-radius:4px;background:#1C1C20}.ah .mini.tw{width:14px;background:none;border:0}
.ah .mini.on.m{background:#5A4A20;color:#FFD86B;border-color:#8A7230}.ah .mini.on.s{background:#244A2E;color:#7FE3A0;border-color:#2F6B40}.ah .mini.on.r{background:#5A1F1C;color:#FF8A82;border-color:#8A2E28}.ah .mini.on.i{background:#1F3B5A;color:#9CC8F2}
.ah-vol{position:relative;width:58px;min-width:34px;height:12px;border-radius:3px;background:#0B0B0D;box-shadow:inset 0 0 0 1px #2E2D2C;cursor:ew-resize;flex:0 1 58px;outline:none}.ah-vol i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,color-mix(in srgb,var(--tc) 55%,#000),var(--tc));border-radius:3px}.ah-vol:focus-visible{box-shadow:0 0 0 2px var(--c)}.ah-vol::after{content:'';position:absolute;left:84%;top:1px;bottom:1px;width:1px;background:rgba(255,255,255,.35)}
.ah .ah-pan .mx-kl,.ah .ah-pan .mx-kv{display:none}.ah .ah-pan{flex:none}.ah .mtr{flex:1;display:flex;flex-direction:column;gap:1px;min-width:12px}.ah .mtr i{display:block;height:3px;background:#30D158;transform-origin:left;transform:scaleX(0);border-radius:2px}
.ah .grip{position:absolute;left:0;right:0;bottom:-2px;height:5px;cursor:row-resize}.ah.col .r2{display:none}
.ar-pane-head{display:flex;align-items:center;gap:8px;min-height:44px;padding:6px 10px;border-bottom:1px solid var(--line);background:#1E1D1C;flex:none}
.ar-pane-head label{display:flex;align-items:center;gap:8px;font-weight:600;min-width:0}
.ar-pane-head select{min-height:28px;min-width:0;max-width:100%;text-overflow:ellipsis}
.ar-left .ar-pane-head label{flex-direction:column;align-items:stretch;width:100%}
.ar-pane-library{padding:8px;gap:5px;overflow:auto;flex:1;min-height:0}
.ar-pane-dock{position:relative;overflow:hidden;flex:1;min-height:0}
` }));
  }
  C.ws.add('arrange', { mount: A.mount, unmount: A.unmount, frame: A.frame });
})();
