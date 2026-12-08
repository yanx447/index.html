const PEOPLE = new Set(['message', 'chat_reaction', 'post_reaction', 'comment', 'follow', 'repost', 'share',
  'friend_request', 'friend_accept', 'friend_post', 'call', 'call_missed']);
const CALLS = new Set(['call', 'call_missed']);
// what a lock screen shows when the member switched message previews off
const PRIVATE = new Set(['message', 'chat_reaction', 'comment']);
const RECORDS = new Set(['record', 'record_app', 'record_top']);
const clip = (text, max) => Array.from(text || '').slice(0, max).join('');
const withoutSima = text => String(text || '').replace(/^(?:სიმა|Sima) ·\s*/, '');

function profileURL(input, base, actor, imageOnly) {
  if (!input || !actor) return undefined;
  try {
    const url = new URL(input);
    const root = '/storage/v1/object/public/avatars/' + actor + '/';
    if (url.origin !== new URL(base).origin || url.protocol !== 'https:' ||
        !url.pathname.startsWith(root) || url.search || url.hash || url.username || url.password) return undefined;
    const name = url.pathname.slice(root.length);
    if (!/^[a-z0-9_-]+\.(jpg|jpeg|png|webp|gif|mp4)$/i.test(name) || (imageOnly && /\.mp4$/i.test(name))) return undefined;
    return url.href;
  } catch { return undefined; }
}

export function notificationPayload(note, profile, base, lang, opts = {}) {
  const params = note.params || {}, ka = !lang || lang === 'ka';
  const person = !!note.actor || PEOPLE.has(note.kind);
  const name = (profile?.display_name || (profile?.nickname && '@' + profile.nickname) || params.name ||
    (ka ? 'მომხმარებელი' : 'Member')).trim();
  let body = note.body || '';
  if (note.kind === 'message') {
    const labels = ka ? { video: 'გამოგიგზავნა ვიდეო', photo: 'გამოგიგზავნა ფოტო', audio: 'გამოგიგზავნა აუდიო',
      post: 'გამოგიგზავნა პოსტი', sticker: 'გამოგიგზავნა სტიკერი', gif: 'გამოგიგზავნა GIF' } :
      { video: 'Sent you a video', photo: 'Sent you a photo', audio: 'Sent you an audio message',
        post: 'Sent you a post', sticker: 'Sent you a sticker', gif: 'Sent you a GIF' };
    const preview = params.s || labels[params.what];
    if (preview) body = (params.group ? clip(params.group, 60) + ' · ' : '') + preview;
  }
  if (note.kind === 'share' && params.what === 'video') body = ka ? 'გააზიარა შენი ვიდეო.' : 'Shared your video.';
  if (note.kind === 'comment') body = body.replace(/:sticker:[a-z0-9_-]{1,32}:/, ka ? 'სტიკერი ' : 'Sticker ');
  if (note.kind === 'call_missed' && +params.more > 0) body += ' (' + (+params.more + 1) + ')';
  if (opts.preview === false && PRIVATE.has(note.kind)) body = note.kind === 'comment' ? (ka ? 'ახალი კომენტარი' : 'New comment') : (ka ? 'ახალი შეტყობინება' : 'New message');
  const avatar = profileURL(profile?.avatar_url, base, note.actor, false);
  const banner = profileURL(profile?.banner_url, base, note.actor, false);
  const icon = profileURL(profile?.avatar_poster, base, note.actor, true) || profileURL(avatar, base, note.actor, true);
  const image = profileURL(profile?.banner_poster, base, note.actor, true) || profileURL(banner, base, note.actor, true);
  const call = CALLS.has(note.kind) && typeof params.call === 'string' ? {
    call: params.call, conv: params.conv || undefined, video: params.video ? 1 : 0, at: +params.at || undefined,
    tk: note.kind === 'call' && typeof params.tk === 'string' ? params.tk : undefined,
    // the missed call takes the ring's place on the lock screen
    collapse: 'call:' + params.call } : {};
  return { ...call, id: note.id, uid: note.user_id, actor: note.actor || undefined, title: clip(person ? name : RECORDS.has(note.kind) ? withoutSima(note.title) : note.title, 80),
    body: clip(body, 260), go: note.kind === 'comment' && /^community:p:\d+$/.test(note.go || '') ? note.go + ':comments' : note.go, tag: note.kind === 'call' && params.call ? 'call:' + params.call : person ? 'pd-' + note.id : note.tag || note.kind, thread: note.tag || note.kind,
    kind: note.kind, icon, image, avatar, banner };
}
