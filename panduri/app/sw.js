/* Panduri Learning — service worker.
   Shell: cache-first with versioned caches. Navigation: network-first, offline fallback.
   Teacher media: served from the 'pd-media-*' cache ONLY when the learner explicitly downloaded it;
   large audio/video is never cached silently. The one exception is the instrument itself: the recorded notes
   (media/strings/, 54 files, about 1.4 MB), the recorded piano keys (media/piano/, 88 files, 1.9 MB — each only once
   it has been played) and the tuner's three plucks are kept in 'pd-sound-*' the first time they are played, so the
   panduri sounds like a panduri — and the piano like a piano — offline too. Old shell caches are deleted on activate;
   learner data (localStorage / IndexedDB) is never touched. */
const VERSION = '073e8c26ff';
const SHELL_CACHE = 'pd-shell-' + VERSION;
const SHELL = ["media/doli/acharuli-107.wav?v=8c2e9af4a4", "./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "js/three3d.js", "tuner/fonts/JetBrainsMono.woff", "tuner/fonts/NotoSansGeorgian.woff", "tuner/fonts/NotoSerifGeorgian.woff", "tuner/index.html", "tuner/js/audio-input.js", "tuner/js/drift.js", "tuner/js/guidance.js", "tuner/js/i18n.js", "tuner/js/main.js", "tuner/js/music.js", "tuner/js/pitch-detector.js", "tuner/js/reference.js", "tuner/js/settings.js", "tuner/js/tools/chordrec.js", "tuner/js/tools/chords.js", "tuner/js/tools/ear.js", "tuner/js/tools/ensemble.js", "tuner/js/tools/intonation.js", "tuner/js/tools/metronome.js", "tuner/js/tools/newstring.js", "tuner/js/tools/playalong.js", "tuner/js/tools/recorder.js", "tuner/js/tools/share.js", "tuner/js/tools/songs.js", "tuner/js/tools/strumtune.js", "tuner/js/tools/ui.js", "tuner/js/tracker.js", "tuner/js/tuning.js", "tuner/js/view/diagnostics.js", "tuner/js/view/headstock.js", "tuner/js/view/headstock3d.js", "tuner/js/view/meter.js", "tuner/js/view/strobe.js", "tuner/js/view/trace.js", "tuner/styles.css", "tuner/sw.js", "tuner/vendor/qrcode.js", "tuner/vendor/three-lite.js", "stickers/bolt-still.webp", "stickers/bolt.webp", "stickers/cassette-still.webp", "stickers/cassette.webp", "stickers/check-still.webp", "stickers/check.webp", "stickers/cloud-still.webp", "stickers/cloud.webp", "stickers/equalizer-still.webp", "stickers/equalizer.webp", "stickers/flower-still.webp", "stickers/flower.webp", "stickers/gift-still.webp", "stickers/gift.webp", "stickers/headphones-still.webp", "stickers/headphones.webp", "stickers/heart-still.webp", "stickers/heart.webp", "stickers/instrument-cello-still.webp", "stickers/instrument-changi-still.webp", "stickers/instrument-chiboni-still.webp", "stickers/instrument-chonguri-still.webp", "stickers/instrument-chuniri-still.webp", "stickers/instrument-daira-still.webp", "stickers/instrument-diplipito-still.webp", "stickers/instrument-doli-still.webp", "stickers/instrument-drumkit-still.webp", "stickers/instrument-duduki-still.webp", "stickers/instrument-garmoni-still.webp", "stickers/instrument-guitar-still.webp", "stickers/instrument-larchemi-still.webp", "stickers/instrument-mandolin-still.webp", "stickers/instrument-panduri-still.webp", "stickers/instrument-piano-still.webp", "stickers/instrument-salamuri-still.webp", "stickers/instrument-saxophone-still.webp", "stickers/instrument-trumpet-still.webp", "stickers/instrument-violin-still.webp", "stickers/metronome-still.webp", "stickers/metronome.webp", "stickers/mic-still.webp", "stickers/mic.webp", "stickers/moon-still.webp", "stickers/moon.webp", "stickers/panduri-still.webp", "stickers/panduri.webp", "stickers/piano-still.webp", "stickers/piano.webp", "stickers/star-still.webp", "stickers/star.webp", "stickers/vinyl-still.webp", "stickers/vinyl.webp", "chat-fonts/FiraGO-Regular.otf", "chat-fonts/OFL.txt", "chat-fonts/bricolagegrotesque-OFL.txt", "chat-fonts/bricolagegrotesque.woff2", "chat-fonts/dmsans-OFL.txt", "chat-fonts/dmsans.woff2", "chat-fonts/ibmplexmono-OFL.txt", "chat-fonts/ibmplexmono.woff2", "chat-fonts/notosansgeorgian-OFL.txt", "chat-fonts/notosansgeorgian.woff2", "chat-fonts/notoserifgeorgian-OFL.txt", "chat-fonts/notoserifgeorgian.woff2", "lessons/songs.json", "js/core.js?v=b5edff8aea", "js/instrument.js?v=b5edff8aea", "js/theory.js?v=b5edff8aea", "js/geom.js?v=b5edff8aea", "js/songdata.js?v=b5edff8aea", "js/sounddata.js?v=b5edff8aea", "js/pianodata.js?v=b5edff8aea", "js/curriculum.js?v=b5edff8aea", "js/lessons.js?v=b5edff8aea", "js/audio.js?v=b5edff8aea", "js/samples.js?v=b5edff8aea", "js/media.js?v=b5edff8aea", "js/music-community.js?v=b5edff8aea", "js/detector.js?v=b5edff8aea", "js/engine.js?v=b5edff8aea", "js/coach.js?v=b5edff8aea", "js/ui.js?v=b5edff8aea", "js/motion.js?v=b5edff8aea", "js/fx.js?v=b5edff8aea", "js/cloud.js?v=b5edff8aea", "js/devices.js?v=b5edff8aea", "js/auth.js?v=b5edff8aea", "js/billing.js?v=b5edff8aea", "js/premium.js?v=b5edff8aea", "js/paywallet.js?v=b5edff8aea", "js/checkout.js?v=b5edff8aea", "js/tv.js?v=b5edff8aea", "js/rhythms.js?v=b5edff8aea", "js/doli.js?v=b5edff8aea", "js/neck.js?v=b5edff8aea", "js/lanes.js?v=b5edff8aea", "js/trainers.js?v=b5edff8aea", "js/practice.js?v=b5edff8aea", "js/camera.js?v=b5edff8aea", "js/community.js?v=b5edff8aea", "js/guard.js?v=b5edff8aea", "js/social.js?v=b5edff8aea", "js/cmprofile.js?v=b5edff8aea", "js/market.js?v=b5edff8aea", "js/mixrack.js?v=b5edff8aea", "js/vedit.js?v=b5edff8aea", "js/stickers.js?v=b5edff8aea", "js/chatkit.js?v=b5edff8aea", "js/chatui.js?v=b5edff8aea", "js/voicewave.js?v=b5edff8aea", "js/messenger.js?v=b5edff8aea", "js/tools.js?v=b5edff8aea", "js/notesart.js?v=b5edff8aea", "js/simple.js?v=b5edff8aea", "js/notes.js?v=b5edff8aea", "js/fig.js?v=b5edff8aea", "js/tips.js?v=b5edff8aea", "js/solfege.js?v=b5edff8aea", "js/exam.js?v=b5edff8aea", "js/notify.js?v=b5edff8aea", "js/shapes.js?v=b5edff8aea", "js/circle.js?v=b5edff8aea", "js/genres.js?v=b5edff8aea", "js/mtheory.js?v=b5edff8aea", "js/advdata.js?v=b5edff8aea", "js/advjazz.js?v=b5edff8aea", "js/advtheory.js?v=b5edff8aea", "js/pstcore.js?v=b5edff8aea", "js/pstudio.js?v=b5edff8aea", "js/book.js?v=b5edff8aea", "js/install.js?v=b5edff8aea", "js/simatheory.js?v=b5edff8aea", "js/sima.js?v=b5edff8aea", "js/simaplus.js?v=b5edff8aea", "js/aiworker.js?v=b5edff8aea", "js/aispl.js?v=b5edff8aea", "js/aideck.js?v=b5edff8aea", "js/aiscore.js?v=b5edff8aea", "js/aipiano.js?v=b5edff8aea", "js/airoll.js?v=b5edff8aea", "js/aitab3d.js?v=b5edff8aea", "js/aimus.js?v=b5edff8aea", "js/ailesson.js?v=b5edff8aea", "js/aistage.js?v=b5edff8aea", "js/songbook.js?v=b5edff8aea", "js/musiclib.js?v=b5edff8aea", "js/lessoned.js?v=b5edff8aea", "js/crdsp.js?v=b5edff8aea", "js/creator.js?v=b5edff8aea", "js/cprocore.js?v=b5edff8aea", "js/cproaudio.js?v=b5edff8aea", "js/cprovi.js?v=b5edff8aea", "js/cproneck.js?v=b5edff8aea", "js/cpromidi.js?v=b5edff8aea", "js/cproui.js?v=b5edff8aea", "js/cproproj.js?v=b5edff8aea", "js/cproarr.js?v=b5edff8aea", "js/cproed.js?v=b5edff8aea", "js/cprowsmus.js?v=b5edff8aea", "js/cprows.js?v=b5edff8aea", "js/cprolesson.js?v=b5edff8aea", "js/cprocmds.js?v=b5edff8aea", "js/ai.js?v=b5edff8aea", "js/s3core.js?v=b5edff8aea", "js/studio-sync.js?v=b5edff8aea", "js/studio3.js?v=b5edff8aea", "js/samisimi.js?v=b5edff8aea", "js/studio.js?v=b5edff8aea", "js/authortools.js?v=b5edff8aea", "js/onboard.js?v=b5edff8aea", "js/intro.js?v=b5edff8aea", "js/pwa.js?v=b5edff8aea", "js/practice-streak.js?v=b5edff8aea", "js/gamecore.js?v=b5edff8aea", "js/gameaudio.js?v=b5edff8aea", "js/gameplay.js?v=b5edff8aea", "js/games.js?v=b5edff8aea", "js/app.js?v=b5edff8aea", "js/boot.js?v=b5edff8aea", "js/assets.js?v=b5edff8aea", "js/config.js?v=b5edff8aea", "app.css?v=b5edff8aea"];
const SOUND_CACHE = 'pd-sound-c877aa3d87';   // the build names it after the sound files, so new recordings replace the old ones
// a new version's shell comes from the server, never from the browser's HTTP cache (GitHub Pages lets it keep a file for
// 10 minutes): otherwise an update right after a deploy could pack yesterday's index.html or tuner beside today's scripts
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith('pd-shell-') && k !== SHELL_CACHE) || (k.startsWith('pd-sound-') && k !== SOUND_CACHE)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'skipWaiting') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    const scope = new URL(self.registration.scope);
    const key = url.pathname === scope.pathname ? new URL('index.html', scope).href : url.origin + url.pathname.replace(/\/$/, '/index.html');
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(SHELL_CACHE).then(c => c.put(key, copy)); } return r; }).catch(() => caches.match(key, { ignoreSearch: true }).then(hit => hit || Response.error())));
    return;
  }
  if (url.origin === location.origin && /\/js\/config\.js$/.test(url.pathname)) {   // settings: always the newest copy, cached for offline
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(SHELL_CACHE).then(c => c.put(req, copy)); return r; }).catch(() => caches.match(req)));
    return;
  }
  if (url.origin === location.origin && /\/media\/doli\/acharuli-107\.wav$/.test(url.pathname)) {
    e.respondWith(caches.open(SHELL_CACHE).then(c => c.match(req)).then(hit => hit || fetch(req)));
    return;
  }
  if (url.origin === location.origin && /\/(media\/strings|media\/piano|tuner\/audio)\/[^/]+\.mp3$/.test(url.pathname)) {
    e.respondWith(caches.open(SOUND_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  if (/\.(mp4|webm|mov|m4v|wav|mp3|m4a|flac|ogg)$/i.test(url.pathname) || req.destination === 'video' || req.destination === 'audio') {
    e.respondWith(caches.open('pd-media-v1').then(c => c.match(req)).then(hit => hit || fetch(req)));
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('pd-fonts').then(c => c.match(req).then(hit => { const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit); return hit || net; })));
    return;
  }
  if (url.origin === location.origin && /\/js\/lang\/[^/]+\.js$/.test(url.pathname)) {   // a language pack: the newest when online, the last one used when offline
    e.respondWith(caches.open('pd-lang').then(c => fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => c.match(req).then(hit => hit || Response.error()))));
    return;
  }
  if (url.origin === location.origin) e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});

