// Account notifications, delivered. The database calls this function (pg_net, with a secret only the database and
// this function can read) whenever it writes a notification; it sends each one to every device of that account:
// browsers and the installed PWA by Web Push, the native app by FCM once the owner has configured it.
// GET ?vapid=1 returns the public half of the Web Push key, which the app needs to subscribe. The key pair is made
// here on first use and kept in server_config: the private half never leaves the server.
import { vapidKeys, send as webSend } from '../_shared/webpush.js';
import { send as fcmSend } from '../_shared/fcm.js';
import { send as apnsSend, sendVoip } from '../_shared/apns.js';
import { notificationPayload } from '../_shared/notification-payload.js';

const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
const reply = (status: number, body: unknown, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extra } });

const URL0 = Deno.env.get('SUPABASE_URL') || '';
const SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const APP = Deno.env.get('APP_URL') || '';
const ANON = Deno.env.get('SUPABASE_ANON_KEY') || '';
const SUBJECT = Deno.env.get('PUSH_SUBJECT') || (APP ? new URL(APP).origin : URL0);
const rest = (path: string, init: RequestInit = {}) => fetch(URL0 + '/rest/v1/' + path, {
  ...init, signal: AbortSignal.timeout(10000),
  headers: { apikey: SERVICE, Authorization: 'Bearer ' + SERVICE, 'Content-Type': 'application/json', ...(init.headers || {}) },
});
const json = async (r: Response) => { if (!r.ok) throw new Error(r.status + ' ' + await r.text()); return r.json(); };

let keys: { publicKey: string; privateJwk: JsonWebKey } | null = null;
async function loadKeys() {
  if (keys) return keys;
  const read = async () => {
    const rows = await json(await rest('server_config?key=in.(vapid_public,vapid_private)&select=key,value'));
    const m = Object.fromEntries(rows.map((r: { key: string; value: string }) => [r.key, r.value]));
    return m.vapid_public && m.vapid_private ? { publicKey: m.vapid_public, privateJwk: JSON.parse(m.vapid_private) } : null;
  };
  keys = await read();
  if (!keys) {
    const k = await vapidKeys();
    await rest('server_config', { method: 'POST', headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
      body: JSON.stringify([{ key: 'vapid_public', value: k.publicKey }, { key: 'vapid_private', value: JSON.stringify(k.privateJwk) }]) });
    keys = await read();   // two first calls at once: both keep the pair that was saved first
  }
  return keys;
}

