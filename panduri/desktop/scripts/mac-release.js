/* The macOS release: Developer ID signing, Apple notarization, stapling and verification of both DMGs.
   build-installers.js calls buildMac(). Every step either proves itself or throws: a DMG that is not signed,
   notarized ("Accepted"), stapled and verified is never placed in საინსტალაციო/macos as a release.

   Signing identity: "Developer ID Application" in the keychain search list. APPLE_SIGNING_IDENTITY (name or SHA-1)
   picks one; PANDURI_APPLE_TEAM_ID (or APPLE_TEAM_ID) pins the team it must belong to.
   Notary credentials, the first complete set wins (values are never printed):
     APPLE_KEYCHAIN_PROFILE [+ APPLE_KEYCHAIN]          — `xcrun notarytool store-credentials` profile
     APPLE_API_KEY (path to .p8) + APPLE_API_KEY_ID + APPLE_API_ISSUER
     APPLE_ID + APPLE_APP_SPECIFIC_PASSWORD + APPLE_TEAM_ID
   Gatekeeper on the build Mac may be disabled; the checks therefore require Apple's own verdict
   ("source=Notarized Developer ID", the notarized requirement, a stapled ticket), never spctl's bare "accepted". */
'use strict';
const { execFileSync, spawnSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ARCH_OF = { arm64: 'arm64', x64: 'x86_64' };
const BUNDLE_ID = 'com.yanx.panduri';

class ReleaseError extends Error {}
const fail = msg => { throw new ReleaseError(msg); };

/** runs a tool and captures its output; arguments are never echoed (they can carry a notary password) */
function cap(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 256 << 20, ...opts });
  if (r.error) fail(`${cmd} could not run: ${r.error.message}`);
  return { code: r.status, out: r.stdout || '', err: r.stderr || '', all: (r.stdout || '') + (r.stderr || '') };
}
function ok(cmd, args, what) {
  const r = cap(cmd, args);
  if (r.code !== 0) fail(`${what} failed (${cmd} exit ${r.code}):\n${r.all.trim()}`);
  return r;
}

/** the Developer ID Application identity, from the keychain search list */
function findIdentity() {
  const wanted = (process.env.APPLE_SIGNING_IDENTITY || '').trim();
  const team = (process.env.PANDURI_APPLE_TEAM_ID || process.env.APPLE_TEAM_ID || '').trim();
  const list = cap('security', ['find-identity', '-v', '-p', 'codesigning']).all;
  const found = [];
  for (const line of list.split('\n')) {
    const m = line.match(/^\s*\d+\)\s+([0-9A-F]{40})\s+"(Developer ID Application: .+ \(([A-Z0-9]{10})\))"\s*$/);
    if (!m) continue;
    const [, hash, name, teamId] = m;
    if (wanted && hash !== wanted.toUpperCase() && !name.includes(wanted.replace(/^Developer ID Application: /, ''))) continue;
    if (team && teamId !== team) continue;
    if (!found.some(f => f.hash === hash)) found.push({ hash, name, team: teamId });
  }
  if (!found.length) {
    fail('No valid "Developer ID Application" identity' + (team ? ` for team ${team}` : '') + ' is in the keychain search list.\n' +
      '`security find-identity -v -p codesigning` must list it (a sandboxed shell may not see the login keychain).');
  }
  if (found.length > 1) fail(`More than one Developer ID Application identity matches; set APPLE_SIGNING_IDENTITY to one SHA-1: ${found.map(f => f.hash).join(', ')}`);
  return found[0];
}

