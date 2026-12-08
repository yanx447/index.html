"""Build: one modular PWA (dist/app/) + one self-contained HTML file + the artifact fragment.
Module order = dependency order. three3d.js is embedded as inert text and parsed only when 3D is first used."""
import base64, os, re, json, hashlib, shutil
import subprocess as _logo_sp, sys as _logo_sys
# The official PANDURI logo (assets/brand, locked — CLAUDE.md): restore every icon from it, then refuse to build on a mismatch
for _mode in ('--write', '--check'):
    if _logo_sp.run([_logo_sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'scripts', 'logo', 'sync_logo.py'), _mode]).returncode:
        raise SystemExit('build stopped: the PANDURI logo does not match assets/brand/logo-lock.json')
from io import BytesIO
from PIL import Image
ORDER = ['core','instrument','theory','geom','songdata','sounddata','pianodata','curriculum','lessons','audio','samples','media','music-community','detector','engine','coach','ui','motion','fx','cloud','devices','auth','billing','premium','paywallet','checkout','tv','rhythms','doli','neck','lanes','trainers','three3d','practice-takes','practice','camera','community','guard','social','cmprofile','market','mixrack','vedit','stickers','chatkit','chatui','voicewave','messenger','calls','tools','notesart','simple','notes','fig','tips','solfege','exam','notify','shapes','circle','genres','mtheory','advdata','advjazz','advtheory','pstcore','pstudio','book','install','simatheory','sima','simaplus','aiworker','aispl','aideck','aiscore','aipiano','airoll','aitab3d','aimus','ailesson','aistage','songbook','musiclib','lessoned','crdsp','cprocore','cproaudio','cprovi','cproneck','cpromidi','cproui','cproproj','cproarr','cproed','cprowsmus','cprows','cprolesson','cprocmds','cprohub','cproflex','cproscore', 'cproany','ai','s3core','studio-sync','studio3','samisimi','studio','authortools','onboard','intro','pwa','practice-streak','gamecore','gameaudio','gameplay','games','records','app','boot']
LAZY = {'three3d'}
# in the installable app only, never in the single files: the marketplace needs the server and payments anyway, and the
# single file must stay under 16 MiB (it is within a few KB of it). The app hides its entrances when PD.market is absent.
APP_ONLY = {'doli', 'paywallet', 'musiclib', 'lessoned', 'crdsp', 'cprocore', 'cproaudio', 'cprovi', 'cproneck', 'cpromidi', 'cproui', 'cproproj', 'cproarr', 'cproed', 'cprowsmus', 'cprows', 'cprolesson', 'cprocmds', 'cprohub', 'cproflex', 'cproscore', 'cproany', 'market', 'simatheory', 'simaplus', 'aistage', 'airoll', 'aitab3d', 'advdata', 'advjazz', 'advtheory', 'pstcore', 'pstudio', 's3core', 'studio-sync', 'studio3', 'gamecore', 'gameaudio', 'gameplay', 'games', 'records'}   # Sima's theory engine and player (70 KB): the single file is at its 16 MB limit; there she answers from the app's material
src = lambda n: open(f'src/{n}').read()
# The stylesheet is two cascade layers: the earlier screens' rules (app.css) in `legacy`, and the design
# system (design.css) after it. A later layer wins whatever the selector, so the design system never has to
# out-shout an old rule; `ds-imp` holds the few !important answers to legacy !important rules (for important
# declarations an earlier layer wins).
css = '@layer ds-imp, legacy, ds;\n@layer legacy {\n' + src('app.css') + '\n}\n' + src('design.css') + '\n@layer ds {\n' + src('doli.css') + '\n' + src('checkout.css') + '\n}\n' + src('v2.css') + '\n' + src('aiscore.css') + '\n' + src('circle.css') + '\n' + src('mtheory.css') + '\n' + src('cmprofile.css') + '\n' + src('messenger.css') + '\n' + src('finish.css') + '\n'
hero = 'data:image/jpeg;base64,' + base64.b64encode(open('assets/hero.jpg','rb').read()).decode() if os.path.exists('assets/hero.jpg') else ''
# The standalone header is smaller to leave room for interactive features.
inline_hero = hero
if hero:
    with Image.open('assets/hero.jpg') as image:
        image.thumbnail((420, 420))
        jpeg = BytesIO()
        image.save(jpeg, 'JPEG', quality=64, optimize=True)
        inline_hero = 'data:image/jpeg;base64,' + base64.b64encode(jpeg.getvalue()).decode()