let secret: string | null = null;
async function hookSecret() {
  if (secret) return secret;
  secret = await json(await rest('rpc/push_hook_secret', { method: 'POST', body: '{}' }));
  return secret;
}
function same(a: string, b: string) { if (!a || !b || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

// which switch in Settings › Notifications each kind belongs to
const CAT: Record<string, string> = { message: 'social', chat_reaction: 'social', friend_request: 'social', friend_accept: 'social',
  friend_post: 'feed', post_reaction: 'feed', comment: 'feed', share: 'feed', repost: 'feed', follow: 'feed', record: 'records', record_app: 'records', record_top: 'records',
  reminder: 'practice', streak: 'practice', weekly: 'practice', idle: 'idle', update: 'news', test: '',
  // the games: each kind is its own switch (lb_notify already skips a kind switched off; this keeps 'news' from muting them)
  lb_passed: 'lb_passed', lb_rank: 'lb_rank', lb_level: 'lb_level', lb_ach: 'lb_ach', lb_challenge: 'lb_challenge', lb_challenge_done: 'lb_challenge', lb_champion: 'lb_champion',
  call: 'call_audio', call_missed: 'call_audio',
  market_active: 'market', market_extended: 'market', market_expiring: 'market', market_expired: 'market', market_pending: 'market', market_rejected: 'market', market_removed: 'market', market_message: 'market' };
const URGENT = new Set(['message', 'chat_reaction', 'friend_request', 'friend_accept', 'test', 'call', 'call_missed']);
// a call's switch: audio and video calls are separate in Settings › Notifications
const category = (n: Note) => n.kind === 'call' || n.kind === 'call_missed' ? (n.params?.video ? 'call_video' : 'call_audio') : CAT[n.kind] ?? 'news';
const RING_SECONDS = 40;   // a ring older than this is never pushed as a ring: the call is over or about to be
function quiet(tz: string) {
  try { const h = +new Intl.DateTimeFormat('en-US', { timeZone: tz || 'Asia/Tbilisi', hour: 'numeric', hourCycle: 'h23' }).format(new Date()); return h >= 23 || h < 8; }
  catch { return false; }
}
const fcmAccount = (() => { try { const s = Deno.env.get('FCM_SERVICE_ACCOUNT'); return s ? JSON.parse(s) : null; } catch { return null; } })();

const apnsAccount = (() => { try { const s = Deno.env.get('APNS_CONFIG'); return s ? JSON.parse(s) : null; } catch { return null; } })();

type Profile = { id: string; display_name: string | null; nickname: string | null; avatar_url: string | null;
  avatar_poster?: string; banner_url?: string; banner_poster?: string };
type Note = { id: number; user_id: string; actor: string | null; params: Record<string, unknown>; kind: string; title: string; body: string; go: string | null; tag: string | null; created_at: string };
type Device = { id: number; user_id: string; kind: string; endpoint: string; p256dh: string; auth: string };
type Pref = { user_id: string; enabled: boolean; kinds: Record<string, boolean>; quiet: boolean; tz: string; lang: string };

async function deliver(ids: number[]) {
  const list = ids.filter(n => Number.isInteger(n)).slice(0, 500);
  if (!list.length) return { sent: 0 };
  let notes: Note[] = await json(await rest('notifications?pushed_at=is.null&read_at=is.null&id=in.(' + list.join(',') + ')&select=id,user_id,actor,params,kind,title,body,go,tag,created_at'));
  if (!notes.length) return { sent: 0 };
  // a ring goes out only while its call still rings: a late or repeated push never becomes a new incoming call
  const rings = notes.filter(n => n.kind === 'call');
  if (rings.length) {
    const ids = rings.map(n => String(n.params?.call || '')).filter(x => /^[A-Za-z0-9-]{8,64}$/.test(x));
    const live = new Set(ids.length ? (await json(await rest('calls?status=eq.ringing&id=in.(' + ids.join(',') + ')&select=id'))).map((r: { id: string }) => r.id) : []);
    const stale = rings.filter(n => !live.has(String(n.params?.call)) || Date.now() - Date.parse(n.created_at) > RING_SECONDS * 1000);
    if (stale.length) {
      await rest('notifications?id=in.(' + stale.map(n => n.id).join(',') + ')', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ pushed_at: new Date().toISOString() }) });
      notes = notes.filter(n => !stale.includes(n));
      if (!notes.length) return { sent: 0 };
    }
  }
  const users = [...new Set(notes.map(n => n.user_id))].join(',');
  const actors = [...new Set(notes.map(n => n.actor).filter(Boolean))];
  const readProfiles = async (): Promise<Profile[]> => {
    const all = [];
    for (let i = 0; i < actors.length; i += 80) {
      const path = 'profiles?id=in.(' + actors.slice(i, i + 80).join(',') + ')&select=id,display_name,nickname,avatar_url';
      const response = await rest(path + ',avatar_poster,banner_url,banner_poster');
      all.push(...await (response.status === 400 ? rest(path).then(json) : json(response)));
    }
    return all;
  };
  const [prefs, devices, profiles]: [Pref[], Device[], Profile[]] = await Promise.all([
    json(await rest('notify_settings?user_id=in.(' + users + ')&select=user_id,enabled,kinds,quiet,tz,lang')),
    json(await rest('push_devices?user_id=in.(' + users + ')&select=id,user_id,kind,endpoint,p256dh,auth')),
    readProfiles(),
  ]);
  const pref = new Map(prefs.map(p => [p.user_id, p]));
  const people = new Map(profiles.map(p => [p.id, p]));
  const k = devices.some(d => d.kind === 'web') ? await loadKeys() : null;
  const ok = new Set<number>(), gone = new Set<number>();
  let sent = 0;
  const jobs: (() => Promise<void>)[] = [];
  const pending = new Set<number>();
  for (const n of notes) {
    const p = pref.get(n.user_id), cat = category(n), call = n.kind === 'call' || n.kind === 'call_missed';
    const dnd = Number(p?.kinds?.dnd_until) > Date.now();
    // the night's quiet hours hold back everything but calls; Do Not Disturb holds back everything
    if (p && n.kind !== 'test' && (!p.enabled || dnd || (cat && p.kinds && p.kinds[cat] === false) || (!call && p.quiet && quiet(p.tz)))) continue;
    const payload = notificationPayload(n, n.actor ? people.get(n.actor) : undefined, URL0, p?.lang, { preview: p?.kinds?.preview !== false });
    // the lock screen's Decline needs no session: the token of this call and the public API address are enough
    if (n.kind === 'call') Object.assign(payload, { api: URL0, key: ANON || undefined, lang: p?.lang || 'ka' });
    const mine = devices.filter(x => x.user_id === n.user_id), voip = n.kind === 'call' && !!apnsAccount && mine.some(x => x.kind === 'voip');
    for (const d of mine) {
      jobs.push(async () => {
        let status = 0;
        try {
          if (d.kind === 'web' && k) status = await webSend(d, payload, k, SUBJECT, { urgency: URGENT.has(n.kind) ? 'high' : 'normal', topic: (payload.tag || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) || undefined });
          else if (d.kind === 'fcm' && fcmAccount) status = await fcmSend(fcmAccount, d.endpoint, payload, n.kind === 'call' ? RING_SECONDS + 's' : '3600s');
          // an iPhone with CallKit rings by VoIP push; its ordinary token then stays silent for that ring
          else if (d.kind === 'voip' && voip) status = await sendVoip(apnsAccount, d.endpoint, { type: 'call', ...payload });
          else if (d.kind === 'apns' && apnsAccount && !(voip && n.kind === 'call')) status = await apnsSend(apnsAccount, d.endpoint, payload);
          else return;
        } catch (e) { pending.add(n.id); console.warn('push', d.kind, String(e)); return; }
        if (status === 404 || status === 410) gone.add(d.id);
        else if (status >= 200 && status < 300) { ok.add(d.id); sent++; }
        else { if (status === 429 || status >= 500) pending.add(n.id); console.warn('push', d.kind, status); }
      });
    }
  }
  for (let i = 0; i < jobs.length; i += 20) await Promise.all(jobs.slice(i, i + 20).map(f => f()));
  const now = new Date().toISOString();
  const completed = notes.filter(n => !pending.has(n.id));
  if (completed.length) await rest('notifications?id=in.(' + completed.map(n => n.id).join(',') + ')', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ pushed_at: now }) });
  if (gone.size) await rest('push_devices?id=in.(' + [...gone].join(',') + ')', { method: 'DELETE' });
  if (ok.size) await rest('push_devices?id=in.(' + [...ok].join(',') + ')', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ last_ok: now, fails: 0 }) });
  return { sent, gone: gone.size };
}

