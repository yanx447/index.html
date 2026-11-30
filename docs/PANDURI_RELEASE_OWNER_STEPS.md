# PANDURI 1.1.1 (3) — რა დარჩა მფლობელისთვის

> **30.11.2026: ეს ფაილი ნაწილობრივ მოძველებულია** (worktree `panduri-full-ios` და build 3 აღარ არსებობს; Apple provider, APNs, push და migration უკვე გაკეთებულია). მიმდინარე სია: [`CODEX_TASK_BUILD5.md`](CODEX_TASK_BUILD5.md).

**29 ნოემბერი, 2026.** Branch: `claude/full-ios-release`. ქვემოთ ჩამოთვლილია მხოლოდ ის მოქმედებები, რომლებსაც შენი ანგარიში, გასაღები ან გადაწყვეტილება სჭირდება. საიდუმლო გასაღებები (`.p8`, RevenueCat secret) **ჩატში არ ჩასვა**. პირდაპირ იმ საიტზე ჩაწერე, რომელიც ქვემოთ წერია.

## 30 ნოემბერი — სრული ვერსია, build 5

- **რატომ ჩანდა TestFlight-ში ძველი ვერსია.** 29.11-ის 21:28-ზე სხვა სესიამ App Store Connect-ზე ატვირთა **build 4 — Learning** (მხოლოდ სასწავლო ვერსია). TestFlight-მა ის დააყენა. build 3 (სრული) არასოდეს ატვირთულა. ამიტომ სრული ვერსია ახლა **build 5**-ია.
- **iPhone 14 Pro-ზე ახლა სრული ვერსიაა** (Debug, build 5): Community, AI სტუდია, თამაშები, Marketplace, შესვლა Apple/Google/Facebook/ელფოსტით.
  ⚠️ TestFlight-ში ჩართული ავტომატური განახლება ტელეფონზე build 4-ს ისევ დააყენებს. TestFlight → PANDURI → **Automatic Updates: Off**. App Store Connect-ში build 4 გააუქმე: TestFlight → build 4 → **Expire Build**.
- **Creator Pro V3 (DAW)** შეერთდა სრულ ვერსიას შენი თხოვნით. იხსნება მხოლოდ მფლობელის ანგარიშით, კომპიუტერის აპში. ტესტები: 55/55, 40/40, e2e 57/57.
- **ვები განახლდა** (`main` `4556b5f`): https://yanx447.github.io/index.html/panduri/app/
- **Terms დამტკიცებულია.** „პროექტის“ ნიშნები მოხსნილია.
- **Build 5-ის ატვირთვა.** Xcode → Window → Organizer → **„PANDURI 1.1.1 (5) Full“** → Distribute App → App Store Connect → Upload. ⚠️ „(4) Learning“ **არ** აირჩიო.

## 30 ნოემბერი, საღამო

- **Sign in with Apple** ჩართულია Supabase-ში. შემოწმდა `/auth/v1/settings`-ით: `apple: true`.
- **საჯარო გვერდები გამოქვეყნდა** (`main` `8670dc9`, GitHub Pages, ხუთივე HTTP 200):
  - Privacy: https://yanx447.github.io/index.html/panduri/app/privacy.html
  - Terms: https://yanx447.github.io/index.html/panduri/app/terms.html
  - Support: https://yanx447.github.io/index.html/panduri/app/support.html
  - Account Deletion: https://yanx447.github.io/index.html/panduri/app/delete-account.html
  - Community Guidelines: https://yanx447.github.io/index.html/panduri/app/community-guidelines.html
- Terms-ში მიმწოდებელია ნუკრი ბერიძე (ფიზიკური პირი), ბონის კულტურის სახლი, ბათუმი, +995 514 12 81 81, nukri514.2002@gmail.com. შენს თანხმობას ჯერ კიდევ ელის დაბრუნების წესი და წაშლის 30-დღიანი ვადა.
- build 2-ის გვერდები (`support/panduri-ios/`, `cc66f71`) უცვლელია.

## 30 ნოემბერი — შესრულდა შენი ნებართვით

