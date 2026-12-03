// Records: screenshots of the leaderboards, the medals, the level sheet, a profile's records and the result card at
// phone, tablet and desktop sizes. The server is replaced by a fixture (this file only — the app never shows made-up
// people): the answers have the shapes of migration 202612030001's RPCs. Checks console errors, raw i18n keys and
// horizontal overflow on every screen.
//   node qa/records-shots.cjs <out-dir>        (APP_DIR=dist/app · LANG_UI=ka|en)
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const DIR = path.resolve(process.env.APP_DIR || path.join(__dirname, '../dist/app')), OUT = path.resolve(process.argv[2] || 'records-shots');
const LANG = process.env.LANG_UI || 'ka';
const SIZES = { phone: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 }, desk: { width: 1280, height: 860 } };
const HOST = 'http://pd.test/', SB = 'https://tecynfffgjgrcafmfqty.supabase.co';
const ME = '11111111-1111-1111-1111-111111111111';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.wav': 'audio/wav' };

// ---------- the fixture
const names = ['Giorgi', 'Mari', 'Sandro', 'Luka', 'Ana', 'Nika', 'Tamar', 'Dato', 'Elene', 'Levan', 'Nino', 'Irakli'];
const people = names.map((n, i) => ({ user_id: i === 4 ? ME : 'aaaaaaaa-0000-4000-8000-' + String(i).padStart(12, '0'), display_name: n, nickname: n.toLowerCase(), avatar_url: null, level: 24 - i * 2, vip: i === 0 || i === 6 }));
const board = people.map((p, i) => Object.assign({}, p, { rank: i === 2 ? 2 : i + 1, value: i === 2 ? 10950 : 12480 - i * 760, medal: ['top_1', 'streak_30', 'combo_100', null, 'first_record', 'games_100', null, 'week_champ', null, null, 'level_5', null][i], change: [0, 2, -1, 3, 4, -2, null, 1, 0, -3, 5, null][i], me: i === 4 }));
const medals = ['first_game', 'first_record', 'first_lesson', 'games_10', 'games_100', 'streak_7', 'streak_30', 'streak_100', 'acc_100', 'combo_50', 'combo_100', 'rhythm_master', 'acharuli_master', 'khorumi_master', 'mtiuluri_master', 'kazbeguri_master', 'week_champ', 'month_champ', 'top_10', 'top_1', 'level_5', 'level_10', 'level_20', 'stars_50'];
const RAR = { games_100: 'rare', streak_7: 'rare', streak_30: 'epic', streak_100: 'legendary', acc_100: 'epic', combo_50: 'rare', combo_100: 'epic', rhythm_master: 'legendary', acharuli_master: 'epic', khorumi_master: 'epic', mtiuluri_master: 'epic', kazbeguri_master: 'epic', week_champ: 'epic', month_champ: 'legendary', top_10: 'epic', top_1: 'legendary', level_10: 'rare', level_20: 'epic', stars_50: 'rare' };
const got = new Set(['first_game', 'first_record', 'first_lesson', 'games_10', 'streak_7', 'combo_50', 'acharuli_master', 'level_5']);
const medalList = medals.map(id => ({ id, rarity: RAR[id] || 'common', goal: 10, metric: id.startsWith('top') ? 'top' : 'games', value: got.has(id) ? 10 : 4, at: got.has(id) ? '2026-11-20T10:00:00Z' : null, owners: 3 }));
const profile = { visible: true, public: true, xp: 1370, level: 6, games: 15, completed: 12, stages: 9, stars: 11, combo: 28, acc: .93, records: 4, lessons: 7, streak: 7, bestStreak: 21, lastDay: '2026-12-04',
  featured: ['acharuli_master'], ranks: { overall: 27, xp: 31, stars: 12, combo: 9, best_streak: 4 }, today: '2026-12-04', tz: 'Asia/Tbilisi',
  days: ['2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04'],
  medals: [...got].map(id => ({ id, at: '2026-11-20T10:00:00Z' })),
  games_list: [{ g: 'rush', l: '1', d: 'normal', best: 6000, combo: 35, acc: .95, stars: 3, plays: 9, last: 4200, at: '2026-12-03T10:00:00Z', rank: 1 }, { g: 'rhythm', l: 'acharuli', d: 'easy', best: 3100, combo: 12, acc: .82, stars: 2, plays: 4, last: 3100, at: '2026-12-01T10:00:00Z', rank: 5 }, { g: 'hunt', l: '2', d: 'challenge', best: 2200, combo: 9, acc: .8, stars: 2, plays: 3, time: 2.4, last: 1800, at: '2026-11-30T10:00:00Z', rank: 3 }] };