# supplied recordings (songs): files in media/ — linked in the PWA, embedded as data: URIs in the single-file builds
# the teacher's recordings: kept once in the repository, beside the built app, so the source tree
# does not carry a second 32 MB copy of the same files
# MEDIA_DIR is where the build READS the recordings from; the path written into the app is always
# 'media/...', because that is where they sit next to index.html once the app is built
DOLI_FILES = {'acharuli': 'acharuli-107.wav', 'acharuli-2': 'acharuli-2-107.wav'}
DOLI_URLS = {}
for name, file in DOLI_FILES.items():
    with open(f'assets/doli/{file}', 'rb') as recording:
        revision = hashlib.sha1(recording.read()).hexdigest()[:10]
    DOLI_URLS[name] = f'media/doli/{file}?v={revision}'
MEDIA_DIR = 'media' if os.path.isdir('media') else ('../app/media' if os.path.isdir('../app/media') else None)
MEDIA = sorted(os.path.relpath(os.path.join(r, f), MEDIA_DIR) for r, _, fs in os.walk(MEDIA_DIR) for f in fs if f.endswith('.mp3')) if MEDIA_DIR else []
# the single-file builds carry only the original recordings; the ready-made slower versions (name-60.mp3 …) are for the installable app (the single file stretches in the browser instead)
import re as _re
# (media_inline/ holds lighter mono copies for them — the recording itself is mono — plus the default slow version, to stay under the 16 MB page limit)
def _inline_src(m):
    alt = os.path.join('media_inline', m)
    return alt if os.path.exists(alt) else MEDIA_DIR + '/' + m
# the recorded panduri notes and rhythms (strings/, rhythms/ — 2.4 MB, from sounds/make.cjs) are for the installable app only:
# the single file is within 1 MB of its limit, so there the physical model plays the notes and the rhythm recordings are not offered
NOT_INLINE = ('strings/', 'rhythms/', 'piano/')   # piano/: 88 recorded keys, 1.9 MB (sounds/piano.cjs)
MTIULURI_REFERENCE = {'rhythms/mtiuluri-2-' + name + '.mp3' for name in ('normal', 'slow-full', 'very-slow-full', 'extra')}
media_inline = {m: 'data:audio/mpeg;base64,' + base64.b64encode(open(_inline_src(m), 'rb').read()).decode() for m in MEDIA if m in MTIULURI_REFERENCE or (not _re.search(r'-\d\d\.mp3$', m) and not m.startswith(NOT_INLINE))}
CONFIG = json.load(open('config.json')) if os.path.exists('config.json') else {}
PHOTOS = {k: 'data:image/jpeg;base64,' + base64.b64encode(open('assets/pan-' + k + '.jpg','rb').read()).decode() for k in ['front','head','body','splashP','splashL'] if os.path.exists('assets/pan-' + k + '.jpg')}
# Standalone splash photos keep their dimensions with lighter encoding.
PHOTOS_INLINE = dict(PHOTOS)
for key in ('splashP', 'splashL'):
    if key in PHOTOS_INLINE:
        with Image.open('assets/pan-' + key + '.jpg') as image:
            photo = BytesIO()
            image.save(photo, 'WEBP', quality=78, method=6)
            PHOTOS_INLINE[key] = 'data:image/webp;base64,' + base64.b64encode(photo.getvalue()).decode()
# rendered hand videos (render/ → assets/fig/): mp4 loops + jpg posters; linked in the PWA, embedded in the single-file builds
FIG_NAMES = sorted(os.path.splitext(f)[0] for f in os.listdir('assets/fig') if f.endswith('.mp4')) if os.path.isdir('assets/fig') else []
def fig_map(inline):
    out = {}
    for n in FIG_NAMES:
        if inline: out[n] = {'mp4': 'data:video/mp4;base64,' + base64.b64encode(open(f'assets/fig/{n}.mp4','rb').read()).decode(), 'jpg': 'data:image/jpeg;base64,' + base64.b64encode(open(f'assets/fig/{n}.jpg','rb').read()).decode()}
        else: out[n] = {'mp4': f'fig/{n}.mp4', 'jpg': f'fig/{n}.jpg'}
    return out