| რა | შედეგი (შემოწმდა) |
|---|---|
| APNs გასაღები `UQ6Y57LHZU` | Supabase-ის secret `APNS_CONFIG` დაყენებულია. მნიშვნელობა არსად დაბეჭდილა. ფაილის ასლი: `~/Library/Application Support/panduri-release/keys/` (600). `~/Downloads`-იდან შეგიძლია წაშალო. |
| `push` ფუნქცია | გაშვებულია, `?vapid=1` → `apns: true`. ძველი v8-ის ასლი შენახულია. |
| უსაფრთხოების migration | გაშვებულია. Trigger ფუნქციები, რომელთა გამოძახება შესვლის გარეშე შეიძლებოდა, 14-დან 0-მდე შემცირდა. `search_path` გაფრთხილებები 4-დან 0-მდე, advisor-ის „anon SECURITY DEFINER“ 27-დან 13-მდე (დარჩენილი 13 შეგნებულად ღიაა: Marketplace-ის ძებნა და RLS-ის დამხმარე ფუნქციები). Trigger-ები ადგილზეა, RLS მუშაობს. |
| **ვერ შესრულდა** | Apple provider-ის ჩართვა Supabase-ში (Management API-ისთვის keychain-იდან token-ის აღებას უსაფრთხოების ფილტრი ბლოკავს) და build-ის ატვირთვა App Store Connect-ზე (იგივე ფილტრი). ორივე შენ გააკეთე: ნაბიჯები 1 და 5.1. |

⚠️ iPhone-ზე ახლა Debug build-ია (APNs **sandbox**), სერვერი კი **production** APNs-ს იყენებს. ამიტომ push ამ build-ზე არ მოვა. Push შეამოწმე TestFlight-იდან დაყენებულ build-ზე (ნაბიჯი 5.1).

## უკვე გაკეთებულია

| რა | შედეგი |
|---|---|
| Signing & Capabilities | Team `63LGA5CZBM`, automatic signing. Xcode-მა შენი ანგარიშით App ID `com.yanx.panduri`-ს ჩაურთო Push Notifications, Sign in with Apple და Communication Notifications. შექმნა App ID `com.yanx.panduri.notifications` და development/App Store profile-ები (ვადა 29.11.2027). |
| ხელმოწერილი build | `~/Library/Application Support/panduri-release/build-3/export/App.ipa` (1.1.1 (3), App Store profile, `aps-environment = production`). Archive იმავე საქაღალდეშია. **არ ატვირთულა.** |
| ნამდვილი iPhone | iPhone 14 Pro-ზე დაყენებულია Debug ვერსია. დადასტურდა: აპი იტვირთება, Push/RevenueCat/Apple Sign In plugin-ები მუშაობს, ქსელი 200, WebCrypto ხელმისაწვდომია, `window.Notification` = undefined (ეს ადასტურებს, რომ შეტყობინებების ძველი ხარვეზი ნამდვილი იყო). |
| Sign in with Apple | ნატიური ფანჯარა (Swift plugin) და Supabase-ის `id_token` grant nonce-ით. Secret key **არ სჭირდება**. |
| Supabase | Production ბაზა წავიკითხე მხოლოდ read-only რეჟიმში: 4 მომხმარებელი, RLS ჩართულია 53/53 ცხრილზე. მომზადებულია `202611290001_security_hardening.sql` (ტესტით) და rollback. ახალი `push` ფუნქცია მზადაა, ძველის ასლით. ორივე production ცვლილება **შენ გაუშვი** (ქვემოთ, ნაბიჯი 4). უსაფრთხოების ფილტრმა ჩემს მიერ გაშვება დაბლოკა. |
| საჯარო გვერდები | `privacy.html`, `terms.html`, `support.html`, `delete-account.html`, `community-guidelines.html` (`panduri/app/`). |
| სახელი | ქართულად „ფანდური“, ინგლისურად „PANDURI“: მთავარ ეკრანზე, აპში, ფანჯრის სათაურში და manifest-ში. |

## ის 10 მონაცემი, რომელიც მხოლოდ შენ შეგიძლია მომაწოდო

Terms-ში 10 ცარიელი ადგილია: 5 მონაცემი, თითო ორ ენაზე. გამოგონილი არცერთი არ არის.

1–2. რეგისტრირებული სახელი და სამართლებრივი ფორმა (მაგ. ი/მ, შპს) — KA და EN.
3–4. საიდენტიფიკაციო ან საგადასახადო ნომერი — KA და EN.
5–6. იურიდიული ან ფიზიკური მისამართი — KA და EN.
7–8. საჯარო ბიზნეს ტელეფონი — KA და EN.
9–10. საჯარო მხარდაჭერის ელფოსტა — KA და EN. ახლა ყველა გვერდზე `privacy.html`-ის მისამართია. თუ სხვა გინდა, მითხარი.

ამის გარდა მჭირდება შენი **გადაწყვეტილება**:
- დაბრუნების პოლიტიკა: Terms-ში მონიშნულია, როგორც მონახაზი;
- „30 დღე“ წაშლის მოთხოვნაზე `delete-account.html`-ში;
- Marketplace-ის ფასები USD-ში (ნაბიჯი 2.4).

## ნაბიჯ-ნაბიჯ

### 1. Supabase — Sign in with Apple (2 წუთი)

