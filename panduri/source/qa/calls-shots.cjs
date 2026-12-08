// The calls in a chat, the calls page and the notification inbox's groups, in a real browser with an in-memory server.
// node qa/calls-shots.cjs  → screenshots in docs/v2-review/calls
const { chromium } = require('playwright'), assert = require('node:assert/strict'), path = require('node:path'), fs = require('node:fs');
const { mount } = require('./messenger.cjs');
const out = path.resolve(__dirname, '../../../docs/v2-review/calls'); fs.mkdirSync(out, { recursive: true });

const ago = s => new Date(Date.now() - s * 1000).toISOString();
const CALLS = [   // as the server returns them for the chat: newest first
  { id: 'c3', conversation_id: 'conversation', caller: 'other', callee: 'self', video: false, status: 'cancelled', created_at: ago(20), answered_at: null, connected_at: null, ended_at: ago(5), duration_s: 0 },
  { id: 'c2', conversation_id: 'conversation', caller: 'self', callee: 'other', video: true, status: 'ended', created_at: ago(45), answered_at: ago(44), connected_at: ago(43), ended_at: ago(40), duration_s: 5040 },
  { id: 'c1', conversation_id: 'conversation', caller: 'other', callee: 'self', video: false, status: 'ended', created_at: ago(100), answered_at: ago(99), connected_at: ago(98), ended_at: ago(95), duration_s: 755 }
];