# the chord positions that have a solved 3D hand: exactly the set src3d/build_hand3d.py packs into hand3d.js —
# the original solved library with the repaired poses over it, kept where the worst joint error is within 3.6.
# (chord_poses.json alone is only the repaired subset; on its own it hid 142 playable chords as "no playable form")
def _chord_keys():
    lib = {}
    for f in ('render/out/poses_final.json', 'render/out/chord_poses.json'):
        if os.path.exists(f): lib.update(json.load(open(f)))
    return {k: True for k in sorted(lib) if lib[k]['worst'] <= 3.6} if lib else None
CHORD_KEYS = _chord_keys()
STICKER_FILES = sorted(f for f in os.listdir('assets/stickers') if f.endswith('.webp')) if os.path.isdir('assets/stickers') else []
STICKER_MOTION = {f[:-5]: {'motion': 'stickers/' + f, 'still': 'stickers/' + f[:-5] + '-still.webp'} for f in STICKER_FILES if not f.endswith('-still.webp')}
STICKER_INSTRUMENTS = {f[len('instrument-'):-len('-still.webp')]: f for f in STICKER_FILES if f.startswith('instrument-') and f.endswith('-still.webp')}
CHAT_FONT_DIGEST = hashlib.sha1(b''.join(open('assets/chat-fonts/'+f,'rb').read() for f in sorted(os.listdir('assets/chat-fonts')))).hexdigest() if os.path.isdir('assets/chat-fonts') else ''
STICKER_DIGEST = hashlib.sha1(b''.join(open('assets/stickers/'+f,'rb').read() for f in STICKER_FILES)).hexdigest()
def instrument_sticker_map(inline):
    if not inline:
        return {slug: 'stickers/' + file for slug, file in STICKER_INSTRUMENTS.items()}
    # The single file keeps offline artwork with smaller copies of the same cutouts.
    images = {}
    for slug, file in STICKER_INSTRUMENTS.items():
        with Image.open('assets/stickers/' + file) as image:
            image.thumbnail((144, 144), Image.Resampling.LANCZOS)
            webp = BytesIO()
            image.save(webp, 'WEBP', quality=77, method=6)
            images[slug] = 'data:image/webp;base64,' + base64.b64encode(webp.getvalue()).decode()
    return images

def assets_js(inline):
    return 'PD.CHORD_POSES = ' + json.dumps(CHORD_KEYS, separators=(',', ':')) + '; PD.CONFIG = ' + json.dumps(CONFIG) + '; PD.assets = { hero: "' + (inline_hero if inline else hero) + '", photos: ' + json.dumps(PHOTOS_INLINE if inline else PHOTOS) + ', media: ' + json.dumps(media_inline if inline else {m: 'media/' + m for m in MEDIA}) + ', doli: ' + json.dumps(None if inline else DOLI_URLS) + ', fig: ' + json.dumps(fig_map(inline)) + ', stickerMotion: ' + json.dumps({} if inline else STICKER_MOTION) + ', stickerInstruments: ' + json.dumps(instrument_sticker_map(inline)) + ' };'
# Compact standalone CSS, preserving strings and the spaces required by selectors and calc().
css_single = re.sub(
    r"""("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|/\*[\s\S]*?\*/|;\s*(})|\s*([{},;])\s*|(:)\s+|[ \t\r\n]+""",
    lambda m: next((g for g in m.groups() if g), ' '), css).strip()

