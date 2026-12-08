const enc = new TextEncoder();
const b64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
let cached;
async function providerToken(config) {
  const now = Math.floor(Date.now() / 1000);
  if (cached?.until > now) return cached.jwt;
  const pem = config.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const key = await crypto.subtle.importKey('pkcs8', Uint8Array.from(atob(pem), c => c.charCodeAt(0)),
    { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const header = b64(enc.encode(JSON.stringify({ alg: 'ES256', kid: config.key_id })));
  const claims = b64(enc.encode(JSON.stringify({ iss: config.team_id, iat: now })));
  const input = header + '.' + claims;
  const signature = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(input));
  const jwt = input + '.' + b64(signature);
  cached = { jwt, until: now + 3000 };
  return jwt;
}

export async function send(config, device, note) {
  if (typeof device !== 'string' || !/^[0-9a-f]{32,256}$/i.test(device)) return 410;
  const host = config.sandbox ? 'https://api.sandbox.push.apple.com' : 'https://api.push.apple.com';
  const token = await providerToken(config);
  const aps = { alert: { title: note.title, body: note.body }, sound: 'default', 'thread-id': note.thread };
  if (note.banner || note.avatar) aps['mutable-content'] = 1;
  // a ring or a missed call is time-sensitive: it shows through a Focus that allows it
  if (note.kind === 'call' || note.kind === 'call_missed') { aps['interruption-level'] = 'time-sensitive'; aps.category = note.kind === 'call' ? 'PD_CALL' : 'PD_MISSED'; }
  const response = await fetch(host + '/3/device/' + device, {
    method: 'POST', signal: AbortSignal.timeout(10000),
    headers: { authorization: 'bearer ' + token, 'apns-topic': 'com.yanx.panduri', 'apns-push-type': 'alert',
      'apns-priority': '10', 'apns-expiration': String(Math.floor(Date.now() / 1000) + (note.kind === 'call' ? 45 : 3600)), 'apns-collapse-id': String(note.collapse || note.tag).slice(0, 64) },
    body: JSON.stringify({ ...note, aps })
  });
  return response.status;
}

/** PushKit (VoIP): only for a real incoming call, and for that call's end. The app reports every one of them to
    CallKit at once, as Apple requires; a late one (the call is already over) is reported and ended in the same moment.
    Never used for ordinary notifications. */
export async function sendVoip(config, device, data) {
  if (typeof device !== 'string' || !/^[0-9a-f]{32,256}$/i.test(device)) return 410;
  const host = config.sandbox ? 'https://api.sandbox.push.apple.com' : 'https://api.push.apple.com';
  const token = await providerToken(config);
  const response = await fetch(host + '/3/device/' + device, {
    method: 'POST', signal: AbortSignal.timeout(10000),
    headers: { authorization: 'bearer ' + token, 'apns-topic': 'com.yanx.panduri.voip', 'apns-push-type': 'voip',
      'apns-priority': '10', 'apns-expiration': '0' },
    body: JSON.stringify(data)
  });
  return response.status;
}
