/* The admin's badge (owner's request, 2026-12-09). The server names the admin accounts (rpc staff_badges, migration
   202612090001_admin_badge.sql); the app puts a gold seal next to that account's name on posts, comments, the profile,
   the chat list, the friends list. Checked here, with the server played by page.route:
   · a member sees the badge on the owner's post, comment, profile and chat row — and none on Giorgi, who calls himself „Admin";
   · the owner's own app shows his badge even while the server does not answer staff_badges yet (profiles.role);
   · a server without the migration (404) shows no badge to members and no error;
   · a name the server refuses as reserved is said in words in Edit profile.
   Screenshots go to the folder in SHOTS (default: the scratch folder of the OS).
   Run: python3 build.py && node qa/admin-badge.cjs   (PW=<path to playwright> when this checkout has no node_modules) */
const path = require('path'), fs = require('fs'), os = require('os');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PW || path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', 'dist', 'app'), BASE = 'http://pd.test/', SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'admin-badge');
const SB = 'https://tecynfffgjgrcafmfqty.supabase.co';
const OWNER = 'e6556e81-5688-4559-afd4-37d948b36adb', ANA = '11111111-1111-1111-1111-111111111111', GIO = '33333333-3333-3333-3333-333333333333';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const iso = m => new Date(Date.now() - m * 60000).toISOString(), JPG = fs.readFileSync(path.join(__dirname, '..', 'assets', 'pan-front.jpg'));
const post = (id, who, name, nick) => ({ id, author: who, author_name: name, author_nick: nick, author_avatar: null, author_level: 9, kind: 'video', caption: 'ვიდეო ' + id, song: '', media_path: who + '/p/v' + id + '.webm', thumb_path: who + '/p/v' + id + '.jpg', media_meta: { dur: 2, w: 1080, h: 1920 }, visibility: 'public', reactions: 3, comments: 2, shares: 0, views: 40, created_at: iso(id), my_reaction: null, top: [], friend: false, seen: false, saved: false });
const PEOPLE = { [OWNER]: { name: 'nukri', nick: 'yanx', role: 'admin' }, [ANA]: { name: 'ანა', nick: 'ana', role: 'user' }, [GIO]: { name: 'Admin', nick: 'gio', role: 'user' } };

