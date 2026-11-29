# PANDURI — სრული iOS ვერსიის ტექნიკური აუდიტი

**29 ნოემბერი, 2026.** სამუშაო ხე: `/Users/yanx/Desktop/Projects/panduri-full-ios`, branch `claude/full-ios-release`.

| | |
|---|---|
| ბაზა | `origin/main` @ `c0d5066` |
| Commit-ები | `94931ab`, `b23f2b6` |
| Bundle ID | `com.yanx.panduri` |
| Apple ID | 6840455580 |
| ვერსია | **1.1.1, build 3** |

Push არ გაკეთებულა. App Store Connect-ზე არაფერი გაგზავნილა.


> **განახლება, 29.11 საღამო.** Signing, Sign in with Apple (ნატიური), ხელმოწერილი `.ipa`, ნამდვილ iPhone-ზე დაყენება, Supabase-ის უსაფრთხოების migration და საჯარო გვერდები უკვე გაკეთებულია. დარჩენილი ნაბიჯები: [PANDURI_RELEASE_OWNER_STEPS.md](PANDURI_RELEASE_OWNER_STEPS.md).

## მოკლედ

- **რატომ შეიქმნა სასწავლო ვერსია.** Build 2 სასწავლო ვერსიად შეიქმნა ორი მიზეზით:
  - ის აწყობილია ძველი ბაზიდან (`codex/panduri-v2-foundation`), რომელიც `main`-ს 51 commit-ით ჩამორჩება;
  - სრული ვერსიისთვის საჭირო სერვერის კონფიგურაცია და Apple-ის მოთხოვნები დაუსრულებელი იყო.
  ფუნქციები ამ ვერსიაში დამალულია, არ წაშლილა.
- **Build 3 აწყობილია `main`-ზე.** მასში ყველა ფუნქციაა: თამაშები, Creator, მუსიკის გაკვეთილები, AI სტუდია, საზოგადოება, ჩათი, ზარები, Marketplace, Premium და push. გამოსწორდა რვა საკითხი, რომლებზეც Apple აპს უარს ეტყოდა. ორი მათგანი აპის ხარვეზი იყო: iOS-ზე შეტყობინებების ჩართვა საერთოდ შეუძლებელი იყო, ანგარიშის წაშლისას კი ფაილები რჩებოდა.
- **დარჩენილი ხელის შემშლელი არცერთი კოდში აღარ არის.** ყველა მფლობელის ანგარიშებშია: Apple Developer, App Store Connect, RevenueCat, Supabase. ზუსტი სია ქვემოთაა.
- **სქრინშოტები განახლებული არ არის.** პირობა იყო, რომ ჯერ რეალური ფუნქციები დადასტურდეს. ეს მოითხოვს ზემოთ ჩამოთვლილ კონფიგურაციას და ნამდვილ iPhone-ს. განახლების ინსტრუმენტი მზადაა: `marketing/app-store/source/scenes-full.json`.

## 1–5. რატომ განსხვავდება build 2 სრული აპისგან

