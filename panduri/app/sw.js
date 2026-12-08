/* Panduri Learning — service worker.
   Shell: cache-first with versioned caches. Navigation: network-first, offline fallback.
   Teacher media: served from the 'pd-media-*' cache ONLY when the learner explicitly downloaded it;
   large audio/video is never cached silently. The one exception is the instrument itself: the recorded notes
   (media/strings/, 54 files, about 1.4 MB), the recorded piano keys (media/piano/, 88 files, 1.9 MB — each only once
   it has been played) and the tuner's three plucks are kept in 'pd-sound-*' the first time they are played, so the
   panduri sounds like a panduri — and the piano like a piano — offline too. Old shell caches are deleted on activate;
   learner data (localStorage / IndexedDB) is never touched. */
const VERSION = 'a209e73056';
const SHELL_CACHE = 'pd-shell-' + VERSION;
const SHELL = ["media/doli/acharuli-107.wav?v=8c2e9af4a4", "media/doli/acharuli-2-107.wav?v=9e2c58c1fc", "./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "js/three3d.js", "tuner/fonts/JetBrainsMono.woff", "tuner/fonts/NotoSansGeorgian.woff", "tuner/fonts/NotoSerifGeorgian.woff", "tuner/index.html", "tuner/js/audio-input.js", "tuner/js/drift.js", "tuner/js/guidance.js", "tuner/js/i18n.js", "tuner/js/main.js", "tuner/js/music.js", "tuner/js/pitch-detector.js", "tuner/js/reference.js", "tuner/js/settings.js", "tuner/js/tools/chordrec.js", "tuner/js/tools/chords.js", "tuner/js/tools/ear.js", "tuner/js/tools/ensemble.js", "tuner/js/tools/intonation.js", "tuner/js/tools/metronome.js", "tuner/js/tools/newstring.js", "tuner/js/tools/playalong.js", "tuner/js/tools/recorder.js", "tuner/js/tools/share.js", "tuner/js/tools/songs.js", "tuner/js/tools/strumtune.js", "tuner/js/tools/ui.js", "tuner/js/tracker.js", "tuner/js/tuning.js", "tuner/js/view/diagnostics.js", "tuner/js/view/headstock.js", "tuner/js/view/headstock3d.js", "tuner/js/view/meter.js", "tuner/js/view/strobe.js", "tuner/js/view/trace.js", "tuner/styles.css", "tuner/sw.js", "tuner/vendor/qrcode.js", "tuner/vendor/three-lite.js", "stickers/bolt-still.webp", "stickers/bolt.webp", "stickers/cassette-still.webp", "stickers/cassette.webp", "stickers/check-still.webp", "stickers/check.webp", "stickers/cloud-still.webp", "stickers/cloud.webp", "stickers/equalizer-still.webp", "stickers/equalizer.webp", "stickers/flower-still.webp", "stickers/flower.webp", "stickers/gift-still.webp", "stickers/gift.webp", "stickers/headphones-still.webp", "stickers/headphones.webp", "stickers/heart-still.webp", "stickers/heart.webp", "stickers/instrument-cello-still.webp", "stickers/instrument-changi-still.webp", "stickers/instrument-chiboni-still.webp", "stickers/instrument-chonguri-still.webp", "stickers/instrument-chuniri-still.webp", "stickers/instrument-daira-still.webp", "stickers/instrument-diplipito-still.webp", "stickers/instrument-doli-still.webp", "stickers/instrument-drumkit-still.webp", "stickers/instrument-duduki-still.webp", "stickers/instrument-garmoni-still.webp", "stickers/instrument-guitar-still.webp", "stickers/instrument-larchemi-still.webp", "stickers/instrument-mandolin-still.webp", "stickers/instrument-panduri-still.webp", "stickers/instrument-piano-still.webp", "stickers/instrument-salamuri-still.webp", "stickers/instrument-saxophone-still.webp", "stickers/instrument-trumpet-still.webp", "stickers/instrument-violin-still.webp", "stickers/metronome-still.webp", "stickers/metronome.webp", "stickers/mic-still.webp", "stickers/mic.webp", "stickers/moon-still.webp", "stickers/moon.webp", "stickers/panduri-still.webp", "stickers/panduri.webp", "stickers/piano-still.webp", "stickers/piano.webp", "stickers/star-still.webp", "stickers/star.webp", "stickers/vinyl-still.webp", "stickers/vinyl.webp", "chat-fonts/FiraGO-Regular.otf", "chat-fonts/OFL.txt", "chat-fonts/bricolagegrotesque-OFL.txt", "chat-fonts/bricolagegrotesque.woff2", "chat-fonts/dmsans-OFL.txt", "chat-fonts/dmsans.woff2", "chat-fonts/ibmplexmono-OFL.txt", "chat-fonts/ibmplexmono.woff2", "chat-fonts/notosansgeorgian-OFL.txt", "chat-fonts/notosansgeorgian.woff2", "chat-fonts/notoserifgeorgian-OFL.txt", "chat-fonts/notoserifgeorgian.woff2", "lessons/songs.json", "js/core.js?v=a9b6d86b0c", "js/instrument.js?v=a9b6d86b0c", "js/theory.js?v=a9b6d86b0c", "js/geom.js?v=a9b6d86b0c", "js/songdata.js?v=a9b6d86b0c", "js/sounddata.js?v=a9b6d86b0c", "js/pianodata.js?v=a9b6d86b0c", "js/curriculum.js?v=a9b6d86b0c", "js/lessons.js?v=a9b6d86b0c", "js/audio.js?v=a9b6d86b0c", "js/samples.js?v=a9b6d86b0c", "js/media.js?v=a9b6d86b0c", "js/music-community.js?v=a9b6d86b0c", "js/detector.js?v=a9b6d86b0c", "js/engine.js?v=a9b6d86b0c", "js/coach.js?v=a9b6d86b0c", "js/ui.js?v=a9b6d86b0c", "js/motion.js?v=a9b6d86b0c", "js/fx.js?v=a9b6d86b0c", "js/cloud.js?v=a9b6d86b0c", "js/devices.js?v=a9b6d86b0c", "js/auth.js?v=a9b6d86b0c", "js/billing.js?v=a9b6d86b0c", "js/premium.js?v=a9b6d86b0c", "js/paywallet.js?v=a9b6d86b0c", "js/checkout.js?v=a9b6d86b0c", "js/tv.js?v=a9b6d86b0c", "js/rhythms.js?v=a9b6d86b0c", "js/doli.js?v=a9b6d86b0c", "js/neck.js?v=a9b6d86b0c", "js/lanes.js?v=a9b6d86b0c", "js/trainers.js?v=a9b6d86b0c", "js/practice.js?v=a9b6d86b0c", "js/camera.js?v=a9b6d86b0c", "js/community.js?v=a9b6d86b0c", "js/guard.js?v=a9b6d86b0c", "js/social.js?v=a9b6d86b0c", "js/cmprofile.js?v=a9b6d86b0c", "js/market.js?v=a9b6d86b0c", "js/mixrack.js?v=a9b6d86b0c", "js/vedit.js?v=a9b6d86b0c", "js/stickers.js?v=a9b6d86b0c", "js/chatkit.js?v=a9b6d86b0c", "js/chatui.js?v=a9b6d86b0c", "js/voicewave.js?v=a9b6d86b0c", "js/messenger.js?v=a9b6d86b0c", "js/calls.js?v=a9b6d86b0c", "js/tools.js?v=a9b6d86b0c", "js/notesart.js?v=a9b6d86b0c", "js/simple.js?v=a9b6d86b0c", "js/notes.js?v=a9b6d86b0c", "js/fig.js?v=a9b6d86b0c", "js/tips.js?v=a9b6d86b0c", "js/solfege.js?v=a9b6d86b0c", "js/exam.js?v=a9b6d86b0c", "js/notify.js?v=a9b6d86b0c", "js/shapes.js?v=a9b6d86b0c", "js/circle.js?v=a9b6d86b0c", "js/genres.js?v=a9b6d86b0c", "js/mtheory.js?v=a9b6d86b0c", "js/advdata.js?v=a9b6d86b0c", "js/advjazz.js?v=a9b6d86b0c", "js/advtheory.js?v=a9b6d86b0c", "js/pstcore.js?v=a9b6d86b0c", "js/pstudio.js?v=a9b6d86b0c", "js/book.js?v=a9b6d86b0c", "js/install.js?v=a9b6d86b0c", "js/simatheory.js?v=a9b6d86b0c", "js/sima.js?v=a9b6d86b0c", "js/simaplus.js?v=a9b6d86b0c", "js/aiworker.js?v=a9b6d86b0c", "js/aispl.js?v=a9b6d86b0c", "js/aideck.js?v=a9b6d86b0c", "js/aiscore.js?v=a9b6d86b0c", "js/aipiano.js?v=a9b6d86b0c", "js/airoll.js?v=a9b6d86b0c", "js/aitab3d.js?v=a9b6d86b0c", "js/aimus.js?v=a9b6d86b0c", "js/ailesson.js?v=a9b6d86b0c", "js/aistage.js?v=a9b6d86b0c", "js/songbook.js?v=a9b6d86b0c", "js/musiclib.js?v=a9b6d86b0c", "js/lessoned.js?v=a9b6d86b0c", "js/crdsp.js?v=a9b6d86b0c", "js/cprocore.js?v=a9b6d86b0c", "js/cproaudio.js?v=a9b6d86b0c", "js/cprovi.js?v=a9b6d86b0c", "js/cproneck.js?v=a9b6d86b0c", "js/cpromidi.js?v=a9b6d86b0c", "js/cproui.js?v=a9b6d86b0c", "js/cproproj.js?v=a9b6d86b0c", "js/cproarr.js?v=a9b6d86b0c", "js/cproed.js?v=a9b6d86b0c", "js/cprowsmus.js?v=a9b6d86b0c", "js/cprows.js?v=a9b6d86b0c", "js/cprolesson.js?v=a9b6d86b0c", "js/cprocmds.js?v=a9b6d86b0c", "js/cprohub.js?v=a9b6d86b0c", "js/cproflex.js?v=a9b6d86b0c", "js/cproscore.js?v=a9b6d86b0c", "js/ai.js?v=a9b6d86b0c", "js/s3core.js?v=a9b6d86b0c", "js/studio-sync.js?v=a9b6d86b0c", "js/studio3.js?v=a9b6d86b0c", "js/samisimi.js?v=a9b6d86b0c", "js/studio.js?v=a9b6d86b0c", "js/authortools.js?v=a9b6d86b0c", "js/onboard.js?v=a9b6d86b0c", "js/intro.js?v=a9b6d86b0c", "js/pwa.js?v=a9b6d86b0c", "js/practice-streak.js?v=a9b6d86b0c", "js/gamecore.js?v=a9b6d86b0c", "js/gameaudio.js?v=a9b6d86b0c", "js/gameplay.js?v=a9b6d86b0c", "js/games.js?v=a9b6d86b0c", "js/records.js?v=a9b6d86b0c", "js/app.js?v=a9b6d86b0c", "js/boot.js?v=a9b6d86b0c", "js/assets.js?v=a9b6d86b0c", "js/config.js?v=a9b6d86b0c", "app.css?v=a9b6d86b0c"];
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
