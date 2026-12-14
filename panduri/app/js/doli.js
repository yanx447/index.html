PD.i18n.add({
  'doli.name': ['დოლი', 'Doli'],
  'doli.fanduri': ['ფანდური', 'Fanduri'],
  'doli.source': ['თანხლების ხმა', 'Accompaniment sound'],
  'doli.click': ['კლიკი', 'Click'],
  'doli.title': ['აჭარული დოლის თანხლებით', 'Acharuli with doli'],
  'doli.lead': ['მოუსმინე დოლს და ფანდურით აჰყევი აჭარულის რითმს.', 'Listen to the doli and play the Acharuli rhythm on your fanduri.'],
  'doli.original': ['ჩანაწერი · 107 BPM', 'Original recording · 107 BPM'],
  'doli.recording': ['დოლის ჩანაწერი', 'Doli recording'],
  'doli.acharuli1': ['აჭარული 1', 'Acharuli 1'],
  'doli.acharuli2': ['აჭარული 2', 'Acharuli 2'],
  'doli.slow': ['ნელა', 'Slow'],
  'doli.normal': ['ჩვეულებრივად', 'Original tempo'],
  'doli.fast': ['სწრაფად', 'Fast'],
  'doli.first': ['პირველი ტაქტი მოისმინე. შემდეგ აჰყევი ფანდურით.', 'Listen for the first bar. Then join in on your fanduri.'],
  'doli.listen': ['მოუსმინე პირველ ტაქტს', 'Listen to the first bar'],
  'doli.join': ['ახლა აჰყევი ფანდურით', 'Now join in on your fanduri'],
  'doli.bar': ['ტაქტი {n} / {total}', 'Bar {n} / {total}'],
  'doli.loop': ['დოლის ჩანაწერი წრეზე უკრავს.', 'The doli recording plays on a loop.'],
  'doli.done': ['სავარჯიშო თანხლება დასრულდა.', 'The practice backing track has finished.'],
  'doli.error': ['დოლის ჩანაწერი ვერ ჩაიტვირთა. სცადე ხელახლა.', 'Could not load the doli recording. Try again.'],
  'doli.drills': ['დოლთან ვარჯიში', 'Practise with doli'],
  'doli.studySlow': ['მოუსმინე და აჰყევი', 'Listen and join in'],
  'doli.studyOriginal': ['დაუკარი ჩანაწერის ტემპში', 'Play at the recorded tempo'],
  'doli.studyFast': ['შეინარჩუნე რითმი სწრაფ ტემპში', 'Keep the rhythm at a faster tempo'],
  'doli.bars': ['{n} ტაქტი თანხლებით', '{n} bars of accompaniment']
});