css = css + src('market.css') + '\n'
css = css + src('feed2.css') + '\n' + src('calls.css') + '\n'   # the community feed's second pass: last, so it settles the older layers
for n in ORDER: assert '</script' not in src(n + '.js'), n
TITLE = 'ფანდური — PANDURI'
DESC = 'Learn the Georgian three-string panduri: lessons that wait for you, teacher video, tuner, chords, 3D instrument and a studio for teachers.'
# the languages other than Georgian and English: one pack per language, arrays aligned with a shared list of the
# English source, so the single-file build does not carry the English once per language
LANG_FILES = sorted(f[:-5] for f in os.listdir('i18n') if f.endswith('.json') and f != 'source.json') if os.path.isdir('i18n') else []
LANG_TR = {c: json.load(open(f'i18n/{c}.json', encoding='utf8')) for c in LANG_FILES}
LANG_SOURCE = json.load(open('i18n/source.json', encoding='utf8')) if LANG_FILES else {'templates': []}
# a language is offered only once most of its pack is there: a half-translated pack stays out of the picker and the build
_all_strings = LANG_SOURCE.get('exact', []) + LANG_SOURCE['templates']
_ready = [c for c in LANG_FILES if sum(k in LANG_TR[c] for k in _all_strings) >= .8 * len(_all_strings)]
LANG_HELD = [c for c in LANG_FILES if c not in _ready]
LANG_FILES = _ready; LANG_TR = {c: LANG_TR[c] for c in _ready}
LANG_KEYS = sorted({k for d in LANG_TR.values() for k in d})
LANG_JSON = {'_src': json.dumps({'keys': LANG_KEYS, 'templates': [k for k in LANG_SOURCE['templates'] if k in set(LANG_KEYS)]}, ensure_ascii=False, separators=(',', ':'))}
for c, d in LANG_TR.items(): LANG_JSON[c] = json.dumps([d.get(k) for k in LANG_KEYS], ensure_ascii=False, separators=(',', ':'))
LANG_TEMPLATES = [k for k in LANG_SOURCE['templates'] if k in set(LANG_KEYS)]
# the installable app reads one pack as a script; before core.js on start, so the first screen is already translated
LANG_BOOT = '<script>(function(){var L=' + json.dumps(LANG_FILES) + ',c;try{c=JSON.parse(localStorage.getItem("pd2:lang"))}catch(e){}if(!c){var n=navigator.languages||[navigator.language||"en"];for(var i=0;i<n.length;i++){var b=String(n[i]).toLowerCase().split(/[-_]/)[0];if(b==="ka"||b==="en"||L.indexOf(b)>=0){c=b;break}}}if(L.indexOf(c)>=0)document.write(\'<script src="js/lang/\'+c+\'.js"><\\/script>\')})()</script>'
for c, j in LANG_JSON.items(): assert '</script' not in j, c
LANG_LIST_TAG = '<script>window.PD_LANG_READY=' + json.dumps(LANG_FILES) + ';</script>'
# the single files carry the packs compressed (raw DEFLATE, base64; src/zboot.js reads them back synchronously): 2.9 MB → 1.2 MB
import zlib as _zlib
def zpack(text):
    c = _zlib.compressobj(9, _zlib.DEFLATED, -15); return base64.b64encode(c.compress(text.encode('utf8')) + c.flush()).decode()
ZBOOT = '<script>' + open('src/zboot.js', encoding='utf8').read() + '</script>'
LANG_INLINE = LANG_LIST_TAG + '\n' + '\n'.join(f'<script type="text/plain" id="lang-{c}" data-z="1">{zpack(j)}</script>' for c, j in LANG_JSON.items())
FONTS = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Georgian:wght@300;400;500;600;700&family=Noto+Serif+Georgian:wght@600;700&display=swap'
def scripts_inline():
    out = [ZBOOT, LANG_INLINE]   # before core.js, which reads the chosen language as soon as it runs
    for n in ORDER:
        if n in APP_ONLY: continue
        js = src(n + '.js')
        if n in LAZY: out.append(f'<script type="text/plain" id="mod-{n}">\n{js}\n</script>')
        else: out.append(f'<script>/* {n}.js */\n{js}\n</script>')
        if n == 'core': out.append('<script>' + assets_js(True) + '</script>')
    return '\n'.join(out)
