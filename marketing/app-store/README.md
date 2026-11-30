# PANDURI — App Store screenshots და სარეკლამო მასალა

ვერსია **1.1.1 (build 2)**, `com.yanx.panduri`. ყველა ეკრანი გადაღებულია iOS Simulator-ში, იმავე store build-ით, რომელიც App Store Connect-ზე აიტვირთა. Simulator-ის `App.app/public` და ატვირთული archive-ის `public` ფაილ-ფაილ ემთხვევა, `diff -r` სხვაობას არ აჩვენებს. კადრებში დახატული ინტერფეისი არ არის.

## რა არის სად

| საქაღალდე | შიგთავსი |
|---|---|
| `exports/en-US/iphone-6.9/` | **ასატვირთი.** 10 PNG, 1320 × 2868 |
| `exports/en-US/iphone-6.5/` | 10 PNG, 1284 × 2778. Apple-ისთვის არასავალდებულოა, თუ 6.9″ ატვირთულია |
| `exports/en-US/ipad-13/` | **ასატვირთი.** 10 PNG, 2064 × 2752. აპი iPad-საც უჭერს მხარს (`TARGETED_DEVICE_FAMILY = 1,2`) |
| `exports/ka/…` | იგივე სამი ზომა ქართულად: ვებსაიტისთვის, Facebook-ისთვის და რეკლამისთვის |
| `social-media/pre-launch/` | Launch poster, Facebook cover, Instagram post და story, website hero. წარწერა: „Coming soon to the App Store“ |
| `social-media/post-launch/` | იგივე ნაკრები წარწერით „Now on the App Store“. **გამოიყენეთ მხოლოდ მას შემდეგ, რაც Apple აპს გამოაქვეყნებს** |
| `social-media/contact-sheet-*.png` | თითო ნაკრების ყველა სურათი ერთ გვერდზე |
| `raw-screenshots/` | Simulator-ის დაუმუშავებელი კადრები და `capture-log.json` (build, მოწყობილობა, დრო) |
| `design/` | `template.html`, `social.html`, საერთო `kit.js` და `kit.css`, ფონტები და ხატულა |
| `source/` | `copy.json` შეიცავს სათაურებს და ტექსტს, `social.json` სოციალური მასალის განლაგებას, `scenes.json` გადასაღებ ეკრანებს |
| `scripts/` | გადაღება, render, კონტაქტ-ფურცელი, შემოწმება |
| `preview/index.html` | ლოკალური Preview |
| `reports/` | `validation-report.md` და `.json` შემოწმების შედეგებით, `capture-notes.md` გადაღების დეტალებით |

## ათი სურათი

| ფაილი | სათაური (EN) | აპის ეკრანი |
|---|---|---|
| 01-hero | Discover the Sound of Georgia | მთავარი გვერდი |
| 02-learning | Master the Panduri | სწავლა: დონეები, სერია, XP |
| 03-chords | Master Every Chord | Bm 3D ხელით. T, 1 და 2 თითები `teacherFingers()`-იდან |
| 04-tuner | Tune with Precision | Sami Simi, A · C♯ · E |
| 05-rhythm | Feel the Georgian Rhythm | ყაზბეგური, მთიულური, ხორუმი, აჭარული (მასწავლებლის მონაცემები) |
| 06-note-trainer | Learn Through Play | „ნოტები და ლადები“ ტრენაჟორი |
| 07-music-theory | Understand the Language of Music | კვინტების წრე |
| 08-panduri-3d | Explore Every Detail | 3D ფანდური |
| 09-play-along | Play Along with the Song | ბანი-აჭარული, „მოსმენის“ რეჟიმი |
| 10-songs | Play the Songs of Georgia | სიმღერების ბიბლიოთეკა |

**შეცვლილია დავალებასთან შედარებით.** ატვირთულ 1.1.1 სასწავლო ვერსიაში ეს ფუნქციები არ არის:
- Community, Marketplace, AI Studio და Creator გამორთულია (`build.py --store`, `excludedRoutes` ფაილში `app.js`).
- მინი-თამაშები ამ branch-ზე საერთოდ არ არის.

ამიტომ ეს ადგილები რეალური ფუნქციებით ჩანაცვლდა:
- 06: ნოტების ტრენაჟორი;
- 08: 3D ფანდური;
- 09: დაკვრა ჩანაწერთან ერთად;
- 10: სიმღერები.

ფაილების სახელებიც შესაბამისად შეიცვალა.

## ტექსტის, ფერის, ზომის ან ენის შეცვლა

1. **სათაური ან ქვესათაური** იცვლება `source/copy.json`-ში. `<em>…</em>` სპილენძის გრადიენტით აჩვენებს სიტყვებს. ცვლილების სანახავად render-ი არ არის საჭირო: Preview-ში აირჩიეთ „Live template“ და სათაური პირდაპირ გვერდზე შეცვალეთ.
2. **ეკრანის ჩანაცვლებისთვის** ორი გზაა:
   - `copy.json`-ში შეცვალეთ `raw`, მაგალითად `"raw": "metronome"`. ხელმისაწვდომი სახელები `raw-screenshots/iphone-en/`-შია;
   - ან `source/scenes.json`-ში დაამატეთ ახალი სცენა და გადაიღეთ ხელახლა.
3. **ფერები**: `copy.json` → `theme`. ფონი, ცენტრის განათება და სიმების სიმაღლე თითო სლაიდისთვის ცალკე იცვლება: `glows`, `stringsY`, `seed`.
4. **მოწყობილობის ზომა ან ახალი ფორმატი**: `copy.json` → `targets`, მაგალითად `"iphone-6.3": { "W": 1206, "H": 2622, "device": "iphone", "raw": "iphone" }`.
5. **სოციალური მასალა**: `source/social.json`-ში შეგიძლიათ შეცვალოთ ზომა, ტელეფონების განლაგება, ტექსტი და მასშტაბი (`u`).