async function run(b, me, opt) {
  const ctx = await b.newContext({ viewport: opt.viewport || { width: 390, height: 844 } });
  const pg = await ctx.newPage(), errs = [];
  pg.on('pageerror', e => errs.push(e.message));
  await pg.route(BASE + '**', r => { let f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ status: 200, contentType: types[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }); });
  await pg.route(SB + '/**', async r => {
    const u = new URL(r.request().url()), p = u.pathname, m = r.request().method();
    const body = (() => { try { return JSON.parse(r.request().postData() || 'null'); } catch (_) { return null; } })();
    const json = (v, s) => r.fulfill({ status: s || 200, contentType: 'application/json', body: JSON.stringify(v) });
    const P = PEOPLE[me];
    if (p === '/auth/v1/user') return json({ id: me, email: 'me@test.ge', created_at: iso(99999) });
    if (p === '/rest/v1/profiles' && m === 'GET') return json([{ id: me, display_name: P.name, nickname: P.nick, role: P.role, level: 9, xp: 900, avatar_url: null }]);
    if (p === '/rest/v1/profiles' && m === 'PATCH') return json({ code: 'P0001', message: 'name-reserved' }, 400);
    if (p === '/rest/v1/rpc/is_owner') return json(me === OWNER);
    if (p === '/rest/v1/rpc/staff_badges') return opt.noMigration ? json({ code: 'PGRST202', message: 'Could not find the function public.staff_badges' }, 404) : opt.hang ? undefined : json([{ id: OWNER, badge: 'owner' }]);
    if (p === '/rest/v1/rpc/feed') return json(body.tab === 'foryou' ? [post(50, OWNER, 'nukri', 'yanx'), post(40, GIO, 'Admin', 'gio')] : []);
    if (p === '/rest/v1/feed_comments' && m === 'GET') return json([{ id: 7, author: GIO, author_name: 'Admin', body: 'მე ვარ ადმინი', created_at: iso(9) }, { id: 8, author: OWNER, author_name: 'nukri', body: 'ადმინი მე ვარ 🙂', created_at: iso(5) }]);
    if (p === '/rest/v1/rpc/profile_card') { const id = body.target || OWNER, x = PEOPLE[id]; return json([{ id, nickname: x.nick, display_name: x.name, avatar_url: null, bio: 'ფანდური', level: 9, vip: false, followers: 120, following: 4, likes: 900, videos: 12, i_follow: false, follows_me: false, relation: id === me ? 'self' : 'none', blocked: false, banner_url: null }]); }
    if (p === '/rest/v1/rpc/my_conversations') return json([OWNER, GIO].filter(x => x !== me).map((x, i) => ({ id: 'c' + i, other: x, other_name: PEOPLE[x].name, other_nick: PEOPLE[x].nick, other_avatar: null, last_body: 'გამარჯობა', last_at: iso(3 + i), unread: 0 })));
    if (p === '/rest/v1/rpc/my_friends') return json([OWNER, GIO].filter(x => x !== me).map(x => ({ id: x, nickname: PEOPLE[x].nick, display_name: PEOPLE[x].name, avatar_url: null, level: 9, relation: 'friend', last_seen: iso(1) })));
    if (p === '/storage/v1/object/sign/social') return json(body.paths.map(x => ({ path: x, signedURL: '/object/sign/social/' + x + '?token=t', error: null })));
    if (p.startsWith('/storage/v1/object/sign/social/')) return r.fulfill({ status: 200, contentType: 'image/jpeg', body: JPG });
    return json([]);
  });
  await pg.addInitScript(([me, lang]) => {
    const S = (k, v) => localStorage.setItem('pd2:' + k, JSON.stringify(v));
    if (localStorage.getItem('pd2:qa')) return;
    S('qa', 1); S('lang', lang); S('language.chosen', true); S('onboarded', true); S('intro.done', true); S('md.rules.' + me, true); S('cm.tab', 'feed'); S('fd.tab', 'foryou');
    S('cloud.session', { access_token: 'x.y.z', refresh_token: 'r', expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: me, email: 'me@test.ge', created_at: '2026-01-01T00:00:00Z' } });
  }, [me, opt.lang || 'ka']);
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  const shot = async name => { if (opt.shots) { fs.mkdirSync(SHOTS, { recursive: true }); await pg.screenshot({ path: path.join(SHOTS, name + '.png') }); } };
  const tags = sel => pg.evaluate(s => [...document.querySelectorAll(s)].map(x => { const t = x.querySelector('.adm-tag'); return t && !t.hidden ? (t.classList.contains('word') ? 'word' : 'seal') : ''; }), sel);
  const out = { errs };
  await pg.evaluate(() => { document.querySelectorAll('.ob,.lf,.ag').forEach(x => x.remove()); PD.app.go('community'); });
  await pg.waitForSelector('.fd-card[data-id="40"]', { state: 'attached', timeout: 15000 }); await pg.waitForTimeout(600);
  out.feed = await tags('.fd-card .fd-name'); out.edge = await pg.evaluate(() => [50, 40].map(i => { const c = document.querySelector('.fd-card[data-id="' + i + '"]'), e = c.querySelector('.fd-admedge'); return c.classList.contains('adm-on') && !!e && getComputedStyle(e).display !== 'none'; }));
  await shot('feed-' + opt.tag);
  await pg.evaluate(() => document.querySelector('.fd-card[data-id="50"] .fd-cm').click()); await pg.waitForSelector('.sheet .fd-cmt', { state: 'attached' }); await pg.waitForTimeout(500);
  out.comments = await tags('.sheet .fd-cmt'); out.commentAdm = await pg.evaluate(() => [...document.querySelectorAll('.sheet .fd-cmt')].map(c => c.classList.contains('adm-on')));
  await shot('comments-' + opt.tag);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await pg.evaluate(id => PD.app.go('community', 'u:' + id), OWNER); await pg.waitForSelector('.cp-name', { timeout: 10000 }); await pg.waitForTimeout(700);
  out.profile = await pg.evaluate(() => ({ seal: !!document.querySelector('.cp-name .adm-tag:not([hidden])'), ring: !!document.querySelector('.cp-head.adm-on'), title: (document.querySelector('.cp-admtitle:not([hidden])') || {}).textContent || '' }));
  await shot('profile-' + opt.tag);
  await pg.evaluate(id => PD.app.go('community', 'u:' + id), GIO); await pg.waitForTimeout(1200);
  out.gioProfile = await pg.evaluate(() => ({ seal: !!document.querySelector('.cp-name .adm-tag:not([hidden])'), ring: !!document.querySelector('.cp-head.adm-on'), title: !!document.querySelector('.cp-admtitle:not([hidden])') }));
  await pg.evaluate(() => PD.app.go('community', 'chats')); await pg.waitForSelector('.cm-crow', { timeout: 10000 }); await pg.waitForTimeout(500);
  out.chats = await pg.evaluate(() => [...document.querySelectorAll('.cm-clist .cm-crow')].map(r => (r.querySelector('b') || {}).textContent + ':' + !!r.querySelector('.adm-tag:not([hidden])')));
  await shot('chats-' + opt.tag);
  if (opt.editName) {   // the server refuses a reserved name: said in words
    await pg.evaluate(() => PD.app.go('community', 'u:' + PD.cloud.uid)); await pg.waitForTimeout(1200);
    out.editOpened = await pg.evaluate(() => { const b = [...document.querySelectorAll('.cp-btn')].find(x => /რედაქტ|Edit/.test(x.textContent)); if (b) b.click(); return !!b; });
    await pg.waitForTimeout(600);
    out.reserved = await pg.evaluate(async () => { const i = document.querySelector('.sheet input[autocomplete="name"]'); if (!i) return 'no field'; i.value = 'Admin'; document.querySelector('.sheet .btn.primary').click(); await new Promise(r => setTimeout(r, 800)); return (document.querySelector('.sheet .cp-emsg') || {}).textContent || ''; });
  }
  await ctx.close();
  return out;
}

