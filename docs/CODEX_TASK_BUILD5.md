# დავალება Codex-ისთვის: PANDURI 1.1.1 (build 5) — ატვირთვა, TestFlight, App Store-ის მომზადება

შენ მუშაობ ამ Mac-ზე, პროექტში `/Users/yanx/Desktop/Projects/panduri`.

მფლობელის გადაწყვეტილება (30.11.2026): აპს აქვს **მხოლოდ ერთი ვერსია**, სრული, `main` branch-ზე. მასში შედის Creator Pro (DAW), Community და ჩათი, AI სტუდია (სიმა), თამაშები, Marketplace, Premium და ოფიციალური ლოგო. სასწავლო („Learning“) ვერსია (build 2 და 4) გაუქმებულია და აღარ უნდა აიწყოს.

შენი ამოცანა:
1. ატვირთე build 5 App Store Connect-ზე;
2. TestFlight-ში დატოვე მხოლოდ build 5;
3. მფლობელთან ერთად შეამოწმე build 5 მის iPhone-ზე;
4. მოამზადე შესყიდვები და App Store-ის გვერდი, **Submit for Review-მდე**.

---

## 0. წესები: ყოველთვის, ყველა ნაბიჯზე

1. **ჯერ წაიკითხე `CLAUDE.md`** (პროექტის root-ში). მისი ყველა წესი შენზეც ვრცელდება: ინსტრუმენტი, ლოგო, საიდუმლოები, ენა.
2. **მუშაობ მხოლოდ `main`-ზე.** დასაწყისში:
   ```sh
   cd /Users/yanx/Desktop/Projects/panduri
   git branch --show-current            # უნდა იყოს: main
   git status --short                   # უნდა იყოს სუფთა
   git pull --ff-only
   git merge-base --is-ancestor 83cc977 HEAD && echo OK   # main უნდა შეიცავდეს 83cc977-ს
   ```
3. **არასოდეს** გააკეთო checkout ან build `codex/panduri-v2-foundation`-იდან, `backup/*`-იდან ან სხვა ძველი branch-იდან. „Learning“ ან „store“ ვერსია თავიდან არ შექმნა: არც `prepare-store.sh`, არც `dist/store`, არც „Learning“ archive.
4. **არ შეცვალო:**
   - Bundle ID `com.yanx.panduri`, ვერსია `1.1.1`, Team `63LGA5CZBM`;
   - ფასები;
   - ლოგო (`panduri/assets/brand/` დაბლოკილია; `PANDURI_LOGO_APPROVED=1` არასოდეს გამოიყენო);
   - სასწავლო მასალა, აპლიკატურები და რიტმები.
5. **საიდუმლოები:** `.p8` გასაღები, RevenueCat-ის secret key და webhook token.
   - არასოდეს ჩასვა ჩატში, git-ში ან პროექტის საქაღალდის რომელიმე ფაილში.
   - პირდაპირ სათანადო საიტის ველში ჩაწერე (RevenueCat / Supabase).
   - `~/Library/Application Support/panduri-release/keys/` არ გადაიტანო და არ დაბეჭდო.
6. **ეს არ გააკეთო:** force push, `reset --hard`, branch-ის წაშლა, ფაილების წაშლა.
   - Supabase-ის production ბაზას არ შეეხო: არც migration, არც SQL ჩაწერა.
   - Edge function-ები უკვე გაშვებულია, ხელახლა არ გაუშვა.
7. **Submit for Review / Release** მხოლოდ მაშინ, როცა მფლობელი ამ ჩატში პირდაპირ დაწერს: „გააგზავნე Review-ზე“. მანამდე გაჩერდი მე-6 ნაწილის ბოლოს.
8. თუ ნაბიჯს სჭირდება მფლობელის შესვლა, 2FA, საბანკო ან საგადასახადო მონაცემი, გადაწყვეტილება ან ფასი: **გაჩერდი, დასვი ერთი კონკრეტული კითხვა ქართულად და დაელოდე.** არაფერი მოიგონო: სახელი, მისამართი, სატესტო ანგარიშის პაროლი, ფასი.
9. თუ რომელიმე ღილაკზე თვითონ ვერ დააჭერ (App Store Connect, RevenueCat, iPhone), მფლობელს ზუსტი გზა მიეცი: „გახსენი X → დააჭირე Y → ჩაწერე Z“. მერე შედეგი შეამოწმე.
10. ანგარიში ქართულად, კონკრეტულად: რა გაკეთდა, რით შემოწმდა და რა დარჩა.