## ხელახლა გენერირება

```sh
cd marketing/app-store
node scripts/render.cjs           # App Store: en-US + ka, 6.9″ / 6.5″ / iPad 13″ (+ preview/data.js)
node scripts/social.cjs           # posters, covers, posts, stories, website hero
python3 scripts/contact_sheet.py  # contact sheets
python3 scripts/validate.py       # reports/validation-report.md
```

ერთი ენის, ზომის ან სლაიდის render: `node scripts/render.cjs --lang en --target iphone-6.9 --only 01-hero,04-tuner`

საჭიროა Node 22, Python 3 + Pillow და Playwright. Playwright-ის ასლი უკვე არის `panduri/source/node_modules`-ში და სკრიპტები მას თავად პოულობს.

### ეკრანების ხელახლა გადაღება Simulator-ში

```sh
node scripts/capture/capture.cjs --device iphone --lang en    # iPhone 18 Pro Max → raw-screenshots/iphone-en
node scripts/capture/capture.cjs --device ipad   --lang ka    # iPad Pro 13-inch (M5) → raw-screenshots/ipad-ka
node scripts/capture/capture.cjs --device iphone --lang en --only home,tuner
```

სკრიპტი იყენებს `panduri/store-build/DerivedData-screens/.../App.app`-ს და ჯერ ამოწმებს, რომ build არის `1.1.1 (2)`. შემდეგ:

1. **ასლი:** აპის ასლს დროებით საქაღალდეში დაკოპირებს. ასლის `index.html`-ში ამატებს `shot-driver.js`-ს, ხელახლა აწერს ad-hoc ხელმოწერას და აყენებს Simulator-ში. `panduri/source`, `panduri/app` და release-პროექტი ხელუხლებელი რჩება.
2. **Status Bar:** აყენებს 9:41-ს, სავსე ბატარეასა და სრულ სიგნალს (`simctl status_bar override`).
3. **სცენები:** ყოველ სცენაზე ამზადებს ადგილობრივ demo მდგომარეობას და აპს ხელახლა უშვებს. შემდეგ ხსნის საჭირო ეკრანს და იღებს `simctl io screenshot`-ს.

**Demo მონაცემები.** ყველაფერი მხოლოდ Simulator-ის `localStorage`-შია:
- 12-დღიანი სერია;
- დღეს 11 წუთი;
- 640 XP;
- სწავლის გზის პირველი 7 ნაბიჯი დასრულებულია.

სერვერს არაფერი ეგზავნება, ანგარიში არ იქმნება. Production ბაზა ამ ვერსიაში საერთოდ არ გამოიყენება.

## ატვირთვა App Store Connect-ზე

1. App Store Connect → **Apps → PANDURI** → iOS App → ვერსია **1.1.1** (Prepare for Submission).
2. ზემოთ ენის არჩევანში აირჩიეთ **English (U.S.)**.
3. **Previews and Screenshots → iPhone → 6.9″ Display**: გადმოათრიეთ `exports/en-US/iphone-6.9/01-hero.png` … `10-songs.png` და შეამოწმეთ, რომ რიგი 01→10-ია.
4. *(არასავალდებულო)* **6.5″ Display**: `exports/en-US/iphone-6.5/`. თუ ცარიელი დარჩება, Apple 6.9″-ს თავად შეამცირებს.
5. **iPad → 13″ Display**: `exports/en-US/ipad-13/` (01→10).
6. **Save**. ამ ნაბიჯზე „Submit for Review“ არ არის საჭირო; როდის გაიგზავნება, თქვენ წყვეტთ.
7. სხვა ლოკალიზაციები, მაგალითად English (U.K.), თუ დამატებულია, ცალკე ატვირთვას საჭიროებს. შეგიძლიათ იგივე ინგლისური ფაილები გამოიყენოთ.

ქართული ენა App Store Connect-ის ლოკალიზაციების სიაში არ არის, ამიტომ `exports/ka/` განკუთვნილია ვებსაიტისთვის, Facebook-ისთვის და Instagram-ისთვის.

მოთხოვნები შემოწმდა 2026-11-29-ს: [Screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications/), [Guideline 2.3.3](https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots/):
- ზომაზე: 6.9″ = 1320 × 2868, 6.5″ = 1284 × 2778, iPad 13″ = 2064 × 2752;
- ფორმატზე: alpha არ უნდა იყოს, მაქსიმუმ 10 სურათი;
- შინაარსზე: ნახევარზე მეტმა სურათმა აპი გამოყენებისას უნდა აჩვენოს. აქ ათივე ამას აკმაყოფილებს.

## ფონტები და ბრენდი

- სათაურებში გამოყენებულია **Fraunces** (EN) და **Noto Serif Georgian** (KA), ტექსტში **Inter** და **Noto Sans Georgian**. ოთხივე SIL Open Font License-ითაა და ლოკალური ასლები `design/fonts/`-შია.
- ფერები აღებულია აპის `design.css`-დან და დავალების პალიტრიდან: `#080808`, `#121212`, `#B98150`, `#92613D`, `#DFB58C`.
- ორნამენტი და სამი სიმის ხაზები (A · C♯ · E) SVG-ში ორიგინალურად არის დახატული. პირველ სამ სლაიდზე სიმები ერთ პანორამად გადადის.
- **Apple-ის ლოგო ან ოფიციალური badge არცერთ ფაილში არ არის.** გამოქვეყნების შემდეგ ოფიციალური „Download on the App Store“ badge ჩამოტვირთეთ [Apple Marketing Resources-დან](https://developer.apple.com/app-store/marketing/guidelines/) და დაიცავით მისი წესები.