/** the notary credentials, as notarytool arguments and as the environment electron-builder reads */
function notaryAuth() {
  const e = process.env;
  const sets = [
    { kind: 'keychain profile', vars: ['APPLE_KEYCHAIN_PROFILE'], optional: ['APPLE_KEYCHAIN'],
      args: () => ['--keychain-profile', e.APPLE_KEYCHAIN_PROFILE, ...(e.APPLE_KEYCHAIN ? ['--keychain', e.APPLE_KEYCHAIN] : [])] },
    { kind: 'App Store Connect API key', vars: ['APPLE_API_KEY', 'APPLE_API_KEY_ID', 'APPLE_API_ISSUER'], optional: [],
      args: () => ['--key', e.APPLE_API_KEY, '--key-id', e.APPLE_API_KEY_ID, '--issuer', e.APPLE_API_ISSUER] },
    { kind: 'Apple ID with app-specific password', vars: ['APPLE_ID', 'APPLE_APP_SPECIFIC_PASSWORD', 'APPLE_TEAM_ID'], optional: [],
      args: () => ['--apple-id', e.APPLE_ID, '--password', e.APPLE_APP_SPECIFIC_PASSWORD, '--team-id', e.APPLE_TEAM_ID] },
  ];
  for (const s of sets) {
    const have = s.vars.filter(v => e[v]);
    if (have.length === s.vars.length) {
      const env = {};
      for (const v of [...s.vars, ...s.optional]) if (e[v]) env[v] = e[v];
      return { kind: s.kind, args: s.args(), env };
    }
    if (have.length && s.kind !== 'Apple ID with app-specific password') fail(`Incomplete notary credentials (${s.kind}): missing ${s.vars.filter(v => !e[v]).join(', ')}`);
  }
  if (e.APPLE_ID || e.APPLE_APP_SPECIFIC_PASSWORD) fail('Incomplete notary credentials (Apple ID): APPLE_ID, APPLE_APP_SPECIFIC_PASSWORD and APPLE_TEAM_ID are all required');
  return null;
}

function notaryHistory(auth) {
  const r = cap('xcrun', ['notarytool', 'history', ...auth.args, '--output-format', 'json']);
  let parsed = null;
  try { parsed = JSON.parse(r.out); } catch (_) { /* reported below */ }
  if (r.code !== 0 || !parsed || !Array.isArray(parsed.history)) fail(`Apple's notary service refused the ${auth.kind} (notarytool history exit ${r.code}):\n${r.err.trim() || r.out.trim()}`);
  return parsed.history;
}

/** submits a file, waits for Apple's verdict, and accepts nothing but "Accepted" */
function notarize(file, auth) {
  console.log(`  notarizing ${path.basename(file)} …`);
  const r = cap('xcrun', ['notarytool', 'submit', file, ...auth.args, '--wait', '--timeout', '2h', '--output-format', 'json']);
  let res = null;
  try { res = JSON.parse(r.out); } catch (_) { /* reported below */ }
  if (!res || !res.id) fail(`notarytool submit of ${path.basename(file)} gave no submission (exit ${r.code}):\n${r.err.trim() || r.out.trim()}`);
  if (res.status !== 'Accepted') {
    const log = cap('xcrun', ['notarytool', 'log', res.id, ...auth.args]).all;
    fail(`Apple did not accept ${path.basename(file)}: status ${res.status} (submission ${res.id})\n${log.trim()}`);
  }
  console.log(`  Apple: Accepted (submission ${res.id})`);
  return { id: res.id, status: res.status };
}

function staple(file) {
  ok('xcrun', ['stapler', 'staple', file], `stapling ${path.basename(file)}`);
  ok('xcrun', ['stapler', 'validate', file], `stapler validate ${path.basename(file)}`);
}