---

## 1. შემოწმება ატვირთვამდე (5 წუთი)

შემოწმებული ფაქტები (30.11.2026):

| რა | სად | მნიშვნელობა |
|---|---|---|
| Archive (ერთადერთი) | `~/Library/Developer/Xcode/Archives/2026-11-30/PANDURI 1.1.1 (5) Full.xcarchive` | Organizer-ში ჩანს როგორც „PANDURI 1.1.1 (5) Full“ |
| IPA | `~/Library/Application Support/panduri-release/build-5/export/App.ipa` | Apple Distribution, `aps-environment = production` |
| ორივეში | | `com.yanx.panduri`, 1.1.1 (5), `NotificationService.appex`, ვები `app.css?v=8af144948c` (= `main` 3fdb0a0), 12 ფაილი `cpro*.js` (DAW) |
| Info.plist | | `ITSAppUsesNonExemptEncryption = false`, ამიტომ export compliance-ის კითხვა არ უნდა გამოჩნდეს |
| Push სერვერი | `push?vapid=1` | `"apns": true` |

გადაამოწმე:
```sh
cd /Users/yanx/Desktop/Projects/panduri
A="$HOME/Library/Developer/Xcode/Archives/2026-11-30/PANDURI 1.1.1 (5) Full.xcarchive/Products/Applications/App.app"
/usr/libexec/PlistBuddy -c 'Print CFBundleIdentifier' -c 'Print CFBundleShortVersionString' -c 'Print CFBundleVersion' "$A/Info.plist"
#   → com.yanx.panduri / 1.1.1 / 5
grep -o 'app.css?v=[0-9a-f]*' "$A/public/index.html" | head -1       # → app.css?v=8af144948c
ls "$A/public/js" | grep -c '^cpro'                                  # → 12
git diff --stat 3fdb0a0 HEAD -- panduri/source/src                  # build 5-ის შემდეგ კოდში რა შეიცვალა
node --test panduri/source/qa/logo-lock.cjs                          # → pass 4, fail 0
curl -s 'https://tecynfffgjgrcafmfqty.supabase.co/functions/v1/push?vapid=1'   # → ... "apns":true
```

build 5 აწყობილია `main`-ის 3fdb0a0-მდე არსებული კოდიდან (`?v=8af144948c`).

მისი შემდეგი ერთადერთი ცვლილება არის `src/cloud.js` → `providers()`.
- რას აკეთებს: ვებზე, desktop-სა და Android-ზე „Apple-ით შესვლა“ მხოლოდ მაშინ ჩანს, როცა Supabase-ში Apple-ის web OAuth secret დაყენებულია.
- iPhone-ზე ეს შემოწმება არ ეშვება, რადგან იქ ნატიური plugin მუშაობს. ამიტომ ამ ცვლილების გამო build 6 **არ** არის საჭირო.
- `main`-ის `?v=` ამის გამო განსხვავდება და ეს ნორმალურია.

თუ `git diff` ამის გარდა სხვა ცვლილებასაც აჩვენებს: **გაჩერდი და ჰკითხე მფლობელს.** ორი გზაა: build 5 ატვირთო ისე, როგორც არის, ან ააწყო build 6 ახალი `main`-იდან (ნაწილი 7).

---

## 2. Build 5-ის ატვირთვა

**A. რეკომენდებული: Xcode Organizer.**
Xcode → Window → Organizer → Archives → PANDURI → **„PANDURI 1.1.1 (5) Full“** → Distribute App → **App Store Connect** → Upload → Automatically manage signing → Upload.

