/* Who may delete a community video or comment, and where the owner finds the reports.
   A member deletes only their own video and comment (not the comments under their video); someone else's only the
   app's owner (backend/supabase/migrations/202612020001_feed_delete_owner.sql, 202612020002_comments_reports_owner.sql).
   The reports have their own page, community:reports, only the owner's: what was reported, by whom, and „Open".
   An account with role 'admin' that is not the owner gets no delete button on other people's posts.
   A delete the server refuses changes no row and is not reported as „deleted"; the post stays on the screen.
   A profile left in storage from another account never counts as admin or owner.
   The server is played by this script (page.route), the app is served from dist/app on a fake host.
   Run: python3 build.py && node qa/feed-delete.cjs */
const path = require('path'), fs = require('fs');
const assert = require('node:assert/strict');
const { chromium } = require(path.join(__dirname, '..', 'node_modules', 'playwright'));
const ROOT = path.join(__dirname, '..', 'dist', 'app'), BASE = 'http://pd.test/';
const SB = 'https://tecynfffgjgrcafmfqty.supabase.co', ME = '11111111-1111-1111-1111-111111111111', GIO = '33333333-3333-3333-3333-333333333333';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.woff': 'font/woff' };
const iso = m => new Date(Date.now() - m * 60000).toISOString(), JPG = fs.readFileSync(path.join(__dirname, '..', 'assets', 'pan-front.jpg'));
const post = (id, who, name, nick) => ({ id, author: who, author_name: name, author_nick: nick, author_avatar: null, author_level: 3, kind: 'video', caption: 'ვიდეო ' + id, song: '', media_path: who + '/p/v' + id + '.webm', thumb_path: who + '/p/v' + id + '.jpg', media_meta: { dur: 2, w: 1080, h: 1920 }, visibility: 'public', reactions: 0, comments: 0, shares: 0, views: 0, created_at: iso(id), my_reaction: null, top: [], friend: false, seen: false, saved: false });
const T = { del: 'პოსტის წაშლა', deleted: 'წაიშალა', noDelete: 'ამ პოსტის წაშლა მხოლოდ მის ავტორს და ადმინისტრატორს შეუძლია.', noDeleteC: 'ამ კომენტარის წაშლა მხოლოდ მის ავტორს და ადმინისტრატორს შეუძლია.', ownerOnly: 'საჩივრებს მხოლოდ ადმინისტრატორი ხედავს.' };
// under my video: Giorgi's comment and mine; under Giorgi's: his
const COMMENTS = [{ id: 7, post: 50, author: GIO, name: 'გიორგი', body: 'კარგია' }, { id: 8, post: 50, author: ME, name: 'ნუკრი', body: 'მადლობა' }, { id: 9, post: 40, author: GIO, name: 'გიორგი', body: 'ცუდი სიტყვა' }];
const REPORTS = [
  { id: 1, kind: 'feed', item_id: '40', excerpt: '[video] ვიდეო 40\n' + GIO + '/p/v40.webm', reason: 'spam', created_at: iso(30), reporter_name: 'ნინო', target: GIO, target_name: 'გიორგი', target_banned: false },
  { id: 2, kind: 'comment', item_id: '9', excerpt: 'ცუდი სიტყვა', reason: 'abuse', created_at: iso(20), reporter_name: 'ნინო', target: GIO, target_name: 'გიორგი', target_banned: false },
  { id: 3, kind: 'message', item_id: '77', excerpt: 'მესიჯი', reason: 'other', created_at: iso(10), reporter_name: 'ნინო', target: GIO, target_name: 'გიორგი', target_banned: false }];

