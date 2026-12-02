// Games: screenshots of every game as a learner sees it — the start page, the middle of a round and the results — played
// by the virtual fanduri (the teacher's recorded notes through the real detector), at a phone and a desktop size.
//   node qa/games-shots.cjs <out-dir>        (APP_DIR=dist/app · ONLY=rush,hunt · LANG=ka|en · SIZES=phone,desk)
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const VP = require('./vpanduri.cjs');
const DIR = path.resolve(process.env.APP_DIR || path.join(__dirname, '../dist/app')), OUT = path.resolve(process.argv[2] || 'games-shots');
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean), LANG = process.env.LANG_UI || 'ka';
const SIZES = { phone: { width: 390, height: 844 }, desk: { width: 1280, height: 800 } };
const WANT = (process.env.SIZES || 'phone,desk').split(',');
// the in-page players are the audit's own (qa/games-audit.cjs): one source for how the virtual learner plays
const AUD = fs.readFileSync(path.join(__dirname, 'games-audit.cjs'), 'utf8');
const bots = new Function(AUD.slice(AUD.indexOf('function bots()'), AUD.indexOf('async function needSamples')) + '; return bots;')();
const needSamples = new Function(AUD.slice(AUD.indexOf('async function needSamples'), AUD.indexOf('async function runGame')) + '; return needSamples;')();

const RUNS = [
  ['rush', 1, 'easy', { bot: { skip: [6], wrong: { 11: 1 } }, at: 5000 }],
  ['rhythm', 'mtiuluri', 'easy', { bot: { skip: [7] }, at: 6000 }],
  ['memory', 1, 'normal', { bot: { mistake: true }, at: 7000 }],
  ['hunt', 1, 'challenge', { bot: {}, at: 4000 }],
  ['chord', 1, 'notes', { bot: {}, at: 4000 }],
  ['song', 'prog-geo', 'hard', { bot: {}, at: 7000 }],
  ['band', 'bani-acharuli', 'perform', { bot: {}, at: 9000 }]
].filter(r => !ONLY.length || ONLY.includes(r[0]));

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const { server, url } = await VP.serve(DIR), b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const size of WANT) {
    const vp = SIZES[size];
    // the hub
    {
      const { ctx, p } = await VP.open(b, url, { lang: LANG });
      await p.setViewportSize(vp);
      await p.evaluate(() => { PD.store.set('gm.intro', Date.now()); PD.app.go('games'); }); await p.waitForTimeout(1200);
      await p.screenshot({ path: path.join(OUT, size + '-hub.png'), fullPage: true });
      await ctx.close();
    }
    for (const [g, l, d, o] of RUNS) {
      const { ctx, p, errs } = await VP.open(b, url, { lang: LANG });
      try {
        await p.setViewportSize(vp);
        await p.evaluate(bots);
        await p.evaluate(([g, l, d]) => { PD.store.set('gm.intro', Date.now()); PD.app.go('games', g + ':' + l + ':' + d); }, [g, l, d]);
        await p.waitForTimeout(900);
        await p.screenshot({ path: path.join(OUT, size + '-' + g + '-1pre.png'), fullPage: true });
        await p.evaluate(async () => { PD.audio.ensure(); const r = await PD.gameAudio.acquire(); if (r.ok) await __vp.calibrate(); });
        await needSamples(p, g);
        await p.click('#page .gm-go .btn');
        await p.waitForFunction(() => PD.games.current && PD.games.current.state === 'playing', null, { timeout: 40000 }).catch(() => {});
        await p.evaluate(o => { const k = o.kind; if (k === 'memory') __vp.botMemory(o); else if (k === 'hunt') __vp.botHunt(o); else if (k === 'chord') __vp.botChord(o); else __vp.botTimeline(o); }, Object.assign({ kind: g }, o.bot || {}));
        await p.waitForTimeout(o.at);
        await p.screenshot({ path: path.join(OUT, size + '-' + g + '-2play.png') });
        await p.waitForTimeout(1300);
        await p.screenshot({ path: path.join(OUT, size + '-' + g + '-3play.png') });
        const end = await p.evaluate(ms => new Promise(res => { const t0 = performance.now(); const tk = () => { const c = PD.games.current; if (c && (c.state === 'completed' || c.state === 'failed')) return res(c.state); if (performance.now() - t0 > ms) return res(c ? c.state : 'gone'); setTimeout(tk, 100); }; tk(); }), 150000);
        await p.evaluate(() => __vp.stop());
        await p.waitForTimeout(1500);
        await p.screenshot({ path: path.join(OUT, size + '-' + g + '-4end.png') });
        console.log(size, g, end, errs.length ? 'ERRORS ' + errs.join(' | ').slice(0, 200) : '');
      } catch (e) { console.log(size, g, 'ERROR', String(e.message || e).slice(0, 200)); } finally { await ctx.close(); }
    }
  }
  await b.close(); server.close();
})();
