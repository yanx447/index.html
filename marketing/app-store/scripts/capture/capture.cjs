#!/usr/bin/env node
/* Real screenshots of PANDURI 1.1.1 (2) from the iOS Simulator.
 *
 *   node scripts/capture/capture.cjs --device iphone|ipad --lang en|ka [--only home,tuner]
 *
 * 1. Copies the simulator build of the store app (same web bundle as the uploaded archive) to a temp folder,
 *    adds shot-driver.js + shot-scene.js to that copy only, re-signs it ad hoc and installs it.
 * 2. Sets the status bar to 9:41, full battery, full signal.
 * 3. For every scene in source/scenes.json: writes the scene into the installed app, relaunches, waits,
 *    and saves `xcrun simctl io screenshot` to raw-screenshots/<device>-<lang>/<id>.png.
 * Nothing is sent anywhere; the app runs offline with local demo data.
 */
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const { execFileSync, spawn } = require('node:child_process');
const ROOT = path.resolve(__dirname, '../..');
const REPO = path.resolve(ROOT, '../..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const device = arg('device', 'iphone'), lang = arg('lang', 'en'), only = arg('only', '');
// --config: another scene list and build (source/scenes-full.json captures the full release); its rawDir names the output
const cfgFile = path.resolve(ROOT, arg('config', 'source/scenes.json'));
const cfg = JSON.parse(fs.readFileSync(cfgFile, 'utf8'));
const dev = cfg.devices[device];
if (!dev) throw new Error('unknown device ' + device);
const APP_SRC = path.resolve(REPO, cfg.appBuild);
const BUNDLE = 'com.yanx.panduri';
const sh = (cmd, args, opt = {}) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opt });
const simctl = (...a) => sh('xcrun', ['simctl', ...a]);
const sleep = ms => new Promise(r => setTimeout(r, ms));

function udid() {
  const list = JSON.parse(simctl('list', 'devices', 'available', '-j')).devices;
  for (const rt of Object.keys(list)) for (const d of list[rt]) if (d.name === dev.simulator) return d.udid;
  throw new Error('simulator not found: ' + dev.simulator);
}

(async () => {
  // the version check: never capture anything but the uploaded version
  const plist = f => sh('/usr/libexec/PlistBuddy', ['-c', 'Print ' + f, path.join(APP_SRC, 'Info.plist')]).trim();
  const ver = plist('CFBundleShortVersionString') + ' (' + plist('CFBundleVersion') + ')';
  if (ver !== cfg.expectVersion) throw new Error('build is ' + ver + ', expected ' + cfg.expectVersion);

  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'panduri-shots-'));
  const app = path.join(work, 'App.app');
  sh('ditto', [APP_SRC, app]);
  const index = path.join(app, 'public/index.html');
  let html = fs.readFileSync(index, 'utf8');
  html = html.replace('<script src="js/core.js', '<script src="shot-scene.js"></script><script src="shot-driver.js"></script>\n<script src="js/core.js');
  fs.writeFileSync(index, html);
  fs.copyFileSync(path.join(__dirname, 'shot-driver.js'), path.join(app, 'public/shot-driver.js'));
  fs.writeFileSync(path.join(app, 'public/shot-scene.js'), 'window.__SHOT=null;');
  sh('codesign', ['--force', '--deep', '--sign', '-', app]);

  const id = udid();
  try { simctl('boot', id); } catch (_) {}
  simctl('bootstatus', id, '-b');
  simctl('ui', id, 'appearance', 'dark');
  simctl('status_bar', id, 'override', '--time', '9:41', '--dataNetwork', 'wifi', '--wifiMode', 'active', '--wifiBars', '3',
    '--cellularMode', 'active', '--cellularBars', '4', '--batteryState', 'discharging', '--batteryLevel', '100');
  try { simctl('uninstall', id, BUNDLE); } catch (_) {}
  simctl('install', id, app);
  try { simctl('privacy', id, 'grant', 'microphone', BUNDLE); } catch (_) {}
  const container = simctl('get_app_container', id, BUNDLE, 'app').trim();

  // warm-up: the first launch after install (and after a cold boot) compiles the web bundle; never capture it
  fs.writeFileSync(path.join(container, 'public/shot-scene.js'), 'window.__SHOT=' + JSON.stringify({ lang, scene: 'home' }) + ';');
  simctl('launch', id, BUNDLE); await sleep(cfg.warmupMs || 15000);
  const out = path.join(ROOT, cfg.rawDir || 'raw-screenshots', device + '-' + lang);
  fs.mkdirSync(out, { recursive: true });
  const scenes = cfg.scenes.filter(s => !only || only.split(',').includes(s.id));
  const log = [];
  for (const s of scenes) {
    const opts = Object.assign({}, s.shot, (s.device || {})[device]);
    fs.writeFileSync(path.join(container, 'public/shot-scene.js'), 'window.__SHOT=' + JSON.stringify(Object.assign({ lang }, opts)) + ';');
    try { simctl('terminate', id, BUNDLE); } catch (_) {}
    await sleep(700);
    simctl('launch', id, BUNDLE);
    // a real sound for the real microphone: the app's own open-string recording, played on this Mac's speaker
    let player = null, playing = true;
    if (opts.play) { const f = path.resolve(REPO, opts.play); setTimeout(function loop() { if (!playing) return; player = spawn('afplay', [f]); player.on('exit', () => setTimeout(loop, 50)); }, opts.playAfterMs || 4000); }
    await sleep(opts.waitMs || 7000);
    playing = false;
    const file = path.join(out, s.id + '.png');
    simctl('io', id, 'screenshot', '--type=png', file);
    if (player) try { player.kill(); } catch (_) {}
    log.push({ id: s.id, file: path.relative(ROOT, file), scene: opts, at: new Date().toISOString() });
    console.log('captured', device, lang, s.id);
  }
  try { simctl('terminate', id, BUNDLE); } catch (_) {}
  // a partial run (--only) keeps the log entries of the shots it did not retake
  const logFile = path.join(out, 'capture-log.json');
  const prev = fs.existsSync(logFile) ? JSON.parse(fs.readFileSync(logFile, 'utf8')).shots.filter(x => !log.some(y => y.id === x.id)) : [];
  fs.writeFileSync(logFile, JSON.stringify({ build: ver, simulator: dev.simulator, udid: id, lang, shots: prev.concat(log) }, null, 2));
  fs.rmSync(work, { recursive: true, force: true });
})().catch(e => { console.error(e.message || e); process.exit(1); });