async function run(b, who) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const pg = await ctx.newPage(), errs = [], deletes = [], mutationOrder = [];
  let refuse = false;   // the server's policy answers a DELETE: no row (refused) or the deleted row
  pg.on('pageerror', e => errs.push(e.message));
  await pg.route(BASE + '**', r => { let f = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname)); if (f.endsWith('/')) f += 'index.html';
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    return r.fulfill({ status: 200, contentType: types[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) }); });
  await pg.route(SB + '/**', async r => {
    const u = new URL(r.request().url()), p = u.pathname, m = r.request().method();
    const body = (() => { try { return JSON.parse(r.request().postData() || 'null'); } catch (_) { return null; } })();
    const json = (v, s) => r.fulfill({ status: s || 200, contentType: 'application/json', body: JSON.stringify(v) });
    if (p === '/auth/v1/user') return json({ id: ME, email: 'me@test.ge', created_at: iso(99999) });
    if (p === '/rest/v1/profiles') { if (who.hangProfile) return; return json(m === 'GET' ? [{ id: ME, display_name: 'ნუკრი', nickname: 'nukri', role: who.role, level: 3, xp: 120, avatar_url: null }] : []); }
    if (p === '/rest/v1/rpc/is_owner') return json(!!who.owner);
    if (p === '/rest/v1/rpc/feed') return json(body.tab === 'foryou' ? [post(50, ME, 'ნუკრი', 'nukri'), post(40, GIO, 'გიორგი', 'gio')] : body.tab === 'one' && body.before_id === 40 ? [post(40, GIO, 'გიორგი', 'gio')] : []);
    if (p === '/rest/v1/feed_comments' && m === 'GET') { const id = u.searchParams.get('id'), on = u.searchParams.get('post_id');
      if (id) return json(id === 'eq.9' ? [{ post_id: 40 }] : []);
      return json(COMMENTS.filter(c => 'eq.' + c.post === on).map(c => ({ id: c.id, author: c.author, author_name: c.name, body: c.body, created_at: iso(5) }))); }
    if (p === '/rest/v1/feed_comments' && m === 'DELETE') { const id = +u.searchParams.get('id').replace('eq.', ''); deletes.push({ comment: id, select: u.searchParams.get('select'), prefer: r.request().headers().prefer });
      return json(refuse ? [] : [{ id }]); }
    if (p === '/rest/v1/rpc/admin_open_reports') return who.owner ? json(REPORTS) : json({ code: 'P0001', message: 'not-allowed' }, 400);
    if (p === '/rest/v1/feed_posts' && m === 'DELETE') { mutationOrder.push('post'); const id = +u.searchParams.get('id').replace('eq.', ''); deletes.push({ id, select: u.searchParams.get('select'), prefer: r.request().headers().prefer });
      return json(refuse ? [] : [{ id }]); }
    if (p === '/storage/v1/object/sign/social') return json(body.paths.map(x => ({ path: x, signedURL: '/object/sign/social/' + x + '?token=t', error: null })));
    if (p.startsWith('/storage/v1/object/sign/social/')) return r.fulfill({ status: 200, contentType: 'image/jpeg', body: JPG });   // the poster; the video itself need not play here
    if (p.startsWith('/storage/v1/object/') && m === 'DELETE') mutationOrder.push('file');
    if (p.startsWith('/storage/v1/object/')) return json([]);
    return json([]);
  });
  await pg.addInitScript(([me, stale]) => {
    const S = (k, v) => localStorage.setItem('pd2:' + k, JSON.stringify(v));
    if (localStorage.getItem('pd2:qa')) return;
    S('qa', 1); S('lang', 'ka'); S('language.chosen', true); S('onboarded', true); S('intro.done', true); S('md.rules.' + me, true); S('cm.tab', 'feed'); S('fd.tab', 'foryou');
    S('cloud.session', { access_token: 'x.y.z', refresh_token: 'r', expires_at: Math.floor(Date.now() / 1000) + 3600, user: { id: me, email: 'me@test.ge', created_at: '2026-01-01T00:00:00Z' } });
    if (stale) S('cloud.profile', stale);
  }, [ME, who.stale || null]);
  await pg.goto(BASE + 'index.html'); await pg.waitForTimeout(1500);
  const out = { errs, deletes, mutationOrder };
  if (who.hangProfile) { out.flags = await pg.evaluate(() => ({ admin: PD.cloud.isAdmin, owner: PD.cloud.isOwner })); await ctx.close(); return out; }
  await pg.evaluate(() => { document.querySelectorAll('.ob,.lf,.ag').forEach(x => x.remove()); PD.app.go('community'); });
  await pg.waitForSelector('.fd-card[data-id="40"]', { state: 'attached', timeout: 15000 });
  const menu = async id => { await pg.evaluate(i => document.querySelector('.fd-card[data-id="' + i + '"] .fd-morebtn').click(), id); await pg.waitForSelector('.sheet .cm-list', { state: 'attached' }); await pg.waitForTimeout(250);
    return pg.evaluate(() => [...document.querySelectorAll('.sheet .cm-list button')].map(x => x.textContent.trim())); };
  const closeSheet = async () => { await pg.keyboard.press('Escape'); await pg.waitForTimeout(400); };
  const del = async (id, refused) => { refuse = refused; await menu(id);
    await pg.evaluate(t => [...document.querySelectorAll('.sheet .cm-list button')].find(x => x.textContent.trim() === t).click(), T.del); await pg.waitForTimeout(400);
    await pg.evaluate(() => document.querySelector('.sheet .btn.primary').click()); await pg.waitForTimeout(900);
    return { toast: await pg.evaluate(() => (document.getElementById('toast') || {}).textContent || ''), stays: await pg.evaluate(i => !!document.querySelector('.fd-card[data-id="' + i + '"]'), id) }; };
  // the comments under a video: which carry a delete button, in their order
  const comments = async id => { await pg.evaluate(i => document.querySelector('.fd-card[data-id="' + i + '"] .fd-cm').click(), id); await pg.waitForSelector('.sheet .fd-cmt', { state: 'attached' }); await pg.waitForTimeout(300);
    return pg.evaluate(() => [...document.querySelectorAll('.sheet .fd-cmt')].map(c => !!c.querySelector('.cm-flag[aria-label="წაშლა"]'))); };
  out.mineComments = await comments(50); await closeSheet();
  out.otherComments = await comments(40);
  if (who.owner) { refuse = true; await pg.evaluate(() => document.querySelector('.sheet .fd-cmt .cm-flag[aria-label="წაშლა"]').click()); await pg.waitForTimeout(500);
    await pg.evaluate(() => [...document.querySelectorAll('.sheet')].pop().querySelector('.btn.primary').click()); await pg.waitForTimeout(700);   // „delete this comment?"
    out.commentRefused = await pg.evaluate(() => (document.getElementById('toast') || {}).textContent || ''); refuse = false; }
  await closeSheet();
  // the reports: a page of their own, and the friends page's link to it (only the owner's)
  await pg.evaluate(() => PD.app.go('community', 'friends')); await pg.waitForTimeout(1200);
  out.reportLink = await pg.evaluate(() => { const b = [...document.querySelectorAll('.cm-link')].find(x => x.textContent.includes('საჩივრები')); return b ? { first: b === document.querySelector('.cm-links .cm-link'), dot: (b.querySelector('.cm-dot') || {}).textContent || '' } : null; });
  await pg.evaluate(() => PD.app.go('community', 'reports')); await pg.waitForTimeout(1200);
  out.reports = await pg.evaluate(() => ({ text: (document.querySelector('.cm-body') || {}).innerText || '', rows: [...document.querySelectorAll('.cm-body .cm-reply')].map(r => ({ head: r.querySelector('small').textContent, quote: (r.querySelector('p') || {}).textContent || '', open: !!r.querySelector('.btn.primary') })) }));
  if (who.owner) { await pg.evaluate(() => document.querySelectorAll('.cm-body .cm-reply')[1].querySelector('.btn.primary').click()); await pg.waitForTimeout(1500);
    out.opened = await pg.evaluate(() => [PD.app.route, PD.app.param, !!document.querySelector('.sheet .fd-cmt')]); await closeSheet(); }
  await pg.evaluate(() => PD.app.go('community')); await pg.waitForSelector('.fd-card[data-id="40"]', { state: 'attached', timeout: 15000 });
  out.mineMenu = await menu(50); await closeSheet();
  out.otherMenu = await menu(40); await closeSheet();
  if (who.owner) { out.refused = await del(40, true); out.allowed = await del(40, false); }
  else {
    if (who.role === 'user') {
      out.refusedOwn = await del(50, true);
      for (const [width, height, columns] of [
        [320, 568, 1], [375, 667, 1], [390, 844, 1], [430, 932, 1], [844, 390, 2],
        [768, 1024, 2], [1024, 768, 3], [1440, 900, 3], [1920, 1080, 3]
      ]) {
        await pg.setViewportSize({ width, height });
        await pg.waitForFunction(({ columns, width, height }) => {
          const visible = sel => !!document.querySelector(sel)?.getClientRects().length;
          const stage = document.querySelector('.fd-stage')?.getBoundingClientRect();
          return visible('.fd-banner') && 1 + +visible('.fd-menu') + +visible('.fd-extra') === columns &&
            stage?.bottom <= height + 1 && stage?.right <= width + 1 && document.documentElement.scrollWidth <= width;
        }, { columns, width, height }, { timeout: 3000 });
      }
      await pg.setViewportSize({ width: 390, height: 844 });
    }
    out.own = await del(50, false);
  }
  await ctx.close();
  return out;
}