/* ---- notifications ---------------------------------------------------
   push: one of Sima's notifications from the server (a friend wrote,
   reacted or posted; a request; a record; the daily reminder; a new
   version). Shown even when the app is closed; an open app is told at
   once so its inbox catches up. click: open the app where the
   notification points (and mark it read). periodicsync: show what the
   local plan says is due, when the browser allows the check. ---------- */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { title: e.data ? e.data.text() : '' }; }
  const title = d.title || 'სიმა · ფანდური';
  e.waitUntil((async () => {
    await self.registration.showNotification(title, {
      body: d.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
      tag: d.tag || d.kind || 'pd', renotify: !!d.tag, timestamp: Date.now(),
      data: { go: d.go || null, kind: d.kind || null, id: d.id || null }
    });
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    all.forEach(c => c.postMessage({ type: 'push', id: d.id || null }));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {}, go = d.go || null, id = d.id || null;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) { await c.focus(); c.postMessage({ type: 'notification', go, id }); return; } }
    await self.clients.openWindow(go ? 'index.html?go=' + encodeURIComponent(go) + (id ? '&nid=' + encodeURIComponent(id) : '') : 'index.html');
  })());
});
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'pd-check') return;
  e.waitUntil((async () => {
    try {
      const c = await caches.open('pd-notify'), r = await c.match('/__plan'); if (!r) return;
      const plan = await r.json(), now = Date.now(), hh = new Date().getHours();
      if (plan.quiet && (hh >= 23 || hh < 8)) return;
      const due = (plan.list || []).filter(x => x.at <= now && x.at > now - 36e5 * 18);
      const shown = [];
      for (const x of due) { await self.registration.showNotification(x.title, { body: x.body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: x.kind + ':' + x.id, data: { go: x.go, kind: x.kind } }); shown.push(x.id); }
      if (shown.length) { plan.list = (plan.list || []).filter(x => !shown.includes(x.id)); await c.put('/__plan', new Response(JSON.stringify(plan), { headers: { 'content-type': 'application/json' } })); }
    } catch (_) {}
  })());
});
