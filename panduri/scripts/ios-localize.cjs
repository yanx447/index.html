// The full iOS app: the home-screen name and the permission texts in the device's language, and the app's privacy
// manifest. Run by scripts/native-setup.sh after `cap add ios`; safe to run again.
//
// Name: "PANDURI" (as on the App Store) in every language but Georgian, where it is "ფანდური".
// Permission texts: what the full app really does with the microphone and the camera.
// PrivacyInfo.xcprivacy: the data the full app collects (accounts, community, chat, purchases, push), none of it for
// tracking. Keep it in step with App Store Connect → App Privacy and with source/pwa/privacy.html.
const fs = require('node:fs');
const path = require('node:path');
const plist = require('plist');
const xcode = require('xcode');
process.chdir(path.join(__dirname, '..'));

const words = {
  en: {
    name: 'PANDURI',
    mic: 'PANDURI listens while you play to tune your panduri and check your notes; that sound is analysed on your device and not recorded. The microphone is also used when you record a voice message, a video or a Studio take, and during calls.',
    camera: 'The camera is used as a practice mirror (the picture is not recorded), for video calls, and when you choose to take a photo or video for a chat, a post or a Marketplace listing.'
  },
  ka: {
    name: 'ფანდური',
    mic: 'ფანდური დაკვრისას გისმენს, რომ სიმები ააწყოს და ნოტები შეამოწმოს; ეს ხმა მოწყობილობაზე მუშავდება და არ იწერება. მიკროფონი ასევე გამოიყენება ხმოვანი შეტყობინების, ვიდეოს ან სტუდიის ჩანაწერისთვის და ზარის დროს.',
    camera: 'კამერა გამოიყენება ვარჯიშის სარკედ (გამოსახულება არ იწერება), ვიდეოზარისთვის და როცა თავად იღებ ფოტოს ან ვიდეოს ჩატისთვის, პოსტისთვის ან Marketplace-ის განცხადებისთვის.'
  }
};

const base = 'ios/App';
const infoFile = base + '/App/Info.plist';
const info = plist.parse(fs.readFileSync(infoFile, 'utf8'));
Object.assign(info, {
  CFBundleDisplayName: words.en.name,
  CFBundleDevelopmentRegion: 'en',
  CFBundleLocalizations: Object.keys(words),
  NSMicrophoneUsageDescription: words.en.mic,
  NSCameraUsageDescription: words.en.camera,
  ITSAppUsesNonExemptEncryption: false
});
fs.writeFileSync(infoFile, plist.build(info) + '\n');

// collected, linked to the account, used for the app's own functions only, never for tracking
const linked = type => ({ NSPrivacyCollectedDataType: 'NSPrivacyCollectedDataType' + type, NSPrivacyCollectedDataTypeLinked: true,
  NSPrivacyCollectedDataTypeTracking: false, NSPrivacyCollectedDataTypePurposes: ['NSPrivacyCollectedDataTypePurposeAppFunctionality'] });
fs.writeFileSync(base + '/App/PrivacyInfo.xcprivacy', plist.build({
  NSPrivacyTracking: false,
  NSPrivacyTrackingDomains: [],
  NSPrivacyCollectedDataTypes: ['UserID', 'Name', 'EmailAddress', 'PhoneNumber', 'PhotosorVideos', 'AudioData',
    'EmailsOrTextMessages', 'OtherUserContent', 'PurchaseHistory', 'DeviceID'].map(linked),
  NSPrivacyAccessedAPITypes: []
}) + '\n');

const projectFile = base + '/App.xcodeproj/project.pbxproj';
const project = xcode.project(projectFile).parseSync();
const { uuid: target } = project.getFirstTarget();
const group = project.findPBXGroupKey({ path: 'App' });
if (!group) throw new Error('Could not find the iOS App group');
const inProject = name => Object.values(project.pbxFileReferenceSection()).some(f => f && typeof f === 'object' && String(f.path).replace(/"/g, '') === name);
if (!inProject('PrivacyInfo.xcprivacy')) {
  const privacy = project.addFile('PrivacyInfo.xcprivacy', group, { lastKnownFileType: 'text.xml' });
  if (privacy) { Object.assign(privacy, { uuid: project.generateUuid(), target }); project.addToPbxBuildFileSection(privacy); project.addToPbxResourcesBuildPhase(privacy); }
}
let variant = project.findPBXVariantGroupKey({ name: 'InfoPlist.strings' });
if (!variant) {
  variant = project.pbxCreateVariantGroup('InfoPlist.strings');
  project.addToPbxGroup(variant, group);
  const resource = { uuid: project.generateUuid(), fileRef: variant, target, basename: 'InfoPlist.strings', group: 'Resources' };
  project.addToPbxBuildFileSection(resource);
  project.addToPbxResourcesBuildPhase(resource);
}
for (const [code, w] of Object.entries(words)) {
  project.addKnownRegion(code);
  const file = `${code}.lproj/InfoPlist.strings`;
  const strings = { CFBundleDisplayName: w.name, NSMicrophoneUsageDescription: w.mic, NSCameraUsageDescription: w.camera };
  fs.mkdirSync(path.dirname(base + '/App/' + file), { recursive: true });
  fs.writeFileSync(base + '/App/' + file, Object.entries(strings).map(([k, v]) => `${k} = ${JSON.stringify(v)};`).join('\n') + '\n');
  if (!inProject(JSON.stringify(file)) && !inProject(file)) {
    const ref = project.addFile(file, variant, { lastKnownFileType: 'text.plist.strings' });
    if (ref) { const fileRef = project.pbxFileReferenceSection()[ref.fileRef]; fileRef.name = code; fileRef.path = JSON.stringify(file); }
  }
}
fs.writeFileSync(projectFile, project.writeSync());
console.log('ios: names and permission texts in en + ka, privacy manifest written');