| კითხვა | პასუხი (შემოწმებული) |
|---|---|
| რატომ შეიქმნა Learning-only build | `python3 build.py --store` (`build.py`) store build-იდან ამოიღებს მოდულებს `auth`, `billing`, `checkout`, `market`, `studio`, `authortools`, `workshop*`. `PD.storeLearning` კი `app.js`-ში ბლოკავს მარშრუტებს `community`, `chats`, `inbox`, `ai`, `studio3`, `market` და `checkout`. წინა სესიის ჩანაწერის (`docs/PANDURI_STORE_RELEASE.md`) მიხედვით მიზანი იყო, Apple-ზე სწრაფად გასულიყო ის ნაწილი, რომელიც სერვერს და ანგარიშს არ საჭიროებს. |
| რატომ არის რეგისტრაცია გამორთული | ორი მიზეზის გამო. (ა) `main`-ში შესვლა **სავალდებულოა**: `boot.js`-ში წერია „the old 'continue without an account' choice no longer exists“. Apple 5.1.1(v)-ით ეს უარის საფუძველია, რადგან გაკვეთილები ანგარიშზე არ არის დამოკიდებული. (ბ) Sign in with Apple სერვერზე გამორთულია, Google და Facebook კი ჩართულია. 4.8-ით ეს უარის საფუძველია. |
| რატომ არ არის Community, Chat, Marketplace, AI Studio, Games, Premium, Push | **Games** build 2-ის ბაზაში საერთოდ არ არის: `games.js` პირველად `c8d6ae6`-ში (23.11) გაჩნდა `main`-ზე. დანარჩენი ფუნქციები ბაზაშია, მაგრამ store build-მა ისინი გამორთო. Premium-ს სჭირდება RevenueCat-ის პროდუქტები, Push-ს APNs გასაღები, Community-ს მოდერაციის დოკუმენტაცია და შესვლა. |
| სად არის თითოეულის უახლესი ვერსია | ცხრილი ქვემოთ |
| რატომ განსხვავდება store build `main`-ისგან | `codex/panduri-v2-foundation` `main`-ს `5e73a7a`-ზე გამოეყო. ამის შემდეგ მას დაემატა ერთი დიდი commit (`5bec30c`, 579 ფაილი, MUSIC მედიითურთ) და 51 დაუკომიტებელი ცვლილება. `main`-ზე იმავე დროს 51 commit დაემატა. |

### ფუნქციის უახლესი ვერსია

| ფუნქცია | სად | Commit |
|---|---|---|
| თამაშები (Rhythm Battle, Song Quest, Band Jam…) | `origin/main` | `c8d6ae6` → `19a45c5` |
| PANDURI Creator (მფლობელის) | `origin/main` | `d92af24` |
| მუსიკის გაკვეთილები | `origin/main` | `379eaea` → `e1f64a7` |
| AI სტუდია (Studio 3) | `origin/main` | `2c3cb4e` → `c0d5066` |
| საზოგადოება, ჩათი, ზარები | `origin/main` | `community.js` `6e92c23`, `messenger.js` `ce6eb39` |
| Marketplace | `origin/main` | `88891f9` → `d901e65` |
| Premium / billing | `origin/main` | `43a8b96` |
| Apple Pay / Google Pay ვებ checkout | `origin/main` | `00fa15b` (სერვერზე პროცესორი ჯერ არ არის) |
| **APNs push, iOS Notification Service** | იყო მხოლოდ მთავარი ხის დაუკომიტებელ ცვლილებებში | ახლა `claude/full-ios-release` `94931ab` |
| TBC-ის პოლიტიკის გვერდები | `origin/codex/tbc-onboarding` | `1d0a543` (Terms შერწყმულია `b23f2b6`-ში) |
| Class & ensemble (`workshop`) | ლოკალური `backup/main-tree-2026-11-28` | `34f2ac4`, **მფლობელის გადაწყვეტილებას ელოდება** |
| Apple Pay TBC-ის გვერდით | ლოკალური `backup/main-tree-2026-11-28` | `34f2ac4`, **გადაწყვეტილებას ელოდება** |
| Creator Pro V3 (desktop DAW) | ლოკალური `claude/creator-pro-v3` | `88da002`, მფლობელის თქმით merge მისი თანხმობის გარეშე არ ხდება |

## 6–8. მიმართულებების აუდიტი

ნიშნები:
- ✅ კოდი მზადაა;
- 🔧 გამოსწორდა ამ ეტაპზე;
- ⚠️ საჭიროა მფლობელის მოქმედება;
- 📱 საჭიროა ნამდვილ მოწყობილობაზე შემოწმება.

