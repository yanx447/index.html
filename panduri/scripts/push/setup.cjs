const fs = require('node:fs');
const path = require('node:path');
const platform = process.argv[2];
const template = path.join(__dirname, platform);
const root = path.join(__dirname, '../..');
process.chdir(root);
const copy = (name, destination) => fs.copyFileSync(path.join(template, name), destination);
const change = (file, update) => {
  const original = fs.readFileSync(file, 'utf8');
  const next = update(original);
  if (original !== next) fs.writeFileSync(file, next);
};

if (platform === 'android') {
  const base = 'android/app/src/main';
  // Older local Capacitor 7 projects still carry these template defaults after sync.
  change('android/build.gradle', text => text
    .replace("com.android.tools.build:gradle:8.7.2", "com.android.tools.build:gradle:8.13.0")
    .replace("com.google.gms:google-services:4.4.2", "com.google.gms:google-services:4.4.4"));
  change('android/gradle/wrapper/gradle-wrapper.properties', text => text.replace('gradle-8.11.1-all.zip', 'gradle-8.14.3-all.zip'));
  change('android/variables.gradle', text => text.replace(/(compileSdkVersion|targetSdkVersion) = 35/g, '$1 = 36')
    .replace('minSdkVersion = 23', 'minSdkVersion = 24'));
  copy('PanduriMessagingService.java', base + '/java/com/yanx/panduri/PanduriMessagingService.java');
  // a person's notification as their card: the drawing code, its layouts and shapes
  copy('PanduriCard.java', base + '/java/com/yanx/panduri/PanduriCard.java');
  fs.cpSync(path.join(template, 'res'), base + '/res', { recursive: true });
  // the owner's Firebase app (google-services.json): from PANDURI_GOOGLE_SERVICES (CI) or beside the signing key on this Mac
  const firebase = [process.env.PANDURI_GOOGLE_SERVICES, path.join(require('node:os').homedir(), 'Library/Application Support/panduri-signing/google-services.json')].find(file => file && fs.existsSync(file));
  if (firebase) fs.copyFileSync(firebase, 'android/app/google-services.json');
  console.log(firebase ? 'android: Firebase app found, notifications reach a closed app' : 'android: NO google-services.json — notifications reach the app only while it is open');
  // incoming calls: the CallStyle notification, its Decline receiver, and the page's plugin (registered in MainActivity)
  copy('PanduriCalls.java', base + '/java/com/yanx/panduri/PanduriCalls.java');
  copy('PanduriCallsPlugin.java', base + '/java/com/yanx/panduri/PanduriCallsPlugin.java');
  change(base + '/java/com/yanx/panduri/MainActivity.java', text => text.includes('PanduriCallsPlugin') ? text :
    text.includes('public void onCreate(') ? text.replace(/super\.onCreate\(([^)]*)\);/, 'registerPlugin(PanduriCallsPlugin.class);\n        super.onCreate($1);')
      : text.replace(/public class MainActivity extends BridgeActivity \{\s*\}/, 'public class MainActivity extends BridgeActivity {\n    @Override\n    public void onCreate(android.os.Bundle savedInstanceState) {\n        registerPlugin(PanduriCallsPlugin.class);\n        super.onCreate(savedInstanceState);\n    }\n}'));
  fs.mkdirSync(base + '/res/drawable', { recursive: true });
  copy('panduri_notification.xml', base + '/res/drawable/panduri_notification.xml');
  change('android/app/build.gradle', text => text.includes('com.google.firebase:firebase-messaging:') ? text :
    text.replace(/^dependencies \{/m, 'dependencies {\n    implementation "com.google.firebase:firebase-messaging:${rootProject.ext.has(\'firebaseMessagingVersion\') ? rootProject.ext.firebaseMessagingVersion : \'25.0.1\'}"'));
  change(base + '/AndroidManifest.xml', text => {
    if (!text.includes('xmlns:tools=')) text = text.replace('<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ');
    if (!text.includes('POST_NOTIFICATIONS')) text = text.replace('</manifest>', '    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />\n</manifest>');
    if (!text.includes('USE_FULL_SCREEN_INTENT')) text = text.replace('</manifest>', '    <uses-permission android:name="android.permission.USE_FULL_SCREEN_INTENT" />\n    <uses-permission android:name="android.permission.VIBRATE" />\n</manifest>');
    if (!text.includes('PanduriCalls$Receiver')) text = text.replace('</application>', '    <receiver android:name=".PanduriCalls$Receiver" android:exported="false" />\n    </application>');
    if (!text.includes('android:showWhenLocked')) text = text.replace(/(<activity[^>]*android:name="\.MainActivity")/, '$1 android:showWhenLocked="true" android:turnScreenOn="true"');
    if (!text.includes('.PanduriMessagingService')) text = text.replace('</application>', `    <service android:name="com.capacitorjs.plugins.pushnotifications.MessagingService" tools:node="remove" />
        <service android:name=".PanduriMessagingService" android:exported="false">
            <intent-filter><action android:name="com.google.firebase.MESSAGING_EVENT" /></intent-filter>
        </service>
    </application>`);
    return text;
  });
  // With no Firebase app configured the official plugin's register() would throw on Android.
  if (!fs.existsSync('android/app/google-services.json')) {
    change(base + '/assets/capacitor.plugins.json', text => JSON.stringify(JSON.parse(text)
      .filter(plugin => plugin.pkg !== '@capacitor/push-notifications'), null, '\t') + '\n');
  }
} else if (platform === 'ios') {
  const xcode = require('xcode');
  const plist = require('plist');
  const base = 'ios/App';
  // NotificationService fetches the sender's photo and banner; NotificationCard draws them, moving, when the notification is opened
  const EXTENSIONS = { NotificationService: 'com.yanx.panduri.notifications', NotificationCard: 'com.yanx.panduri.notificationcard' };
  for (const name of Object.keys(EXTENSIONS)) {
    fs.mkdirSync(base + '/' + name, { recursive: true });
    for (const file of ['.swift', '-Info.plist', '.entitlements']) copy(name + file, base + '/' + name + '/' + name + file);
  }
  const appEntitlements = plist.parse(fs.readFileSync(path.join(template, 'App.entitlements'), 'utf8'));
  change(base + '/App/Info.plist', text => {
    const info = plist.parse(text), activities = info.NSUserActivityTypes || [];
    if (activities.includes('INSendMessageIntent')) return text;
    info.NSUserActivityTypes = [...activities, 'INSendMessageIntent'];
    return plist.build(info) + '\n';
  });
  change(base + '/App/AppDelegate.swift', text => {
    if (text.includes('didRegisterForRemoteNotificationsWithDeviceToken')) return text;
    return text.replace('    var window: UIWindow?', `    var window: UIWindow?

    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        NotificationCenter.default.post(name: .capacitorDidRegisterForRemoteNotifications, object: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NotificationCenter.default.post(name: .capacitorDidFailToRegisterForRemoteNotifications, object: error)
    }`);
  });
  const file = base + '/App.xcodeproj/project.pbxproj';
  const project = xcode.project(file).parseSync();
  const { uuid: appId, firstTarget: app } = project.getFirstTarget();
  const objects = project.hash.project.objects;
  function configurations(target) {
    const list = objects.XCConfigurationList[target.buildConfigurationList];
    return list.buildConfigurations.map(c => objects.XCBuildConfiguration[c.value]);
  }
  const targetOf = name => Object.values(objects.PBXNativeTarget).find(target => target?.name?.replaceAll('"', '') === name);
  for (const [name, id] of Object.entries(EXTENSIONS)) {
    if (targetOf(name)) continue;
    objects.PBXTargetDependency ||= {};
    objects.PBXContainerItemProxy ||= {};
    const target = project.addTarget(name, 'app_extension', name, id);
    const group = project.addPbxGroup([name + '-Info.plist', name + '.entitlements'], name, name);
    project.addToPbxGroup(group.uuid, project.getFirstProject().firstProject.mainGroup);
    project.addBuildPhase([], 'PBXSourcesBuildPhase', 'Sources', target.uuid);
    project.addSourceFile(name + '.swift', { target: target.uuid }, group.uuid);
  }
  // every embedded extension is signed as it is copied (each one added brings its own "Copy Files" phase)
  for (const [key, phase] of Object.entries(objects.PBXCopyFilesBuildPhase || {})) if (!key.endsWith('_comment') && +phase.dstSubfolderSpec === 13)
    for (const item of phase.files) objects.PBXBuildFile[item.value].settings = { ATTRIBUTES: ['RemoveHeadersOnCopy', 'CodeSignOnCopy'] };
  const appConfigs = configurations(app);
  for (const config of appConfigs) {
    const settings = config.buildSettings;
    const entitlementsFile = String(settings.CODE_SIGN_ENTITLEMENTS || 'App/PanduriPush.entitlements').replaceAll('"', '');
    const entitlementsPath = path.join(base, entitlementsFile);
    const previous = fs.existsSync(entitlementsPath) ? plist.parse(fs.readFileSync(entitlementsPath, 'utf8')) : {};
    fs.writeFileSync(entitlementsPath, plist.build({ ...appEntitlements, ...previous, 'com.apple.developer.usernotifications.communication': true }) + '\n');
    settings.CODE_SIGN_ENTITLEMENTS = settings.CODE_SIGN_ENTITLEMENTS || 'App/PanduriPush.entitlements';
    if (parseFloat(settings.IPHONEOS_DEPLOYMENT_TARGET) < 15) settings.IPHONEOS_DEPLOYMENT_TARGET = '15.0';
    settings.PANDURI_APS_ENVIRONMENT = config.name === 'Debug' ? 'development' : 'production';
  }
  for (const name of Object.keys(EXTENSIONS)) for (const config of configurations(targetOf(name))) {
    const appSettings = appConfigs.find(x => x.name === config.name).buildSettings;
    for (const key of ['IPHONEOS_DEPLOYMENT_TARGET', 'SWIFT_VERSION', 'CODE_SIGN_STYLE', 'DEVELOPMENT_TEAM',
      'MARKETING_VERSION', 'CURRENT_PROJECT_VERSION', 'TARGETED_DEVICE_FAMILY']) {
      if (appSettings[key]) config.buildSettings[key] = appSettings[key];
    }
    config.buildSettings.IPHONEOS_DEPLOYMENT_TARGET ||= '16.0';
    config.buildSettings.SWIFT_VERSION ||= '5.0';
    config.buildSettings.APPLICATION_EXTENSION_API_ONLY = 'YES';
    // linked by name: iOS starts an extension through its framework, and the linker drops one that only gives a protocol
    config.buildSettings.OTHER_LDFLAGS = ['"-Wl,-needed_framework,' + (name === 'NotificationCard' ? 'UserNotificationsUI' : 'UserNotifications') + '"'];
    config.buildSettings.CODE_SIGN_ENTITLEMENTS = name + '/' + name + '.entitlements';
  }
  fs.writeFileSync(file, project.writeSync());
} else {
  throw new Error('Expected android or ios');
}