/** a ring is over (answered here or on another device, declined, cancelled, missed): every device of the callee stops ringing */
async function cancel(c: { user?: string; call?: string; why?: string }) {
  const user = String(c.user || ''), call = String(c.call || ''), why = String(c.why || '').slice(0, 24);
  if (!/^[0-9a-f-]{36}$/i.test(user) || !/^[A-Za-z0-9-]{8,64}$/.test(call)) return { sent: 0 };
  const devices: Device[] = await json(await rest('push_devices?user_id=eq.' + user + '&select=id,user_id,kind,endpoint,p256dh,auth'));
  const k = devices.some(d => d.kind === 'web') ? await loadKeys() : null;
  const data = { type: 'call_end', call, why, tag: 'call:' + call };
  let sent = 0; const gone: number[] = [];
  await Promise.all(devices.map(async d => {
    let status = 0;
    try {
      if (d.kind === 'web' && k) status = await webSend(d, data, k, SUBJECT, { urgency: 'high', topic: ('call' + call).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) });
      else if (d.kind === 'fcm' && fcmAccount) status = await fcmSend(fcmAccount, d.endpoint, data, '60s');
      else if (d.kind === 'voip' && apnsAccount) status = await sendVoip(apnsAccount, d.endpoint, { type: 'end', call, why });
      else return;
    } catch (e) { console.warn('cancel', d.kind, String(e)); return; }
    if (status === 404 || status === 410) gone.push(d.id); else if (status >= 200 && status < 300) sent++;
  }));
  if (gone.length) await rest('push_devices?id=in.(' + gone.join(',') + ')', { method: 'DELETE' });
  return { sent };
}

/** once a day: files that no post, message or question uses any more are deleted (the database cannot delete storage files itself) */
async function cleanup() {
  const names: string[] = await json(await rest('rpc/orphan_media', { method: 'POST', body: JSON.stringify({ lim: 500 }) }));
  for (let i = 0; i < names.length; i += 100) {
    await fetch(URL0 + '/storage/v1/object/social', { method: 'DELETE', signal: AbortSignal.timeout(20000),
      headers: { apikey: SERVICE, Authorization: 'Bearer ' + SERVICE, 'Content-Type': 'application/json' }, body: JSON.stringify({ prefixes: names.slice(i, i + 100) }) });
  }
  return { removed: names.length };
}

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (!URL0 || !SERVICE) return reply(503, { error: 'not-configured' });
  try {
    const u = new URL(req.url);
    if (req.method === 'GET' && u.searchParams.has('vapid')) {
      const kp = await loadKeys();
      return reply(200, { key: kp!.publicKey, fcm: !!fcmAccount, apns: !!apnsAccount }, { 'Cache-Control': 'public, max-age=3600' });
    }
    if (req.method !== 'POST') return reply(405, { error: 'method' });
    if (!same(req.headers.get('x-push-secret') || '', await hookSecret() || '')) return reply(401, { error: 'unauthorized' });
    const body = await req.json().catch(() => ({}));
    if (body.cleanup) return reply(200, await cleanup());
    if (body.cancel) return reply(200, await cancel(body.cancel));
    return reply(200, await deliver(Array.isArray(body.ids) ? body.ids.map(Number) : []));
  } catch (e) {
    console.error('push', e);
    return reply(500, { error: 'failed' });
  }
});