/** what codesign says about one file or bundle */
function signature(target) {
  const r = cap('codesign', ['-dvvv', target]);
  if (r.code !== 0) fail(`${target} is not signed:\n${r.all.trim()}`);
  const text = r.all;
  const flags = (text.match(/CodeDirectory v=\S+ size=\S+ flags=(0x[0-9a-f]+)\(([^)]*)\)/) || [])[2] || '';
  return {
    authority: (text.match(/^Authority=(.+)$/m) || [])[1] || '',
    team: (text.match(/^TeamIdentifier=(.+)$/m) || [])[1] || '',
    timestamp: (text.match(/^Timestamp=(.+)$/m) || [])[1] || '',
    flags: flags.split(','),
    identifier: (text.match(/^Identifier=(.+)$/m) || [])[1] || '',
  };
}
function requireDeveloperId(target, id, { runtime }) {
  const s = signature(target);
  const name = path.basename(target);
  if (s.authority !== id.name) fail(`${name}: signed by "${s.authority || 'nobody'}", expected "${id.name}"`);
  if (s.team !== id.team) fail(`${name}: team ${s.team || 'none'}, expected ${id.team}`);
  if (!s.timestamp) fail(`${name}: the signature has no secure timestamp`);
  if (runtime && !s.flags.includes('runtime')) fail(`${name}: hardened runtime is not enabled (flags ${s.flags.join(',') || 'none'})`);
  return s;
}

/** every Mach-O file in a bundle (symlinks skipped: they point at files listed anyway) */
function machOFiles(dir) {
  const found = [];
  const walk = d => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, ent.name);
      if (ent.isSymbolicLink()) continue;
      if (ent.isDirectory()) { walk(p); continue; }
      if (!ent.isFile() || p.endsWith('.class')) continue;
      const fd = fs.openSync(p, 'r');
      const head = Buffer.alloc(4);
      const n = fs.readSync(fd, head, 0, 4, 0);
      fs.closeSync(fd);
      if (n === 4 && ['cffaedfe', 'cefaedfe', 'feedfacf', 'feedface', 'cafebabe'].includes(head.toString('hex'))) found.push(p);
    }
  };
  walk(dir);
  return found;
}

/** checks the app inside a mounted DMG: signature, nested code, notarization, architecture, version */
function verifyApp(app, { id, arch, version, notarized }) {
  const result = { nested: 0 };
  ok('codesign', ['--verify', '--deep', '--strict', '--verbose=2', app], `codesign --verify --deep --strict ${path.basename(app)}`);
  const main = requireDeveloperId(app, id, { runtime: true });
  if (main.identifier !== BUNDLE_ID) fail(`app identifier ${main.identifier}, expected ${BUNDLE_ID}`);

  const plist = path.join(app, 'Contents', 'Info.plist');
  const read = key => ok('plutil', ['-extract', key, 'raw', '-o', '-', plist], `Info.plist ${key}`).out.trim();
  if (read('CFBundleShortVersionString') !== version) fail(`app version ${read('CFBundleShortVersionString')}, expected ${version}`);
  if (read('CFBundleIdentifier') !== BUNDLE_ID) fail(`bundle id ${read('CFBundleIdentifier')}, expected ${BUNDLE_ID}`);
  const ent = ok('codesign', ['-d', '--entitlements', '-', '--xml', app], 'reading entitlements').out;
  for (const k of ['com.apple.security.device.audio-input', 'com.apple.security.cs.allow-jit']) if (!ent.includes(k)) fail(`the app is missing the entitlement ${k}`);

  // every helper, framework, dylib and executable: our Developer ID, a secure timestamp, hardened runtime, the right architecture
  const want = ARCH_OF[arch];
  const archs = new Set();
  for (const file of machOFiles(app)) {
    requireDeveloperId(file, id, { runtime: true });
    const a = ok('lipo', ['-archs', file], `lipo ${path.basename(file)}`).out.trim().split(/\s+/);
    if (a.length !== 1 || a[0] !== want) fail(`${path.relative(app, file)} is built for ${a.join(' + ')}, expected only ${want}`);
    archs.add(a[0]);
    result.nested++;
  }
  if (result.nested < 5) fail(`only ${result.nested} Mach-O files found in the app: the bundle looks incomplete`);
  result.archs = [...archs];

  if (notarized) {
    ok('codesign', ['--verify', '--check-notarization', '-R=notarized', '--verbose=2', app], `notarization requirement of ${path.basename(app)}`);
    ok('xcrun', ['stapler', 'validate', app], `stapler validate ${path.basename(app)}`);
    const gk = cap('spctl', ['--assess', '--type', 'execute', '-vv', app]);
    if (gk.code !== 0 || !/^source=Notarized Developer ID$/m.test(gk.all)) fail(`Gatekeeper does not report a notarized Developer ID app:\n${gk.all.trim()}`);
    result.gatekeeper = 'Notarized Developer ID';
    result.gatekeeperDisabledHere = /override=security disabled/.test(gk.all);
    if (fs.existsSync('/usr/bin/syspolicy_check')) {
      ok('/usr/bin/syspolicy_check', ['distribution', app], `syspolicy_check distribution ${path.basename(app)}`);
      result.syspolicy = 'passed';
    }
  }
  return result;
}