head_meta = f'''<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#08090B">
<meta name="description" content="{DESC}">
<title>{TITLE}</title>'''
# the first paint is only the app's background (no white flash while the scripts parse); the sign-in screen is the
# real opening, and the loading screen comes after signing in (PD.auth.arrive), while the profile and progress arrive.
SPLASH = """<div id="pd-splash" aria-hidden="true" style="position:fixed;inset:0;z-index:9999;background:#08090B;transition:opacity .28s ease"></div>"""
os.makedirs('dist', exist_ok=True)
# 1) self-contained single file (standalone, offline-capable as a file)
single = f'''<!doctype html>
<html lang="ka">
<head>
{head_meta}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="{FONTS}">
<style>
{css_single}
</style>
</head>
<body>
<noscript>ფანდურის სასწავლო აპს JavaScript სჭირდება. · This app needs JavaScript.</noscript>
{SPLASH}
{scripts_inline()}
</body>
</html>
'''
open('dist/panduri-app.html','w').write(single)
# 2) artifact fragment: the host supplies the single <!doctype>/<html>/<head>/<body>; we add only body content.
frag = f'''<noscript>ფანდურის სასწავლო აპს JavaScript სჭირდება. · This app needs JavaScript.</noscript>
{SPLASH}
{ZBOOT}
<script type="text/plain" id="pd-css" data-z="1">{zpack(css_single)}</script>
<script>
(function () {{
  var d = document, h = d.head;
  d.title = {json.dumps(TITLE)};
  d.documentElement.lang = 'ka';
  var add = function (tag, attrs) {{ var e = d.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); h.appendChild(e); return e; }};
  add('meta', {{ name: 'theme-color', content: '#08090B' }});
  add('meta', {{ name: 'description', content: {json.dumps(DESC)} }});
  add('link', {{ rel: 'preconnect', href: 'https://fonts.googleapis.com' }});
  add('link', {{ rel: 'stylesheet', href: {json.dumps(FONTS)} }});
  var c = d.getElementById('pd-css'); add('style', {{}}).textContent = c.dataset.z ? window.PD_INFL(c.textContent.trim()) : c.textContent;
}})();
</script>
{scripts_inline()}
'''
open('dist/artifact.html','w').write(frag)
# 3) modular PWA
app = 'dist/app'
if os.path.exists(app): shutil.rmtree(app)
shutil.copytree('assets/emoji', app + '/emoji'); os.makedirs(app + '/js'); shutil.copytree('pwa/icons', app + '/icons')
shutil.copy('pwa/manifest.webmanifest', app + '/manifest.webmanifest')
shutil.copy('pwa/privacy.html', app + '/privacy.html')   # the privacy policy and data-deletion page Google and Meta link to
shutil.copy('pwa/terms.html', app + '/terms.html')   # the terms of service (Settings and the paywall link to it)
for page in ('support.html', 'delete-account.html', 'community-guidelines.html'): shutil.copy('pwa/' + page, app + '/' + page)   # the public pages App Store Connect links to
# the install prompt on Android, Windows and macOS shows these; without them it is a bare line of text
if os.path.isdir('pwa/shots'):
    shutil.rmtree(app + '/shots', ignore_errors=True)
    shutil.copytree('pwa/shots', app + '/shots')
open(app + '/app.css', 'w').write(css)
# Every script and the stylesheet carry the build's revision in their address. index.html is fetched from the network
# first, so a new build's page always asks for new addresses: a browser still run by the previous service worker cannot
# answer them from its old cache (with only four files versioned, the rest of an update stayed old until a second reload).
app_version = json.load(open('../package.json'))['version']
ASSET_REV = hashlib.sha1((app_version + STICKER_DIGEST + CHAT_FONT_DIGEST + json.dumps(DOLI_URLS) + css + ''.join(src(n + '.js') for n in ORDER)).encode()).hexdigest()[:10]
VERSIONED = set(ORDER)
tags = []
for n in ORDER:
    open(f'{app}/js/{n}.js', 'w').write(src(n + '.js'))
    if n not in LAZY: tags.append(f'<script src="js/{n}.js' + (f'?v={ASSET_REV}' if n in VERSIONED else '') + '"></script>')
    if n == 'core': tags.append(f'<script src="js/assets.js?v={ASSET_REV}"></script>'); tags.append(f'<script src="js/config.js?v={ASSET_REV}"></script>')