| მიმართულება | სტატუსი | რა მოიძებნა და რა გაკეთდა |
|---|---|---|
| **ანგარიშის გარეშე სწავლა** (5.1.1(v)) | 🔧 | iOS-ის მისასალმებელ ეკრანს დაემატა „Continue without an account“ (`auth.js`, `boot.js`, `app.js`). ამ შემთხვევაში `signInAgain()` შესვლას ძალით აღარ ითხოვს. საზოგადოება, Marketplace და Premium შესვლას მაშინ ითხოვს, როცა მომხმარებელი მათ გახსნის. ეს Simulator-ში შემოწმდა. Web-სა და Android-ზე მფლობელის გადაწყვეტილება (ჯერ შესვლა) უცვლელია. |
| **Apple Sign In და რეგისტრაცია** (4.8) | 🔧 ⚠️ | ღილაკი კოდშია და Apple-ს პირველი ადგილი აქვს. ცოცხალ სერვერზე (`/auth/v1/settings`, 29.11) ჩართულია მხოლოდ `google`, `facebook` და `email`. 🔧 iOS-ზე Google/Facebook მხოლოდ Apple-თან ერთად გამოჩნდება, მანამდე email. ⚠️ Supabase-ში Apple-ის ჩართვა. 📱 Redirect `com.yanx.panduri://auth` cold launch-ის დროსაც. |
| **ანგარიშის წაშლა** (5.1.1(v)) | 🔧 ⚠️ | გზაა Settings → Your data → Delete account. 🔧 მანამდე იშლებოდა მხოლოდ `social/` p/c/h, შეცდომები იმალებოდა, `avatars/` და `market/` კი რჩებოდა. ახლა ფაილები სამივე bucket-იდან იშლება, ჩადგმული საქაღალდეების ჩათვლით. შეცდომა წაშლას აჩერებს (`qa/account-delete.cjs`, PASS). ⚠️ Sign in with Apple-ის ჩართვისას Apple-ის token-ის გაუქმება (`appleid.apple.com/auth/revoke`) სერვერის ფუნქციით. ეს Apple-ის key-ით უნდა დაიწეროს. |
| **Supabase და მონაცემთა უსაფრთხოება** | ✅ ⚠️ | კლიენტში მხოლოდ publishable key-ა. Moderation, ბანი და ბლოკი RLS-ით მოწმდება (`202611080003_moderation.sql`, restrictive policies). Backend ტესტები 80/80 (pglite). ⚠️ `202611260001_profile_banner.sql` ცოცხალ ბაზაზე არ არის გაშვებული (memory 26.11). ⚠️ დაუკომიტებელ `202611280001_profile_notifications.sql`-ს და Creator Pro-ს `202611280001_creator_pro.sql`-ს ერთი ნომერი აქვთ. |
| **Community და მოდერაცია** (1.2) | ✅ 🔧 | წესებზე თანხმობა პირველ პოსტამდე, report (პოსტი, კომენტარი, შეტყობინება, მომხმარებელი), block, ადმინის რიგი, სიტყვების ფილტრი. 🔧 წესებსა და „შეზღუდულია“ შეტყობინებაში დაემატა, სად და როგორ გაასაჩივრო. ⚠️ წესებზე თანხმობა ინახება მხოლოდ ადგილობრივად (`md.rules.<uid>`). სერვერზე მისი შენახვა უმჯობესია. ⚠️ მოდერატორმა საჩივრებს დროულად უნდა უპასუხოს. Apple ამას მოითხოვს. |
| **დაბლოკვა და გასაჩივრება** | ✅ 🔧 | ბლოკი ეხება შეტყობინებებს, ზარებს და ხილვადობას (RLS). 🔧 გასაჩივრების გზაა Settings › Terms of Service › Appeals and contact. ⚠️ ჯგუფურ ჩატში ცალკე წევრის დაბლოკვა მხოლოდ მისი პროფილიდან შეიძლება. |
| **პირადი და ჯგუფური მიმოწერა** | ✅ 📱 | Report და block ხელმისაწვდომია. 📱 Push ჩაკეტილ ეკრანზე და ზარები მობილურ ქსელში (TURN, `call-ice`). |
| **ვიდეო და აუდიო** | ✅ 📱 | ფაილი იტვირთება მხოლოდ გაგზავნისას. სერვერი ამოწმებს ფორმატს, ხანგრძლივობას და გარჩევადობას. 🔧 კამერის race fix: ორი მოთხოვნისას პირველი ნაკადი აღარ რჩება ჩართული. 📱 ვიდეოს ჩაწერა, რედაქტირება და ექსპორტი ნამდვილ კამერაზე. |
| **Push / APNs** | 🔧 ⚠️ | 🔧 iOS-ზე **შეტყობინებები არასოდეს ჩაირთვებოდა**. `ask()` `window.Notification`-ს ეყრდნობოდა, WKWebView-ში კი ის არ არსებობს. Token `'fcm'`-ად რეგისტრირდებოდა, ყოველ გამოძახებაზე კი ახალი listener ემატებოდა. ახლა iOS-ის სისტემური კითხვა ჩნდება (Simulator-ში დადასტურდა), token `'apns'`-ად იგზავნება. გადმოტანილია APNs sender და Notification Service extension. ახალი ტესტი ამოწმებს ES256-ს. ⚠️ APNs key, `APNS_CONFIG` და `push` ფუნქციის ხელახლა deploy. ცოცხალი ფუნქცია ჯერ ძველია და აბრუნებს `{"fcm":false}`. |
| **Mini Games** | ✅ | `main`-ზეა. პირველი გაშვებისას ჩნდება გზამკვლევი („touching the screen does not complete a note“). შეხებით ნოტი არ ითვლება (CLAUDE.md). |
| **AI Studio** | ✅ 🔧 | ანალიზი მოწყობილობაზე მიმდინარეობს (ONNX). 🔧 კონფიდენციალურობის გვერდზე შესწორდა სინქრონიზაციის აღწერა: ანგარიშით პროექტები და 50 მბ-მდე იმპორტები სინქრონიზდება. 📱 მეხსიერება და სიჩქარე ძველ iPhone-ზე (მინიმუმი iOS 15). |
| **სიმა (AI ჩატი)** (5.1.2(i)) | 🔧 | პირველ კითხვამდე ჩნდება **აშკარა თანხმობა**, ზუსტი ჩამონათვალით, რა იგზავნება OpenRouter-ში (Gemini). სახელი, ელფოსტა და ID არ იგზავნება, `store:false`. „არა“-ს შემთხვევაში პასუხი აპის მასალით მოდის. გადამოწმდა `qa/full-release.cjs`-ით: „დიახ“-მდე 0 მოთხოვნა, „დიახ“-ის შემდეგ 1. |
| **Marketplace** | ✅ ⚠️ | ფიზიკური ნივთის გაყიდვა წევრებს შორის ხდება, აპი ამაში გადახდას არ იღებს. ფასიანი ვადა native-ზე მხოლოდ IAP-ით შეიძლება (`market.js`). ⚠️ App Store Connect-ში consumable პროდუქტები. |
| **StoreKit 2 / RevenueCat** | ✅ ⚠️ | `@revenuecat/purchases-capacitor` 14.1.0 → `purchases-ios` 5.99.0, რომელშიც `StoreKitVersion.default = .storeKit2` (წყაროში შემოწმდა). Native-ზე TBC/PayPal დაბლოკილია (`billing.js`, `checkout.js`). |
| **Premium და Restore** | ✅ 🔧 | Restore და „Manage subscription“ paywall-შია. 🔧 Terms of Use და Privacy Policy ახლა **ყოველთვის** ჩანს paywall-ზე, შესვლამდეც (3.1.2). |
| **Marketplace-ის ფასიანი განცხადებები** | ✅ ⚠️ | `market_ad24/72/168/720` consumables, store-ის ფასებით. |
| **TBC და Apple Pay** | ℹ️ | iOS-ზე ციფრულ შესყიდვას (Premium, ვადა) მხოლოდ IAP ფარავს (3.1.1). აპი ფიზიკურ პროდუქტს თავად არ ყიდის, ამიტომ TBC/Apple Pay რჩება ვებისთვის. თუ მომავალში აპი ფიზიკურ ნივთს თავად გაყიდის, Apple Pay ნებადართულია (3.1.3(e)). |
| **Privacy Policy, Terms** | 🔧 ⚠️ | 🔧 Settings-ში ორივე იხსნება აპის შიგნით (5.1.1(i)). Privacy-ს დაემატა OpenRouter, RevenueCat/App Store, PayPal/TBC, Apple-ით შესვლა, Marketplace და AI სტუდია. შესწორდა push-ის აღწერა. 🔧 `terms.html` არის **მონახაზი**, შერწყმული `codex/tbc-onboarding`-ის ვერსიასთან. ⚠️ 10 ადგილი „[to be completed]“ (გამყიდველის რეკვიზიტები) და იურიდიული შემოწმება. |
| **App Privacy** | 🔧 ⚠️ | 🔧 `PrivacyInfo.xcprivacy` (`scripts/ios-localize.cjs`) აცხადებს: tracking არა, 10 ტიპი, ყველა App Functionality. ⚠️ App Store Connect-ის პასუხები ქვემოთაა. |
| **კამერა და მიკროფონი** | 🔧 📱 | 🔧 ტექსტები ცალკეა EN/KA-ზე და სრულ ფუნქციონალს აღწერს (ტიუნერი, ხმოვანი შეტყობინება, ზარი, ვიდეო). 📱 Simulator მიკროფონის კითხვას არ აჩვენებს (Mac-ის ნებართვას იყენებს), ტიუნერი კი მუშაობს. |
| **iPhone და iPad** | ✅ | `TARGETED_DEVICE_FAMILY = 1,2`. iPad Pro 13″-ზე შემოწმდა მისასალმებელი ეკრანი, Home (გვერდითი ნავიგაციით), თამაშები, 3D ხელი და Settings. |
| **თარგმანები** | ⚠️ | 14 ენა (ar, de, es, fr, hi, it, ja, ko, pl, pt, ru, tr, uk, zh): 4008–4009 / 4759 (~84 %). დანარჩენი ინგლისურად ჩანს, ახალი სტრიქონებიც. ⚠️ `node qa/i18n-extract.cjs`-ის commit საფრთხილოა (memory: packs-ს ჩამოაგდებს). |
| **UI/UX და Safe Area** | 🔧 ⚠️ | 🔧 `.ce-fav` ★ ეკრანის კიდეს გარეთ იყო: `.btn{position:relative}` `right:52px`-ს მარცხნივ წანაცვლებად აქცევდა (`design.css`). 🔧 native-ში დაიმალა „Add to Home Screen“. ⚠️ სიმას „tip of the day“ ღილაკი დღეში ერთხელ ჩანს და ქვედა კონტენტს რამდენიმე წამით ფარავს. ⚠️ აპის შიგნით ბრენდია „FANDURI“, App Store-ში კი „PANDURI“. მთავარ ეკრანზე უკვე „PANDURI“ წერია (KA: „ფანდური“). |
| **ზომის ლიმიტი** | ⚠️ | `dist/artifact.html` = 16,775,941 B, **1,275 B** ლიმიტამდე (16 MiB). შემდეგი ცვლილებები `APP_ONLY` მოდულებში უნდა წავიდეს. |