const RPC = {
  leaderboard: a => (a.p_scope === 'friends' ? board.slice(0, 4) : a.p_off ? [] : board),
  leaderboard_me: () => ({ rank: 5, value: 9440, players: 214, next: 9720, nextName: 'Luka', gap: 280, change: 4 }),
  lb_profile: () => profile, lb_medals: () => medalList, lb_set_prefs: () => null, game_start: () => 'bbbbbbbb-0000-4000-8000-000000000001',
  my_challenges: () => [{ id: 1, g: 'rush', l: '2', d: 'hard', seed: 77, status: 'pending', mine: false, name: 'Mari', myScore: null, theirScore: 5400, at: '2026-12-04T09:00:00Z' },
    { id: 2, g: 'rhythm', l: 'acharuli', d: 'easy', seed: 0, status: 'done', mine: true, name: 'Luka', myScore: 6100, theirScore: 5800, won: true, at: '2026-12-02T09:00:00Z' }],
  lb_community: () => ({ week: board.slice(0, 5), best: board.slice(0, 5), champions: [{ user_id: people[1].user_id, kind: 'week', name: 'Mari' }, { user_id: people[0].user_id, kind: 'month', name: 'Giorgi' }],
    records: [{ user_id: people[3].user_id, g: 'rush', l: '3', d: 'hard', best: 7200, name: 'Luka' }], friendMedals: [{ user_id: people[1].user_id, id: 'streak_30', name: 'Mari' }], popular: [{ g: 'rush', l: '2', d: 'hard', n: 6 }] }),
  game_finish: () => ({ ok: true, xp: 62, xpTotal: 1432, level: 6, levelBefore: 6, improved: true, first: false, best: 6400, stars: 3, rankBefore: 4, rank: 2, top1: false, ach: ['combo_50'], streak: 7, bestStreak: 21 }),
  profile_card: () => [{ id: ME, nickname: 'ana', display_name: 'Ana', avatar_url: null, bio: '', level: 6, vip: false, followers: 12, following: 8, likes: 40, videos: 0, i_follow: false, follows_me: false, relation: 'self', blocked: false, banner_url: null }],
  is_owner: () => false
};

