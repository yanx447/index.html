// node qa/full-release.cjs — after python3 build.py. // QA of the full-release client changes: Settings › Privacy/Terms sheets, Sima's AI consent, the chord star.
const { webkit } = require('playwright');
const localApp = require('./local-app.cjs');
const assert = require('node:assert/strict');
const OUT = process.argv[2] || require('node:os').tmpdir();
(async () => {
  const b = await webkit.launch(); const results = [];
  const page = await (await b.newContext({ viewport: { width: 430, height: 932 }, reducedMotion: 'reduce' })).newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await localApp(page, require('node:path').join(__dirname, '../dist/app'));
  await page.route(u => !u.href.startsWith('http://panduri.test'), r => r.abort());
  await page.addInitScript(() => { const s = (k, v) => localStorage.setItem('pd2:' + k, JSON.stringify(v)); s('lang', 'en'); s('intro.done', true); s('onboarded', true); s('account.mode', 'local'); });
  await page.goto('http://panduri.test/'); await page.waitForTimeout(2500);
  await page.evaluate(() => document.querySelectorAll('.ag, .ag-root').forEach(x => x.remove()));
  // 1. Settings › Privacy policy and Terms of Service open inside the app
  for (const [key, file] of [['set.privacy', 'privacy.html'], ['set.terms', 'terms.html']]) {
    await page.evaluate(() => PD.app.go('settings')); await page.waitForTimeout(1200);
    const opened = await page.evaluate(k => { for (const e of document.querySelectorAll('[data-t="' + k + '"]')) { let n = e; while (n && n !== document.body) { const btn = n.querySelector && n.querySelector('button[data-t="learn.open"]'); if (btn) { btn.click(); return true; } n = n.parentElement; } } return false; }, key);
    await page.waitForTimeout(1500);
    const frame = page.frames().find(f => f.url().includes(file));
    const h1 = frame ? await frame.locator('article#en h1, article[data-l="en"] h1').first().textContent().catch(() => '') : '';
    results.push([key, opened && !!frame, h1.trim().slice(0, 40)]);
    await page.screenshot({ path: `${OUT}/qa-${file}.png` });
    await page.evaluate(() => document.querySelectorAll('.sheet-back').forEach(x => x.remove()));
  }
  // 2. Sima: nothing leaves the device before the learner says yes
  await page.evaluate(() => {
    window.__simaCalls = 0;
    Object.defineProperty(PD.cloud, 'user', { configurable: true, get: () => ({ id: 'qa-user' }) });
    Object.defineProperty(PD.cloud, 'configured', { configurable: true, get: () => true });
    PD.cloud.sima = async () => { window.__simaCalls++; return { text: 'AI answer (stub)' }; };
  });
  const ask = async q => { await page.evaluate(() => PD.sima.open('')); await page.waitForTimeout(600); await page.fill('.sm-row input, .sm-row textarea', q); await page.click('.sm-row button.primary'); await page.waitForTimeout(900); };
  await ask('What is a barre chord?');
  const sheet1 = await page.evaluate(() => !!document.querySelector('.sheet [data-t="sm.consentT"]'));
  await page.screenshot({ path: `${OUT}/qa-consent.png` });
  const before = await page.evaluate(() => window.__simaCalls);
  await page.evaluate(() => [...document.querySelectorAll('.sheet button')].find(b => b.dataset.t === 'sm.consentNo').click()); await page.waitForTimeout(800);
  const afterNo = await page.evaluate(() => [window.__simaCalls, localStorage.getItem('pd2:sima.ai.qa-user'), !!document.querySelector('[data-t="sm.consentAsk"]')]);
  await page.evaluate(() => document.querySelector('[data-t="sm.consentAsk"]').click()); await page.waitForTimeout(700);
  await page.evaluate(() => [...document.querySelectorAll('.sheet button')].find(b => b.dataset.t === 'sm.consentYes').click()); await page.waitForTimeout(500);
  await ask('And a triangle chord?');
  const afterYes = await page.evaluate(() => [window.__simaCalls, localStorage.getItem('pd2:sima.ai.qa-user')]);
  results.push(['sima consent sheet shown', sheet1], ['calls before answer', before], ['after No: calls, stored, re-ask button', afterNo], ['after Yes: calls, stored', afterYes]);
  // 3. the chord star stays inside its card
  await page.evaluate(() => { document.querySelectorAll('.sheet-back').forEach(x => x.remove()); PD.sima.close && PD.sima.close(); PD.app.go('chords', 'Bm'); }); await page.waitForTimeout(1500);
  const fav = await page.evaluate(() => { const f = document.querySelector('.ce-fav').getBoundingClientRect(), n = document.querySelector('.ce-namebox').getBoundingClientRect(); return f.left >= n.left && f.right <= n.right; });
  results.push(['ce-fav inside the name box', fav]);
  await page.screenshot({ path: `${OUT}/qa-chord.png`, clip: { x: 0, y: 0, width: 430, height: 520 } });
  // 4. off the iPhone app, Apple is offered only when the server really sends the browser on to Apple:
  //    without the web flow's OAuth secret /authorize answers 400 and the button would open an error page
  const apple = await page.evaluate(async () => {
    const real = window.fetch, out = [];
    for (const answer of [{ type: 'cors', status: 400 }, { type: 'opaqueredirect', status: 0 }]) {
      window.fetch = async (u, o) => /\/auth\/v1\/settings/.test(u) ? new Response(JSON.stringify({ external: { email: true, google: true, apple: true } }), { headers: { 'Content-Type': 'application/json' } })
        : /authorize\?provider=apple/.test(u) && o && o.redirect === 'manual' ? answer : real(u, o);
      out.push((await PD.cloud.providers()).apple);
    }
    window.fetch = real; return out;
  });
  results.push(['apple offered: secret missing, secret set', apple]);
  console.log(JSON.stringify(results, null, 1)); console.log('page errors:', errs.filter(e => !/ResizeObserver/.test(e)));
  assert.equal(sheet1, true); assert.equal(before, 0); assert.deepEqual(afterNo, [0, '"no"', true]); assert.deepEqual(afterYes, [1, '"yes"']); assert.equal(fav, true); assert.deepEqual(apple, [false, true]);
  await b.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
