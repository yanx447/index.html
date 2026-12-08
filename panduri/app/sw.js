/* Panduri Learning — service worker.
   Shell: cache-first with versioned caches. Navigation: network-first, offline fallback.
   Teacher media: served from the 'pd-media-*' cache ONLY when the learner explicitly downloaded it;
   large audio/video is never cached silently. The one exception is the instrument itself: the recorded notes
   (media/strings/, 54 files, about 1.4 MB), the recorded piano keys (media/piano/, 88 files, 1.9 MB — each only once
   it has been played) and the tuner's three plucks are kept in 'pd-sound-*' the first time they are played, so the
   panduri sounds like a panduri — and the piano like a piano — offline too. Old shell caches are deleted on activate;
   learner data (localStorage / IndexedDB) is never touched. */
const VERSION = '69df4d451e';
const SHELL_CACHE = 'pd-shell-' + VERSION;
const SHELL = ["media/doli/acharuli-107.wav?v=8c2e9af4a4", "media/doli/acharuli-2-107.wav?v=9e2c58c1fc", "./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "js/three3d.js", "tuner/fonts/JetBrainsMono.woff", "tuner/fonts/NotoSansGeorgian.woff", "tuner/fonts/NotoSerifGeorgian.woff", "tuner/index.html", "tuner/js/audio-input.js", "tuner/js/drift.js", "tuner/js/guidance.js", "tuner/js/i18n.js", "tuner/js/main.js", "tuner/js/music.js", "tuner/js/pitch-detector.js", "tuner/js/reference.js", "tuner/js/settings.js", "tuner/js/tools/chordrec.js", "tuner/js/tools/chords.js", "tuner/js/tools/ear.js", "tuner/js/tools/ensemble.js", "tuner/js/tools/intonation.js", "tuner/js/tools/metronome.js", "tuner/js/tools/newstring.js", "tuner/js/tools/playalong.js", "tuner/js/tools/recorder.js", "tuner/js/tools/share.js", "tuner/js/tools/songs.js", "tuner/js/tools/strumtune.js", "tuner/js/tools/ui.js", "tuner/js/tracker.js", "tuner/js/tuning.js", "tuner/js/view/diagnostics.js", "tuner/js/view/headstock.js", "tuner/js/view/headstock3d.js", "tuner/js/view/meter.js", "tuner/js/view/strobe.js", "tuner/js/view/trace.js", "tuner/styles.css", "tuner/sw.js", "tuner/vendor/qrcode.js", "tuner/vendor/three-lite.js", "stickers/bolt-still.webp", "stickers/bolt.webp", "stickers/cassette-still.webp", "stickers/cassette.webp", "stickers/check-still.webp", "stickers/check.webp", "stickers/cloud-still.webp", "stickers/cloud.webp", "stickers/equalizer-still.webp", "stickers/equalizer.webp", "stickers/flower-still.webp", "stickers/flower.webp", "stickers/gift-still.webp", "stickers/gift.webp", "stickers/headphones-still.webp", "stickers/headphones.webp", "stickers/heart-still.webp", "stickers/heart.webp", "stickers/instrument-cello-still.webp", "stickers/instrument-changi-still.webp", "stickers/instrument-chiboni-still.webp", "stickers/instrument-chonguri-still.webp", "stickers/instrument-chuniri-still.webp", "stickers/instrument-daira-still.webp", "stickers/instrument-diplipito-still.webp", "stickers/instrument-doli-still.webp", "stickers/instrument-drumkit-still.webp", "stickers/instrument-duduki-still.webp", "stickers/instrument-garmoni-still.webp", "stickers/instrument-guitar-still.webp", "stickers/instrument-larchemi-still.webp", "stickers/instrument-mandolin-still.webp", "stickers/instrument-panduri-still.webp", "stickers/instrument-piano-still.webp", "stickers/instrument-salamuri-still.webp", "stickers/instrument-saxophone-still.webp", "stickers/instrument-trumpet-still.webp", "stickers/instrument-violin-still.webp", "stickers/metronome-still.webp", "stickers/metronome.webp", "stickers/mic-still.webp", "stickers/mic.webp", "stickers/moon-still.webp", "stickers/moon.webp", "stickers/panduri-still.webp", "stickers/panduri.webp", "stickers/piano-still.webp", "stickers/piano.webp", "stickers/star-still.webp", "stickers/star.webp", "stickers/vinyl-still.webp", "stickers/vinyl.webp", "chat-fonts/FiraGO-Regular.otf", "chat-fonts/OFL.txt", "chat-fonts/bricolagegrotesque-OFL.txt", "chat-fonts/bricolagegrotesque.woff2", "chat-fonts/dmsans-OFL.txt", "chat-fonts/dmsans.woff2", "chat-fonts/ibmplexmono-OFL.txt", "chat-fonts/ibmplexmono.woff2", "chat-fonts/notosansgeorgian-OFL.txt", "chat-fonts/notosansgeorgian.woff2", "chat-fonts/notoserifgeorgian-OFL.txt", "chat-fonts/notoserifgeorgian.woff2", "lessons/songs.json", "js/core.js?v=d51a2bf99d", "js/instrument.js?v=d51a2bf99d", "js/theory.js?v=d51a2bf99d", "js/geom.js?v=d51a2bf99d", "js/songdata.js?v=d51a2bf99d", "js/sounddata.js?v=d51a2bf99d", "js/pianodata.js?v=d51a2bf99d", "js/curriculum.js?v=d51a2bf99d", "js/lessons.js?v=d51a2bf99d", "js/audio.js?v=d51a2bf99d", "js/samples.js?v=d51a2bf99d", "js/media.js?v=d51a2bf99d", "js/music-community.js?v=d51a2bf99d", "js/detector.js?v=d51a2bf99d", "js/engine.js?v=d51a2bf99d", "js/coach.js?v=d51a2bf99d", "js/ui.js?v=d51a2bf99d", "js/motion.js?v=d51a2bf99d", "js/fx.js?v=d51a2bf99d", "js/cloud.js?v=d51a2bf99d", "js/devices.js?v=d51a2bf99d", "js/auth.js?v=d51a2bf99d", "js/billing.js?v=d51a2bf99d", "js/premium.js?v=d51a2bf99d", "js/paywallet.js?v=d51a2bf99d", "js/checkout.js?v=d51a2bf99d", "js/tv.js?v=d51a2bf99d", "js/rhythms.js?v=d51a2bf99d", "js/doli.js?v=d51a2bf99d", "js/neck.js?v=d51a2bf99d", "js/lanes.js?v=d51a2bf99d", "js/trainers.js?v=d51a2bf99d", "js/practice.js?v=d51a2bf99d", "js/camera.js?v=d51a2bf99d", "js/community.js?v=d51a2bf99d", "js/guard.js?v=d51a2bf99d", "js/social.js?v=d51a2bf99d", "js/cmprofile.js?v=d51a2bf99d", "js/market.js?v=d51a2bf99d", "js/mixrack.js?v=d51a2bf99d", "js/vedit.js?v=d51a2bf99d", "js/stickers.js?v=d51a2bf99d", "js/chatkit.js?v=d51a2bf99d", "js/chatui.js?v=d51a2bf99d", "js/voicewave.js?v=d51a2bf99d", "js/messenger.js?v=d51a2bf99d", "js/calls.js?v=d51a2bf99d", "js/tools.js?v=d51a2bf99d", "js/notesart.js?v=d51a2bf99d", "js/simple.js?v=d51a2bf99d", "js/notes.js?v=d51a2bf99d", "js/fig.js?v=d51a2bf99d", "js/tips.js?v=d51a2bf99d", "js/solfege.js?v=d51a2bf99d", "js/exam.js?v=d51a2bf99d", "js/notify.js?v=d51a2bf99d", "js/shapes.js?v=d51a2bf99d", "js/circle.js?v=d51a2bf99d", "js/genres.js?v=d51a2bf99d", "js/mtheory.js?v=d51a2bf99d", "js/advdata.js?v=d51a2bf99d", "js/advjazz.js?v=d51a2bf99d", "js/advtheory.js?v=d51a2bf99d", "js/pstcore.js?v=d51a2bf99d", "js/pstudio.js?v=d51a2bf99d", "js/book.js?v=d51a2bf99d", "js/install.js?v=d51a2bf99d", "js/simatheory.js?v=d51a2bf99d", "js/sima.js?v=d51a2bf99d", "js/simaplus.js?v=d51a2bf99d", "js/aiworker.js?v=d51a2bf99d", "js/aispl.js?v=d51a2bf99d", "js/aideck.js?v=d51a2bf99d", "js/aiscore.js?v=d51a2bf99d", "js/aipiano.js?v=d51a2bf99d", "js/airoll.js?v=d51a2bf99d", "js/aitab3d.js?v=d51a2bf99d", "js/aimus.js?v=d51a2bf99d", "js/ailesson.js?v=d51a2bf99d", "js/aistage.js?v=d51a2bf99d", "js/songbook.js?v=d51a2bf99d", "js/musiclib.js?v=d51a2bf99d", "js/lessoned.js?v=d51a2bf99d", "js/crdsp.js?v=d51a2bf99d", "js/creator.js?v=d51a2bf99d", "js/cprocore.js?v=d51a2bf99d", "js/cproaudio.js?v=d51a2bf99d", "js/cprovi.js?v=d51a2bf99d", "js/cproneck.js?v=d51a2bf99d", "js/cpromidi.js?v=d51a2bf99d", "js/cproui.js?v=d51a2bf99d", "js/cproproj.js?v=d51a2bf99d", "js/cproarr.js?v=d51a2bf99d", "js/cproed.js?v=d51a2bf99d", "js/cprowsmus.js?v=d51a2bf99d", "js/cprows.js?v=d51a2bf99d", "js/cprolesson.js?v=d51a2bf99d", "js/cprocmds.js?v=d51a2bf99d", "js/ai.js?v=d51a2bf99d", "js/s3core.js?v=d51a2bf99d", "js/studio-sync.js?v=d51a2bf99d", "js/studio3.js?v=d51a2bf99d", "js/samisimi.js?v=d51a2bf99d", "js/studio.js?v=d51a2bf99d", "js/authortools.js?v=d51a2bf99d", "js/onboard.js?v=d51a2bf99d", "js/intro.js?v=d51a2bf99d", "js/pwa.js?v=d51a2bf99d", "js/practice-streak.js?v=d51a2bf99d", "js/gamecore.js?v=d51a2bf99d", "js/gameaudio.js?v=d51a2bf99d", "js/gameplay.js?v=d51a2bf99d", "js/games.js?v=d51a2bf99d", "js/records.js?v=d51a2bf99d", "js/app.js?v=d51a2bf99d", "js/boot.js?v=d51a2bf99d", "js/assets.js?v=d51a2bf99d", "js/config.js?v=d51a2bf99d", "app.css?v=d51a2bf99d"];
const SOUND_CACHE = 'pd-sound-787a14c10c';   // the build names it after the sound files, so new recordings replace the old ones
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
  if (url.origin === location.origin && /\/media\/doli\/[^/]+\.wav$/.test(url.pathname)) {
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
  e.waitUntil((async () => {
    // a ring is over (answered elsewhere, declined, cancelled): its notification goes
    if (d.type === 'call_end') {
      for (const n of await self.registration.getNotifications({ tag: d.tag || ('call:' + d.call) })) n.close();
      const open = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      open.forEach(c => c.postMessage({ type: 'push', id: null }));
      return;
    }
    const title = d.title || 'სიმა · ფანდური', ring = d.kind === 'call';
    // a ring that arrives late (the phone was offline) is not shown as a ring
    if (ring && d.at && Date.now() / 1000 - d.at > 45) return;
    const ka = (d.lang || 'ka') === 'ka';
    await self.registration.showNotification(title, {
      body: d.body || '', icon: d.icon || 'icons/icon-192.png', badge: 'icons/icon-192.png', image: d.image || undefined,
      tag: d.tag || d.kind || 'pd', renotify: !!d.tag, timestamp: Date.now(),
      requireInteraction: ring, vibrate: ring ? [400, 200, 400, 200, 400] : undefined,
      actions: ring && d.tk ? [{ action: 'accept', title: ka ? 'მიღება' : 'Accept' }, { action: 'decline', title: ka ? 'უარყოფა' : 'Decline' }] : undefined,
      data: { go: d.go || null, kind: d.kind || null, id: d.id || null, call: d.call || null, tk: d.tk || null, api: d.api || null, key: d.key || null }
    });
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    all.forEach(c => c.postMessage({ type: 'push', id: d.id || null }));
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {}, go = d.go || null, id = d.id || null;
  // Decline on the notification itself: the server ends the ring with this call's own token, the app stays closed
  if (e.action === 'decline' && d.call && d.tk && d.api) {
    e.waitUntil(fetch(d.api + '/rest/v1/rpc/call_decline', { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: d.key || '', Authorization: 'Bearer ' + (d.key || '') },
      body: JSON.stringify({ call_ref: d.call, secret: d.tk }) }).catch(() => {}));
    return;
  }
  const answer = d.kind === 'call' && d.call && e.action !== 'decline' ? '&call=' + encodeURIComponent(d.call) : '';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) { await c.focus(); c.postMessage({ type: 'notification', go, id, call: answer ? d.call : null }); return; } }
    await self.clients.openWindow(go ? 'index.html?go=' + encodeURIComponent(go) + (id ? '&nid=' + encodeURIComponent(id) : '') + answer : 'index.html');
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
