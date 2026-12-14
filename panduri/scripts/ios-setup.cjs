// The full iOS app's native parts that are not plugins from npm: Sign in with Apple (Swift plugin + the view controller
// that registers it), its entitlement, and Signing & Capabilities for both targets. Run by native-setup.sh after
// `cap add ios` and scripts/push/setup.cjs; safe to run again.
//
// PANDURI_TEAM_ID: the Apple Developer team (default 63LGA5CZBM, "nukrri beridze"). Automatic signing: Xcode creates
// and renews the provisioning profiles; the first device / archive build needs -allowProvisioningUpdates.
const fs = require('node:fs');
const path = require('node:path');
const plist = require('plist');
const xcode = require('xcode');
process.chdir(path.join(__dirname, '..'));
const TEAM = process.env.PANDURI_TEAM_ID || '63LGA5CZBM';
const base = 'ios/App';

for (const file of ['PanduriAppleSignInPlugin.swift', 'PanduriCallsPlugin.swift', 'MainViewController.swift'])
  fs.copyFileSync(path.join(__dirname, 'ios', file), path.join(base, 'App', file));

// the storyboard's web view controller becomes ours, so the plugin is registered when the bridge loads
const board = base + '/App/Base.lproj/Main.storyboard';
fs.writeFileSync(board, fs.readFileSync(board, 'utf8').replace('customClass="CAPBridgeViewController" customModule="Capacitor"', 'customClass="MainViewController" customModule="App" customModuleProvider="target"'));

// the iOS template's own splash images: unused once @capacitor/assets has written the app's (they are not in
// Contents.json) — removed so no stale artwork stays in the project (the logo rule, CLAUDE.md)
for (const file of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png'])
  fs.rmSync(path.join(base, 'App', 'Assets.xcassets', 'Splash.imageset', file), { force: true });

// Capacitor 8 makes the root view controller in SceneDelegate (the storyboard is not used for it): ours there too
const scene = base + '/App/SceneDelegate.swift';
if (fs.existsSync(scene)) fs.writeFileSync(scene, fs.readFileSync(scene, 'utf8').replace('rootViewController = CAPBridgeViewController()', 'rootViewController = MainViewController()'));

// Sign in with Apple on the app's entitlements (Push and Communication Notifications come from scripts/push)
const project = xcode.project(base + '/App.xcodeproj/project.pbxproj').parseSync();
const configs = project.pbxXCBuildConfigurationSection();
const appEntitlements = new Set();
for (const c of Object.values(configs)) {
  if (!c || !c.buildSettings || !c.buildSettings.PRODUCT_BUNDLE_IDENTIFIER) continue;
  c.buildSettings.DEVELOPMENT_TEAM = TEAM;
  c.buildSettings.CODE_SIGN_STYLE = 'Automatic';
  delete c.buildSettings.PROVISIONING_PROFILE_SPECIFIER;
  const id = String(c.buildSettings.PRODUCT_BUNDLE_IDENTIFIER).replace(/"/g, '');
  if (id === 'com.yanx.panduri' && c.buildSettings.CODE_SIGN_ENTITLEMENTS) appEntitlements.add(String(c.buildSettings.CODE_SIGN_ENTITLEMENTS).replace(/"/g, ''));
}
for (const rel of appEntitlements) {
  const file = path.join(base, rel), e = plist.parse(fs.readFileSync(file, 'utf8'));
  e['com.apple.developer.applesignin'] = ['Default'];
  fs.writeFileSync(file, plist.build(e) + '\n');
}
// the target attributes Xcode reads for automatic signing
const attrs = project.getFirstProject().firstProject.attributes;
attrs.TargetAttributes = attrs.TargetAttributes || {};
for (const [key, t] of Object.entries(project.pbxNativeTargetSection())) {
  if (key.endsWith('_comment') || !t || !t.name) continue;
  attrs.TargetAttributes[key] = Object.assign(attrs.TargetAttributes[key] || {}, { DevelopmentTeam: TEAM, ProvisioningStyle: 'Automatic' });
}
// the two Swift files in the App target
const group = project.findPBXGroupKey({ path: 'App' });
const known = new Set(Object.values(project.pbxFileReferenceSection()).filter(f => f && typeof f === 'object').map(f => String(f.path).replace(/"/g, '')));
for (const file of ['PanduriAppleSignInPlugin.swift', 'PanduriCallsPlugin.swift', 'MainViewController.swift'])
  if (!known.has(file)) project.addSourceFile(file, { target: project.getFirstTarget().uuid }, group);
fs.writeFileSync(base + '/App.xcodeproj/project.pbxproj', project.writeSync());
// incoming calls (PushKit + CallKit, PanduriCallsPlugin.swift): the VoIP background mode, and the call center started at
// launch, because a VoIP push may launch the app before any page exists
const info = base + '/App/Info.plist', ip = plist.parse(fs.readFileSync(info, 'utf8'));
ip.UIBackgroundModes = [...new Set([...(ip.UIBackgroundModes || []), 'voip', 'audio', 'remote-notification'])];
fs.writeFileSync(info, plist.build(ip) + '\n');
const delegate = base + '/App/AppDelegate.swift';
fs.writeFileSync(delegate, fs.readFileSync(delegate, 'utf8').replace(/\n(\s*)\/\/ Override point for customization after application launch\.\n/, '\n$1PanduriCallCenter.shared.start()   // incoming calls: PushKit + CallKit\n'));
console.log('ios: Sign in with Apple plugin, entitlements and automatic signing for team ' + TEAM + ' (' + [...appEntitlements].join(', ') + ')');