(async () => {
  const b = await chromium.launch();
  try {
    // a member (Ana): the owner carries the badge everywhere; Giorgi, who calls himself „Admin", nowhere
    for (const [lang, viewport, tag] of [['ka', { width: 390, height: 844 }, 'ka-390'], ['en', { width: 1440, height: 900 }, 'en-1440']]) {
      const a = await run(b, ANA, { lang, viewport, tag, shots: true, editName: lang === 'ka' });
      assert.deepEqual(a.errs, [], 'no page errors');
      assert.deepEqual(a.feed, ['word', ''], 'the owner\'s post: the seal with the word; Giorgi\'s: none');
      assert.deepEqual(a.edge, [true, false], 'the gold edge only on the owner\'s post');
      assert.deepEqual(a.comments, ['', 'word'], 'the owner\'s comment carries the badge, „Admin" Giorgi\'s does not');
      assert.deepEqual(a.commentAdm, [false, true]);
      assert.deepEqual({ seal: a.profile.seal, ring: a.profile.ring }, { seal: true, ring: true });
      assert.equal(a.profile.title, lang === 'ka' ? 'ფანდურის დამფუძნებელი · ადმინი' : 'Fanduri founder · Admin');
      assert.deepEqual(a.gioProfile, { seal: false, ring: false, title: false });
      assert.deepEqual(a.chats.sort(), ['Admin:false', 'nukri:true']);
      if (lang === 'ka') { assert.equal(a.editOpened, true); assert.equal(a.reserved, 'ეს სახელი ადმინისთვისაა დაცული — აირჩიე სხვა.'); }
      console.log('member ' + tag + ': ok');
    }
    // the owner, while the server has not answered staff_badges: his own badge from profiles.role
    const o = await run(b, OWNER, { hang: true, tag: 'owner-ka-390', shots: true });
    assert.deepEqual(o.errs, []);
    assert.deepEqual(o.feed, ['word', ''], 'the owner sees his own badge before the server answers');
    assert.equal(o.profile.seal && o.profile.ring, true);
    console.log('owner before the server answers: ok');
    // a server without the migration: no badge for members, nothing breaks
    const n = await run(b, ANA, { noMigration: true, tag: 'nomig' });
    assert.deepEqual(n.errs, []);
    assert.deepEqual(n.feed, ['', '']); assert.deepEqual(n.comments, ['', '']); assert.equal(n.profile.seal || n.profile.ring, false);
    console.log('server without the migration: ok');
    console.log('admin-badge: all checks passed · screenshots in ' + SHOTS);
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exit(1); });
