// node qa/account-delete.cjs — after python3 build.py. // Account deletion against a fake Supabase: every request is answered here, nothing reaches a real server.
const { webkit } = require('playwright');
const localApp = require('./local-app.cjs');
const assert = require('node:assert/strict');
const ME = '11111111-2222-3333-4444-555555555555';
const tree = { social: { [ME + '/']: [{ name: 'p', id: null }, { name: 'c', id: null }], [ME + '/p/']: [{ name: 'a.mp4', id: 1 }, { name: 'b.jpg', id: 2 }], [ME + '/c/']: [{ name: 'voice.m4a', id: 3 }] },
  avatars: { [ME + '/']: [{ name: 'face.gif', id: 4 }, { name: 'banner-1.mp4', id: 5 }] },
  market: { [ME + '/']: [{ name: '17', id: null }], [ME + '/17/']: [{ name: 'photo1.jpg', id: 6 }, { name: 'clip.mp4', id: 7 }] } };
async function run(failBucket) {
  const b = await webkit.launch(), page = await (await b.newContext()).newPage(), log = [];
  await localApp(page, require('node:path').join(__dirname, '../dist/app'));
  const state = JSON.parse(JSON.stringify(tree));
  await page.route('http://sb.test/**', async r => {
    const u = new URL(r.request().url()), body = r.request().postDataJSON ? (() => { try { return r.request().postDataJSON(); } catch { return null; } })() : null;
    let m;
    if ((m = /^\/storage\/v1\/object\/list\/([^/]+)$/.exec(u.pathname))) {
      const rows = (state[m[1]] || {})[body.prefix] || []; log.push(['list', m[1], body.prefix]);
      if (!state[m[1]]) return r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ statusCode: '404', error: 'Bucket not found', message: 'Bucket not found' }) });
      return r.fulfill({ contentType: 'application/json', body: JSON.stringify(rows) });
    }
    if ((m = /^\/storage\/v1\/object\/([^/]+)$/.exec(u.pathname)) && r.request().method() === 'DELETE') {
      if (m[1] === failBucket) return r.fulfill({ status: 500, contentType: 'application/json', body: '{"message":"boom"}' });
      log.push(['delete', m[1], body.prefixes]);
      for (const p of body.prefixes) { const dir = p.slice(0, p.lastIndexOf('/') + 1); state[m[1]][dir] = (state[m[1]][dir] || []).filter(x => dir + x.name !== p); }
      return r.fulfill({ contentType: 'application/json', body: '[]' });
    }
    if (u.pathname === '/rest/v1/rpc/delete_my_account') { log.push(['rpc', 'delete_my_account']); return r.fulfill({ status: 204, body: '' }); }
    return r.fulfill({ contentType: 'application/json', body: '[]' });
  });
  await page.route(u => !/^http:\/\/(panduri|sb)\.test/.test(u.href), r => r.abort());
  await page.addInitScript(me => { const s = (k, v) => localStorage.setItem('pd2:' + k, JSON.stringify(v)); s('lang', 'en'); s('intro.done', true); s('onboarded', true);
    s('cloud.config', { url: 'http://sb.test', key: 'test-anon' }); s('cloud.session', { access_token: 'tok', refresh_token: 'r', expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: me, email: 'qa@example.test' } }); }, ME);
  await page.goto('http://panduri.test/'); await page.waitForTimeout(2500);
  const res = await page.evaluate(async () => { try { await PD.cloud.auth.deleteAccount(); return { ok: true, session: !!PD.cloud.session }; } catch (e) { return { ok: false, err: e.message, session: !!PD.cloud.session }; } });
  await b.close(); return { res, log, state };
}
(async () => {
  const a = await run(null);
  const deleted = a.log.filter(x => x[0] === 'delete').flatMap(x => x[2].map(p => x[1] + '/' + p)).sort();
  console.log('deleted:', deleted); console.log('result:', a.res, 'rpc last:', JSON.stringify(a.log.at(-1)));
  assert.equal(a.res.ok, true); assert.equal(a.res.session, false);
  assert.deepEqual(deleted, ['avatars/' + ME + '/banner-1.mp4', 'avatars/' + ME + '/face.gif', 'market/' + ME + '/17/clip.mp4', 'market/' + ME + '/17/photo1.jpg', 'social/' + ME + '/c/voice.m4a', 'social/' + ME + '/p/a.mp4', 'social/' + ME + '/p/b.jpg'].sort());
  assert.deepEqual(a.log.at(-1), ['rpc', 'delete_my_account'], 'the account goes only after every file');
  const f = await run('market');
  console.log('with a failing bucket:', f.res, 'rpc called:', f.log.some(x => x[0] === 'rpc'));
  assert.equal(f.res.ok, false); assert.equal(f.log.some(x => x[0] === 'rpc'), false, 'no account deletion with files left'); assert.equal(f.res.session, true);
  console.log('PASS');
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