function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}

/** verifies a finished DMG and the app inside it; returns what was measured */
function verifyDmg(dmg, opts) {
  const { id, notarized } = opts;
  ok('codesign', ['--verify', '--strict', '--verbose=2', dmg], `codesign --verify ${path.basename(dmg)}`);
  requireDeveloperId(dmg, id, { runtime: false });
  const res = { dmg: path.basename(dmg) };
  if (notarized) {
    ok('xcrun', ['stapler', 'validate', dmg], `stapler validate ${path.basename(dmg)}`);
    const gk = cap('spctl', ['--assess', '--type', 'open', '--context', 'context:primary-signature', '-vv', dmg]);
    if (gk.code !== 0 || !/^source=Notarized Developer ID$/m.test(gk.all)) fail(`Gatekeeper does not report a notarized Developer ID disk image:\n${gk.all.trim()}`);
    res.gatekeeper = 'Notarized Developer ID';
  }
  const mount = fs.mkdtempSync(path.join(os.tmpdir(), 'panduri-dmg-'));
  ok('hdiutil', ['attach', dmg, '-nobrowse', '-readonly', '-noautoopen', '-mountpoint', mount], `mounting ${path.basename(dmg)}`);
  try {
    const apps = fs.readdirSync(mount).filter(n => n.endsWith('.app'));
    if (apps.length !== 1) fail(`${path.basename(dmg)} holds ${apps.length} apps, expected one`);
    res.app = verifyApp(path.join(mount, apps[0]), opts);
  } finally {
    if (cap('hdiutil', ['detach', mount]).code !== 0) cap('hdiutil', ['detach', '-force', mount]);
    fs.rmSync(mount, { recursive: true, force: true });
  }
  return res;
}

/**
 * builds both DMGs. mode: 'release' (sign + notarize + staple + verify; anything missing throws),
 * 'sign-only' (Developer ID signature verified, not notarized: never for distribution), 'adhoc' (local testing).
 */