**B. იგივე, ბრძანებით** (Xcode-ში შესული ანგარიშით):
```sh
S="/private/tmp/panduri-upload-5"; mkdir -p "$S"
cp "$HOME/Library/Application Support/panduri-release/build-5/ExportOptions.plist" "$S/eo.plist"
plutil -replace destination -string upload "$S/eo.plist"
xcodebuild -exportArchive \
  -archivePath "$HOME/Library/Developer/Xcode/Archives/2026-11-30/PANDURI 1.1.1 (5) Full.xcarchive" \
  -exportOptionsPlist "$S/eo.plist" -exportPath "$S/out" -allowProvisioningUpdates
```

**C. ალტერნატივა: Transporter აპი** → `App.ipa`.

**თუ App Store Connect იტყვის, რომ build 5 უკვე არსებობს:**
- ატვირთვას ნუ გაიმეორებ. TestFlight-ში ნახე, რა არის build 5.
- თუ ის „Full“-ია (Community, DAW), ატვირთვა უკვე შესრულებულია.
- თუ სხვა build-ია, გადადი მე-7 ნაწილზე (build 6).

ატვირთვის შემდეგ დაელოდე, სანამ Processing დასრულდება (10–30 წუთი, მოვა ელფოსტა). შემდეგ ნახე, რომ build 5-ის სტატუსია „Ready to Test“ / „Ready to Submit“.

---

## 3. TestFlight: მხოლოდ ერთი build

1. App Store Connect → Apps → PANDURI → **TestFlight** → iOS Builds.
2. build 5-ის გარდა **ყველა** build → **Expire Build**. აუცილებლად 1.1.1 (2) და (4) Learning, ასევე ყველა სხვა ძველი, თუ არის.
   - აპის ჩანაწერს არ წაშლი, მხოლოდ ძველ build-ებს აუქმებ.
3. Internal Testing ჯგუფს დაამატე build 5. ველში **What to Test** ჩაწერე:
   - KA: „სრული ვერსია: Community, ჩათი, AI სტუდია (სიმა), თამაშები, Marketplace, Premium. შეამოწმე შესვლა (Apple / Google / ელფოსტა / ანგარიშის გარეშე), შეტყობინებები და შესყიდვა (Sandbox).“
   - EN: „Full version: Community, chat, AI studio (Sima), games, Marketplace, Premium. Please check sign-in (Apple / Google / email / without an account), notifications and purchases (sandbox).“
4. მფლობელს უთხარი: iPhone → TestFlight → PANDURI → **Install** (build 5). ეს Xcode-ით დაყენებულ Debug build-ს ჩაანაცვლებს.
   - Debug build-ზე push ვერ იმუშავებს, რადგან ის APNs sandbox-ია, სერვერი კი production-ს იყენებს. ამიტომ ტესტი მხოლოდ TestFlight-ის build-ზე.

---

## 4. ტესტი მფლობელის iPhone-ზე

ტელეფონზე მფლობელი აჭერს, შენ ხელმძღვანელობ და შედეგებს ცხრილში იწერ (✅ / ❌ + რა მოხდა).

1. **გაშვება:** ჩანს შესვლის ეკრანი და მუშაობს „ანგარიშის გარეშე გაგრძელება“.
2. **შესვლა:** Apple (Supabase-ში ჩართულია), Google და ელფოსტა. ანგარიში და პროფილი იქმნება.
3. **Community:**
   - ლენტა, პოსტი, კომენტარი, მოწონება;
   - შეტყობინებაზე დაჭერა კომენტარებს ხსნის (`community:p:<id>:comments`).
4. **AI (სიმა):** პირველად ჩნდება თანხმობის ფანჯარა და პასუხი მოდის.
5. **სწავლება:** თამაშები, tuner (მიკროფონის ნებართვის ტექსტი ქართულად/ინგლისურად), გაკვეთილები.
6. **Marketplace და Premium:**
   - ჩანს განცხადებები;
   - paywall-ზე მუშაობს Terms და Privacy ღილაკები;
   - შესყიდვა მე-5 ნაწილის შემდეგ.