1. https://supabase.com/dashboard/project/tecynfffgjgrcafmfqty/auth/providers
2. **Apple** → ჩართე **Enable Sign in with Apple**.
3. **Client IDs** ველში ჩაწერე: `com.yanx.panduri`
4. Secret Key დატოვე ცარიელი. ის მხოლოდ ვებ OAuth-ს სჭირდება, აპი კი ნატიურ გზას იყენებს.
5. **Save**.

ამის შემდეგ iOS-ზე Apple-ით შესვლა გამოჩნდება. 4.8-ის წესის შესაბამისად, Google და Facebook მხოლოდ მის გვერდით ჩნდება.

### 2. App Store Connect — შესყიდვები

1. https://appstoreconnect.apple.com → **Business** (ან Agreements, Tax, and Banking) → **Paid Apps** → Request / Review. შეავსე საბანკო ანგარიში და საგადასახადო ფორმები. ამის გარეშე შესყიდვა არ იმუშავებს.
2. **Apps → PANDURI → Monetization → Subscriptions** → **Create** subscription group `Premium`:
   - Product ID `premium_monthly`, Duration 1 Month, Price **$14.99**;
   - Product ID `premium_yearly`, Duration 1 Year, Price **$119.99**;
   - თითოეულს დაამატე Display Name, Description (EN) და Review Screenshot. ეს შეიძლება იყოს paywall-ის სქრინშოტი.
3. **Monetization → In-App Purchases** → **Create**, ტიპი **Consumable**, ოთხი პროდუქტი:
   - `market_ad24` — 24 საათი;
   - `market_ad72` — 3 დღე;
   - `market_ad168` — 7 დღე;
   - `market_ad720` — 30 დღე.
4. **ფასები.** საქართველოს App Store USD-ში იხდის და დღგ-ს ფასში ითვლის, ამიტომ ლარის ფასის პირდაპირ დაყენება შეუძლებელია. Production-ში Marketplace-ის ვებ-ფასებია ₾2.99, ₾6.99, ₾14.99 და ₾29.99 (`market_packages`). ეს დამრგვალებით შენ მიერ ნახსენები 3/7/15/30-ია. აირჩიე Apple-ის USD ფასი, რომელიც ლარის ფასს ყველაზე ახლოსაა იმ დღის კურსით. App Store Connect ფასის არჩევისას სიაში თითო ქვეყნის ფასსაც გაჩვენებს. ასევე გადაწყვიტე, რომელი იყოს **ძირითადი ქვეყანა** (Base Country):
   - **აშშ:** $14.99 აშშ-ში იქნება $14.99, საქართველოში კი Apple თავად დაითვლის, დღგ-ის ჩათვლით.
   - **საქართველო:** ქართველი მყიდველი ზუსტად შენ მიერ არჩეულ ფასს დაინახავს.

   ⚠️ ვებზე Premium-ის ფასი ₾14.99 / ₾119.99-ია, App Store-ში კი $14.99 / $119.99, ანუ დაახლოებით 2.7-ჯერ მეტი. ფასი არ შემიცვლია, უბრალოდ გაგაფრთხილებ.

### 3. RevenueCat (10 წუთი)

1. https://app.revenuecat.com → შექმენი პროექტი → **Apps** → **+ App Store app**:
   - Bundle ID `com.yanx.panduri`;
   - In-App Purchase Key (.p8): App Store Connect → Users and Access → Integrations → **In-App Purchase** → Generate. ატვირთე პირდაპირ RevenueCat-ში.
2. **Products**: შემოიტანე ექვსივე პროდუქტი. **Entitlements**: შექმენი `premium` და მიაბი `premium_monthly` და `premium_yearly`. **Offerings**: `default` (current), სადაც MONTHLY პაკეტი მიაბი `premium_monthly`-ს, ANNUAL კი `premium_yearly`-ს.
3. **API keys**: დააკოპირე **iOS public SDK key** და შექმენი **Secret API key**.
4. **Integrations → Webhooks**:
   - URL: `https://tecynfffgjgrcafmfqty.supabase.co/functions/v1/store-webhook`;
   - Authorization header value: `Bearer ` და შემდეგ გრძელი შემთხვევითი სტრიქონი. სტრიქონი თავისთავად, `Bearer`-ის გარეშე, არის `REVENUECAT_WEBHOOK_TOKEN`. სერვერი ზუსტად `Authorization: Bearer <token>`-ს ამოწმებს (`_shared/callbacks.js`).
5. Supabase → https://supabase.com/dashboard/project/tecynfffgjgrcafmfqty/settings/functions → **Edge Function Secrets** → Add:
   - `REVENUECAT_IOS_KEY` = iOS public SDK key. სერვერი მას აპს მხოლოდ მაშინ აძლევს, როცა `REVENUECAT_SECRET_KEY`, `TERMS_URL` და `PRIVACY_URL` სამივე დაყენებულია;
   - `REVENUECAT_SECRET_KEY` = Secret API key;
   - `REVENUECAT_WEBHOOK_TOKEN` = იგივე სტრიქონი;
   - `TERMS_URL` = https://yanx447.github.io/index.html/panduri/app/terms.html;
   - `PRIVACY_URL` = https://yanx447.github.io/index.html/panduri/app/privacy.html.