open(app + '/js/assets.js', 'w').write(assets_js(False))
open(app + '/js/config.js', 'w').write('''/* ფანდური — სერვერის და გადახდის პარამეტრები · server and payment settings.
   შეავსე და შეინახე — აპის ხელახლა აწყობა არ არის საჭირო. Fill in and save — no rebuild needed.
   The publishable key (sb_publishable_...) or the older "anon public" key is meant to be public:
   row-level security protects the data. NEVER put a secret / service_role key here. */
PD.CONFIG = Object.assign(PD.CONFIG || {}, Object.fromEntries(Object.entries({
  supabaseUrl: '__SB_URL__',   // https://xxxx.supabase.co
  supabaseKey: '__SB_KEY__',   // Settings > API Keys > publishable key (sb_publishable_...)
  prices: null,      // { monthly: '9 ₾', yearly: '79 ₾' }
  payments: null,    // { monthly: 'https://buy.stripe.com/...', yearly: 'https://buy.stripe.com/...' }
  turn: null         // { urls: 'turn:turn.example.com:3478', username: '...', credential: '...' }
}).filter(function (e) { return e[1]; })));
'''.replace('__SB_URL__', CONFIG.get('supabaseUrl', '')).replace('__SB_KEY__', CONFIG.get('supabaseKey', '')))
os.makedirs(app + '/js/lang', exist_ok=True)
for c, d in LANG_TR.items(): open(f'{app}/js/lang/{c}.js', 'w', encoding='utf8').write('(window.PD_LANG=window.PD_LANG||{})[' + json.dumps(c) + ']=' + json.dumps({'map': d, 'templates': LANG_TEMPLATES}, ensure_ascii=False, separators=(',', ':')) + ';\n')
os.makedirs(app + '/media/doli', exist_ok=True)
for file in DOLI_FILES.values(): shutil.copy(f'assets/doli/{file}', app + '/media/doli/')
for m in MEDIA: os.makedirs(os.path.dirname(app + '/media/' + m), exist_ok=True); shutil.copy(MEDIA_DIR + '/' + m, app + '/media/' + m)
if FIG_NAMES: shutil.copytree('assets/fig', app + '/fig')
if STICKER_FILES: shutil.copytree('assets/stickers', app + '/stickers')
if os.path.isdir('assets/chat-fonts'): shutil.copytree('assets/chat-fonts', app + '/chat-fonts')
# the song lessons from the MUSIC library (sounds/lessons/build-data.py): songs.json for everyone, review.json for the owner's editor
if os.path.isdir('lessons'):
    shutil.copytree('lessons', app + '/lessons', ignore=shutil.ignore_patterns('bundled'))
    from bundle_lesson import include_bundled_lessons
    include_bundled_lessons(app + '/lessons')