### App Store Connect → App Privacy

ყველა ტიპი: **Linked to the user**, **not used for tracking**, მიზანი **App Functionality**.

| ჯგუფი | ტიპები |
|---|---|
| Contact Info | Name, Email Address, Phone Number |
| User Content | Photos or Videos, Audio Data, Emails or Text Messages (ჩათი), Other User Content (პოსტები, კომენტარები, განცხადებები, სიმას კითხვები) |
| Identifiers | User ID, Device ID (push token) |
| Purchases | Purchase History |

Analytics, Diagnostics, Location და Usage Data აპი არ აგროვებს.

**ასაკობრივი რეიტინგი:** კითხვარში მონიშნეთ User-Generated Content და Messaging/Chat. მოსალოდნელია 13+.

## რა სჭირდება მფლობელს

კოდი ამის გარეშე ვერ დაასრულებს. თითო პუნქტთან წერია, სად მოიძიოთ.

1. **Apple Developer** → developer.apple.com/account → Certificates, IDs & Profiles.
   - App ID `com.yanx.panduri`: ჩართეთ **Push Notifications**, **Sign in with Apple** და **Communication Notifications**.
   - ახალი App ID `com.yanx.panduri.notifications` (Notification Service extension), Communication Notifications-ით.
   - Keys → **APNs Authentication Key (.p8)**. Supabase secret `APNS_CONFIG` = `{"key_id":"…","team_id":"…","private_key":"-----BEGIN PRIVATE KEY-----…","sandbox":false}`.
   - **Sign in with Apple**:
     - შექმენით Services ID (მაგ. `com.yanx.panduri.web`).
     - მიუთითეთ Return URL `https://tecynfffgjgrcafmfqty.supabase.co/auth/v1/callback`.
     - შექმენით Key with Sign in with Apple (.p8).
     - ჩაწერეთ ის Supabase Dashboard → Authentication → Providers → Apple-ში. Client IDs: `com.yanx.panduri`, Services ID.