### 4. Push და მონაცემთა ბაზა

1. https://developer.apple.com/account/resources/authkeys/list → **+** → სახელი „PANDURI APNs“ → მონიშნე **Apple Push Notifications service (APNs)** → Environment **Sandbox & Production** → Continue → Register → **Download** (.p8, მხოლოდ ერთხელ იტვირთება). ჩაინიშნე **Key ID**.
2. Supabase Edge Function Secrets → `APNS_CONFIG`. მნიშვნელობა ერთ ხაზზე:
   `{"key_id":"<Key ID>","team_id":"63LGA5CZBM","private_key":"<.p8 ფაილის მთელი შიგთავსი, ხაზები \n-ით>","sandbox":false}`
3. ახალი `push` ფუნქციის გაშვება:
   ```sh
   cd /Users/yanx/Desktop/Projects/panduri-full-ios/panduri/backend
   npx supabase functions deploy push --project-ref tecynfffgjgrcafmfqty --no-verify-jwt
   ```
   ან ერთი ხაზი Claude Code-ის პარამეტრებში, რომ მე გავუშვა: `mcp__claude_ai_Supabase__deploy_edge_function` allow rule. ძველი v8-ის ასლი აქაა: `~/Library/Application Support/panduri-release/backups/2026-11-29/edge-functions/push-v8/`.
4. უსაფრთხოების migration:
   - SQL Editor → https://supabase.com/dashboard/project/tecynfffgjgrcafmfqty/sql/new;
   - ჩასვი `panduri/backend/supabase/migrations/202611290001_security_hardening.sql` → **Run**;
   - rollback: `~/Library/Application Support/panduri-release/backups/2026-11-29/database/202611290001_security_hardening.rollback.sql`.
5. Authentication → **Policies / Passwords** → ჩართე **Leaked password protection** (advisor-ის გაფრთხილება).

### 5. App Store Connect — ვერსია 1.1.1

1. Build-ის ატვირთვა: Xcode → **Window → Organizer** → `PANDURI-1.1.1-3` → **Distribute App** → App Store Connect → Upload. ან **Transporter** აპით `App.ipa`.
2. **App Privacy** → Data Types (ყველა: Linked to user, No tracking, App Functionality):
   - Contact Info: Name, Email, Phone;
   - User Content: Photos or Videos, Audio, Emails or Text Messages, Other User Content;
   - Identifiers: User ID, Device ID;
   - Purchases: Purchase History.
3. **Age Rating**: User-Generated Content = Yes, Messaging = Yes.
4. **URLs**:
   - Support → `…/panduri/app/support.html`;
   - Privacy Policy → `…/privacy.html`.
   გვერდები ჯერ საჯაროდ უნდა გამოქვეყნდეს (ნაბიჯი 6).
5. **App Review Information** → შექმენი სატესტო ანგარიში (ელფოსტა და პაროლი) და ჩაწერე. ტექსტები: `docs/PANDURI_STORE_LISTINGS_FULL.md`.
6. **Submit for Review მხოლოდ შენ.**

### 6. გვერდების გამოქვეყნება

გვერდები ჯერ მხოლოდ `claude/full-ios-release`-შია. GitHub Pages `main`-იდან ქვეყნდება. ჯერ შეავსე Terms-ის 10 ადგილი, მერე მითხარი და `main`-ზე push-ს გავაკეთებ: fast-forward, გვერდები და build.

### 7. ნამდვილ iPhone-ზე შენ შეამოწმე (ორი თითის მოძრაობა)

აპი უკვე დაყენებულია iPhone 14 Pro-ზე. Push token-ი ჩემმა ტესტმა 150 წამში ვერ მიიღო. ქსელი მუშაობს, entitlement-ები სწორია, მიზეზის სანახავად კი root წვდომაა საჭირო. შეამოწმე ასე:
1. შედი ანგარიშით, ან Apple-ით ნაბიჯი 1-ის შემდეგ.
2. პარამეტრები → შეტყობინებები → ჩართე → **Allow**.
3. სხვა ანგარიშიდან მიწერე ან გამოიწერე. შეტყობინება ჩაკეტილ ეკრანზე უნდა მოვიდეს ნაბიჯი 4-ის შემდეგ.

დანარჩენი სია: `docs/PANDURI_FULL_RELEASE_AUDIT.md` → „მხოლოდ ნამდვილ iPhone-ზე შესამოწმებელი“.
