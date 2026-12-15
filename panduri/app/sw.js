/* Panduri Learning — service worker.
   Shell: cache-first with versioned caches. Navigation: network-first, offline fallback.
   Teacher media: served from the 'pd-media-*' cache ONLY when the learner explicitly downloaded it;
   large audio/video is never cached silently. The one exception is the instrument itself: the recorded notes
   (media/strings/, 54 files, about 1.4 MB), the recorded piano keys (media/piano/, 88 files, 1.9 MB — each only once
   it has been played) and the tuner's three plucks are kept in 'pd-sound-*' the first time they are played, so the
   panduri sounds like a panduri — and the piano like a piano — offline too. Old shell caches are deleted on activate;
   learner data (localStorage / IndexedDB) is never touched. */
const VERSION = 'bf50716718';
const SHELL_CACHE = 'pd-shell-' + VERSION;
const SHELL = ["media/doli/acharuli-107.wav?v=8c2e9af4a4", "media/doli/acharuli-2-107.wav?v=9e2c58c1fc", "./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "js/qrscan.js", "js/three3d.js", "tuner/fonts/JetBrainsMono.woff", "tuner/fonts/NotoSansGeorgian.woff", "tuner/fonts/NotoSerifGeorgian.woff", "tuner/index.html", "tuner/js/audio-input.js", "tuner/js/drift.js", "tuner/js/guidance.js", "tuner/js/i18n.js", "tuner/js/main.js", "tuner/js/music.js", "tuner/js/pitch-detector.js", "tuner/js/reference.js", "tuner/js/settings.js", "tuner/js/tools/chordrec.js", "tuner/js/tools/chords.js", "tuner/js/tools/ear.js", "tuner/js/tools/ensemble.js", "tuner/js/tools/intonation.js", "tuner/js/tools/metronome.js", "tuner/js/tools/newstring.js", "tuner/js/tools/playalong.js", "tuner/js/tools/recorder.js", "tuner/js/tools/share.js", "tuner/js/tools/songs.js", "tuner/js/tools/strumtune.js", "tuner/js/tools/ui.js", "tuner/js/tracker.js", "tuner/js/tuning.js", "tuner/js/view/diagnostics.js", "tuner/js/view/headstock.js", "tuner/js/view/headstock3d.js", "tuner/js/view/meter.js", "tuner/js/view/strobe.js", "tuner/js/view/trace.js", "tuner/styles.css", "tuner/sw.js", "tuner/vendor/qrcode.js", "tuner/vendor/three-lite.js", "stickers/bolt-still.webp", "stickers/bolt.webp", "stickers/cassette-still.webp", "stickers/cassette.webp", "stickers/check-still.webp", "stickers/check.webp", "stickers/cloud-still.webp", "stickers/cloud.webp", "stickers/equalizer-still.webp", "stickers/equalizer.webp", "stickers/flower-still.webp", "stickers/flower.webp", "stickers/gift-still.webp", "stickers/gift.webp", "stickers/headphones-still.webp", "stickers/headphones.webp", "stickers/heart-still.webp", "stickers/heart.webp", "stickers/instrument-cello-still.webp", "stickers/instrument-changi-still.webp", "stickers/instrument-chiboni-still.webp", "stickers/instrument-chonguri-still.webp", "stickers/instrument-chuniri-still.webp", "stickers/instrument-daira-still.webp", "stickers/instrument-diplipito-still.webp", "stickers/instrument-doli-still.webp", "stickers/instrument-drumkit-still.webp", "stickers/instrument-duduki-still.webp", "stickers/instrument-garmoni-still.webp", "stickers/instrument-guitar-still.webp", "stickers/instrument-larchemi-still.webp", "stickers/instrument-mandolin-still.webp", "stickers/instrument-panduri-still.webp", "stickers/instrument-piano-still.webp", "stickers/instrument-salamuri-still.webp", "stickers/instrument-saxophone-still.webp", "stickers/instrument-trumpet-still.webp", "stickers/instrument-violin-still.webp", "stickers/metronome-still.webp", "stickers/metronome.webp", "stickers/mic-still.webp", "stickers/mic.webp", "stickers/moon-still.webp", "stickers/moon.webp", "stickers/panduri-still.webp", "stickers/panduri.webp", "stickers/piano-still.webp", "stickers/piano.webp", "stickers/star-still.webp", "stickers/star.webp", "stickers/vinyl-still.webp", "stickers/vinyl.webp", "chat-fonts/FiraGO-Regular.otf", "chat-fonts/OFL.txt", "chat-fonts/bricolagegrotesque-OFL.txt", "chat-fonts/bricolagegrotesque.woff2", "chat-fonts/dmsans-OFL.txt", "chat-fonts/dmsans.woff2", "chat-fonts/ibmplexmono-OFL.txt", "chat-fonts/ibmplexmono.woff2", "chat-fonts/notosansgeorgian-OFL.txt", "chat-fonts/notosansgeorgian.woff2", "chat-fonts/notoserifgeorgian-OFL.txt", "chat-fonts/notoserifgeorgian.woff2", "lessons/songs.json", "js/core.js?v=425aa91b4e", "js/instrument.js?v=425aa91b4e", "js/theory.js?v=425aa91b4e", "js/geom.js?v=425aa91b4e", "js/songdata.js?v=425aa91b4e", "js/sounddata.js?v=425aa91b4e", "js/pianodata.js?v=425aa91b4e", "js/curriculum.js?v=425aa91b4e", "js/lessons.js?v=425aa91b4e", "js/audio.js?v=425aa91b4e", "js/samples.js?v=425aa91b4e", "js/media.js?v=425aa91b4e", "js/music-community.js?v=425aa91b4e", "js/detector.js?v=425aa91b4e", "js/engine.js?v=425aa91b4e", "js/coach.js?v=425aa91b4e", "js/ui.js?v=425aa91b4e", "js/motion.js?v=425aa91b4e", "js/fx.js?v=425aa91b4e", "js/cloud.js?v=425aa91b4e", "js/devices.js?v=425aa91b4e", "js/auth.js?v=425aa91b4e", "js/security.js?v=425aa91b4e", "js/qrcodegen.js?v=425aa91b4e", "js/qrlogin.js?v=425aa91b4e", "js/billing.js?v=425aa91b4e", "js/premium.js?v=425aa91b4e", "js/paywallet.js?v=425aa91b4e", "js/checkout.js?v=425aa91b4e", "js/tv.js?v=425aa91b4e", "js/rhythms.js?v=425aa91b4e", "js/doli.js?v=425aa91b4e", "js/neck.js?v=425aa91b4e", "js/lanes.js?v=425aa91b4e", "js/trainers.js?v=425aa91b4e", "js/practice-takes.js?v=425aa91b4e", "js/practice.js?v=425aa91b4e", "js/camera.js?v=425aa91b4e", "js/community.js?v=425aa91b4e", "js/guard.js?v=425aa91b4e", "js/social.js?v=425aa91b4e", "js/cmprofile.js?v=425aa91b4e", "js/market.js?v=425aa91b4e", "js/mixrack.js?v=425aa91b4e", "js/vedit.js?v=425aa91b4e", "js/stickers.js?v=425aa91b4e", "js/chatkit.js?v=425aa91b4e", "js/chatui.js?v=425aa91b4e", "js/voicewave.js?v=425aa91b4e", "js/messenger.js?v=425aa91b4e", "js/calls.js?v=425aa91b4e", "js/tools.js?v=425aa91b4e", "js/notesart.js?v=425aa91b4e", "js/simple.js?v=425aa91b4e", "js/notes.js?v=425aa91b4e", "js/fig.js?v=425aa91b4e", "js/tips.js?v=425aa91b4e", "js/solfege.js?v=425aa91b4e", "js/exam.js?v=425aa91b4e", "js/notify.js?v=425aa91b4e", "js/shapes.js?v=425aa91b4e", "js/circle.js?v=425aa91b4e", "js/genres.js?v=425aa91b4e", "js/mtheory.js?v=425aa91b4e", "js/advdata.js?v=425aa91b4e", "js/advjazz.js?v=425aa91b4e", "js/advtheory.js?v=425aa91b4e", "js/pstcore.js?v=425aa91b4e", "js/pstudio.js?v=425aa91b4e", "js/book.js?v=425aa91b4e", "js/install.js?v=425aa91b4e", "js/simatheory.js?v=425aa91b4e", "js/sima.js?v=425aa91b4e", "js/simaplus.js?v=425aa91b4e", "js/aiworker.js?v=425aa91b4e", "js/aispl.js?v=425aa91b4e", "js/aideck.js?v=425aa91b4e", "js/aiscore.js?v=425aa91b4e", "js/aipiano.js?v=425aa91b4e", "js/airoll.js?v=425aa91b4e", "js/aitab3d.js?v=425aa91b4e", "js/aimus.js?v=425aa91b4e", "js/ailesson.js?v=425aa91b4e", "js/aistage.js?v=425aa91b4e", "js/songbook.js?v=425aa91b4e", "js/musiclib.js?v=425aa91b4e", "js/lessoned.js?v=425aa91b4e", "js/crdsp.js?v=425aa91b4e", "js/cprocore.js?v=425aa91b4e", "js/cproaudio.js?v=425aa91b4e", "js/cprovi.js?v=425aa91b4e", "js/cproneck.js?v=425aa91b4e", "js/cpromidi.js?v=425aa91b4e", "js/cproui.js?v=425aa91b4e", "js/cproproj.js?v=425aa91b4e", "js/cproarr.js?v=425aa91b4e", "js/cproed.js?v=425aa91b4e", "js/cprowsmus.js?v=425aa91b4e", "js/cprows.js?v=425aa91b4e", "js/cprolesson.js?v=425aa91b4e", "js/cprocmds.js?v=425aa91b4e", "js/cprohub.js?v=425aa91b4e", "js/cproflex.js?v=425aa91b4e", "js/cproscore.js?v=425aa91b4e", "js/cproany.js?v=425aa91b4e", "js/ai.js?v=425aa91b4e", "js/s3core.js?v=425aa91b4e", "js/studio-sync.js?v=425aa91b4e", "js/studio3.js?v=425aa91b4e", "js/samisimi.js?v=425aa91b4e", "js/studio.js?v=425aa91b4e", "js/authortools.js?v=425aa91b4e", "js/onboard.js?v=425aa91b4e", "js/intro.js?v=425aa91b4e", "js/pwa.js?v=425aa91b4e", "js/practice-streak.js?v=425aa91b4e", "js/gamecore.js?v=425aa91b4e", "js/gameaudio.js?v=425aa91b4e", "js/gameplay.js?v=425aa91b4e", "js/games.js?v=425aa91b4e", "js/records.js?v=425aa91b4e", "js/appver.js?v=425aa91b4e", "js/app.js?v=425aa91b4e", "js/boot.js?v=425aa91b4e", "js/assets.js?v=425aa91b4e", "js/config.js?v=425aa91b4e", "app.css?v=425aa91b4e"];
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