2. **App Store Connect**.
   - Agreements, Tax, and Banking → **Paid Apps Agreement**, საბანკო და საგადასახადო მონაცემები.
   - In-App Purchases:
     - subscription group „Premium“: `premium_monthly`, `premium_yearly`;
     - consumables: `market_ad24`, `market_ad72`, `market_ad168`, `market_ad720`.
   - App Privacy (ცხრილი ზემოთ), Age Rating, Support URL, Privacy Policy URL.
   - შემმოწმებლის სატესტო ანგარიში.
3. **RevenueCat** → app.revenuecat.com.
   - iOS app `com.yanx.panduri`, App Store Connect API key ან In-App Purchase key.
   - entitlement `premium`, current offering `MONTHLY`/`ANNUAL`.
   - Supabase secrets: `REVENUECAT_IOS_KEY`, `REVENUECAT_SECRET_KEY`, `REVENUECAT_WEBHOOK_TOKEN`.
   - webhook → `store-webhook`.
4. **Supabase**.
   - Deploy ფუნქციების: `push`, `billing`, `store-webhook`, `sima`, `call-ice`.
   - Secrets: `TERMS_URL`, `PRIVACY_URL`, `OPENROUTER_API_KEY`.
   - გადაამოწმეთ, რომელი migration-ებია გაშვებული. ბოლოს Supabase-ის memory-ის მიხედვით: შესრულება SQL Editor-ით, მერე read-only შემოწმება.