# The 3D renderer's code is fetched at start (fetch goes through the service worker, so it comes from the cache
# offline — a synchronous XHR does not, and offline it used to stop the whole app at the welcome screen) and parsed
# only when 3D is first used. Code that runs before the fetch is back waits for PD.R3Dready.
lazy_loader = '''<script>/* 3D renderer: fetched at start, parsed only when first used */
(() => {
  let code = null;
  const parse = src => { const s = document.createElement("script"); s.textContent = src; document.head.appendChild(s); };
  PD.R3Dready = fetch("js/three3d.js").then(r => r.ok ? r.text() : null).then(t => { code = t; }, () => {});
  Object.defineProperty(PD, "R3D", { configurable: true, get() {
    if (!PD._R3D) {
      if (code == null) { try { const x = new XMLHttpRequest(); x.open("GET", "js/three3d.js", false); x.send(); if (x.status === 200) code = x.responseText; } catch (_) {} }
      if (code != null) parse(code);
    }
    return PD._R3D;   // undefined when the code could not be had: callers show the page without 3D
  } });
})();
</script>'''
tags.insert(next(i for i, x in enumerate(tags) if x.startswith('<script src="js/instrument.js')), lazy_loader)
tags.insert(0, LANG_BOOT)
tags.insert(0, LANG_LIST_TAG)
index = f'''<!doctype html>
<html lang="ka">
<head>
{head_meta}
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="ფანდური">
<meta name="application-name" content="ფანდური">
<meta name="msapplication-TileColor" content="#08090B">
<meta name="color-scheme" content="dark">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="{FONTS}">
<link rel="stylesheet" href="app.css?v={ASSET_REV}">
</head>
<body>
<noscript>ფანდურის სასწავლო აპს JavaScript სჭირდება. · This app needs JavaScript.</noscript>
{SPLASH}
{chr(10).join(tags)}
</body>
</html>
'''
open(app + '/index.html', 'w').write(index)
shutil.copy('ARCHITECTURE.md', app + '/ARCHITECTURE.md')
# the teacher's own tuner app „სამი სიმი“, served beside the app at tuner/; it speaks the app's language
if os.path.exists('ext/sami-simi'): shutil.copytree('ext/sami-simi', app + '/tuner')
shell = [*DOLI_URLS.values(), './', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'] + [f'js/{n}.js' for n in ORDER if n in LAZY]
# The integrated tuner must work offline, and its engine changes must invalidate the app shell.
tuner_files = sorted(str(p).replace('\\', '/') for p in __import__('pathlib').Path('ext/sami-simi').rglob('*') if p.is_file() and p.suffix in ('.js', '.css', '.html', '.woff', '.woff2'))
shell += [p.replace('ext/sami-simi/', 'tuner/') for p in tuner_files]
shell += ['stickers/'+f for f in STICKER_FILES]
if os.path.isdir('assets/chat-fonts'): shell += ['chat-fonts/'+f for f in sorted(os.listdir('assets/chat-fonts'))]
if os.path.exists('lessons/songs.json'): shell += ['lessons/songs.json']   # offline, and refreshed with every build
tuner_digest = hashlib.sha1(b''.join(open(p, 'rb').read() for p in tuner_files)).hexdigest()
bundled_index = os.path.join(app, 'lessons', 'songs.json')
shell += [f'js/{n}.js?v={ASSET_REV}' for n in ORDER if n not in LAZY] + [f'js/assets.js?v={ASSET_REV}', f'js/config.js?v={ASSET_REV}', f'app.css?v={ASSET_REV}']
version = hashlib.sha1((app_version + tuner_digest + (open(bundled_index).read() if os.path.exists(bundled_index) else '') + css + ''.join(src(n + '.js') for n in ORDER) + open('pwa/sw.js').read() + open(app + '/js/config.js').read() + ''.join(LANG_JSON.values()) + index + json.dumps(shell)).encode()).hexdigest()[:10]
sound_digest = hashlib.sha1(b''.join(open(p, 'rb').read() for p in ['src/sounddata.js', 'src/pianodata.js'] + sorted(str(q) for q in __import__('pathlib').Path('ext/sami-simi/audio').glob('*.mp3')) if os.path.exists(p))).hexdigest()[:10]
open(app + '/sw.js', 'w').write(open('pwa/sw.js').read().replace('__VERSION__', version).replace('__SHELL__', json.dumps(shell)).replace('__SOUND__', sound_digest))
# the running build's version, so Settings can show it and ask for an update
cpro_digest = hashlib.sha1(''.join(src(n + '.js') for n in ORDER if n.startswith('cpro')).encode()).hexdigest()[:10]   # Creator Pro's own code: two builds with the same id run the same DAW
open(app + '/js/config.js', 'a').write('\nPD.BUILD = ' + json.dumps(version) + ';\nPD.CPRO_BUILD = ' + json.dumps(cpro_digest) + ';\nPD.APP_VERSION = ' + json.dumps(app_version) + ';\n')
# validation: exactly one document skeleton per standalone page, none in the fragment
def count(html, pat): return len(re.findall(pat, html, re.I))
for name, html, want in [('panduri-app.html', single, 1), ('app/index.html', index, 1), ('artifact.html', frag, 0)]:
    c = {k: count(html, p) for k, p in [('doctype', r'<!doctype'), ('html', r'<html[\s>]'), ('/html', r'</html>'), ('head', r'<head[\s>]'), ('body', r'<body[\s>]'), ('/body', r'</body>')]}
    assert all(v == want for v in c.values()), (name, c)
# the 3D hand (chord pages): a separate file, loaded only when 3D is chosen
if os.path.exists('render/out/poses_final.json'):
    import subprocess; subprocess.run(['python3', 'src3d/build_hand3d.py', 'dist/app'], check=True)
assert len(frag.encode('utf8')) < 16 * 1024 * 1024, 'artifact.html is over the 16 MiB limit'
print('held back (under 80%):', ', '.join(LANG_HELD) or 'none')
print('languages', ', '.join(f"{c} {len(d)}/{len(LANG_SOURCE.get('exact', [])) + len(LANG_SOURCE['templates'])}" for c, d in LANG_TR.items()) or 'none')
print('ok · single', len(single)//1024, 'KB · fragment', len(frag)//1024, 'KB · version', version)
