// Web Push as the browser sees it: the receiving side below is written from RFC 8291 with node:crypto
// (ECDH, HKDF, AES-128-GCM), independently of the WebCrypto code it checks. The same output was also
// decrypted by the http_ece library that the web-push package uses (2026-11-09).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { notificationPayload } from './supabase/functions/_shared/notification-payload.js';
import { encrypt, vapidKeys, vapidHeader, send, unb64u } from './supabase/functions/_shared/webpush.js';

const b64u = b => Buffer.from(b).toString('base64url');
function receive(body, ua, auth) {
  const salt = body.subarray(0, 16), rs = body.readUInt32BE(16), idlen = body[20], asPub = body.subarray(21, 21 + idlen), ct = body.subarray(21 + idlen);
  assert.equal(rs, 4096); assert.equal(idlen, 65);
  const shared = ua.computeSecret(asPub);
  const ikm = Buffer.from(crypto.hkdfSync('sha256', shared, auth, Buffer.concat([Buffer.from('WebPush: info\0'), ua.getPublicKey(), asPub]), 32));
  const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
  const d = crypto.createDecipheriv('aes-128-gcm', cek, nonce); d.setAuthTag(ct.subarray(ct.length - 16));
  const plain = Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]);
  assert.equal(plain[plain.length - 1], 2, 'the last record ends with delimiter 2');
  return plain.subarray(0, plain.length - 1).toString('utf8');
}

test('a notification is readable by the subscribed browser only', async () => {
  const ua = crypto.createECDH('prime256v1'); ua.generateKeys();
  const auth = crypto.randomBytes(16);
  const msg = JSON.stringify({ title: 'სიმა · ახალი წერილი', body: 'ანა გწერს: „გამარჯობა“', go: 'community:c:x' });
  const body = Buffer.from(await encrypt(msg, b64u(ua.getPublicKey()), b64u(auth)));
  assert.equal(receive(body, ua, auth), msg);
  const other = crypto.createECDH('prime256v1'); other.generateKeys();
  assert.throws(() => receive(body, other, auth));
  assert.throws(() => receive(body, ua, crypto.randomBytes(16)));
  assert.ok(body.length < 4096, 'fits one push message');
});

test('the VAPID token names the push service and is signed by the server key', async () => {
  const k = await vapidKeys();
  assert.equal(unb64u(k.publicKey).length, 65);
  assert.ok(k.privateJwk.d && !('d' in { publicKey: k.publicKey }));
  const h = await vapidHeader('https://web.push.apple.com/QK1/abc', k, 'https://yanx447.github.io', Date.UTC(2026, 10, 9));
  const [, tok, key] = h.match(/^vapid t=([^,]+), k=(.+)$/);
  assert.equal(key, k.publicKey);
  const [hd, cl, sg] = tok.split('.');
  const pub = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: b64u(unb64u(key).subarray(1, 33)), y: b64u(unb64u(key).subarray(33)) }, format: 'jwk' });
  assert.ok(crypto.verify('sha256', Buffer.from(hd + '.' + cl), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(sg, 'base64url')));
  const claims = JSON.parse(Buffer.from(cl, 'base64url'));
  assert.deepEqual(claims, { aud: 'https://web.push.apple.com', exp: Date.UTC(2026, 10, 9) / 1000 + 43200, sub: 'https://yanx447.github.io' });
});

test('send() posts the encrypted body with the headers push services require', async () => {
  const ua = crypto.createECDH('prime256v1'); ua.generateKeys();
  const auth = crypto.randomBytes(16), k = await vapidKeys();
  let seen = null;
  const status = await send({ endpoint: 'https://fcm.googleapis.com/fcm/send/xyz', p256dh: b64u(ua.getPublicKey()), auth: b64u(auth) }, { title: 'T', body: 'B' }, k, 'https://x.example',
    { urgency: 'high', topic: 'c:1234-ab', fetch: async (url, init) => { seen = { url, init }; return { status: 201 }; } });
  assert.equal(status, 201);
  assert.equal(seen.init.headers['Content-Encoding'], 'aes128gcm');
  assert.equal(seen.init.headers.Urgency, 'high');
  assert.equal(seen.init.headers.Topic, 'c1234-ab');
  assert.match(seen.init.headers.Authorization, /^vapid t=[\w-]+\.[\w-]+\.[\w-]+, k=[\w-]+$/);
  assert.deepEqual(JSON.parse(receive(Buffer.from(seen.init.body), ua, auth)), { title: 'T', body: 'B' });
});

