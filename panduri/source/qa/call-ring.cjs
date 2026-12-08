const assert = require('node:assert/strict');
const fs = require('node:fs');
const { test } = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../src/community.js'), 'utf8');

function fixture() {
  const dialogs = new Set(), events = new Map(), sent = [], routes = [], signals = [];
  const ring = { id: 1, conversation_id: 'conversation', sender: 'caller', kind: 'ring', payload: { call: 'call-test-1', video: false }, created_at: new Date().toISOString() };
  const cloud = {
    uid: 'callee', session: null, configured: true,
    db: { select: async (_, q) => !q.id || ring.id > Number(q.id.slice(3)) ? [ring] : [] },
    chat: { state: async () => ({ preferences: { muted: true } }) },
    signal: {
      since: async () => signals.slice(),
      send: async (...entry) => { sent.push(entry); }
    }
  };
  const PD = {
    cloud, i18n: { add() {} }, bus: { on() {} }, ic: {}, messenger: { icons: {} },
    app: { go: (...route) => { routes.push(route); } },
    h: (_, props) => ({ props, remove() { dialogs.delete(this); } })
  };
  vm.runInNewContext(source, {
    PD, t: name => name,
    document: {
      hidden: false, body: { append: el => dialogs.add(el) },
      addEventListener: (name, fn) => events.set(name, fn)
    },
    setTimeout: () => 1, clearTimeout() {}
  });
  cloud.session = { user: { id: cloud.uid } };
  const tick = async () => {
    events.get('visibilitychange')();
    await new Promise(resolve => setImmediate(resolve));
  };
  const answer = (call = ring.payload.call, sender = 'callee') => {
    signals.push({ id: 2, sender, kind: 'answer', payload: { call } });
  };
  return { answer, cloud, dialogs, ring, routes, sent, tick, call: PD.call };
}

test('a call answered on another device closes the open incoming dialog', async () => {
  const f = fixture();
  await f.tick();
  assert.equal(f.dialogs.size, 1);
  f.answer();
  await f.tick();
  assert.equal(f.dialogs.size, 0);
  assert.deepEqual(f.sent, []);
});

test('returning to the app does not ring an already answered call', async () => {
  const f = fixture();
  f.answer();
  await f.tick();
  assert.equal(f.dialogs.size, 0);
});

test('an answer to another call, or from the caller, leaves the current ring alone', async () => {
  const f = fixture();
  f.answer('different-call');
  f.answer(f.ring.payload.call, 'caller');
  await f.tick();
  assert.equal(f.dialogs.size, 1);
});

test('opening the same call from a notification does not mark it busy', async () => {
  const f = fixture();
  await f.tick();
  const originalDialog = [...f.dialogs][0];
  await f.call.fromNative(f.ring.payload.call, 'show');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(f.dialogs.size, 1);
  assert.equal([...f.dialogs][0], originalDialog);
  assert.deepEqual(f.sent, []);
});

test('a notification lookup from an old session cannot open a chat on a different account', async () => {
  const f = fixture();
  f.cloud.db.select = async () => {
    f.cloud.uid = 'next-account';
    f.cloud.session = { user: { id: f.cloud.uid } };
    return [f.ring];
  };
  await f.call.fromNative(f.ring.payload.call, 'show');
  assert.deepEqual(f.routes, []);
  assert.deepEqual(f.sent, []);
});
