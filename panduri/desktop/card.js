/* A person's notification on a computer: a small window of the app in the corner of the screen, because the
   system's own notifications cannot show a banner or move. The page sends plain data; this file checks every value,
   writes the card as HTML with no scripts in it, and allows pictures and video only from the members' public folder. */
'use strict';
const WIDTH = 396, GAP = 14, SHOWN_MS = 8000, RING_MS = 40000;
const FILE = /^https:\/\/[a-z0-9]{8,40}\.supabase\.co\/storage\/v1\/object\/public\/avatars\/[0-9a-f-]{36}\/[A-Za-z0-9_-]+\.(jpe?g|png|webp|gif|mp4|webm)$/;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const text = (v, max) => esc([...(typeof v === 'string' ? v : '')].slice(0, max).join(''));
const file = v => typeof v === 'string' && v.length < 500 && FILE.test(v) ? v : '';
const media = (url, still) => /\.(mp4|webm)$/.test(url) ? `<video src="${url}" muted loop playsinline ${still ? 'preload="auto"' : 'autoplay'}></video>` : `<img alt="" src="${url}">`;
const SEAL = '<svg class="seal" viewBox="0 0 24 24"><path fill="#eccb95" d="M12 1.6l2.6 1.9 3.2-.1 1 3 2.6 1.9-1 3.1 1 3.1-2.6 1.9-1 3-3.2-.1L12 22.4l-2.6-1.9-3.2.1-1-3L2.6 15.6l1-3.1-1-3.1 2.6-1.9 1-3 3.2.1z"/><path d="M7.8 12.3l2.8 2.8 5.6-5.8" fill="none" stroke="#1b1206" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** the card's page, or null when the data has no name */
function html(c) {
  if (!c || typeof c !== 'object') return null;
  const name = text(c.name, 80), avatar = file(c.avatar), banner = file(c.banner), still = !!c.still;
  if (!name) return null;
  const nick = text(c.nick, 40), level = text(c.level, 24), act = text(c.act, 200), said = text(c.said, 160);
  const origin = new URL(avatar || banner || 'https://x.invalid').origin;
  return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src ${origin}; media-src ${origin}"><style>
*{box-sizing:border-box;margin:0}html,body{height:100%;overflow:hidden;background:transparent;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-user-select:none;cursor:default}
.card{position:absolute;inset:0;overflow:hidden;border:1px solid rgba(236,203,149,.24);border-radius:20px;background:#0b0a09;color:#fff;animation:in .36s cubic-bezier(.22,1,.36,1) both}
@keyframes in{from{opacity:0;transform:translateY(-12px)}}${still ? '.card{animation:none}' : ''}
.open{position:absolute;inset:0;z-index:2}.x{position:absolute;top:8px;right:8px;z-index:3;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;text-decoration:none}.x svg{width:13px;height:13px}
.bn{position:relative;height:112px;background:#171716}.bn>*{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.bn::after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,rgba(11,10,9,.72))}
.row{position:relative;display:flex;gap:12px;padding:12px 16px}.av{flex:none;width:70px;height:70px;padding:2px;border-radius:50%;background:linear-gradient(150deg,#f6dcab,#b3884f 55%,#eccb95)}.bn+.row .av{margin-top:-40px}
.av>span{display:grid;place-items:center;width:100%;height:100%;overflow:hidden;border:3px solid #0b0a09;border-radius:50%;background:#2a2927;color:#eccb95;font-size:24px;font-weight:800}.av img,.av video{width:100%;height:100%;object-fit:cover}
.tx{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.nm{display:flex;align-items:center;gap:6px;min-width:0}b{overflow:hidden;font-size:15.5px;text-overflow:ellipsis;white-space:nowrap}.seal{flex:none;width:17px;height:17px}
.chip{flex:none;padding:1px 7px;border:1px solid rgba(255,255,255,.28);border-radius:99px;color:#f4c9a4;font-size:10.5px;font-weight:700}.vip{border-color:transparent;background:linear-gradient(135deg,#f0cda6,#b98a5f);color:#1b1206}
.nick{color:#a3a09a;font-size:12px}.act{overflow:hidden;color:#eccb95;font-size:13px;font-weight:600;line-height:1.35;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.said{overflow:hidden;font-size:14.5px;line-height:1.4;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:anywhere}
</style></head><body><div class="card">${banner ? `<div class="bn">${media(banner, still)}</div>` : ''}<div class="row"><div class="av"><span>${avatar ? media(avatar, still) : text([...c.name.replace(/^@/, '')][0] || '?', 1)}</span></div>
<div class="tx"><div class="nm"><b>${name}</b>${c.admin === true ? SEAL : ''}${level ? `<span class="chip">🪕 ${level}</span>` : ''}${c.vip === true ? '<span class="chip vip">VIP</span>' : ''}</div>${nick && name !== '@' + nick ? `<div class="nick">@${nick}</div>` : ''}${act ? `<div class="act">${act}</div>` : ''}${said ? `<div class="said">${said}</div>` : ''}</div></div>
<a class="open" href="https://card.invalid/open" aria-label="${name}"></a><a class="x" href="https://card.invalid/close" aria-label="${text(c.close, 30)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></a></div></body></html>`;
}

/** where it stands: under the menu bar on the right on a Mac, above the taskbar on the right on Windows, as the system's own do */
function place(area, height, mac) {
  return { width: WIDTH, height, x: area.x + area.width - WIDTH - GAP, y: mac ? area.y + GAP : area.y + area.height - height - GAP };
}

let shown = null, turn = 0;
/** shows one card (the newest takes the place of the one before it); true when it is on the screen */
async function show({ BrowserWindow, screen }, card, onOpen) {
  const page = html(card); if (!page) return false;
  const mine = ++turn;
  const height = (file(card.banner) ? 112 : 0) + 24 + (card.said ? 104 : 74) + (card.nick ? 8 : 0);
  const mac = process.platform === 'darwin';
  const w = new BrowserWindow({
    ...place(screen.getDisplayNearestPoint(screen.getCursorScreenPoint()).workArea, height, mac),
    show: false, frame: false, transparent: true, resizable: false, movable: false, minimizable: false, maximizable: false, fullscreenable: false,
    skipTaskbar: true, focusable: false, alwaysOnTop: true, hasShadow: true, ...(mac ? { type: 'panel' } : {}),
    webPreferences: { javascript: false, sandbox: true, contextIsolation: true, nodeIntegration: false, partition: 'panduri-card' }   // its own session: no account, no cookies, no cache kept on disk
  });
  const done = () => { if (!w.isDestroyed()) w.destroy(); if (shown === w) shown = null; };
  w.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  w.webContents.on('will-navigate', (event, url) => { event.preventDefault(); done(); if (url === 'https://card.invalid/open') onOpen(typeof card.id === 'string' ? card.id.slice(0, 60) : ''); });
  w.setAlwaysOnTop(true, 'floating');
  if (mac) w.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: false, skipTransformProcessType: true });
  try { await w.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(page)); } catch (_) { done(); return false; }
  if (w.isDestroyed()) return false;
  if (mine !== turn) { done(); return false; }   // a newer card, or the call was over, while this one was loading
  if (shown && !shown.isDestroyed()) shown.destroy();
  shown = w; w.showInactive();
  setTimeout(done, card.ring === true ? RING_MS : SHOWN_MS);
  return true;
}

const close = () => { turn++; if (shown && !shown.isDestroyed()) shown.destroy(); shown = null; };

module.exports = { html, place, show, close };