(async () => {
  for (const f of ['index.html', 'js/social.js', 'js/cloud.js']) assert.ok(fs.existsSync(path.join(ROOT, f)), 'build first: dist/app/' + f);
  const b = await chromium.launch();
  try {
    const member = await run(b, { role: 'user' });
    assert.ok(member.mineMenu.includes(T.del), 'a member can delete their own post');
    assert.ok(!member.otherMenu.includes(T.del), 'a member gets no delete on someone else\'s post');
    assert.deepEqual(member.own, { toast: T.deleted, stays: false });
    assert.deepEqual(member.refusedOwn, { toast: T.noDelete, stays: true });
    assert.deepEqual(member.mutationOrder, ['post', 'post', 'file'], 'files are touched only after the post delete is confirmed');
    assert.deepEqual(member.deletes, [50, 50].map(id => ({ id, select: 'id', prefer: 'return=representation' })), 'the delete asks the server which rows it removed');
    assert.deepEqual(member.mineComments, [false, true], 'under my own video I delete only my own comment, not Giorgi\'s');
    assert.deepEqual(member.otherComments, [false]);
    assert.equal(member.reportLink, null, 'a member has no reports link');
    assert.equal(member.reports.text.trim(), T.ownerOnly);

    const admin = await run(b, { role: 'admin', owner: false });
    assert.ok(admin.mineMenu.includes(T.del), 'an admin deletes their own post');
    assert.ok(!admin.otherMenu.includes(T.del), 'an admin who is not the owner gets no delete on someone else\'s post');
    assert.deepEqual(admin.mineComments, [false, true]);
    assert.deepEqual(admin.otherComments, [false], 'nor on someone else\'s comment');
    assert.equal(admin.reportLink, null);
    assert.equal(admin.reports.text.trim(), T.ownerOnly);

    const owner = await run(b, { role: 'admin', owner: true });
    assert.deepEqual(owner.mineComments, [true, true]);
    assert.deepEqual(owner.otherComments, [true], 'the owner may delete anyone\'s comment');
    assert.equal(owner.commentRefused, T.noDeleteC, 'a refused comment delete says so');
    assert.deepEqual(owner.reportLink, { first: true, dot: '3' }, 'the reports link comes first, with how many are open');
    assert.deepEqual(owner.reports.rows.map(r => [r.quote, r.open]), [['ვიდეო 40', true], ['ცუდი სიტყვა', true], ['მესიჯი', false]], 'a video shows its caption, not its storage path; the video and the comment can be opened');
    assert.ok(owner.reports.rows[0].head.startsWith('ვიდეო · სპამი ან თაღლითობა · ნინო → გიორგი'), owner.reports.rows[0].head);
    assert.deepEqual(owner.opened, ['community', 'p:40:comments', true], 'a reported comment opens under its video');
    assert.ok(owner.otherMenu.includes(T.del), 'the owner may delete someone else\'s post');
    assert.deepEqual(owner.refused, { toast: T.noDelete, stays: true }, 'a refused delete is not reported as deleted and the post stays');
    assert.deepEqual(owner.allowed, { toast: T.deleted, stays: false });
    assert.deepEqual(owner.deletes.map(d => d.id || 'c' + d.comment), ['c9', 40, 40]);
    assert.deepEqual(owner.deletes[0], { comment: 9, select: 'id', prefer: 'return=representation' }, 'a comment delete also asks which rows went');

    const stale = await run(b, { role: 'user', hangProfile: true, stale: { id: GIO, role: 'admin', owner: true, display_name: 'გიორგი' } });
    assert.deepEqual(stale.flags, { admin: false, owner: false }, 'another account\'s stored profile grants nothing');

    for (const [n, r] of [['member', member], ['admin', admin], ['owner', owner], ['stale', stale]]) assert.deepEqual(r.errs, [], n + ': page errors');
    console.log('feed-delete: ok', JSON.stringify({ member: { mine: member.mineMenu, other: member.otherMenu }, admin: { other: admin.otherMenu }, owner: { other: owner.otherMenu, refused: owner.refused.toast } }));
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exit(1); });