function buildMac({ builder, desktop, out, version, mode }) {
  const dmgs = ['arm64', 'x64'].map(arch => ({ arch, file: path.join(out, `Panduri-${version}-macOS-${arch}.dmg`) }));
  const manifestFile = path.join(out, `Panduri-${version}-macOS-verified.json`);
  // a stale DMG or manifest from an earlier run must never be verified or shipped
  const clearOld = () => { for (const f of [...dmgs.map(d => d.file), manifestFile]) fs.rmSync(f, { force: true }); };
  const common = ['--mac', 'dmg', '--arm64', '--x64', `-c.directories.output=${out}`];

  if (mode === 'adhoc') {
    console.warn('\n⚠ macOS: ad-hoc signature — for testing on this Mac only, NOT for distribution (Gatekeeper blocks it elsewhere).\n');
    clearOld();
    execFileSync(builder, common, { cwd: desktop, stdio: 'inherit' });
    return { dmgs: dmgs.map(d => d.file), manifest: null };
  }

  const id = findIdentity();
  console.log(`macOS signing identity: Developer ID Application, team ${id.team} (${id.hash})`);
  const notarized = mode === 'release';
  const auth = notaryAuth();
  if (notarized && !auth) {
    fail('No notary credentials. Set APPLE_KEYCHAIN_PROFILE (a `xcrun notarytool store-credentials` profile), ' +
      'or APPLE_API_KEY + APPLE_API_KEY_ID + APPLE_API_ISSUER, or APPLE_ID + APPLE_APP_SPECIFIC_PASSWORD + APPLE_TEAM_ID.');
  }
  let before = new Set();
  if (notarized) {
    console.log(`notary credentials: ${auth.kind}`);
    before = new Set(notaryHistory(auth).map(h => h.id));   // also proves the credentials work before a long build
  }
  clearOld();

  // electron-builder signs every helper and framework (hardened runtime, secure timestamp, the app's entitlements),
  // then notarizes and staples each app before it builds the DMG around it
  const env = { ...process.env, CSC_IDENTITY_AUTO_DISCOVERY: 'true' };
  for (const v of ['CSC_LINK', 'CSC_KEY_PASSWORD', 'CSC_NAME', 'APPLE_KEYCHAIN_PROFILE', 'APPLE_KEYCHAIN', 'APPLE_API_KEY', 'APPLE_API_KEY_ID',
    'APPLE_API_ISSUER', 'APPLE_ID', 'APPLE_APP_SPECIFIC_PASSWORD']) delete env[v];
  if (notarized) Object.assign(env, auth.env);
  execFileSync(builder, [...common,
    `-c.mac.identity=${id.hash}`, '-c.mac.hardenedRuntime=true', `-c.mac.notarize=${notarized}`,
    '-c.mac.entitlements=build/entitlements.mac.plist', '-c.mac.entitlementsInherit=build/entitlements.mac.plist',
    '-c.dmg.sign=false'], { cwd: desktop, stdio: 'inherit', env });

  let appSubmissions = [];
  if (notarized) {
    appSubmissions = notaryHistory(auth).filter(h => !before.has(h.id));
    if (appSubmissions.length < 2) fail(`expected two app notarizations from this build, Apple's history shows ${appSubmissions.length}`);
    const bad = appSubmissions.filter(h => h.status !== 'Accepted');
    if (bad.length) fail(`app notarization not accepted: ${bad.map(h => `${h.id} ${h.status}`).join(', ')}`);
    for (const h of appSubmissions) console.log(`  app notarization ${h.id}: ${h.status}`);
  }

  const assets = [];
  for (const { arch, file } of dmgs) {
    if (!fs.existsSync(file)) fail(`${path.basename(file)} was not produced`);
    console.log(`\n${path.basename(file)}`);
    ok('codesign', ['--sign', id.hash, '--timestamp', '--force', file], `signing ${path.basename(file)}`);
    let submission = null;
    if (notarized) { submission = notarize(file, auth); staple(file); }
    const checks = verifyDmg(file, { id, arch, version, notarized });
    const stat = fs.statSync(file);
    const asset = {
      name: path.basename(file), arch, size: stat.size, sha256: sha256(file),
      team: id.team, hardenedRuntime: true, timestamp: true,
      notarization: submission ? submission.status : 'not notarized', submission: submission ? submission.id : null,
      stapled: notarized, gatekeeper: checks.gatekeeper || null, appGatekeeper: checks.app.gatekeeper || null,
      syspolicy: checks.app.syspolicy || null, machO: checks.app.nested, archs: checks.app.archs,
    };
    console.log(`  verified: ${asset.machO} Mach-O files, ${asset.archs.join(',')}, ${asset.notarization}${notarized ? ', stapled' : ''}`);
    console.log(`  SHA-256 ${asset.sha256}  ${(asset.size / 1048576).toFixed(1)} MB`);
    assets.push(asset);
  }
  const manifest = {
    version, mode, verified_at: new Date().toISOString(), team: id.team,
    app_notarizations: appSubmissions.map(h => ({ id: h.id, status: h.status })),
    gatekeeper_disabled_on_build_mac: /disabled/.test(cap('spctl', ['--status']).all),
    assets,
  };
  fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 2) + '\n');
  console.log(`\n→ ${manifestFile}`);
  return { dmgs: dmgs.map(d => d.file), manifest, manifestFile };
}

module.exports = { buildMac, sha256, ReleaseError };