5. **გამოქვეყნება.** `privacy.html` და `terms.html` საჯარო HTTPS მისამართზე უნდა იყოს. ამისთვის `main`-ში merge და GitHub Pages.
6. **Terms.** შეავსეთ გამყიდველის რეკვიზიტები, დაამტკიცეთ დაბრუნების პოლიტიკა და სასურველია იურიდიული შემოწმება.
7. **გადაწყვეტილებები.**
   - Class & ensemble და Apple Pay/TBC (`backup/main-tree-2026-11-28`).
   - Creator Pro V3.
   - აპში დარჩეს „FANDURI“ თუ გახდეს „PANDURI“.
   - iOS-ის guest რეჟიმი დარჩეს მხოლოდ iOS-ზე თუ Android-ზეც.
8. **Xcode.**
   - გახსენით `panduri-full-ios/panduri/ios/App/App.xcodeproj`.
   - Signing & Capabilities → Team. Automatic signing ორივე target-ს (App, NotificationService) profile-ს თავად შეუქმნის.
   - Product → Archive → Distribute → App Store Connect. Build number უკვე 3-ია.
   - ამ Mac-ზე ნაპოვნია მხოლოდ „Apple Development“ იდენტობა. Distribution-ს Xcode ატვირთვისას თავად მართავს.

## შემოწმებები

| რა | შედეგი |
|---|---|
| Backend (`cd panduri/backend && npm test`) | 79/79 + ახალი APNs ტესტი, სულ 80/80 |
| `node qa/full-release.cjs` (WebKit) | PASS. Privacy და Terms sheet-ები, სიმას თანხმობა (0 → 1 მოთხოვნა), ★ ბარათშია |
| `node qa/account-delete.cjs` (ყალბი Supabase) | PASS. 7 ფაილი 3 bucket-იდან, შემდეგ RPC. შეცდომისას RPC არ გაეშვა |
| iOS Simulator, iPhone 18 Pro Max, Release | მისასალმებელი ეკრანი + guest, Home, თამაშები, საზოგადოება (guest-ს შესვლას სთხოვს), Marketplace, სტუდია, paywall (Terms/Privacy/Restore/Manage), Settings, 3D აკორდი, ტიუნერი (KA/EN), პროფილი, შეტყობინებების სისტემური კითხვა |
| iOS Simulator, iPad Pro 13″ | მისასალმებელი ეკრანი, Home, თამაშები, 3D აკორდი, Settings, paywall |
| Device archive (unsigned) | `ios/PANDURI-1.1.1-3-unsigned.xcarchive`: 1.1.1 (3), PANDURI, NotificationService.appex |

