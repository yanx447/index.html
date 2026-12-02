/* The server's email limit at sign-up (429 over_email_send_rate_limit) reads as plain Georgian, never as the server's
   raw English: the project's hourly limit points to Google; „wait N seconds" for the same address says how long.
   The server is played by this script (page.route), the app is served from dist/app on a fake host.
   Run: python3 build.py && node qa/auth-mail-limit.cjs */
const path = require('path'), fs = require('fs');
const assert = require('node:assert/strict');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', 'dist', 'app'), BASE = 'http://pd.test/', SB = 'https://tecynfffgjgrcafmfqty.supabase.co';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.woff': 'font/woff' };

async function signUp(b, answer) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }), pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.route(BASE + '**', r => { let f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ status: 200, contentType: types[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }); });
  await pg.route(SB + '/**', r => { const p = new URL(r.request().url()).pathname;
    if (p === '/auth/v1/signup') return r.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify(answer) });
    return r.fulfill({ status: 200, contentType: 'application/json', body: p === '/auth/v1/settings' ? '{"external":{"email":true,"google":true}}' : '[]' }); });
  await pg.addInitScript(() => { const S = (k, v) => localStorage.setItem('pd2:' + k, JSON.stringify(v)); S('lang', 'ka'); S('language.chosen', true); S('onboarded', true); S('intro.done', true); });
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { document.querySelectorAll('.ag').forEach(x => x.remove()); PD.auth.open('signin'); });
  await pg.waitForSelector('.ag .ag-tabs button', { state: 'attached' });
  await pg.evaluate(() => [...document.querySelectorAll('.ag .ag-tabs button')][1].click()); await pg.waitForTimeout(300);
  await pg.fill('.ag input[autocomplete="name"]', 'ტესტი'); await pg.fill('.ag input[type="email"]', 'new.member@example.org'); await pg.fill('.ag input[type="password"]', 'Long-enough-9');
  await pg.evaluate(() => document.querySelector('.ag form button[type="submit"]').click()); await pg.waitForTimeout(1200);
  const text = await pg.evaluate(() => [...document.querySelectorAll('.ag p, .ag div')].map(x => x.textContent).filter(s => /ლიმიტი|წამში|ვერ მოხერხდა/.test(s)).sort((a, b) => a.length - b.length)[0] || '');
  await ctx.close(); return { text, errs };
}

(async () => {
  const b = await chromium.launch();
  try {
    const hourly = await signUp(b, { code: 429, error_code: 'over_email_send_rate_limit', msg: 'email rate limit exceeded' });
    assert.equal(hourly.text, 'ახლა დამადასტურებელი წერილის გაგზავნა ვერ ხერხდება — წერილების ლიმიტი ამოიწურა. სცადე ცოტა ხანში, ან გააგრძელე Google-ით.');
    const again = await signUp(b, { code: 429, error_code: 'over_email_send_rate_limit', msg: 'For security purposes, you can only request this after 31 seconds.' });
    assert.equal(again.text, 'უსაფრთხოების მიზნით, წერილს ხელახლა 31 წამში მოითხოვ.');
    assert.deepEqual([...hourly.errs, ...again.errs], []);
    console.log('auth-mail-limit: ok');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exit(1); });