7. **Push:**
   - პარამეტრები → შეტყობინებები → ჩართვა → **Allow**.
   - შეამოწმე: Supabase Dashboard → Table Editor → `push_devices` → უნდა გაჩნდეს ახალი ჩანაწერი, `kind = apns`. დღეს ცხრილში მხოლოდ ერთი ჩანაწერია, `web`.
   - მერე მეორე ანგარიშიდან კომენტარი ან მესიჯი → შეტყობინება უნდა გამოჩნდეს ჩაკეტილ ეკრანზე.
8. **ანგარიშის წაშლა:** პარამეტრები → ანგარიში → წაშლა. **მხოლოდ სატესტო ანგარიშზე**, არასოდეს მფლობელის მთავარზე.
9. **ლეპტოპი:** `/Applications/Panduri.app`. მფლობელის ანგარიშით შესვლისას ჩანს Creator Pro (DAW).

თუ რამე არ მუშაობს:
- ჩაიწერე ნაბიჯები და სქრინშოტი, აჩვენე მფლობელს.
- კოდს ნაჩქარევად ნუ შეცვლი. შესწორება მხოლოდ `main`-ზე: ტესტი → `build.py` → commit → შემდეგ build 6 (ნაწილი 7).

---

## 5. შესყიდვები: App Store Connect + RevenueCat + Supabase

**კოდი ზუსტად ამ სახელებს ელოდება. არ შეცვალო:**

| სად | რა |
|---|---|
| Subscription group „Premium“ | `premium_monthly` (1 თვე), `premium_yearly` (1 წელი) |
| Consumable | `market_ad24`, `market_ad72`, `market_ad168`, `market_ad720` |
| RevenueCat Entitlement | `premium`, მიბმული `premium_monthly`-ზე და `premium_yearly`-ზე |
| RevenueCat Offering | `default`, მონიშნული როგორც **Current**. პაკეტები: ტიპი **MONTHLY** → `premium_monthly`, ტიპი **ANNUAL** → `premium_yearly` |
| RevenueCat Webhook | URL `https://tecynfffgjgrcafmfqty.supabase.co/functions/v1/store-webhook`, Authorization header `Bearer <token>` |
| Supabase Edge Function Secrets | `REVENUECAT_IOS_KEY` (public iOS SDK key, `appl_…`), `REVENUECAT_SECRET_KEY`, `REVENUECAT_WEBHOOK_TOKEN` (`<token>` `Bearer `-ის გარეშე), `TERMS_URL`, `PRIVACY_URL` |

⚠️ სერვერი აპს iOS key-ს მხოლოდ მაშინ აძლევს, როცა დაყენებულია სამივე: `REVENUECAT_SECRET_KEY`, `TERMS_URL` და `PRIVACY_URL` (ორივე `https`).

საჯარო გვერდები (ყველა live-ია, HTTP 200):
- Privacy: https://yanx447.github.io/index.html/panduri/app/privacy.html
- Terms: https://yanx447.github.io/index.html/panduri/app/terms.html
- Support: https://yanx447.github.io/index.html/panduri/app/support.html
- Account deletion: https://yanx447.github.io/index.html/panduri/app/delete-account.html
- Community guidelines: https://yanx447.github.io/index.html/panduri/app/community-guidelines.html

**ნაბიჯები:**

**5.1 Paid Apps Agreement.** App Store Connect → Business (Agreements, Tax, and Banking) → **Paid Apps** უნდა იყოს **Active**. თუ არ არის, საბანკო და საგადასახადო მონაცემებს მფლობელი თავად ავსებს. გაჩერდი და უთხარი.

**5.2 Subscriptions.** Apps → PANDURI → Monetization → Subscriptions → group „Premium“ → ორი პროდუქტი.
- ფასები: **monthly $14.99, yearly $119.99**. ეს მფლობელის საბოლოო ფასებია, ძირითადი ქვეყანა აშშ.
- თითოეულს: Display Name და Description (EN) და Review Screenshot (paywall-ის სქრინშოტი).

