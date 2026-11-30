/* PANDURI screenshot driver — capture harness only.
   This file is copied into a throw-away copy of the simulator App.app (never into panduri/source or the
   release project). It prepares a clean, local demo state and opens one screen of the real app.
   shot-scene.js (written by capture.sh before each launch) sets window.__SHOT = { scene, lang }.
   Nothing here fakes recognition or completes a note: it only sets stored progress and navigates. */
(function () {
  var S = window.__SHOT;
  if (!S) return;
  var NS = 'pd2:', DAY = 864e5, now = Date.now();
  var set = function (k, v) { localStorage.setItem(NS + k, JSON.stringify(v)); };
  var ord = function (t) { var d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };

  // 1) before the app reads storage: a fresh, finished first-run state in the wanted language
  Object.keys(localStorage).filter(function (k) { return k.indexOf(NS) === 0; }).forEach(function (k) { localStorage.removeItem(k); });
  set('lang', S.lang); set('migratedV1', true);
  if (S.fresh) { window.addEventListener('load', function () { document.documentElement.dataset.shot = 'ready'; }); return; }   // a true first launch
  set('intro.done', true); set('onboarded', true); set('micExplained', true); set('account.mode', 'local'); set('auth.guest', true);
  set('goalMin', 15); set('selfLevel', 1); set('ob.noPanduri', false); set('goals', ['songs', 'rhythm']);
  // demo practice history: a 12-day streak, 11 minutes today (labelled as demo data in the README)
  var days = [], sessions = [];
  for (var i = 11; i >= 0; i--) {
    var t = now - i * DAY;
    days.push(ord(t));
    var n = i === 0 ? 2 : 1 + (i % 2);
    for (var j = 0; j < n; j++) sessions.push({ id: 'trainer:open', date: t - (j + 1) * 3.6e6 * (i === 0 ? 0.3 : 1), dur: i === 0 ? 330 : 420 + ((i * 97 + j * 53) % 600),
      firstTry: 0.72 + ((i + j) % 5) * 0.04, pitch: 0.8 + (i % 4) * 0.04, timing: 0.7 + (j % 3) * 0.06, bpm: 70 + (i % 3) * 5, tempo: null, mode: 'trainer', waited: true, probs: {} });
  }
  set('practice.days', days); set('sessions', sessions); set('xp', 640);

  // 2) after boot: progress on the first steps of the learning path, then the scene
  var wait = function (test, ms) { return new Promise(function (res, rej) { var t0 = Date.now(); (function poll() { try { if (test()) return res(); } catch (_) {} if (Date.now() - t0 > (ms || 15000)) return rej(new Error('timeout')); setTimeout(poll, 100); })(); }); };
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var click = function (sel, re, root) { var b = [].slice.call((root || document).querySelectorAll(sel)).filter(function (x) { return !re || re.test(x.textContent); })[0]; if (b) b.click(); return !!b; };
  var clickIn = function (frameSel, re) { var f = document.querySelector(frameSel); var d = f && f.contentDocument; return d ? click('button', re, d) : false; };
  var scrollPage = function (y) { var p = document.getElementById('page'); if (p) p.scrollTo({ top: y, behavior: 'instant' }); };

  function progress() {
    var LS = PD.lessons, done = 0;
    LS.PATHS.slice(0, 1).forEach(function (p) {
      p.steps.forEach(function (s) {
        if (done >= 7 || s.kind === 'needs' || s.kind === 'exam') return;
        if (s.kind === 'lesson' || s.kind === 'rhythm') { var id = s.kind === 'rhythm' ? 'rhythm-' + s.id : s.id, pr = LS.progress.lesson(id); pr.mastery = 0.94; pr.plays = 4; pr.last = now - DAY; pr.best = 0.94; LS.progress.saveLesson(id, pr); }
        else if (s.kind === 'tip') set('seen.tip.' + s.id, true);
        else if (s.kind === 'chapter') { var c = PD.store.get('theory.done', {}); c[s.id] = 1; PD.store.set('theory.done', c); }
        else set('seen.' + s.kind, true);
        done++;
      });
    });
  }

  var SCENES = {
    home: async function () { PD.app.go('home'); },
    learn: async function () { PD.app.go('learn'); await sleep(900); scrollPage(S.scroll || 0); },
    chords: async function () { PD.app.go('chords', 'Bm'); await sleep(1200); if (S.view3d) { click('button', /^\s*3D\s*$/); await sleep(4000); } },
    tuner: async function () { PD.app.go('tuner'); if (S.mic) { await sleep(2500); clickIn('.ss-integrated', /Microphone|მიკროფონი/); await sleep(1200); clickIn('.ss-integrated', /Turn on microphone|მიკროფონის ჩართვა/) || click('button', /Turn on microphone|მიკროფონის ჩართვა/); } },
    rhythm: async function () { PD.app.go('rhythms'); await sleep(900); scrollPage(S.scroll || 0); },
    trainer: async function () { PD.app.go('trainer', 'open'); if (S.mic) { await sleep(1500); click('button', /Turn on microphone|მიკროფონის ჩართვა/); } },
    circle: async function () { PD.app.go('circle'); await sleep(900); scrollPage(S.scroll || 0); },
    explore: async function () { PD.app.go('explore'); },
    practice: async function () { PD.app.go('lesson', 'bani-acharuli'); await sleep(900); PD.app.startStage(PD.lessons.get('bani-acharuli'), S.stage || 'demo'); },
    songs: async function () { PD.app.go('songs'); },
    mtheory: async function () { PD.app.go('mtheory'); await sleep(900); scrollPage(S.scroll || 0); },
    metronome: async function () { PD.app.go('metronome'); },
    progress: async function () { PD.app.go('progress'); },
    // the full release
    games: async function () { PD.app.go('games'); },
    community: async function () { PD.app.go('community'); },
    market: async function () { PD.app.go('market'); },
    studio: async function () { PD.app.go('studio3'); },
    paywall: async function () { PD.app.go('home'); await sleep(800); PD.premium.paywall(); },
    settings: async function () { PD.app.go('settings'); },
    signin: async function () { PD.auth.open('signin'); },
    profile: async function () { PD.app.go('profile'); }
  };

  window.addEventListener('load', function () {
    wait(function () { return window.PD && PD.app && document.getElementById('page'); }).then(async function () {
      await sleep(600);
      progress();
      await (SCENES[S.scene] || SCENES.home)();
      if (S.after) for (var k = 0; k < S.after.length; k++) { var a = S.after[k]; await sleep(a.wait || 500); if (a.click) click(a.sel || 'button', new RegExp(a.click)); if (a.scroll != null) scrollPage(a.scroll); }
      document.documentElement.dataset.shot = 'ready';
    }).catch(function () {});
  });
})();
