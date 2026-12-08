/* First and most recent performance clips. Recording is explicit and the
   audio blobs remain in this browser's IndexedDB, outside progress sync. */
PD.i18n.add({
  'ptk.title': ['ჩემი შესრულებები', 'My performances'],
  'ptk.private': ['პირველი და ბოლო შესრულება მხოლოდ ამ მოწყობილობაზე ინახება. ჩაწერე მაქსიმუმ 30 წამი.', 'Your first and latest takes stay on this device. Each recording is up to 30 seconds.'],
  'ptk.first': ['A · პირველი შესრულება', 'A · First take'],
  'ptk.latest': ['B · ბოლო შესრულება', 'B · Latest take'],
  'ptk.empty': ['ჯერ ჩანაწერი არ გაქვს. დაუკარი მცირე მონაკვეთი.', 'No recordings yet. Play a short passage.'],
  'ptk.second': ['შედარებისთვის ჩაწერე კიდევ ერთი შესრულება.', 'Record another take to compare.'],
  'ptk.record': ['ჩაწერა', 'Record take'],
  'ptk.stop': ['ჩაწერის დასრულება', 'Finish recording'],
  'ptk.remove': ['ჩანაწერების წაშლა', 'Delete recordings'],
  'ptk.confirm': ['წავშალო ამ გაკვეთილის ორივე ჩანაწერი ამ მოწყობილობიდან?', 'Delete the saved takes for this lesson from this device?'],
  'ptk.removed': ['ჩანაწერები წაიშალა.', 'Recordings deleted.'],
  'ptk.loading': ['იტვირთება…', 'Loading…'],
  'ptk.wait': ['მიკროფონი ირთვება…', 'Starting the microphone…'],
  'ptk.live': ['იწერება: {n} / 30 წმ', 'Recording: {n} / 30 s'],
  'ptk.saving': ['ინახება…', 'Saving…'],
  'ptk.saved': ['ჩანაწერი შენახულია.', 'Take saved.'],
  'ptk.storage': ['ამ მოწყობილობაზე ჩანაწერის შენახვა ვერ მოხერხდა.', 'Could not save or load recordings on this device.'],
  'ptk.unsupported': ['ამ მოწყობილობაზე აუდიოს ჩაწერა მიუწვდომელია.', 'Audio recording is not available on this device.'],
  'ptk.mic': ['ჩაწერა ვერ დაიწყო. შეამოწმე მიკროფონის წვდომა.', 'Recording could not start. Check your microphone permission.'],
  'ptk.noAudio': ['აუდიო არ ჩაიწერა. სცადე თავიდან.', 'No audio was recorded. Try again.'],
  'ptk.account': ['ანგარიში შეიცვალა. ჩაწერის ფანჯარა თავიდან გახსენი.', 'The account changed. Open performances again.']
});