**5.3 Consumables (4).**
- მფლობელმა თქვა: 3 / 7 / 15 / 30 ლარი. ვებზე, ბაზის `market_packages`-ში, ფასებია ₾2.99 / ₾6.99 / ₾14.99 / ₾29.99.
- App Store მხოლოდ თავის price point-ებს იღებს. აჩვენე მფლობელს უახლოესი point-ები და რას აჩვენებს საქართველოს storefront-ი. **ფასს თვითონ არ აირჩევ.**

**5.4 RevenueCat** (https://app.revenuecat.com):
1. შექმენი პროექტი → iOS app, Bundle ID `com.yanx.panduri`.
2. In-App Purchase Key: App Store Connect → Users and Access → Integrations → **In-App Purchase** → Generate. `.p8` ატვირთე **პირდაპირ RevenueCat-ში** და პროექტში არ შეინახო.
3. შემოიტანე 6 პროდუქტი. შექმენი entitlement `premium` და offering `default` (ცხრილის მიხედვით).
4. დააყენე webhook. Token შექმენი გრძელი და შემთხვევითი (`openssl rand -hex 32`). ის მხოლოდ RevenueCat-სა და Supabase-ში ჩაწერე.

**5.5 Supabase.** Dashboard → project `tecynfffgjgrcafmfqty` → Project Settings → Edge Functions → **Secrets**.
- ნახე, ხუთიდან რომელი არსებობს (მხოლოდ სახელები) და დაამატე, რაც აკლია.
- `TERMS_URL` და `PRIVACY_URL` იღებენ ზემოთ მოცემულ Terms და Privacy მისამართებს.
- სხვა secret-ებს (`APNS_CONFIG` და დანარჩენი) **არ შეეხო.**

**5.6 ტესტი** (TestFlight-ის build-ზე შესყიდვა Sandbox-ია და უფასოა):
- Premium monthly → Premium ირთვება;
- RevenueCat-ში ჩანს ტრანზაქცია, webhook-ის პასუხი 200;
- Marketplace-ში consumable-ის შესყიდვა → განცხადება ხდება რეკლამირებული (ad).

**5.7 Apple-ით შესვლა ვებზე, desktop-სა და Android-ზე.**

iPhone-ზე Apple-ით შესვლა უკვე მუშაობს: ნატიური ფანჯარაა, secret არ სჭირდება. სხვაგან web OAuth გამოიყენება, რომელსაც Supabase-ში **Secret Key** სჭირდება. მის გარეშე `/auth/v1/authorize?provider=apple` აბრუნებს 400-ს: „missing OAuth secret“.

ამიტომ აპი ღილაკს ამ მოწყობილობებზე მალავს, სანამ secret არ დაყენდება. Secret-ის დაყენების შემდეგ ღილაკი თავისით გამოჩნდება. ნაბიჯები მფლობელთან ერთად:

1. developer.apple.com → Identifiers → **+** → **Services IDs**.
   - Description „PANDURI Web“, Identifier `com.yanx.panduri.web` → Register.
2. გახსენი ეს Services ID → ჩართე **Sign in with Apple** → Configure:
   - Primary App ID: `com.yanx.panduri`;
   - Domains: `tecynfffgjgrcafmfqty.supabase.co`;
   - Return URLs: `https://tecynfffgjgrcafmfqty.supabase.co/auth/v1/callback`;
   - შემდეგ Save.
3. Keys → **+** → „PANDURI Sign in with Apple“ → მონიშნე **Sign in with Apple** → Configure:
   - Primary App ID `com.yanx.panduri` → Register;
   - **Download** `.p8` (მხოლოდ ერთხელ იტვირთება);
   - ჩაინიშნე Key ID.
4. Secret (JWT) გენერაცია: https://supabase.com/docs/guides/auth/social-login/auth-apple → ინსტრუმენტი „Generate a client secret“.
   - გასაღები ბრაუზერს არ ტოვებს. Safari-ში არ მუშაობს, Chrome გამოიყენე.
   - შეიყვანე: Team ID `63LGA5CZBM`, Key ID, Services ID `com.yanx.panduri.web`, `.p8`.
5. Supabase → Authentication → Sign In / Providers → **Apple**:
   - **Client IDs** = `com.yanx.panduri.web,com.yanx.panduri`. **Services ID აუცილებლად პირველი უნდა იყოს**: web-ისთვის პირველი ID გამოიყენება, iPhone-ი კი სიის ნებისმიერ ID-ს იღებს.
   - **Secret Key** = JWT.
   - Save.
6. შემოწმება: `curl -s -o /dev/null -w '%{http_code}' 'https://tecynfffgjgrcafmfqty.supabase.co/auth/v1/authorize?provider=apple'` → `302` (ახლა `400`-ია).
   - მერე ვებ-აპში: Apple-ით შესვლა → Apple-ის გვერდი → უკან, შესულ მდგომარეობაში.
7. ⚠️ Apple-ის secret **6 თვეში იწურება.** შეახსენე მფლობელს, კალენდარში ჩაწეროს განახლება 6 თვის შემდეგ. ვადის გასვლის შემდეგ ღილაკი თავისით დაიმალება.

**Apple Pay / Google Pay ამ დავალებაში არ შედის.** მათ ჯერ ბანკის (TBC/BOG) პასუხი სჭირდება. იხ. `panduri/backend/supabase/WALLETS.md`.

---

## 6. App Store-ის გვერდი, ვერსია 1.1.1 (მოამზადე, არ გააგზავნო)

1. **Build:** აირჩიე 1.1.1 (5).
2. **ტექსტები:** `docs/PANDURI_STORE_LISTINGS_FULL.md`.
   - EN არის primary. App Store Connect-ს ქართული ლოკალიზაცია არ აქვს, ქართული ტექსტი ვებისა და Facebook-ისთვისაა.
   - ფაილში „build 3“ წერია, შინაარსი build 5-ზეც სწორია.
3. **Terms ბმული:** აღწერის ბოლოს დაამატე „Terms of Use: …/terms.html“ და „Privacy Policy: …/privacy.html“, რადგან subscription-ს metadata-ში ეს ბმულები სჭირდება (Guideline 3.1.2). License Agreement დატოვე Apple-ის სტანდარტული EULA.
4. **URL-ები:** Privacy Policy URL და Support URL (ზემოთ, მე-5 ნაწილში).
5. **App Privacy:** შეავსე `panduri/ios/App/App/PrivacyInfo.xcprivacy`-ის მიხედვით.
   - ჭეშმარიტების წყარო ეს ფაილია: 10 მონაცემის ტიპი, ყველა „Linked to user“, Tracking: No, App Functionality.
   - გადაამოწმე `panduri/app/privacy.html`-თანაც.
6. **Age Rating:** User-Generated Content = Yes, Messaging/Chat = Yes. დანარჩენი პასუხები, როგორც სინამდვილეშია.
7. **Content Rights:** მასწავლებლის ჩანაწერები მფლობელისაა. ეს მფლობელს დაადასტურებინე.
8. **App Review Information:**
   - Sign-in required: სატესტო ანგარიში (ელფოსტა + პაროლი) **მფლობელმა უნდა შექმნას და მოგცეს.** არ მოიგონო.
   - Notes: აიღე ფაილიდან და შეუსაბამე სრულ ვერსიას: iOS-ზე ანგარიშის გარეშეც მუშაობს; Community-ს აქვს report/block და community guidelines; მიკროფონი ანალიზდება მოწყობილობაზე; Creator Pro მფლობელის კომპიუტერის ინსტრუმენტია და iOS-ზე არ ჩანს.
9. **სქრინშოტები (სრული ვერსია).** App Store Connect-ში ახლა build 2-ის (Learning) სქრინშოტებია და შესაცვლელია. ჯერ ააწყე სიმულატორის build:
   ```sh
   cd /Users/yanx/Desktop/Projects/panduri
   xcodebuild -project panduri/ios/App/App.xcodeproj -scheme App -configuration Release \
     -sdk iphonesimulator -derivedDataPath panduri/ios/DerivedData-sim build
   cd marketing/app-store          # წაიკითხე README.md
   node scripts/capture/capture.cjs --config source/scenes-full.json --device iphone --lang en
   node scripts/capture/capture.cjs --config source/scenes-full.json --device ipad   --lang en
   ```
   - ეს ბრძანებები raw კადრებს ინახავს `raw-screenshots-full/`-ში. სცენებია: first-launch, signin, home, games, community, market, studio, paywall, settings, chords3d, tuner, profile.
   - `scripts/render.cjs` კითხულობს მხოლოდ `source/copy.json`-ს და `raw-screenshots/<device>-<lang>/`-ს. ამიტომ:
     1. სრული ვერსიისთვის `copy.json`-ში ახალი slide-ები დაწერე: Community, თამაშები, Marketplace, AI სტუდია, სწავლება, tuner;
     2. raw კადრები სათანადო საქაღალდეში დააკოპირე;
     3. გაუშვი `render.cjs` → `validate.py` → `contact_sheet.py`.
   - **წარწერები სიმართლე უნდა იყოს** და ტექნიკას არ უნდა იგონებდეს (`CLAUDE.md`).
   - Contact sheet აჩვენე მფლობელს. ატვირთავ **მხოლოდ მისი „კი“-ს შემდეგ.**
10. **გაჩერდი.** მფლობელს ქართულად მიეცი სია: რა არის მზად, რა აკლია. დაელოდე სიტყვებს „გააგზავნე Review-ზე“.

---

## 7. მხოლოდ თუ ახალი build არის საჭირო (build 6)

```sh
cd /Users/yanx/Desktop/Projects/panduri
git checkout main && git pull --ff-only
cd panduri/source && python3 build.py        # ლოგოს შემოწმება პირველი ეშვება; შეცდომის გარეშე უნდა დასრულდეს
ls -l dist/artifact.html                     # < 16 MiB (16777216 B)
cp -R dist/app/. ../app/                     # CLAUDE.md-ის deploy ნაბიჯი
cd .. && BUILD_NUMBER=6 bash scripts/native-setup.sh ios
xcodebuild -project ios/App/App.xcodeproj -scheme App -configuration Release \
  -destination 'generic/platform=iOS' \
  -archivePath "$HOME/Library/Application Support/panduri-release/build-6/PANDURI-1.1.1-6.xcarchive" \
  archive -allowProvisioningUpdates
```

- შეამოწმე: `CFBundleVersion` = 6; archive-ში `app.css` hash = `panduri/app/index.html`-ის hash; `node --test source/qa/logo-lock.cjs` → 4/4.
- თუ Swift Package Manager XCFramework-ის path-ზე ჩივის: წაშალე `panduri/ios/SourcePackages` და DerivedData, მერე თავიდან.
- `panduri/app/`-ის ცვლილება commit-ე `main`-ზე (`CLAUDE.md`-ის commit-ის წესით), push fast-forward. ატვირთე მე-2 ნაწილის მიხედვით.

---

## 8. საბოლოო ანგარიში მფლობელს (ქართულად)

| ნაწილი | სტატუსი | მტკიცებულება |
|---|---|---|
| ატვირთვა | ✅/❌ | build-ის სტატუსი App Store Connect-ში |
| TestFlight | | რომელი build-ები გაუქმდა |
| iPhone-ის ტესტი | | მე-4 ნაწილის ცხრილი |
| შესყიდვები | | პროდუქტები, RevenueCat, secret-ების სახელები (მნიშვნელობები არა!) |
| App Store-ის გვერდი | | რა შეივსო, რა აკლია |
| რა სჭირდება მფლობელს | | კონკრეტული სია |

**Google Play ამ დავალებაში არ შედის.**