კადრები: `marketing/app-store/raw-screenshots-full/` (მთავარ ხეში).

## მხოლოდ ნამდვილ iPhone-ზე შესამოწმებელი

1. მიკროფონისა და კამერის სისტემური კითხვა: ტექსტები EN/KA-ზე და უარის შემდეგ ქცევა.
2. ტიუნერი და ნოტების ამოცნობა ნამდვილ ფანდურზე. ეს Simulator-ში Mac-ის დინამიკით ოქტავას ცდება.
3. APNs:
   - token და მიწოდება;
   - შეხებისას სწორი ეკრანის გახსნა;
   - Notification Service-ის სურათი;
   - ჩაკეტილი ეკრანი;
   - Communication Notification (ავატარი).
4. Sign in with Apple, Google და Facebook redirect-ები: cold launch და უკვე გახსნილი აპი. ელფოსტის დადასტურება და პაროლის აღდგენა.
5. StoreKit Sandbox:
   - შეძენა, განახლება, გაუქმება, Restore, დაბრუნება;
   - სხვა ანგარიშზე Restore;
   - consumables.
6. ზარები Wi-Fi-ზე და მობილურ ქსელზე. ყურსასმენი და შემოსული სატელეფონო ზარი.
7. ანგარიშის წაშლა სატესტო ანგარიშით და Storage-ის შემოწმება Supabase-ში.
8. AI სტუდიის მოდელების ჩამოტვირთვა და stem separation ძველ iPhone-ზე (მეხსიერება).
9. ფონი/წინა პლანი, გაკვეთილის შეწყვეტა, iPad Split View და შემობრუნება.
10. VoiceOver, Dynamic Type და Reduce Motion.

## სქრინშოტები

App Store-ის არსებული ნაკრები (`marketing/app-store/exports/`) build 2-ს აღწერს და **არ შეცვლილა**. მიზეზი ორია:
- Apple მოითხოვს, რომ სურათები ატვირთულ build-ს შეესაბამებოდეს, build 3 კი ჯერ ატვირთული არ არის;
- საზოგადოების, ჩათის და Marketplace-ის ფუნქციები ჯერ დადასტურებული არ არის.

**წარმოების ბაზაში სადემონსტრაციო პოსტების ჩაწერა** კი თავიდანვე აკრძალული იყო.

დადასტურების შემდეგ ნაკრები ასე განახლდება:

```sh
cd marketing/app-store
node scripts/capture/capture.cjs --config source/scenes-full.json --device iphone --lang en
node scripts/render.cjs
```

`source/copy.json`-ში შეიცვლება `raw` და ტექსტი 06/08/09/10-ისთვის: games, studio, community, market. Community-ის კადრისთვის საჭიროა სადემონსტრაციო პოსტები ცალკე სატესტო Supabase პროექტში ან Supabase branch-ზე.

## Git

| რა | სტატუსი |
|---|---|
| მთავარი ხე (`codex/panduri-v2-foundation`) | 51 დაუკომიტებელი ცვლილება ხელუხლებელია |
| გადმოტანის საფუძველი | მისგან აიღეს push/APNs, native-ის სკრიპტები და კამერის fix |
| არ გადმოვიდა (განზრახ) | `notify.js` inbox-ის redesign და `202611280001_profile_notifications.sql`, რადგან `main`-ზე არარსებულ პარალელურ profile-media სისტემას ეყრდნობა. CSP-ის refactor-ები `detector`/`audio`-ში, რადგან მხოლოდ store build-ს სჭირდება |
| `claude/full-ios-release` | push არ გაკეთებულა. Force push ან destructive ბრძანება არ გამოყენებულა |
| ნაპოვნი ძველი ხარვეზი | `~/Library/Caches/panduri-installers/.lock` 16 ნოემბრიდანაა დარჩენილი. ამის გამო post-commit hook installer-ებს მას შემდეგ აღარ ააწყობს. Lock არ წამიშლია: შემდეგი commit installer-ებს გამოუქვეყნებელი branch-იდან ააწყობდა |
