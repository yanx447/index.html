const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, '../src/notify.js'), 'utf8');
function fixture(globals = {}) {
  const data = new Map(), listeners = new Map();
  const cloud = { uid: 'a', session: true, configured: true, notes: {}, chat: {} };
  const PD = {
    cloud,
    i18n: { add() {}, t: key => key },
    store: { get: (key, fallback) => data.get(key) ?? fallback, set: (key, value) => data.set(key, value) },
    bus: { on: (name, cb) => listeners.set(name, cb), emit() {} }
  };
  vm.runInNewContext(source, {
    PD, document: { addEventListener() {} }, window: {}, navigator: {}, setTimeout() {}, ...globals
  });
  return { notify: PD.notify, cloud, data, PD };
}

test('late notifications from an old account cannot change the active inbox or its cursor', async () => {
  const { notify, cloud, data } = fixture();
  let finish;
  cloud.notes.since = () => new Promise(resolve => { finish = resolve; });
  const previous = notify.pull();
  cloud.uid = 'b';
  cloud.notes.since = async () => [{ id: 10, kind: 'news', title: 'Second inbox', read_at: 'yes' }];
  await notify.pull();
  finish([{ id: 90, kind: 'news', title: 'Previous inbox' }]);
  await previous;
  assert.equal(data.get('notify.srv.b'), 10);
  assert.equal(data.has('notify.srv.a'), false);
  assert.deepEqual(Array.from(notify.log(), row => row.title), ['Second inbox']);
});

test('cached and fallback chat notifications are isolated on a shared device', async () => {
  const { notify, cloud, data } = fixture();
  data.set('notify', { on: true, quiet: false, kinds: {} });
  data.set('notify.log', [
    { id: 'a-server', title: 'First inbox', uid: 'a' },
    { id: 'old', title: 'Legacy message', key: 'msg:1:1' },
    { id: 'local', title: 'Public reminder' }
  ]);
  data.set('notify.chat.a', { 7: 1 });
  cloud.chat.list = async () => [{ id: 7, last_at: new Date(1000).toISOString(), last_sender: 'friend', last_body: 'Hello' }];
  await notify.pollSocial();
  assert.ok(notify.log().some(row => row.key === 'msg:7:1000' && row.uid === 'a'));
  cloud.uid = 'b';
  await notify.pollSocial();
  assert.deepEqual(Array.from(notify.log(), row => row.title), ['Public reminder']);
  assert.equal(data.get('notify.chat.b')[7], 1000);
});

function release(version, options) {
  const tag = 'panduri-v' + version;
  return {
    draft: false, prerelease: false, tag_name: tag, published_at: '2026-12-04T09:00:00Z',
    assets: ['Android.apk', 'Windows-Setup.exe', 'macOS-arm64.dmg', 'macOS-x64.dmg'].map(suffix => {
      const name = 'Panduri-' + version + '-' + suffix;
      return { name, state: 'uploaded', size: 100, browser_download_url: 'https://github.com/yanx447/index.html/releases/download/' + tag + '/' + name };
    }),
    ...options
  };
}

test('a complete public release is selected numerically and announced once', async () => {
  const rows = [release('3.1.0', { draft: true }), release('2.0.0', { assets: [] }),
    release('1.99.0', { prerelease: true }), release('1.9.9'), release('1.10.0')];
  const { notify, data, PD } = fixture({
    AbortSignal, fetch: async () => ({ ok: true, json: async () => rows })
  });
  PD.APP_VERSION = '1.9.9';
  const sima = [];
  PD.sima = { releaseNotice: v => sima.push(v) };
  await notify.checkRelease();
  assert.equal(data.get('panduri.publicVersion'), '1.10.0');
  assert.equal(notify.log().length, 1);
  assert.equal(sima[0], '1.10.0');
  notify.clear();
  data.delete('panduri.checkedReleaseAt');
  await notify.checkRelease();
  assert.equal(notify.log().length, 0);
});

test('a current build and an iOS build skip unrelated update messages', async () => {
  let calls = 0;
  const window = {};
  const { notify, data, PD } = fixture({
    AbortSignal, window,
    fetch: async () => { calls++; return { ok: true, json: async () => [release('1.10.0')] }; }
  });
  PD.APP_VERSION = '1.10.0';
  await notify.checkRelease();
  assert.equal(notify.log().length, 0);
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios' };
  PD.APP_VERSION = '1.8.0';
  data.delete('panduri.checkedReleaseAt');
  await notify.checkRelease();
  assert.equal(notify.log().length, 0);
  assert.equal(calls, 1);
});