PD.practiceTakes = (() => {
  const h = PD.h, t = PD.i18n.t;
  const DB = 'pd-practice-takes', STORE = 'performances', LIMIT = 30, MAX_BYTES = 8 * 1024 * 1024;
  // Local guest recordings never appear in a signed-in account, or vice versa.
  const owner = () => {
    const session = PD.cloud?.session;
    return session ? (session.user?.id ? 'user:' + session.user.id : null) : 'local';
  };
  const db = () => new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error('no storage'));
    let expired = false;
    const request = window.indexedDB.open(DB, 1);
    request.onupgradeneeded = () => {
      const base = request.result;
      if (!base.objectStoreNames.contains(STORE)) base.createObjectStore(STORE);
    };
    request.onsuccess = () => { if (expired) request.result.close(); else resolve(request.result); };
    request.onerror = () => { expired = true; reject(request.error || new Error('storage unavailable')); };
    request.onblocked = () => { expired = true; reject(new Error('storage locked')); };
  });
  // Read and write the first/latest pair in a single transaction, even across two open tabs.
  async function useDb(key, mode, action) {
    const base = await db();
    try {
      return await new Promise((resolve, reject) => {
        const tx = base.transaction(STORE, mode), store = tx.objectStore(STORE);
        const req = store.get(key);
        let value;
        req.onsuccess = () => {
          try { value = action(req.result || null, store); }
          catch (error) { tx.abort(); reject(error); }
        };
        tx.oncomplete = () => resolve(value);
        tx.onabort = tx.onerror = () => reject(tx.error || new Error('storage transaction failed'));
      });
    } finally { base.close(); }
  }
  const stopTracks = stream => stream?.getTracks().forEach(track => track.stop());

  function mount(lessonId) {
    const identity = owner(), key = JSON.stringify([identity, String(lessonId || '')]);
    const ok = !!identity && !!lessonId;
    const supported = typeof window.MediaRecorder === 'function' &&
      (!!PD.detector?.cloneInput || !!window.navigator?.mediaDevices?.getUserMedia);
    let dead = false, invalidated = false, loaded = false, takes = null, urls = [], players = [], capture = null, busy = false;
    const open = () => ok && !dead && !invalidated && owner() === identity;
    const status = h('p', { class: 'muted ptk-status', role: 'status', 'aria-live': 'polite', text: t('ptk.loading') });
    const clips = h('div', { class: 'ptk-clips' });
    const record = h('button', { type: 'button', class: 'btn primary ptk-record', onclick: toggle, text: t('ptk.record') });
    const remove = h('button', { type: 'button', class: 'btn ptk-delete', onclick: clear, text: t('ptk.remove'), hidden: true });
    const element = h('section', { class: 'ptk-panel', 'aria-label': t('ptk.title') }, [
      h('p', { class: 'muted', text: t('ptk.private') }), clips,
      h('div', { class: 'row', style: 'flex-wrap:wrap;gap:.5rem' }, [record, remove]), status
    ]);

    function tell(key, vars) { status.textContent = key ? t(key, vars) : ''; }
    function controls() {
      const recording = !!capture?.recorder && !capture.stopping;
      record.disabled = !open() || !loaded || !supported || busy || (!!capture && !recording);
      record.textContent = t(recording ? 'ptk.stop' : 'ptk.record');
      remove.hidden = !takes?.first;
      remove.disabled = !open() || !!capture || busy;
    }
    function releasePlayback() {
      for (const p of players) { p.pause(); p.removeAttribute('src'); p.load(); }
      urls.forEach(url => URL.revokeObjectURL(url)); urls = []; players = [];
    }
    function addClip(label, value) {
      const caption = t(label);
      const media = h('audio', { 'aria-label': caption, controls: true, preload: 'metadata', style: 'display:block;width:100%;max-width:28rem' });
      const url = URL.createObjectURL(value.blob); urls.push(url);
      media.src = url; players.push(media);
      media.addEventListener('play', () => {
        if (!open() || capture) { media.pause(); return; }
        players.forEach(p => { if (p !== media) p.pause(); });
      });
      clips.append(h('div', { class: 'ptk-clip', style: 'margin-block:.65rem' }, [
        h('b', { text: caption }), h('span', { class: 'muted', text: ' · ' + PD.fmtTime(value.duration) }), media
      ]));
    }
    function draw() {
      releasePlayback();
      clips.replaceChildren();
      if (takes?.first) addClip('ptk.first', takes.first);
      else clips.append(h('p', { class: 'muted', text: t('ptk.empty') }));
      if (takes?.latest) addClip('ptk.latest', takes.latest);
      else if (takes?.first) clips.append(h('p', { class: 'muted', text: t('ptk.second') }));
      controls();
    }
    async function load() {
      try {
        if (!open()) { tell('ptk.account'); return; }
        const saved = await useDb(key, 'readonly', row => row);
        if (!open()) return;
        takes = saved; loaded = true; draw(); tell(supported ? null : 'ptk.unsupported');
      } catch (_) { if (open()) tell('ptk.storage'); }
    }

    function resetCapture(c) {
      clearTimeout(c.timeout); clearInterval(c.tick);
      stopTracks(c.stream);
      if (capture === c) capture = null;
    }
    function abortCapture() {
      const c = capture;
      if (!c) return;
      c.cancelled = true;
      if (c.recorder?.state === 'recording') { try { c.recorder.stop(); } catch (_) {} }
      resetCapture(c);
    }
    function finish(c) {
      if (capture !== c || c.stopping || !c.recorder) return;
      c.stopping = true; c.length = Math.max(1, Math.min(LIMIT, Math.round((performance.now() - c.started) / 1000)));
      clearTimeout(c.timeout); clearInterval(c.tick);
      tell('ptk.saving'); controls();
      try { if (c.recorder.state !== 'inactive') c.recorder.stop(); }
      catch (_) { abortCapture(); if (open()) { tell('ptk.noAudio'); controls(); } }
    }
    async function storeTake(c) {
      const current = capture === c;
      resetCapture(c);
      if (!current || c.cancelled || !open()) return;
      const blob = new Blob(c.chunks, { type: c.recorder.mimeType || c.chunks[0]?.type || '' });
      if (!blob.size || blob.size > MAX_BYTES) { tell('ptk.noAudio'); controls(); return; }
      busy = true; tell('ptk.saving'); controls();
      try {
        const value = { blob, duration: c.length || Math.max(1, Math.min(LIMIT, Math.round((performance.now() - c.started) / 1000))), at: Date.now() };
        const saved = await useDb(key, 'readwrite', (row, store) => {
          if (!open()) return null;
          const next = row?.first ? { first: row.first, latest: value } : { first: value, latest: null };
          store.put(next, key);
          return next;
        });
        if (open() && saved) { takes = saved; draw(); tell('ptk.saved'); }
      } catch (_) { if (open()) tell('ptk.storage'); }
      finally { busy = false; controls(); }
    }
    async function start() {
      if (!open() || !loaded || !supported || capture || busy) return;
      players.forEach(p => p.pause());
      const c = capture = { cancelled: false, stopping: false, chunks: [], bytes: 0 };
      tell('ptk.wait'); controls();
      try {
        // Take ownership of a clone only, never stop or reconfigure the lesson detector.
        const stream = PD.detector?.cloneInput?.() ||
          await window.navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 }, video: false });
        if (capture !== c || c.cancelled || !open()) { stopTracks(stream); return; }
        c.stream = stream;
        const Recorder = window.MediaRecorder;
        const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus'].find(type => Recorder.isTypeSupported?.(type));
        try { c.recorder = new Recorder(stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 96000 }); }
        catch (_) { c.recorder = new Recorder(stream); }
        c.recorder.ondataavailable = e => {
          if (!e.data?.size || c.cancelled) return;
          c.bytes += e.data.size;
          if (c.bytes > MAX_BYTES) { abortCapture(); if (open()) { tell('ptk.noAudio'); controls(); } return; }
          c.chunks.push(e.data);
        };
        c.recorder.onstop = () => { storeTake(c); };
        c.recorder.onerror = () => { if (capture === c) { abortCapture(); if (open()) { tell('ptk.mic'); controls(); } } };
        c.started = performance.now(); c.recorder.start(1000);
        tell('ptk.live', { n: 0 }); controls();
        c.tick = setInterval(() => tell('ptk.live', { n: Math.min(LIMIT, Math.floor((performance.now() - c.started) / 1000)) }), 1000);
        c.timeout = setTimeout(() => finish(c), LIMIT * 1000);
      } catch (_) {
        if (capture === c) { abortCapture(); if (open()) { tell('ptk.mic'); controls(); } }
      }
    }
    function toggle() { if (capture) finish(capture); else start(); }
    function clear() {
      if (!open() || !takes?.first || capture || busy) return;
      PD.ui.confirm(t('ptk.confirm'), async () => {
        if (!open() || capture || busy) return;
        busy = true; controls();
        try {
          await useDb(key, 'readwrite', (_, store) => { if (open()) store.delete(key); });
          if (open()) { takes = null; draw(); tell('ptk.removed'); }
        } catch (_) { if (open()) tell('ptk.storage'); }
        finally { busy = false; controls(); }
      });
    }
    function suspend() {
      if (!document.hidden || dead) return;
      players.forEach(p => p.pause());
      if (capture && !capture.recorder) { abortCapture(); tell(null); controls(); }
      else if (capture) finish(capture);
    }
    function invalidate() {
      if (dead || owner() === identity) return;
      invalidated = true; abortCapture(); takes = null; releasePlayback(); clips.replaceChildren();
      tell('ptk.account'); controls();
    }
    const unsubscribe = PD.bus.on('cloud', invalidate);
    document.addEventListener('visibilitychange', suspend);
    controls(); load();
    return { element, destroy() {
      if (dead) return;
      dead = true; unsubscribe(); document.removeEventListener('visibilitychange', suspend);
      abortCapture(); releasePlayback(); clips.replaceChildren(); controls();
    } };
  }
  return { mount };
})();