async function open(b, vp) {
  const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 1 });
  const p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(String(e.message || e)));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|favicon|ERR_/.test(m.text())) errs.push(m.text()); });
  await ctx.route(HOST + '**', async route => {
    const u = new URL(route.request().url()); let f = path.join(DIR, decodeURIComponent(u.pathname.replace(/^\//, '')) || 'index.html');
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: '' });
    route.fulfill({ status: 200, body: fs.readFileSync(f), headers: { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' } });
  });
  await ctx.route(SB + '/**', route => {
    const u = new URL(route.request().url()), m = /\/rest\/v1\/rpc\/(\w+)/.exec(u.pathname);
    let body = [];
    if (m) { const a = JSON.parse(route.request().postData() || '{}'); body = RPC[m[1]] ? RPC[m[1]](a) : null; }
    else if (u.pathname.startsWith('/auth/v1/user')) body = { id: ME, email: 'qa@example.invalid' };
    else if (u.pathname.startsWith('/rest/v1/profiles')) body = [{ id: ME, display_name: 'Ana', nickname: 'ana', avatar_url: null, role: 'user', xp: 1370, level: 6 }];
    else if (u.pathname.startsWith('/rest/v1/xp_events')) body = [{ amount: 62, source: 'game', created_at: new Date().toISOString() }, { amount: 30, source: 'lesson', created_at: new Date().toISOString() }, { amount: 10, source: 'achievement', created_at: new Date().toISOString() }];
    route.fulfill({ status: 200, body: JSON.stringify(body), headers: { 'content-type': 'application/json' } });
  });
  await ctx.addInitScript(([me, lang]) => {
    localStorage.setItem('pd2:cloud.session', JSON.stringify({ access_token: 'qa', refresh_token: 'qa', expires_at: Math.floor(Date.now() / 1000) + 86400, user: { id: me, email: 'qa@example.invalid' } }));
    localStorage.setItem('pd2:lang', JSON.stringify(lang)); localStorage.setItem('pd2:onboarded', 'true'); localStorage.setItem('pd2:intro.done', 'true'); localStorage.setItem('pd2:gm.intro', String(Date.now()));
    localStorage.setItem('pd2:md.rules.' + me, 'true');
  }, [ME, LANG]);
  await p.goto(HOST + 'index.html'); await p.waitForFunction(() => window.PD && PD.app && PD.records, null, { timeout: 30000 });
  await p.waitForTimeout(800);
  return { ctx, p, errs };
}
async function check(p, name, errs) {
  const r = await p.evaluate(() => {
    const raw = [...document.querySelectorAll('.rk *')].filter(e => e.children.length === 0 && /^(rk|lv|gm|nt|sn)\.[a-zA-Z_.]+$/.test((e.textContent || '').trim())).map(e => e.textContent.trim());
    const over = document.documentElement.scrollWidth > innerWidth + 1;
    const wide = [...document.querySelectorAll('.rk *')].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > innerWidth + 1 && !e.closest('.rk-cats,.rk-strip'); }).map(e => e.className).slice(0, 5);
    return { raw, over, wide };
  });
  console.log(name.padEnd(22), r.raw.length ? 'RAW KEYS ' + r.raw.join(',') : 'keys ok', r.over || r.wide.length ? 'OVERFLOW ' + r.wide.join(' | ') : 'no overflow', errs.length ? 'ERRORS ' + errs.slice(-3).join(' | ').slice(0, 300) : 'no errors');
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  for (const [size, vp] of Object.entries(SIZES)) {
    const { ctx, p, errs } = await open(b, vp);
    const shot = async (name, full) => { await p.waitForTimeout(700); await check(p, size + '-' + name, errs); await p.screenshot({ path: path.join(OUT, size + '-' + name + '.png'), fullPage: !!full }); };
    await p.evaluate(() => PD.app.go('records')); await shot('board', true);
    await p.evaluate(() => { PD.store.set('rk.view', Object.assign(PD.store.get('rk.view', {}), { cat: 'game' })); PD.app.go('records', null, true); }); await shot('board-game');
    await p.evaluate(() => { PD.store.set('rk.view', Object.assign(PD.store.get('rk.view', {}), { cat: 'overall' })); PD.app.go('records', 'medals'); }); await shot('medals', true);
    await p.click('.rk-mcell.on'); await shot('medal-sheet'); await p.keyboard.press('Escape');
    await p.evaluate(() => PD.app.go('records', 'challenges')); await shot('challenges');
    await p.evaluate(() => PD.records.levelSheet()); await shot('level-sheet'); await p.keyboard.press('Escape');
    await p.evaluate(() => PD.app.go('games')); await shot('games-hub');
    await p.evaluate(() => PD.app.go('community', 'me')); await p.waitForTimeout(800); await shot('profile', true);
    await p.evaluate(() => { const b = document.querySelector('.cp-tabs button[data-k="records"]'); if (b) b.click(); }); await shot('profile-records', true);
    await p.evaluate(() => PD.app.go('community', 'friends')); await shot('community', true);
    // the result card exactly as the stage shows it
    await p.evaluate(() => { const el = PD.records.slot(); el.style.cssText = 'position:fixed;inset:auto 0 0 0;background:#000;padding:24px;z-index:99999'; document.body.append(el);
      const S = { g: 'rush', l: 1, d: 'normal', dev: false, opts: {}, o: {}, playMs: 61000, mode: { seed: 77, practice: false } }; PD.records.start(S);
      return PD.records.finish(S, { score: 6400, acc: .94, stars: 3, maxCombo: 52, hits: 40, total: 42, miss: 2 }, { daily: false }, el); });
    await shot('result');
    await ctx.close();
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