PD.doli = (() => {
  const h = PD.h;
  const original = 107, beatsPerBar = 4;
  const recordings = [
    { id: 'acharuli', name: 'doli.acharuli1', loopBeats: 16 },
    { id: 'acharuli-2', name: 'doli.acharuli2', loopBeats: 4 }
  ];
  const tempos = [
    { bpm: 80, key: 'doli.slow', title: 'doli.studySlow', bars: 4 },
    { bpm: original, key: 'doli.normal', title: 'doli.studyOriginal', bars: 8 },
    { bpm: 125, key: 'doli.fast', title: 'doli.studyFast', bars: 12 }
  ];
  const availableRecordings = () => recordings.filter(item => PD.assets?.doli?.[item.id]);
  const available = () => availableRecordings().length > 0;
  const lessonId = (recording, bpm) => recording.id === 'acharuli' ? String(bpm) : recording.id + '-' + bpm;

  function player({ bpm: initial = original, bars = 0, recording } = {}) {
    const choices = availableRecordings();
    recording = recording || choices[0];
    let bpm = initial, run = null, frame = 0, restart = 0, state = '';
    const startButton = h('button', { class: 'btn primary doli-play', text: t('mt.start'), onclick: () => run ? stop() : play() });
    const status = h('small', { class: 'muted doli-status', role: 'status' });
    const count = h('span', { class: 'mono', 'aria-hidden': 'true' });
    const tempo = h('output', { class: 'mono doli-bpm' });
    const dots = h('div', { class: 'mt-dots', 'aria-hidden': 'true' },
      Array.from({ length: beatsPerBar }, (_, i) => h('i', { class: i ? '' : 'acc' })));
    const barProgress = bars ? h('progress', { max: bars, value: 0, 'aria-label': t('doli.bars', { n: bars }) }) : null;
    const slider = h('input', { type: 'range', min: '70', max: '135', step: '1', 'aria-label': t('rh.tempo') });
    const tempoButtons = tempos.map(p => h('button', { text: t(p.key) + ' · ' + p.bpm, onclick: () => changeTempo(p.bpm, false) }));
    const chips = h('div', { class: 'seg doli-tempos', role: 'group', 'aria-label': t('rh.tempo') }, tempoButtons);
    const recordingButtons = !bars && choices.length > 1 ? choices.map(item => h('button', {
      'data-t': item.name, 'aria-pressed': String(item === recording), onclick: () => changeRecording(item)
    })) : [];
    const picker = recordingButtons.length ? h('div', { class: 'seg doli-recordings', role: 'group', 'aria-label': t('doli.recording') }, recordingButtons) : null;
    const el = h('div', { class: 'doli-player' }, [
      h('div', { class: 'row doli-heading' }, [h('strong', { 'data-t': 'doli.name' }), tempo]),
      picker, bars ? null : chips, bars ? null : slider, dots, barProgress,
      h('div', { class: 'row doli-transport' }, [startButton, status, count])
    ]);
    function setState(key) {
      if (state === key) return;
      state = key;
      status.textContent = t(key);
    }
    function paintTempo() {
      tempo.textContent = bpm + ' BPM';
      slider.value = String(bpm);
      tempoButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(tempos[i].bpm === bpm)));
    }
    function light(beat) { [...dots.children].forEach((dot, i) => dot.classList.toggle('on', i === beat)); }
    function stop(message) {
      if (run?.loop) run.loop.stop();
      run = null;
      clearTimeout(restart);
      cancelAnimationFrame(frame);
      light(-1);
      count.textContent = '';
      startButton.textContent = t('mt.start');
      startButton.setAttribute('aria-pressed', 'false');
      setState(message || (bars ? 'doli.first' : 'doli.loop'));
    }
    function changeTempo(value, debounce) {
      bpm = value;
      paintTempo();
      clearTimeout(restart);
      if (!run) return;
      const resume = () => { const pos = run?.loop?.pos(PD.audio.now()); stop(); play(pos); };
      if (debounce) restart = setTimeout(resume, 240); else resume();
    }
    function changeRecording(item) {
      if (item === recording) return;
      const playing = Boolean(run);
      stop();
      recording = item;
      recordingButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(choices[i] === recording)));
      if (playing) play();
    }
    function tick(token) {
      if (run !== token || !el.isConnected) { if (run === token) stop(); return; }
      const time = PD.audio.now();
      const position = token.loop.pos(time);
      if (position != null) {
        const beat = Math.floor(position * original / 60 + .00001);
        light(beat % beatsPerBar);
        if (bars) {
          const latency = (PD.audio.ctx.outputLatency || 0) + (PD.audio.ctx.baseLatency || 0);
          const bar = Math.floor(Math.max(0, time - token.loop.t0 - latency) * bpm / (60 * beatsPerBar));
          if (bar > bars) { barProgress.value = bars; stop('doli.done'); return; }
          barProgress.value = Math.max(0, bar - 1);
          setState(bar ? 'doli.join' : 'doli.listen');
          count.textContent = bar ? t('doli.bar', { n: bar, total: bars }) : '';
        }
      }
      frame = requestAnimationFrame(() => tick(token));
    }
    async function play(from) {
      const token = run = {};
      if (barProgress) barProgress.value = 0;
      startButton.textContent = t('mt.stop');
      startButton.setAttribute('aria-pressed', 'true');
      setState('rh.recPrep');
      try {
        const duration = bars ? (bars + 1) * beatsPerBar * 60 / bpm : 0;
        const loop = await PD.audio.loopRec(PD.assets.doli[recording.id], 0, recording.loopBeats * 60 / original, bpm / original, from, { duration });
        if (run !== token) { loop?.stop(); return; }
        if (!loop) { stop('doli.error'); return; }
        token.loop = loop;
        setState(bars ? 'doli.listen' : 'doli.loop');
        tick(token);
      } catch (_) { if (run === token) stop('doli.error'); }
    }
    slider.oninput = () => changeTempo(Number(slider.value), true);
    paintTempo();
    stop();
    return { el, stop, get firstLessonId() { return lessonId(recording, tempos[0].bpm); } };
  }

  function lessonList() {
    return h('section', { class: 'doli-lessons' }, [
      h('h2', { class: 'ln-sec', 'data-t': 'doli.title' }),
      ...availableRecordings().map(recording => h('div', { class: 'doli-lesson-group' }, [
        h('h3', { 'data-t': recording.name }),
        h('div', { class: 'list' }, tempos.map(p => h('button', {
          class: 'lib-card', onclick: () => PD.app.go('doli', lessonId(recording, p.bpm))
        }, [
          h('span', { class: 'lib-art', html: PD.ic.pulse }),
          h('span', { class: 'grow' }, [h('b', { 'data-t': p.title }), h('small', { text: p.bpm + ' BPM · ' + t('doli.bars', { n: p.bars }) })])
        ])))
      ]))
    ]);
  }

  function lesson(w, id) {
    const choices = availableRecordings();
    const recording = choices.find(item => tempos.some(p => lessonId(item, p.bpm) === id)) || choices[0];
    const p = tempos.find(item => lessonId(recording, item.bpm) === id) || tempos[0];
    const rhythm = PD.curriculum.rhythms().find(r => r.id === 'acharuli');
    const backing = player({ ...p, recording });
    PD.pageScope()(() => backing.stop());
    w.append(
      h('div', { class: 'row pg-head' }, [
        h('button', { class: 'btn small backbtn', html: PD.ic.back + '<span class="sr" data-t="back"></span>', onclick: () => PD.app.back('learn') }),
        h('div', { class: 'grow' }, [h('h1', { 'data-t': p.title }), h('p', { 'data-t': recording.name })])
      ]),
      h('section', { class: 'card doli-card' }, [
        h('small', { class: 'tag', 'data-t': 'rh.teacher' }),
        h('p', { 'data-t': 'doli.lead' }),
        PD.rhythmsUI.patternRow(rhythm, true),
        backing.el
      ]),
      lessonList()
    );
  }
  return { available, player, lesson, lessonList };
})();