test('social push uses the sender, text and media from the project profile', () => {
  const base = 'https://project.supabase.co';
  const root = base + '/storage/v1/object/public/avatars/actor/';
  const note = { id: 12, user_id: 'viewer', actor: 'actor', kind: 'message', title: 'Sima · New message',
    go: 'community:c:x', body: 'old title and body', tag: 'c:x', params: { name: 'Nino', what: 'video' } };
  const profile = { display_name: 'ნინო', avatar_url: root + 'avatar.gif', avatar_poster: root + 'still.jpg',
    banner_url: root + 'concert.mp4', banner_poster: root + 'wide.jpg' };
  const payload = notificationPayload(note, profile, base, 'en');
  assert.deepEqual([payload.title, payload.body, payload.tag, payload.uid], ['ნინო', 'Sent you a video', 'pd-12', 'viewer']);
  assert.deepEqual([payload.icon, payload.image, payload.avatar, payload.banner], [profile.avatar_poster, profile.banner_poster, profile.avatar_url, profile.banner_url]);
  const other = notificationPayload(note, { ...profile, banner_url: root.replace('actor', 'other') + 'x.mp4',
    banner_poster: profile.banner_poster.replace(base, 'https://example.org') }, base, 'en');
  assert.equal(other.banner, undefined); assert.equal(other.image, undefined);
  const comment = notificationPayload({ ...note, kind: 'comment', go: 'community:p:3' }, profile, base, 'en');
  assert.equal(comment.go, 'community:p:3:comments');
});

test('apns.send signs an ES256 provider token and posts an alert to the device (no network: fetch is mocked)', async () => {
  const { send } = await import('./supabase/functions/_shared/apns.js');
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const der = Buffer.from(await crypto.subtle.exportKey('pkcs8', pair.privateKey)).toString('base64');
  const config = { key_id: 'ABC123DEFG', team_id: 'TEAM123456', private_key: `-----BEGIN PRIVATE KEY-----\n${der}\n-----END PRIVATE KEY-----`, sandbox: true };
  const calls = [], realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => { calls.push({ url, init }); return new Response(null, { status: 200 }); };
  try {
    const device = 'a'.repeat(64);
    const status = await send(config, device, { id: 7, title: 'ბექა', body: 'hello', go: 'community:chats', tag: 'pd-7', thread: 'chat-1', kind: 'message' });
    assert.equal(status, 200);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, 'https://api.sandbox.push.apple.com/3/device/' + device);
    const h = calls[0].init.headers;
    assert.equal(h['apns-topic'], 'com.yanx.panduri');
    assert.equal(h['apns-push-type'], 'alert');
    const [head, claims, sig] = h.authorization.replace(/^bearer /, '').split('.');
    const dec = s => JSON.parse(Buffer.from(s, 'base64url').toString());
    assert.deepEqual(dec(head), { alg: 'ES256', kid: 'ABC123DEFG' });
    assert.equal(dec(claims).iss, 'TEAM123456');
    const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pair.publicKey, Buffer.from(sig, 'base64url'), new TextEncoder().encode(head + '.' + claims));
    assert.ok(ok, 'the provider token verifies with the public key');
    const body = JSON.parse(calls[0].init.body);
    assert.deepEqual(body.aps.alert, { title: 'ბექა', body: 'hello' });
    assert.equal(body.go, 'community:chats', 'the app reads go to open the right screen');
    assert.equal(await send(config, 'not-a-token', { tag: 'x' }), 410, 'a malformed token is dropped without a request');
    assert.equal(calls.length, 1);
  } finally { globalThis.fetch = realFetch; }
});

test('a ring carries its call, the caller’s own photo and the decline token; a missed call takes the ring’s place', () => {
  const base = 'https://x.supabase.co', actor = '11111111-1111-1111-1111-111111111111';
  const face = { display_name: 'მარი', avatar_url: base + '/storage/v1/object/public/avatars/' + actor + '/a1.gif', avatar_poster: base + '/storage/v1/object/public/avatars/' + actor + '/a1.jpg' };
  const ring = notificationPayload({ id: 9, user_id: 'u', actor, kind: 'call', title: 'მარი', body: 'შემომავალი ვიდეოზარი…', go: 'community:c:x:მარი', tag: 'call:abc-12345',
    params: { call: 'abc-12345', conv: 'x', video: true, tk: 't'.repeat(64), at: 1765000000 } }, face, base, 'ka');
  assert.equal(ring.title, 'მარი');
  assert.equal(ring.call, 'abc-12345'); assert.equal(ring.video, 1); assert.equal(ring.tk.length, 64);
  assert.equal(ring.tag, 'call:abc-12345');
  assert.equal(ring.icon, face.avatar_poster, 'a GIF avatar is shown by its still poster where the system cannot animate');
  assert.equal(ring.avatar, face.avatar_url);
  const missed = notificationPayload({ id: 10, user_id: 'u', actor, kind: 'call_missed', title: 'მარი', body: 'გამოტოვებული ვიდეოზარი', go: 'community:c:x', tag: 'callm:x',
    params: { call: 'abc-12345', video: true, more: 1, tk: 'secret' } }, face, base, 'ka');
  assert.equal(missed.collapse, 'call:abc-12345');
  assert.equal(missed.tk, undefined, 'the decline token rides only on the ring');
  assert.match(missed.body, /\(2\)$/);
  const hidden = notificationPayload({ id: 11, user_id: 'u', actor, kind: 'message', title: 'x', body: 'secret text', go: null, tag: 'c:x', params: { s: 'secret text' } }, face, base, 'en', { preview: false });
  assert.equal(hidden.body, 'New message', 'previews off: no message text on the lock screen');
});