(async () => {
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const errors = [];
  try {
    for (const lang of ['ka', 'en']) for (const [width, height] of [[390, 844], [1440, 900]]) {
      const page = await browser.newPage({ viewport: { width, height }, permissions: ['microphone', 'camera'], serviceWorkers: 'block' });
      page.on('pageerror', e => errors.push(lang + width + ': ' + e.message));
      await mount(page, lang);
      await page.evaluate(CALLS => {
        window.callRows = CALLS; window.hidden = [];
        const select = PD.cloud.db.select, rpc = PD.cloud.db.rpc;
        PD.cloud.db.select = async (table, q) => table === 'calls' ? callRows.filter(r => !hidden.includes(r.id)) : select(table, q);
        PD.cloud.db.rpc = async (fn, args) => {
          if (fn === 'call_hide') { hidden.push(...args.call_refs); return null; }
          if (fn === 'my_calls') return callRows.filter(r => !hidden.includes(r.id)).map(r => ({ ...r, other: 'other', other_name: 'მარი', other_nick: 'mari', other_avatar: null, outgoing: r.caller === 'self' }));
          return rpc(fn, args);
        };
        window.started = []; PD.call.start = (conv, name, video) => started.push({ conv, name, video });
        PD.app.go('community', 'c:conversation:ნუკრი', true);
      }, CALLS);
      await page.locator('.zr-card').nth(2).waitFor();
      // three cards, in time order among the messages, each on its own side
      const cards = await page.$$eval('.ms-messages > *', els => els.map(e => e.classList.contains('zr-item') ? 'card:' + e.dataset.call : e.classList.contains('ms-day') ? 'day' : e.dataset.at ? 'msg' : '').filter(Boolean));
      assert.deepEqual(cards.filter(x => x.startsWith('card')), ['card:c1', 'card:c2', 'card:c3']);
      assert.ok(cards.indexOf('day') < cards.indexOf('card:c1') && cards.indexOf('card:c1') < cards.indexOf('msg'), 'the oldest call comes before the first message: ' + cards.join(' '));
      const txt = await page.locator('.zr-card').allInnerTexts();
      if (lang === 'ka') {
        assert.match(txt[0], /შემომავალი ზარი[\s\S]*12 წუთი და 35 წამი[\s\S]*გადარეკვა/);
        assert.match(txt[1], /გამავალი ვიდეოზარი[\s\S]*1 საათი და 24 წუთი[\s\S]*ხელახლა დარეკვა/);
        assert.match(txt[2], /გამოტოვებული ზარი/);
      } else {
        assert.match(txt[0], /Incoming call[\s\S]*12 minutes and 35 seconds/);
        assert.match(txt[1], /Outgoing video call[\s\S]*1 hour and 24 minutes/);
      }
      assert.ok(await page.locator('.zr-card.missed').count() === 1);
      assert.ok(await page.locator('.zr-card.out').count() === 1);
      await page.locator('.zr-item[data-call="c2"]').scrollIntoViewIfNeeded();
      await page.screenshot({ path: path.join(out, `chat-${lang}-${width}.png`) });
      await page.locator('.zr-item[data-call="c3"] .zr-card-act').click();
      assert.deepEqual(await page.evaluate(() => started), [{ conv: 'conversation', name: 'ნუკრი', video: false }]);
      // details, then remove from my history
      await page.locator('.zr-item[data-call="c1"] .zr-card-main').click();
      await page.locator('.zr-sheet').waitFor(); await page.waitForTimeout(350);
      await page.screenshot({ path: path.join(out, `details-${lang}-${width}.png`) });
      await page.locator('.zr-del').click();
      await page.waitForFunction(() => !document.querySelector('.zr-item[data-call="c1"]'));

      // the calls page
      await page.evaluate(() => { PD.bus.emit('route'); document.documentElement.classList.remove('chat-on'); const w = document.createElement('div'); document.getElementById('page').replaceChildren(w); PD.calls.page(w); });
      await page.locator('.zr-row').nth(1).waitFor();
      assert.equal(await page.locator('.zr-row').count(), 2);
      await page.locator('.zr-chip').nth(1).click();   // missed
      assert.equal(await page.locator('.zr-row').count(), 1);
      assert.equal(await page.locator('.zr-row.missed').count(), 1);
      await page.locator('.zr-chip').nth(0).click();
      await page.locator('.zr-tools input[type=search]').fill('zzz');
      assert.equal(await page.locator('.zr-row').count(), 0);
      await page.locator('.zr-tools input[type=search]').fill('მარ');
      assert.equal(await page.locator('.zr-row').count(), 2);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'no sideways scroll');
      await page.screenshot({ path: path.join(out, `calls-${lang}-${width}.png`) });

      // the inbox: groups, a missed call with its red title, delete one
      await page.evaluate(() => {
        const me = PD.cloud.uid, now = Date.now();
        PD.store.set('notify.log', [
          { id: 'n1', srv: 1, uid: me, kind: 'call_audio', sk: 'call_missed', title: 'მარი', body: PD.i18n.t('sn.missedA'), go: null, at: now - 300000, read: false, actor: 'other' },
          { id: 'n2', srv: 2, uid: me, kind: 'social', sk: 'message', title: 'მარი', body: 'როგორ ხარ? ❤️', go: null, at: now - 20000, read: false, actor: 'other' },
          { id: 'n3', srv: 3, uid: me, kind: 'feed', sk: 'post_reaction', title: 'გიორგი', body: 'მოიწონა თქვენი ვიდეო.', go: null, at: now - 120000, read: true, actor: 'third' }]);
        PD.store.set('nt.cat', 'all'); PD.social.faces = async ids => new Map(ids.map(id => [id, { name: id === 'other' ? 'მარი' : 'გიორგი' }]));
        PD.cloud.notes.since = async () => []; PD.cloud.notes.status = async () => [];
        const w = document.createElement('div'); document.getElementById('page').replaceChildren(w); PD.notify.page(w);
      });
      await page.locator('.nt-cats').waitFor();
      assert.equal(await page.locator('.nt-cat').count(), 8);
      assert.equal(await page.locator('.nt-item').count(), 3);
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(out, `inbox-${lang}-${width}.png`) });
      await page.locator('.nt-del').first().click();
      assert.equal(await page.locator('.nt-item').count(), 2);
      await page.close();
    }
    assert.deepEqual(errors, []);
    console.log('PASS: call cards in time order (ka/en, phone/desktop), durations, call back, details, delete from history; calls page filters/search; inbox groups and delete');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
