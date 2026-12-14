/* =====================================================================
   PANDURI Creator Pro — AI Studio and the Lesson Builder.

   AI Studio · runs the app's own engines on this computer (nothing is
               uploaded): crdsp's moving-tempo tracker, Studio 3.0's chords
               and key, the metre, strokes from onsets, Basic Pitch notes,
               the tablature, lyrics alignment, Spleeter's four stems. Each
               run is a job with real stages, a real percentage only where
               the engine reports one, Cancel, Retry, error details; partial
               results are kept. A result is a SUGGESTION: accepting it never
               replaces an event the owner edited or locked (unless he turns
               that protection off for this one action). What the app cannot
               do is said: Georgian-instrument separation, instrument
               detection, lyrics recognition (no model in the app yet).
   Lesson    · details, sections with their practice, generated exercises,
               lyrics timing, the validation report, the student preview in
               the app's real lesson page, publishing as a separate snapshot.
   ===================================================================== */
PD.i18n.add({
  'cpro.ai.lockedAnchors': ['{n} დაბლოკილი Beat Marker — ტემპის ანალიზი მათ ვერ შეცვლის და არ გამოიყენება. ჯერ განბლოკე.', '{n} locked beat markers — a tempo analysis cannot change them and is not applied. Unlock them first.'],
  'cpro.ai.tempoMine': ['Tempo Map-ში შენი {n} ხელით დასმული Beat Marker / ტემპის წერტილია. ნაგულისხმევად ისინი რჩება და ანალიზის შედეგი არ გამოიყენება.', 'The tempo map has {n} beat markers / tempo points you set by hand. By default they stay and the analysis is not applied.'],
  'cpro.ai.keepMine': ['ჩემი დარჩეს', 'Keep mine'], 'cpro.ai.replaceMine': ['ჩაანაცვლე ჩემიც', 'Replace mine too'], 'cpro.pr.tabKept': ['{n} ხელით დასმული პოზიცია შენარჩუნდა', '{n} positions set by hand were kept'],
  'cpro.fl.details': ['დეტალები', 'Details'], 'cpro.fl.audio': ['აუდიო', 'Audio'], 'cpro.fl.tempo': ['ტემპი', 'Tempo'], 'cpro.fl.chords': ['აკორდები', 'Chords'], 'cpro.fl.rhythm': ['რითმი', 'Rhythm'], 'cpro.fl.melody': ['მელოდია', 'Melody'],
  'cpro.fl.sections': ['ნაწილები', 'Sections'], 'cpro.fl.check': ['შემოწმება', 'Check'], 'cpro.fl.publish': ['გამოქვეყნება', 'Publish'],
  'cpro.fl.s.done': ['მზადაა', 'done'], 'cpro.fl.s.todo': ['გასაკეთებელია', 'to do'], 'cpro.fl.s.err': ['შესასწორებელია', 'needs fixing'], 'cpro.fl.s.warn': ['გადახედე', 'have a look'], 'cpro.fl.s.opt': ['ამ ტიპისთვის არასავალდებულო', 'optional for this type'],
  'cpro.fl.d.details': ['სახელი ორივე ენაზე და სექცია', 'the title in both languages and a section'], 'cpro.fl.d.audio': ['ჩააგდე ჩანაწერი Timeline-ზე ან Import', 'drop a recording on the timeline or import one'], 'cpro.fl.d.tempo': ['ცვალებადი ტემპისთვის მოარგე ბადე ჩანაწერს (Beat Mapping)', 'for a moving tempo fit the grid to the recording (Beat Mapping)'],
  'cpro.fl.d.chords': ['აკორდების ტრეკი ცარიელია', 'the chord track is empty'], 'cpro.fl.d.rhythm': ['რითმის ტრეკი ცარიელია', 'the rhythm track is empty'], 'cpro.fl.d.melody': ['ნოტები ჯერ არ არის', 'no notes yet'], 'cpro.fl.d.sections': ['სასწავლო ნაწილები ჯერ არ არის', 'no learning sections yet'],
  'cpro.fl.d.blocked': ['ჯერ შემოწმების შეცდომები გაასწორე', 'fix the check first'], 'cpro.fl.d.ready': ['შეიძლება გამოქვეყნება — შენი დადასტურებით', 'can be published — with your confirmation'], 'cpro.fl.d.changed': ['გამოქვეყნებულის შემდეგ შეიცვალა — განახლება შენი დადასტურებით', 'changed since publishing — update with your confirmation'],
  'cpro.ai.title': ['AI Studio', 'AI Studio'], 'cpro.ai.sub': ['ანალიზი ამ კომპიუტერზე · ეტაპები · შენი დადასტურებით', 'Analysis on this computer · stages · with your review'], 'cpro.ai.src': ['წყარო აუდიო', 'Source audio'], 'cpro.ai.drop': ['ჩააგდე აუდიო აქ', 'Drop your audio here'], 'cpro.ai.browse': ['ფაილის არჩევა', 'Browse files'],
  'cpro.ai.what': ['რა გაანალიზდეს', 'What to analyse'], 'cpro.ai.scope': ['მონაკვეთი', 'Scope'], 'cpro.ai.full': ['მთელი ჩანაწერი', 'The whole recording'], 'cpro.ai.region': ['მონიშნული მონაკვეთი', 'Selected range'], 'cpro.ai.run': ['ანალიზის დაწყება', 'Run analysis'], 'cpro.ai.cancel': ['გაუქმება', 'Cancel'], 'cpro.ai.retry': ['თავიდან', 'Retry'],
  'cpro.ai.jobs': ['JOBS', 'JOBS'], 'cpro.ai.review': ['შემოთავაზებები — შენი შემოწმებით', 'Suggestions — for your review'], 'cpro.ai.accept': ['მიღება', 'Accept'], 'cpro.ai.reject': ['უარყოფა', 'Reject'], 'cpro.ai.applySel': ['მონიშნულების მიღება', 'Apply selected'], 'cpro.ai.protect': ['ხელით შესწორებულის დაცვა', 'Protect manual edits'],
  'cpro.ai.protectD': ['ჩართულია: AI ვერ ცვლის შენ მიერ შეცვლილ, ჩაწერილ ან დაბლოკილ მოვლენებს. ახალი ანალიზი ყოველთვის ახალ შემოთავაზებას ქმნის.', 'On: the AI never changes events you edited, recorded or locked. A new analysis always makes new suggestions.'], 'cpro.ai.kept': ['მიღებულია {a} · დაცულია {k} შენი მოვლენა', 'Applied {a} · kept {k} of your events'],
  'cpro.ai.compare': ['AI ვერსიების შედარება', 'Compare AI versions'], 'cpro.ai.none': ['შემოთავაზება ჯერ არ არის', 'No suggestions yet'], 'cpro.ai.blocked': ['მიუწვდომელია', 'Not available'], 'cpro.ai.unk': ['უცნობია', 'Unknown'],
  'cpro.st.queued': ['რიგში', 'Queued'], 'cpro.st.uploading': ['იტვირთება', 'Uploading'], 'cpro.st.processing': ['მუშავდება', 'Processing'], 'cpro.st.separating': ['ინსტრუმენტების გაყოფა', 'Separating'], 'cpro.st.analyzing': ['ანალიზი', 'Analyzing'], 'cpro.st.generating': ['მოვლენების შექმნა', 'Generating events'], 'cpro.st.completed': ['დასრულდა', 'Completed'], 'cpro.st.failed': ['ვერ შესრულდა', 'Failed'], 'cpro.st.cancelled': ['გაუქმდა', 'Cancelled'],
  'cpro.ai.k.tech': ['ტექნიკური ანალიზი', 'Audio technical analysis'], 'cpro.ai.k.instr': ['ინსტრუმენტების ამოცნობა', 'Instrument detection'], 'cpro.ai.k.sep': ['ინსტრუმენტების გაყოფა (Spleeter 4)', 'Instrument separation (Spleeter 4)'], 'cpro.ai.k.tempo': ['BPM · ცვალებადი ტემპი · დარტყმები', 'BPM · variable tempo · beats'], 'cpro.ai.k.meter': ['Downbeats · ზომა', 'Downbeats · time signature'], 'cpro.ai.k.chords': ['ტონალობა · აკორდები', 'Key · chords'],
  'cpro.ai.k.keych': ['ტონალობის ცვლილებები', 'Key changes'], 'cpro.ai.k.melody': ['მელოდია (Basic Pitch)', 'Melody (Basic Pitch)'], 'cpro.ai.k.solo': ['სოლოს მონაკვეთები', 'Solo detection'], 'cpro.ai.k.rhythm': ['რითმი · აქცენტები · onsets · ↓↑ (ნავარაუდევი)', 'Rhythm · accents · onsets · ↓↑ (suggested)'], 'cpro.ai.k.tab': ['ტაბულატურა', 'Tablature'],
  'cpro.ai.k.lyrRec': ['ტექსტის ამოცნობა', 'Lyrics recognition'], 'cpro.ai.k.lyrAl': ['ტექსტის სინქრონიზაცია', 'Lyrics alignment'], 'cpro.ai.k.struct': ['სიმღერის სტრუქტურა', 'Song structure'], 'cpro.ai.k.geo': ['ქართული ინსტრუმენტები (ფანდური · დოლი · გარმონი · დუდუკი …)', 'Georgian instruments (panduri · doli · garmoni · duduki …)'],
  'cpro.ai.why.instr': ['აპში ინსტრუმენტის კლასიფიკატორი არ არის.', 'There is no instrument classifier in the app.'], 'cpro.ai.why.lyrRec': ['აპში მეტყველების ამოცნობის მოდელი არ არის — ტექსტი ჩაწერე და გამოიყენე სინქრონიზაცია.', 'There is no speech recognition model in the app — type the lyrics and use alignment.'],
  'cpro.ai.why.geo': ['საკუთარი მოდელი (Panduri-AI-Separation) ჯერ მხოლოდ PyTorch-შია და 4 ინსტრუმენტის მიქსზე 6 dB SDR-ს ვერ აღწევს; ბრაუზერისთვის ONNX-ად გადაყვანა და მეტი ჩანაწერია საჭირო. Spleeter-ი ფანდურს „სხვა"-ში აგზავნის (გაზომილი).', 'The own model (Panduri-AI-Separation) exists only in PyTorch and does not reach 6 dB SDR on a four-instrument mix; it needs an ONNX export and more recordings. Spleeter puts the panduri into “other” (measured).'],
  'cpro.ai.why.keych': ['ცალკე ფანჯრებზე ტონალობა ნავარაუდევია (30 წმ) — ცვლილება მხოლოდ შემოთავაზებაა.', 'The key is estimated on 30 s windows — a change is only a suggestion.'], 'cpro.ai.sepNote': ['4 Stem: vocals · drums · bass · other. ეს ქართული ინსტრუმენტების გაყოფა არ არის.', '4 stems: vocals · drums · bass · other. This is not a separation of Georgian instruments.'],
  'cpro.ai.melSrc': ['მელოდიის წყარო', 'Melody source'], 'cpro.ai.rhySrc': ['რითმის წყარო', 'Rhythm source'], 'cpro.ai.mix': ['სრული ჩანაწერი', 'The full recording'], 'cpro.ai.stemVoc': ['ვოკალის Stem (გაყოფით)', 'Vocal stem (separation)'], 'cpro.ai.stemOther': ['„სხვა" Stem (გაყოფით)', '“Other” stem (separation)'],
  'cpro.ai.dirNote': ['ჩაკვრა/ამოკვრა აუდიოდან ზუსტად არ ისმის: მიმართულება დარტყმის ადგილით არის ნავარაუდევი (სანდოობა უცნობია) — შეამოწმე.', 'Down/up cannot be heard reliably from audio: the direction is guessed from the stroke\'s place in the beat (confidence unknown) — check it.'],
  'cpro.ai.err': ['შეცდომის დეტალები', 'Error details'], 'cpro.ai.partial': ['ნაწილობრივი შედეგები შენახულია', 'Partial results kept'],
  'cpro.ls.title': ['Lesson Builder', 'Lesson Builder'], 'cpro.ls.sub': ['პროექტი → სავარჯიშო ნაწილები → მოსწავლის ხედი → გამოქვეყნება', 'Project → practice sections → student view → publish'], 'cpro.ls.meta': ['გაკვეთილის მონაცემები', 'Lesson metadata'], 'cpro.ls.secs': ['ნაწილები', 'Practice sections'], 'cpro.ls.ex': ['სავარჯიშოები (პროექტიდან)', 'Exercises (from the project)'], 'cpro.ls.lyrics': ['ტექსტი · სინქრონი', 'Lyrics · timing'],
  'cpro.ls.check': ['Publication Validation Report', 'Publication validation report'], 'cpro.ls.preview': ['მოსწავლის თვალით', 'Preview as student'], 'cpro.ls.publish': ['გამოქვეყნება', 'Publish'], 'cpro.ls.unpublish': ['გამოქვეყნების გაუქმება', 'Unpublish'], 'cpro.ls.status': ['სტატუსი', 'Status'],
  'cpro.ls.s.draft': ['Draft', 'Draft'], 'cpro.ls.s.analyzing': ['ანალიზი', 'Analyzing'], 'cpro.ls.s.editing': ['რედაქტირება', 'Editing'], 'cpro.ls.s.review': ['მზადაა შესამოწმებლად', 'Ready for review'], 'cpro.ls.s.published': ['გამოქვეყნებული', 'Published'], 'cpro.ls.s.unpublished': ['გაუქმებული', 'Unpublished'], 'cpro.ls.s.archived': ['არქივი', 'Archived'],
  'cpro.ls.f.titleKa': ['სახელი ქართულად', 'Title in Georgian'], 'cpro.ls.f.titleEn': ['სახელი ინგლისურად', 'Title in English'], 'cpro.ls.f.author': ['ავტორი', 'Author'], 'cpro.ls.f.artist': ['შემსრულებელი', 'Performer'], 'cpro.ls.f.descKa': ['აღწერა (ქართ.)', 'Description (Georgian)'], 'cpro.ls.f.descEn': ['აღწერა (ინგლ.)', 'Description (English)'], 'cpro.ls.f.cats': ['კატეგორია (რამდენიმეც)', 'Category (several are fine)'],
  'cpro.ls.f.genre': ['ჟანრი', 'Genre'], 'cpro.ls.f.level': ['სირთულე', 'Level'], 'cpro.ls.f.tuning': ['ფანდურის წყობა', 'Panduri tuning'], 'cpro.ls.f.key': ['ტონალობა', 'Key'], 'cpro.ls.f.tempo': ['Tempo Map', 'Tempo map'], 'cpro.ls.f.meter': ['ზომა', 'Meter'], 'cpro.ls.f.cover': ['გარეკანი', 'Cover photo'], 'cpro.ls.f.goals': ['სწავლების მიზნები', 'Learning goals'], 'cpro.ls.f.type': ['ტიპი', 'Type'],
  'cpro.ls.addSec': ['ნაწილი Loop-იდან', 'Section from the loop'], 'cpro.ls.addHard': ['რთული მონაკვეთი სავარჯიშოდ', 'A hard passage as an exercise'], 'cpro.ls.stages': ['გაკვეთილის ეტაპები', 'Lesson stages'], 'cpro.ls.genEx': ['სავარჯიშოების შექმნა', 'Generate the exercises'],
  'cpro.ls.lyrImport': ['ტექსტის იმპორტი (სტრიქონები)', 'Import text (lines)'], 'cpro.ls.lyrSpread': ['Loop-ზე თანაბრად', 'Spread over the loop'], 'cpro.ls.karaoke': ['Karaoke', 'Karaoke'], 'cpro.ls.withChords': ['ტექსტი აკორდებით', 'Lyrics with chords'],
  'cpro.ls.bundle': ['ოფლაინ პაკეტის ექსპორტი', 'Export offline lesson'],
  'cpro.ls.bundleWork': ['ოფლაინ პაკეტი მზადდება…', 'Preparing the offline lesson…'],
  'cpro.ls.bundleDone': ['ოფლაინ პაკეტი მზადაა აპში ჩასაშენებლად', 'Offline lesson ready to bundle with the app'],
  'cpro.ls.v.title': ['სახელი (ქართ. და ინგლ.)', 'Title (Georgian and English)'], 'cpro.ls.v.cat': ['კატეგორია', 'Category'], 'cpro.ls.v.content': ['მუსიკალური შინაარსი (აკორდები / რითმი / ნოტები)', 'Musical content (chords / rhythm / notes)'], 'cpro.ls.v.audio': ['აუდიო ფაილები ადგილზეა', 'Audio files present'], 'cpro.ls.v.bounds': ['მოვლენები ჩანაწერის საზღვრებშია', 'Events within the recording'],
  'cpro.ls.v.tempo': ['Tempo Map სწორია', 'Tempo map is valid'], 'cpro.ls.v.chords': ['ყველა აკორდი ფანდურზე იკვრება', 'Every chord is playable on the panduri'], 'cpro.ls.v.tab': ['ტაბულატურა სწორია', 'Tablature is valid'], 'cpro.ls.v.secs': ['გაკვეთილის ნაწილები', 'Lesson sections'], 'cpro.ls.v.rights': ['ჩანაწერის გამოქვეყნების უფლება', 'Right to publish the recording'], 'cpro.ls.v.ai': ['AI შემოთავაზებები განხილულია', 'AI suggestions reviewed'], 'cpro.ls.v.unconf': ['დაუდასტურებელი რითმის დრო', 'Unconfirmed rhythm timing'],
  'cpro.ls.rights': ['ვადასტურებ, რომ ამ ჩანაწერის გავრცელების უფლება მაქვს (ჩანაწერიც გამოქვეყნდება)', 'I confirm I have the right to distribute this recording (the recording is published too)'], 'cpro.ls.ackWarn': ['გაფრთხილებები გადავამოწმე', 'I reviewed the warnings'], 'cpro.ls.blocked': ['კრიტიკული შეცდომაა — გამოქვეყნება დაბლოკილია.', 'There is a critical error — publishing is blocked.'],
  'cpro.ls.pubQ': ['გამოვაქვეყნო ახალი ვერსია? მოსწავლეები ზუსტად ამ ვერსიას მიიღებენ; Draft-ში შემდგომი მუშაობა გამოქვეყნებულს არ შეცვლის.', 'Publish a new version? Learners get exactly this version; further work on the draft will not change what is published.'], 'cpro.ls.pubDone': ['გამოქვეყნდა (ვერსია {r})', 'Published (revision {r})'],
  'cpro.ls.needServer': ['გამოსაქვეყნებლად ანგარიში და სერვერის ცხრილები (migration 202611250001) საჭიროა — ახლა პროექტი მხოლოდ ამ კომპიუტერზეა.', 'Publishing needs the account and the server tables (migration 202611250001) — now the project is only on this computer.'],
  'cpro.ls.pubNoSave': ['გამოქვეყნება შეჩერდა: ანგარიშში შენახვა ვერ მოხერხდა ({w}). გამოქვეყნებული ვერსია არ შეცვლილა.', 'Publishing stopped: saving to the account failed ({w}). The published version was not changed.'],
  'cpro.ls.pubMoved': ['გამოქვეყნება შეჩერდა: ანგარიშის Draft-ი ({s}) შენახულს ({r}) არ ემთხვევა — სხვა ფანჯარამ შეინახა. გამოქვეყნებული ვერსია არ შეცვლილა.', 'Publishing stopped: the account draft ({s}) is not the one just saved ({r}) — another window saved. The published version was not changed.'],
  'cpro.ls.pubAudioErr': ['ჩანაწერის ატვირთვა ვერ მოხერხდა ({e}) — არაფერი გამოქვეყნებულა.', 'The recording could not be uploaded ({e}) — nothing was published.'],
  'cpro.ls.pubAttachErr': ['გაკვეთილი გამოქვეყნდა (ვერსია {r}), მაგრამ ჩანაწერი ვერ მიება ({e}). მოსწავლეები ხედავენ წინა ჩანაწერს ან ჩანაწერის გარეშე — სცადე თავიდან.', 'The lesson is published (revision {r}) but the recording could not be attached ({e}). Learners see the previous recording or none — try again.'],
  'cpro.ls.pubOther': ['სერვერმა ვერსია {p} გამოაქვეყნა, შენახული კი {r} იყო — გადაამოწმე Preview-ში.', 'The server published revision {p}, while {r} was saved — check it in Preview.'],
  'cpro.ls.pubDoneAudio': ['გამოქვეყნდა (ვერსია {r}), ჩანაწერით: {f}', 'Published (revision {r}) with the recording: {f}'], 'cpro.ls.pubDoneNoAudio': ['გამოქვეყნდა (ვერსია {r}) ჩანაწერის გარეშე', 'Published (revision {r}) without a recording'],
  'cpro.ls.aud.title': ['ჩანაწერი ვერ გამოქვეყნდება', 'The recording cannot be published'], 'cpro.ls.aud.noMain': ['მთავარი ჩანაწერი არ არის მონიშნული.', 'No main recording is set.'], 'cpro.ls.aud.missing': ['ფაილი „{f}" ვერ მოიძებნა ამ კომპიუტერზე და ანგარიშში (Relink).', 'The file “{f}” is not on this computer or in the account (Relink).'],
  'cpro.ls.aud.big': ['„{f}" {m} MB-ია — ზღვარი 50 MB. გადაიყვანე MP3/M4A-ში ან დაამოკლე.', '“{f}” is {m} MB — the limit is 50 MB. Convert it to MP3/M4A or shorten it.'], 'cpro.ls.aud.fmt': ['„{f}" ({x}) ყველა მოსწავლის მოწყობილობაზე (iPhone) არ იკვრება. გამოიყენე MP3, M4A, WAV ან FLAC.', '“{f}” ({x}) does not play on every learner device (iPhone). Use MP3, M4A, WAV or FLAC.'],
  'cpro.ls.aud.rights': ['ჩანაწერის გამოქვეყნება არჩეულია, მაგრამ გავრცელების უფლება მონიშნული არ არის.', 'Publishing the recording is chosen, but the right to distribute it is not confirmed.'], 'cpro.ls.aud.without': ['ჩანაწერის გარეშე გამოქვეყნება', 'Publish without the recording'],
  'cpro.ls.aud.q': ['გაკვეთილი შეიძლება ჩანაწერის გარეშე გამოქვეყნდეს — მოსწავლე ნახავს აკორდებს, რითმს და ნოტებს, ხმას კი ვირტუალური ფანდური დაუკრავს.', 'The lesson can be published without the recording — the learner sees the chords, rhythm and notes, and the virtual panduri plays them.'],
  'cpro.ls.pubSum': ['გამოქვეყნდება: ამ წუთის Draft-ი ({n} მოვლენა) · {a}. მოსწავლე იღებს მხოლოდ გაკვეთილს — DAW-ის პროექტი, Stem-ები, AI-ის მიუღებელი შეთავაზებები და შენიშვნები Draft-ში რჩება.', 'To be published: the draft as it is now ({n} events) · {a}. The learner gets the lesson only — the DAW project, stems, unaccepted AI suggestions and notes stay in the draft.'],
  'cpro.ls.pubWithA': ['ჩანაწერით: {f}', 'with the recording: {f}'], 'cpro.ls.pubNoA': ['ჩანაწერის გარეშე', 'without a recording'], 'cpro.ls.publishing': ['ქვეყნდება…', 'Publishing…'],
  'cpro.ls.openEd': ['გახსენი რედაქტორში', 'Open in editor'], 'cpro.ls.ev.chord': ['აკორდი', 'chord'], 'cpro.ls.ev.rhythm': ['დარტყმა', 'stroke'], 'cpro.ls.ev.note': ['ნოტი', 'note'], 'cpro.ls.ev.lyric': ['ტექსტი', 'lyric'], 'cpro.ls.ev.section': ['ნაწილი', 'section'],
  'cpro.ls.back': ['← Creator Pro', '← Creator Pro'], 'cpro.ls.backAt': ['გახსნა აქ:', 'Open at:'], 'cpro.ls.previewNote': ['ეს აპის ნამდვილი გაკვეთილის გვერდია, შენი ამ წუთის Draft-ით. პრობლემის დრო ჩაწერე და დაბრუნდი შესაბამის რედაქტორში.', 'This is the app\'s real lesson page with your current draft. Type the time of a problem and go back to the right editor.']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), S = () => C.store, E = () => C.eng, U = () => C.ui, ka = () => PD.i18n.lang === 'ka', tm = () => C.tm, P = () => S().P, SR = 22050;
  const KINDS = ['tech', 'instr', 'sep', 'tempo', 'meter', 'chords', 'keych', 'melody', 'solo', 'rhythm', 'tab', 'lyrRec', 'lyrAl', 'struct', 'geo'];
  const BLOCKED = { instr: 'cpro.ai.why.instr', lyrRec: 'cpro.ai.why.lyrRec', geo: 'cpro.ai.why.geo' };
  const AI = C.ai = { jobs: [], opts: Object.assign({ tech: true, tempo: true, meter: true, chords: true, rhythm: true, melody: false, tab: false, sep: false, keych: false, solo: false, lyrAl: false, struct: false, scope: 'full', mel: 'mix', rhy: 'mix', asset: null }, PD.store.get('cpro.ai.opts', {})) };
  const subs = new Set(); AI.on = fn => { subs.add(fn); return () => subs.delete(fn); }; const emit = () => subs.forEach(f => { try { f(); } catch (e) { console.error(e); } });
  C.ui.on && C.ui.on(k => { if (k !== 'project') return; const p = P(); if (!p) return;
    AI.jobs.filter(j => j.pid && j.pid !== p.id && /^(queued|processing|separating|analyzing|generating)$/.test(j.status)).forEach(j => { try { j.ac.abort(); } catch (_) {} j.error = 'project closed'; });
    AI.jobs = AI.jobs.filter(j => j.pid === p.id && /^(queued|processing|separating|analyzing|generating)$/.test(j.status));
    (p.ai.jobs || []).forEach(j => { if (/^(queued|processing|separating|analyzing|generating)$/.test(j.status)) { j.status = 'failed'; j.error = j.error || (PD.i18n.lang === 'ka' ? 'შეწყდა: აპი დაიხურა ანალიზის დროს' : 'Interrupted: the app was closed during the analysis'); } });
    if (p.lesson && p.lesson.status === 'analyzing') p.lesson.status = 'editing'; });
  const persist = () => { const p = P(); if (!p) return; p.ai.jobs = AI.jobs.filter(j => !j.pid || j.pid === p.id).map(j => ({ id: j.id, key: j.key, status: j.status, steps: j.steps.map(s => ({ k: s.k, status: s.status, err: s.err || null, ms: s.ms || null })), started: j.started, ended: j.ended || null, error: j.error || null, opts: j.opts })); };

  /* ---------------- audio helpers ---------------- */
  async function monoOf(buf, a, b) { const n = Math.max(1, Math.ceil((b - a) * SR)), oc = new OfflineAudioContext(1, n, SR), s = oc.createBufferSource(); s.buffer = buf; s.connect(oc.destination); s.start(0, a, b - a); return (await oc.startRendering()).getChannelData(0); }
  /** duration, rate, channels, peak, RMS, integrated loudness (K-weighted, gated), DC offset, clipped samples, silence at the ends */
  async function technical(buf, a) {
    let pk = 0, sq = 0, dc = 0, clip = 0; const n = buf.length, ch = buf.numberOfChannels; for (let c = 0; c < ch; c++) { const d = buf.getChannelData(c); for (let i = 0; i < n; i++) { const v = d[i], a = v < 0 ? -v : v; if (a > pk) pk = a; sq += v * v; dc += v; if (a >= .999) clip++; } }
    const oc = new OfflineAudioContext(ch, n, buf.sampleRate), s = oc.createBufferSource(), sh = oc.createBiquadFilter(), hp = oc.createBiquadFilter(); sh.type = 'highshelf'; sh.frequency.value = 1681; sh.gain.value = 4; hp.type = 'highpass'; hp.frequency.value = 38; hp.Q.value = .5; s.buffer = buf; s.connect(sh); sh.connect(hp); hp.connect(oc.destination); s.start(); const k = await oc.startRendering();
    const blk = Math.round(.4 * buf.sampleRate), hop = Math.round(.1 * buf.sampleRate), Z = []; for (let i = 0; i + blk <= n; i += hop) { let z = 0; for (let c = 0; c < ch; c++) { const d = k.getChannelData(c); let q = 0; for (let j = i; j < i + blk; j++) q += d[j] * d[j]; z += q / blk; } Z.push(z); }
    const L = z => -.691 + 10 * Math.log10(z), abs = Z.filter(z => z > 0 && L(z) > -70), m1 = abs.reduce((a, b) => a + b, 0) / Math.max(1, abs.length), rel = L(m1) - 10, gated = abs.filter(z => L(z) > rel), lufs = gated.length ? L(gated.reduce((a, b) => a + b, 0) / gated.length) : -Infinity;
    const d0 = buf.getChannelData(0), thr = 1e-3; let head = 0, tail = 0; while (head < n && Math.abs(d0[head]) < thr) head++; while (tail < n && Math.abs(d0[n - 1 - tail]) < thr) tail++;
    return { dur: +buf.duration.toFixed(3), sr: (a && a.sr) || buf.sampleRate, analysedAt: buf.sampleRate, ch: (a && a.ch) || ch, bits: (a && a.bits) || null, peak: +C.gainToDb(pk).toFixed(2), rms: +C.gainToDb(Math.sqrt(sq / (n * ch))).toFixed(2), lufs: isFinite(lufs) ? +lufs.toFixed(1) : null, dc: +(dc / (n * ch)).toExponential(2), clipped: clip, headSilence: +(head / buf.sampleRate).toFixed(3), tailSilence: +(tail / buf.sampleRate).toFixed(3) };
  }

  /* ---------------- a job ---------------- */
  AI.run = async (o) => {
    o = Object.assign({}, AI.opts, o || {}); PD.store.set('cpro.ai.opts', Object.assign({}, AI.opts, o));
    const p = P(), a = p.assets.find(x => x.id === o.asset) || p.assets.find(x => x.main) || p.assets[0]; if (!a) { U().toast(t('cpro.bm.noAudio')); return null; }
    const region = p.events.find(e => e.type === 'audio' && e.asset === a.id), rs = region ? C.ev.s(region) - (region.off || 0) : 0;
    let A0 = 0, B0 = a.dur || 0; if (o.scope === 'region' && C.sel.range) { A0 = Math.max(0, C.sel.range.a - rs); B0 = Math.min(a.dur || 1e9, C.sel.range.b - rs); }
    const key = [a.id, A0.toFixed(2), B0.toFixed(2), KINDS.filter(k => o[k]).join(','), o.mel, o.rhy].join('|');
    const running = AI.jobs.find(j => j.key === key && /^(queued|processing|separating|analyzing|generating)$/.test(j.status)); if (running) return running;   // the same job twice: idempotent
    const job = { id: C.uid('j'), key, status: 'queued', stage: '', progress: null, steps: KINDS.filter(k => o[k] || BLOCKED[k] && o[k]).map(k => ({ k, status: BLOCKED[k] ? 'blocked' : 'queued' })), started: Date.now(), opts: o, res: {}, ac: new AbortController(), asset: a.id, rs, A0, B0, pid: p.id };
    AI.jobs.unshift(job); emit();   // the running state lives in the job, never in the saved lesson (a closed app left "analysing" there for good)
    // every engine starts after a turn of the event loop, so the UI stays live and Cancel can land between engines
    const step = async (k, status, fn) => { const st = job.steps.find(x => x.k === k); if (!st || st.status === 'blocked') return; await new Promise(r => setTimeout(r, 0)); if (job.ac.signal.aborted) throw new DOMException('cancelled', 'AbortError'); job.status = status; job.stage = k; job.progress = null; st.status = 'running'; emit(); const t0 = performance.now();
      try { await fn(st); st.status = 'done'; } catch (e) { if (e && e.name === 'AbortError') { st.status = 'cancelled'; throw e; } st.status = 'failed'; st.err = String(e && e.message || e); console.warn('cpro ai', k, e); } st.ms = Math.round(performance.now() - t0); emit(); };
    try {
      job.status = 'processing'; emit(); const buf = await E().loadAsset(a); if (!buf) throw new Error('missing audio: ' + a.name);
      const mono = await monoOf(buf, A0, B0), toTL = s => rs + A0 + s;   // seconds in the analysed audio → the timeline
      const R = job.res; let beats = null, env = null, chords = null, stems = null;
      await step('tech', 'analyzing', async () => { R.tech = await technical(buf, a); });
      await step('sep', 'separating', async () => {
        const r = await PD.ai.separateExcerpt(buf, A0, B0, job.ac.signal, q => { job.progress = C.clamp(q > 1 ? q / 100 : q, 0, 1); emit(); }); stems = {};
        r.sources.forEach((nm, i) => { const [L, Rr] = r.stems[i], m = new Float32Array(L.length); for (let j = 0; j < L.length; j++) m[j] = (L[j] + Rr[j]) / 2; stems[nm] = { L, R: Rr, rate: r.rate, mono: m }; }); R.stems = Object.keys(stems); R.stemData = stems;
      });
      await step('tempo', 'analyzing', async () => { const T = PD.crdsp.tempo(mono, SR); beats = T.beats; env = T.env; R.tempo = { beats: T.beats.map(toTL), bpm: T.bpm, curve: T.curve.map(c => ({ t: toTL(c.t != null ? c.t : 0), bpm: c.bpm })) };
        try { const s2 = await PD.ai._beatsOf(mono, SR, T.bpm, null); R.tempo.agree = PD.crdsp.beatF(s2.beats, T.beats); } catch (_) {} });
      if (!env) env = PD.crdsp.envelope(mono, SR);
      await step('chords', 'analyzing', async () => { const r = await PD.ai.analyse(mono, SR, null, beats ? { beats } : {}); chords = r.chords; const out = []; r.chords.forEach(c => { const nm = c.root < 0 ? null : PD.ai.cname(c.root, c.q), last = out[out.length - 1]; if (last && last.name === nm) { last.e = toTL(c.t1); return; } out.push({ s: toTL(c.t0), e: toTL(c.t1), name: nm, conf: c.conf != null ? +c.conf.toFixed(3) : null }); }); R.chords = out.filter(c => c.name); R.key = r.key ? PD.ai.cname(r.key.r, r.key.q) : null; });
      await step('keych', 'analyzing', async () => { const W = 30 * SR, keys = []; for (let i = 0; i + W / 2 < mono.length; i += W) { const r = await PD.ai.analyse(mono.subarray(i, Math.min(mono.length, i + W)), SR, null, {}); if (r.key) keys.push({ s: toTL(i / SR), key: PD.ai.cname(r.key.r, r.key.q) }); } R.keys = keys.filter((k, i) => !i || k.key !== keys[i - 1].key); });
      await step('meter', 'analyzing', async () => { if (!beats) throw new Error('needs the tempo step'); const m = PD.aimus.metre(beats, env.on, env.dt, env.t0, chords || []); R.meter = { beatsPerBar: m.beatsPerBar || 4, compound: !!m.compound, phase: m.phase || 0, conf: m.conf != null ? +m.conf.toFixed(2) : null, unsure: !!m.unsure }; });
      const srcMono = async which => { if (which === 'mix') return mono; if (!stems) throw new Error('needs separation (turn on “Instrument separation”)'); const st = stems[which]; if (!st) throw new Error('no ' + which + ' stem'); const n = Math.ceil(st.mono.length / st.rate * SR), oc = new OfflineAudioContext(1, Math.max(1, n), SR), b = oc.createBuffer(1, st.mono.length, st.rate); b.copyToChannel(st.mono, 0); const s = oc.createBufferSource(); s.buffer = b; s.connect(oc.destination); s.start(); return (await oc.startRendering()).getChannelData(0); };
      await step('rhythm', 'analyzing', async () => { if (!beats) throw new Error('needs the tempo step'); const m2 = await srcMono(o.rhy), E2 = m2 === mono ? env : PD.crdsp.envelope(m2, SR), sub = R.meter && R.meter.compound ? 3 : 2; R.strokes = PD.crdsp.strokes(E2, beats, { sub }).map(x => ({ s: toTL(x.t), k: x.a ? x.k.toUpperCase() : x.k })); });
      await step('melody', 'analyzing', async () => { const m2 = await srcMono(o.mel), CH = 240 * SR, OV = 2 * SR, all = [];
        for (let a2 = 0; a2 < m2.length; a2 += CH - OV) { if (job.ac.signal.aborted) throw new DOMException('cancelled', 'AbortError'); const part = m2.subarray(a2, Math.min(m2.length, a2 + CH)), off = a2 / SR;
          const r = await PD.aimus.notesBP(part, PD.ai.BASE, { lo: 36, hi: 96 }, q => { const f = C.clamp(q > 1 ? q / 100 : q, 0, 1); job.progress = (a2 + f * part.length) / m2.length; emit(); });
          r.notes.forEach(n => { const t0 = n.t0 + off; if (a2 > 0 && t0 < off + 1) return; all.push(Object.assign({}, n, { t0, t1: n.t1 + off })); }); if (a2 + CH >= m2.length) break; }
        R.notes = PD.aimus.melodyOf(all, { lo: 36, hi: 96 }).map(n => ({ s: toTL(n.t0), d: Math.max(.03, n.t1 - n.t0), m: Math.round(n.m), conf: n.conf != null ? +n.conf.toFixed(2) : null })); });
      await step('solo', 'analyzing', async () => { const N = R.notes; if (!N || !N.length) throw new Error('needs the melody step'); const out = []; for (let s = N[0].s; s < N[N.length - 1].s; s += 2) { const w = N.filter(n => n.s >= s && n.s < s + 4); if (w.length >= 12 && w.map(n => n.m).sort((a2, b2) => a2 - b2)[Math.floor(w.length / 2)] >= 64) { const last = out[out.length - 1]; if (last && s <= last.e) last.e = s + 4; else out.push({ s, e: s + 4 }); } } R.solos = out; });
      await step('tab', 'generating', async () => { const N = R.notes; if (!N || !N.length) throw new Error('needs the melody step'); const T2 = PD.crdsp.tabulate(N.map(n => ({ t: n.s, d: n.d, m: n.m })), { open: [1, 2, 3].map(s => Math.round(PD.theory.midi(s, 0))), frets: PD.instrument.fretCount }); N.forEach((n, i) => { const r = T2.tab[i]; if (r) Object.assign(n, { str: r.s, fret: r.f, fi: r.fi }); }); R.tabOut = T2.out.length; });
      await step('lyrAl', 'analyzing', async () => { const text = (p.meta.lyricsText || '').trim() || S().of((p.tracks.find(x => x.kind === 'lyrics') || {}).id).filter(e => e.kind !== 'word' && e.kind !== 'syl').map(e => e.text).join('\n'); if (!text) throw new Error(ka() ? 'ტექსტი არ არის — ჩაწერე Lesson Builder-ში' : 'No lyrics — enter them in the Lesson Builder');
        const vm = await srcMono('vocals'), r = await PD.aimus.notesBP(vm, PD.ai.BASE, { lo: 40, hi: 88 }, () => {}), vn = PD.aimus.melodyOf(r.notes, { lo: 40, hi: 88 }).map(n => ({ t: n.t0, d: n.t1 - n.t0, m: n.m }));
        const lines = text.split('\n').map(x => x.trim()).filter(Boolean).map(tx => ({ text: tx, syl: PD.musicLib.syllables(tx).filter(x => x.s.trim()).map(x => ({ i: x.i })) })); R.lyrics = (PD.crdsp.alignLyrics(lines, vn.map(n => n.t), PD.crdsp.sungSpans(vn)) || []).map(l => Object.assign({}, l, { t: l.t != null ? toTL(l.t) : null, syl: (l.syl || []).map(s => Object.assign({}, s, { t: s.t != null ? toTL(s.t) : null })) })); });
      await step('struct', 'analyzing', async () => { const ch = R.chords || []; if (!ch.length || !beats) throw new Error('needs chords and beats'); const bars = [], bpb = (R.meter && R.meter.beatsPerBar) || 4; for (let i = 0; i + bpb < beats.length; i += bpb) { const s0 = toTL(beats[i]), s1 = toTL(beats[i + bpb]), c = ch.filter(x => x.s < s1 && x.e > s0).map(x => x.name).join(' '); bars.push({ s: s0, e: s1, c }); }
        const blocks = []; for (let i = 0; i < bars.length; i += 4) { const g = bars.slice(i, i + 4); if (g.length) blocks.push({ s: g[0].s, e: g[g.length - 1].e, sig: g.map(x => x.c).join('|') }); } const letters = new Map(); let L = 0; R.sections = blocks.map(b => { if (!letters.has(b.sig)) letters.set(b.sig, String.fromCharCode(65 + (L++ % 26))); return { s: b.s, e: b.e, name: letters.get(b.sig) }; }).filter((x, i, arr) => !i || x.name !== arr[i - 1].name || true); });
      job.status = 'generating'; emit(); suggestions(job); job.status = 'completed'; job.ended = Date.now();
    } catch (e) {
      if (e && e.name === 'AbortError') { job.status = 'cancelled'; } else { job.status = 'failed'; job.error = String(e && (e.stack || e.message) || e); }
      job.ended = Date.now(); if (Object.keys(job.res).length) suggestions(job, true);
    } finally { job.progress = null; if (P() && P().id === job.pid) persist(); emit(); C.ui.repaint && C.ui.repaint(); }
    return job;
  };
  AI.cancel = id => { const j = AI.jobs.find(x => x.id === id); if (j && j.ac) j.ac.abort(); };
  AI.retry = id => { const j = AI.jobs.find(x => x.id === id); if (j) AI.run(j.opts); };

  /* ---------------- suggestions: never applied by themselves ---------------- */
  function suggestions(job, partial) {
    if (job.pid && (!P() || P().id !== job.pid)) return;   // another project is open now: nothing is written into it
    const R = job.res, p = P(), run = { id: job.id, at: Date.now(), partial: !!partial, counts: {} }, add = (kind, summary, data) => { p.ai.suggestions.push({ id: C.uid('s'), run: job.id, kind, summary, data, status: 'pending', at: Date.now() }); run.counts[kind] = Array.isArray(data) ? data.length : 1; };
    if (R.tech) add('tech', R.tech, R.tech);
    if (R.tempo) add('tempo', { n: R.tempo.beats.length, bpm: R.tempo.bpm, lo: Math.round(Math.min(...R.tempo.curve.map(c => c.bpm))), hi: Math.round(Math.max(...R.tempo.curve.map(c => c.bpm))), agree: R.tempo.agree != null ? +R.tempo.agree.toFixed(2) : null }, R.tempo.beats);
    if (R.meter) add('meter', R.meter, R.meter);
    if (R.key) add('key', { key: R.key }, R.key);
    if (R.keys && R.keys.length > 1) add('keys', { n: R.keys.length }, R.keys);
    if (R.chords) add('chords', { n: R.chords.length }, R.chords);
    if (R.strokes) add('strokes', { n: R.strokes.length }, R.strokes);
    if (R.notes) add('notes', { n: R.notes.length, out: R.tabOut || 0 }, R.notes);
    if (R.solos && R.solos.length) add('solos', { n: R.solos.length }, R.solos);
    if (R.lyrics) add('lyrics', { n: R.lyrics.length }, R.lyrics);
    if (R.sections) add('sections', { n: R.sections.length }, R.sections);
    if (R.stems) { add('stems', { names: R.stems }, R.stems); AI.stemCache = AI.stemCache || new Map(); AI.stemCache.set(job.id, R.stemData); }
    p.ai.runs.push(run);
  }
  const manual = e => e.lock || e.edited || (e.src && e.src !== 'ai' && e.src !== 'preset' && e.src !== 'import');
  /** accept one suggestion; with protection on, the owner's events (edited, recorded, locked) stay */
  AI.accept = async (sg, o) => {
    o = o || {}; const p = P(), protect = o.protect != null ? o.protect : p.prefs.protect !== false; let applied = 0, kept = 0;
    /** spans (chords, lyrics): the AI part fills only the time the owner's protected events leave free */
    const fillAround = (track, type, list, mk) => { const evs = S().of(track.id).filter(e => e.type === type); list.forEach(x => { const a = x.s, b = x.e != null ? x.e : x.s + (x.d || .1), clash = evs.filter(e => C.ev.s(e) < b && C.ev.e(e) > a), keep = clash.filter(e => e.lock || (protect && manual(e)));
        clash.filter(e => !keep.includes(e)).forEach(e => { if (S().ev(e.id)) S().del(e.id); }); if (keep.length) kept += keep.length;
        let free = [[a, b]]; keep.forEach(e => { const ka = C.ev.s(e), kb = C.ev.e(e); free = free.flatMap(([p, q]) => kb <= p || ka >= q ? [[p, q]] : [[p, Math.min(ka, q)], [Math.max(kb, p), q]].filter(([u, w2]) => w2 - u > .05)); });
        free.forEach(([p, q]) => { S().add(mk(Object.assign({}, x, { s: p, e: q }))); applied++; }); }); };
    const replaceIn = (track, type, list, mk) => { const evs = S().of(track.id).filter(e => e.type === type); list.forEach(x => { const a = x.s, b = x.e != null ? x.e : x.s + (x.d || .1), clash = evs.filter(e => C.ev.s(e) < b && C.ev.e(e) > a); if (clash.some(e => e.lock || (protect && manual(e)))) { kept++; return; } clash.forEach(e => { if (S().ev(e.id)) S().del(e.id); }); S().add(mk(x)); applied++; }); };
    const trackOf = (kind, name) => p.tracks.find(x => x.kind === kind) || S().addTrack({ kind, name, tb: 'abs' });
    if (sg.kind === 'tempo') { const T0 = tm(), locked = T0.anchors.filter(a => a.lock).length, mine = T0.anchors.filter(a => !a.ai).length, manualMap = mine > 0 || p.tempo.tempos.length > 1;
      if (locked) { U().toast(t('cpro.ai.lockedAnchors', { n: locked }), { ms: 5000 }); sg.result = { applied: 0, kept: locked }; emit(); return; }
      if (manualMap) { const v = await U().dialog({ title: t('cpro.ai.k.tempo'), body: h('p', { style: 'margin:0;line-height:1.5', text: t('cpro.ai.tempoMine', { n: mine || 1 }) }), buttons: [{ label: t('cpro.ai.keepMine'), pri: true, value: 'keep' }, { label: t('cpro.ai.replaceMine'), danger: true, value: 'replace' }] }); if (v !== 'replace') { sg.result = { applied: 0, kept: mine || 1 }; U().toast(t('cpro.ai.kept', { a: 0, k: mine || 1 })); emit(); return; } }
      S().tx('AI · tempo map', () => S().tempo(M => { const sg2 = M.sigs[0], bt = M.beatTicks(sg2) * (sg2.den === 8 && M.groups(sg2).every(x => x === 3) ? 3 : 1); M.anchors = sg.data.map((s, i) => ({ tk: i * bt, s, kind: 'beat', ai: true })); M.rebuild(); })); applied = sg.data.length; }
    else if (sg.kind === 'meter' && protect && tm().sigs.some(x => x.manual)) { kept = 1; }
    else if (sg.kind === 'meter') { const m = sg.data, sig = m.compound ? { bar: 0, num: m.beatsPerBar * 3, den: 8 } : { bar: 0, num: m.beatsPerBar, den: 4 }; if (tm().sigs.length > 1 && !await U().confirm(ka() ? 'ზომის ცვლილებები ხელით გაქვს დასმული — ჩავანაცვლო პირველი?' : 'You set time signature changes by hand — replace the first one?')) return; S().tx('AI · time signature', () => S().tempo(M => { M.sigs[0] = sig; M.rebuild(); })); applied = 1; }
    else if (sg.kind === 'key') { if (p.meta.key && p.meta.keyManual && protect) { kept = 1; } else { S().setPath('meta.key', sg.data); applied = 1; } }
    else if (sg.kind === 'keys') S().tx('AI · key changes', () => sg.data.forEach(k => { S().add({ type: 'key', trackId: '_keys', tb: 'abs', s: k.s, d: 1, name: k.key, src: 'ai' }); applied++; }));
    else if (sg.kind === 'chords') S().tx('AI · chords', () => { const tr = trackOf('chords', 'Chords'); fillAround(tr, 'chord', sg.data, x => { const q = C.parseChord(x.name) || {}; return { type: 'chord', trackId: tr.id, tb: 'abs', s: x.s, d: Math.max(.05, x.e - x.s), name: x.name, root: q.root, q: q.q, src: 'ai', conf: x.conf, run: sg.run }; }); });
    else if (sg.kind === 'strokes') S().tx('AI · strokes', () => { const tr = trackOf('rhythm', 'Rhythm'); const L2 = sg.data.map((x, i) => Object.assign({}, x, { e: (sg.data[i + 1] ? Math.min(sg.data[i + 1].s, x.s + .5) : x.s + .25) })); replaceIn(tr, 'rhythm', L2, x => ({ type: 'rhythm', trackId: tr.id, tb: 'abs', s: x.s, d: Math.max(.04, x.e - x.s - .005), k: x.k, vel: /[DU]/.test(x.k) ? 110 : 86, src: 'ai', sug: true, conf: null, run: sg.run })); });
    else if (sg.kind === 'notes') S().tx('AI · notes', () => { const tr = trackOf('melody', 'Melody'); replaceIn(tr, 'note', sg.data.map(x => Object.assign({}, x, { e: x.s + x.d })), x => Object.assign({ type: 'note', trackId: tr.id, tb: 'abs', s: x.s, d: x.d, m: x.m, vel: 90, src: 'ai', conf: x.conf, run: sg.run }, x.str ? { str: x.str, fret: x.fret, fi: x.fi } : C.ed.tabFor(x.m))); });
    else if (sg.kind === 'lyrics') S().tx('AI · lyrics', () => { const tr = trackOf('lyrics', 'Lyrics'); replaceIn(tr, 'lyric', sg.data.filter(l => l.t != null).map((l, i, arr) => ({ s: l.t, e: arr[i + 1] ? arr[i + 1].t - .05 : l.t + 3, text: l.text, syl: l.syl })), x => ({ type: 'lyric', trackId: tr.id, tb: 'abs', s: x.s, d: Math.max(.3, x.e - x.s), text: x.text, kind: 'line', syl: x.syl, src: 'ai', run: sg.run })); });
    else if (sg.kind === 'sections' || sg.kind === 'solos') S().tx('AI · sections', () => sg.data.forEach(x => { const clash = p.events.filter(e => e.type === 'section' && C.ev.s(e) < x.e && C.ev.e(e) > x.s); if (clash.some(e => manual(e) && protect)) { kept++; return; } clash.forEach(e => S().del(e.id)); S().add({ type: 'section', trackId: '_sections', tb: 'abs', s: x.s, d: x.e - x.s, name: x.name || 'Solo', kind: sg.kind === 'solos' ? 'solo' : 'custom', src: 'ai', run: sg.run }); applied++; }));
    else if (sg.kind === 'stems') { const data = AI.stemCache && AI.stemCache.get(sg.run); if (!data) { U().toast(ka() ? 'Stem-ების აუდიო ამ სესიაში აღარ არის — ანალიზი თავიდან გაუშვი.' : 'The stems\' audio is no longer in this session — run the analysis again.'); return; } const job = AI.jobs.find(j => j.id === sg.run) || { rs: 0, A0: 0 };
      for (const nm of Object.keys(data)) { const st = data[nm], b = E().ctx.createBuffer(2, st.L.length, st.rate); b.copyToChannel(st.L, 0); b.copyToChannel(st.R, 1); const a = await E().putBuffer(b, nm + ' (Spleeter).wav', { role: { vocals: 'vocals', drums: 'drums', bass: 'bass', other: 'other' }[nm] || 'other', derived: true });
        S().tx('AI · stem ' + nm, () => { S().setPath('assets', p.assets.concat([a]), 'assets'); const tr = S().addTrack({ kind: 'audio', role: a.role, name: nm + ' · AI', tb: 'abs' }); S().add({ type: 'audio', trackId: tr.id, tb: 'abs', s: job.rs + job.A0, d: a.dur, asset: a.id, off: 0, gain: 0, src: 'ai', name: a.name }); }); applied++; } E().sync(); }
    else if (sg.kind === 'tech') applied = 1;
    sg.status = 'accepted'; sg.result = { applied, kept }; U().toast(t('cpro.ai.kept', { a: applied, k: kept })); emit();
  };
  AI.reject = sg => { sg.status = 'rejected'; emit(); };

  /* ---------------- the AI Studio page ---------------- */
  function aiPage(el) {
    const page = {}; const p = P(), o = AI.opts;
    if (!document.getElementById('cpr-ai2-css')) document.head.append(h('style', { id: 'cpr-ai2-css', text: `.ai-chips{display:flex;flex-wrap:wrap;gap:6px}.ai-chip{display:inline-flex!important;align-items:center;gap:7px;border-radius:999px!important;padding:5px 12px 5px 9px!important;background:#17181C!important;border:1px solid #2E3036!important;color:var(--mut)!important}.ai-chip i{width:9px;height:9px;border-radius:50%;border:1.5px solid #55565C}.ai-chip.on{border-color:var(--c)!important;color:var(--fg)!important;background:rgba(216,165,115,.12)!important}.ai-chip.on i{background:var(--c);border-color:var(--c)}
.ai-no{margin-top:10px;font-size:11px;color:#8A8A93;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ai-nok{padding:2px 8px;border-radius:999px;border:1px dashed #3A3C42;color:#77787F;text-decoration:line-through;text-decoration-color:#55565C}` }));
    const drop = h('div', { class: 'cpr-note', style: 'text-align:center;border-style:dashed;padding:24px' }, [h('div', { style: 'font-size:15px;font-weight:650;margin-bottom:6px', text: t('cpro.ai.drop') }), h('div', { class: 'mut', text: 'WAV · FLAC · AIFF · MP3 · M4A · OGG' }), h('button', { style: 'margin-top:8px', text: t('cpro.ai.browse'), onclick: async () => { const fs = await U().pickFile('audio/*,.wav,.flac,.aif,.aiff,.mp3,.m4a,.ogg', true); for (const f of fs) await C.project.importAudio(f); U().go('arrange'); U().go('ai'); } })]);
    drop.ondragover = e => { e.preventDefault(); drop.style.borderColor = '#D7A574'; }; drop.ondragleave = () => { drop.style.borderColor = ''; }; drop.ondrop = async e => { e.preventDefault(); for (const f of [...e.dataTransfer.files]) await C.project.importAudio(f); U().go('arrange'); U().go('ai'); };
    const aSel = U().sel(p.assets.map(a => [a.id, a.name + (a.main ? ' ★' : '')]), o.asset || (p.assets.find(a => a.main) || {}).id || '', v => { o.asset = v; });
    const cb = k => { const c = h('input', { type: 'checkbox' }); c.checked = !!o[k] && !BLOCKED[k]; c.disabled = !!BLOCKED[k]; c.onchange = () => { o[k] = c.checked; PD.store.set('cpro.ai.opts', o); }; return h('label', { class: 'row', style: 'align-items:flex-start;' + (BLOCKED[k] ? 'opacity:.6' : '') }, [c, h('div', { class: 'col', style: 'gap:1px' }, [h('span', { text: t('cpro.ai.k.' + k) }), BLOCKED[k] ? h('small', { class: 'red', text: t('cpro.ai.blocked') + ' — ' + t(BLOCKED[k]) }) : k === 'sep' ? h('small', { class: 'mut', text: t('cpro.ai.sepNote') }) : k === 'rhythm' ? h('small', { class: 'mut', text: t('cpro.ai.dirNote') }) : k === 'keych' ? h('small', { class: 'mut', text: t('cpro.ai.why.keych') }) : null])]); };
    const quickRun = ks => { const keep = Object.assign({}, o); KINDS.forEach(k => { o[k] = ks.includes(k); }); AI.run(Object.assign({}, o)); Object.assign(o, keep); };
    const jobsBox = h('div', { class: 'col', style: 'gap:6px;padding:10px 12px' }), sugBox = h('div', { class: 'col', style: 'gap:8px' });
    /* what to analyse: one chip per engine that exists here; what has no model in the app is listed apart, never as a switch */
    const chip = k => { const b = h('button', { type: 'button', class: 'ai-chip' + (o[k] ? ' on' : ''), 'aria-pressed': String(!!o[k]), 'data-tip': k === 'sep' ? t('cpro.ai.sepNote') : k === 'rhythm' ? t('cpro.ai.dirNote') : k === 'keych' ? t('cpro.ai.why.keych') : '' }, [h('i'), h('span', { text: t('cpro.ai.k.' + k) })]); b.onclick = () => { o[k] = !o[k]; b.classList.toggle('on', o[k]); b.setAttribute('aria-pressed', String(o[k])); PD.store.set('cpro.ai.opts', o); }; return b; };
    const okK = KINDS.filter(k => !BLOCKED[k]), noK = KINDS.filter(k => BLOCKED[k]);
    const what = h('div', { style: 'padding:10px 12px' }, [h('div', { class: 'ai-chips' }, okK.map(chip)), noK.length ? h('div', { class: 'ai-no' }, [h('span', { text: (ka() ? 'ამ აპში ჯერ არ არის (მოდელი არ არსებობს): ' : 'Not in this app yet (no model): ') }), ...noK.map(k => h('span', { class: 'ai-nok', 'data-tip': t(BLOCKED[k]), text: t('cpro.ai.k.' + k) }))]) : null]);
    const src = U().panel(ka() ? 'წყაროები' : 'Sources', [U().field(t('cpro.ai.melSrc'), U().sel([['mix', t('cpro.ai.mix')], ['vocals', t('cpro.ai.stemVoc')], ['other', t('cpro.ai.stemOther')]], o.mel, v => { o.mel = v; })), U().field(t('cpro.ai.rhySrc'), U().sel([['mix', t('cpro.ai.mix')], ['other', t('cpro.ai.stemOther')], ['drums', 'Drums stem']], o.rhy, v => { o.rhy = v; })), drop]);
    const review = U().panel(t('cpro.ai.review'), [(() => { const c = h('input', { type: 'checkbox' }); c.checked = p.prefs.protect !== false; c.onchange = () => { p.prefs.protect = c.checked; }; return h('label', { class: 'row' }, [c, h('b', { text: '🔒 ' + t('cpro.ai.protect') })]); })(), h('small', { class: 'mut', text: t('cpro.ai.protectD') }), sugBox, h('button', { text: t('cpro.ai.applySel'), onclick: async () => { for (const s2 of p.ai.suggestions.filter(x => x.status === 'pending' && x._pick)) await AI.accept(s2); } })]); review._open = true;
    const ed = U().editor(el, { id: 'ai', w: 340, bar: [h('span', { class: 'cpe-t', text: t('cpro.ai.title') }), p.assets.length ? aSel : null, U().sel([['full', t('cpro.ai.full')], ['region', t('cpro.ai.region')]], o.scope, v => { o.scope = v; }),
        U().menuButton({ text: (ka() ? 'სწრაფი ანალიზი' : 'Quick analysis') + ' ▾', icon: 'ai' }, () => [{ label: ka() ? 'მხოლოდ აკორდები' : 'Chords only', run: () => quickRun(['chords', 'tempo']) }, { label: ka() ? 'მხოლოდ ტემპი' : 'Tempo only', run: () => quickRun(['tempo', 'meter']) }, { label: ka() ? 'მხოლოდ რითმი' : 'Rhythm only', run: () => quickRun(['tempo', 'rhythm']) }, { label: ka() ? 'მხოლოდ მელოდია' : 'Melody only', run: () => quickRun(['melody', 'tab']) }, { label: ka() ? 'მონიშნული მონაკვეთი' : 'Selected region', run: () => AI.run({ scope: 'region' }) }, { label: ka() ? 'პროექტის თავიდან ანალიზი' : 'Re-analyze project', run: () => AI.run({ scope: 'full' }) }])],
      barEnd: [h('button', { class: 'pri', type: 'button', text: t('cpro.ai.run'), onclick: () => AI.run() })],
      main: U().stack('ai', [p.assets.length ? null : { k: 'drop', title: t('cpro.ai.src'), el: h('div', { style: 'padding:12px' }, [drop]), h: 'auto' }, { k: 'what', title: t('cpro.ai.what'), el: what, h: 'auto' }, { k: 'jobs', title: t('cpro.ai.jobs'), el: jobsBox, fill: true, scroll: true }]),
      side: [review, U().panel(t('cpro.ai.compare'), [compare()]), p.assets.length ? src : null] });
    page._ed = ed;
    const paintJobs = () => { jobsBox.innerHTML = ''; if (!AI.jobs.length && p.ai.jobs.length) AI.jobs = p.ai.jobs.map(j => Object.assign({ steps: [], res: {} }, j));
      if (!AI.jobs.length) jobsBox.append(h('div', { class: 'mut', text: '—' }));
      AI.jobs.slice(0, 8).forEach(j => { const live = /^(queued|processing|separating|analyzing|generating)$/.test(j.status);
        jobsBox.append(h('div', { class: 'col', style: 'gap:4px;padding:8px;border:1px solid #2A2A2F;border-radius:7px;background:#17171A' }, [h('div', { class: 'row' }, [h('b', { text: t('cpro.st.' + j.status) + (j.stage && live ? ' · ' + t('cpro.ai.k.' + j.stage) : '') }), h('span', { class: 'sp' }), h('span', { class: 'mono dim', text: new Date(j.started).toLocaleTimeString() }), live ? h('button', { text: t('cpro.ai.cancel'), onclick: () => AI.cancel(j.id) }) : h('button', { text: t('cpro.ai.retry'), onclick: () => AI.retry(j.id) })]),
          live ? h('div', { style: 'height:6px;background:#26262B;border-radius:3px;overflow:hidden' }, [j.progress != null ? h('i', { style: 'display:block;height:100%;background:#D7A574;width:' + Math.round(j.progress * 100) + '%' }) : h('i', { class: 'cpr-indet', style: 'display:block;height:100%;width:30%;background:#D7A574;animation:cpInd 1.1s linear infinite' })]) : null,
          h('div', { class: 'row', style: 'flex-wrap:wrap;gap:4px' }, j.steps.map(s => h('span', { class: 'cpr-badge ' + (s.status === 'done' ? 'man' : s.status === 'failed' ? 'mic' : s.status === 'running' ? 'demo' : s.status === 'blocked' ? 'mic' : ''), 'data-tip': s.err || (s.ms ? s.ms + ' ms' : ''), text: t('cpro.ai.k.' + s.k) + ' · ' + (s.status === 'done' ? '✓' : s.status === 'failed' ? '✗' : s.status === 'blocked' ? '—' : s.status === 'running' ? (j.progress != null ? Math.round(j.progress * 100) + '%' : '…') : s.status) }))),
          j.error || j.steps.some(s => s.err) ? h('details', {}, [h('summary', { text: t('cpro.ai.err') }), h('pre', { style: 'white-space:pre-wrap;font-size:10.5px;color:#F2A49C;max-height:140px;overflow:auto', text: [j.error].concat(j.steps.filter(s => s.err).map(s => s.k + ': ' + s.err)).filter(Boolean).join('\n') })]) : null, j.status === 'failed' || j.status === 'cancelled' ? h('small', { class: 'mut', text: t('cpro.ai.partial') }) : null])); }); };
    const paintSug = () => { sugBox.innerHTML = ''; const L2 = p.ai.suggestions.filter(s => s.status === 'pending').slice(-30).reverse(); if (!L2.length) sugBox.append(h('div', { class: 'mut', text: t('cpro.ai.none') }));
      L2.forEach(s => { const c = h('input', { type: 'checkbox' }); c.onchange = () => { s._pick = c.checked; }; const d = s.summary || {};
        const txt = s.kind === 'tempo' ? d.lo + ' → ' + d.hi + ' BPM · ' + d.n + (ka() ? ' დარტყმა' : ' beats') + (d.agree != null ? ' · Studio F ' + d.agree : '') : s.kind === 'chords' ? d.n + (ka() ? ' აკორდი' : ' chords') + ' · ' + (ka() ? 'სანდოობა: template match' : 'confidence: template match') : s.kind === 'strokes' ? d.n + (ka() ? ' დარტყმა (↓↑ ნავარაუდევი)' : ' strokes (↓↑ suggested)') : s.kind === 'notes' ? d.n + (ka() ? ' ნოტი' : ' notes') + (d.out ? ' · ' + d.out + ' ✗' : '') : s.kind === 'meter' ? (d.compound ? d.beatsPerBar * 3 + '/8' : d.beatsPerBar + '/4') + ' · ' + (d.conf != null ? Math.round(d.conf * 100) + '%' : t('cpro.ai.unk')) : s.kind === 'key' ? d.key : s.kind === 'stems' ? d.names.join(' · ') : s.kind === 'tech' ? [C.fmt(d.dur), d.sr + ' Hz', d.ch + ' ch', 'peak ' + d.peak + ' dBFS', 'RMS ' + d.rms, d.lufs != null ? d.lufs + ' LUFS' : '', d.clipped ? d.clipped + ' clipped' : ''].filter(Boolean).join(' · ') : (d.n != null ? d.n : '');
        sugBox.append(h('div', { class: 'col', style: 'gap:4px;padding:8px;border:1px solid #2F2A3C;border-radius:7px;background:#1A1720' }, [h('div', { class: 'row' }, [c, h('span', { class: 'lbl', text: s.kind }), h('span', { class: 'sp' }), h('span', { class: 'dim mono', text: new Date(s.at).toLocaleTimeString() })]), h('b', { text: txt }), s.kind === 'tech' ? null : h('div', { class: 'row' }, [h('button', { class: 'pri', text: t('cpro.ai.accept'), onclick: () => AI.accept(s) }), h('button', { text: t('cpro.ai.reject'), onclick: () => AI.reject(s) })])])); }); };
    const un = AI.on(() => { paintJobs(); paintSug(); }); paintJobs(); paintSug(); page._un = un; return page;
  }
  function compare() {
    const p = P(), box = h('div', { class: 'col', style: 'gap:4px;max-height:220px;overflow:auto' }); const runs = p.ai.runs.slice(-8).reverse(); if (!runs.length) return h('div', { class: 'mut', text: '—' });
    const cur = { chords: p.events.filter(e => e.type === 'chord').length, strokes: p.events.filter(e => e.type === 'rhythm').length, notes: p.events.filter(e => e.type === 'note').length, manual: p.events.filter(e => e.edited || e.lock || (e.src && e.src !== 'ai')).length };
    box.append(h('div', { class: 'mono mut', text: (ka() ? 'ახლა: ' : 'Now: ') + Object.keys(cur).map(k => k + ' ' + cur[k]).join(' · ') }));
    runs.forEach(r => box.append(h('div', { class: 'mono', style: 'font-size:11px;padding:3px 0;border-bottom:1px solid #222', text: new Date(r.at).toLocaleString() + (r.partial ? ' (partial)' : '') + ' — ' + Object.keys(r.counts || {}).map(k => k + ' ' + r.counts[k]).join(' · ') + (r.kind ? r.kind + ' ' + r.n : '') })));
    return box;
  }
  let aiPg = null;
  C.ws.add('ai', { mount(el) { if (!document.getElementById('cpro-ai-css')) document.head.appendChild(h('style', { id: 'cpro-ai-css', text: '@keyframes cpInd{from{transform:translateX(-100%)}to{transform:translateX(340%)}}' })); aiPg = aiPage(el); }, unmount() { if (aiPg && aiPg._ed) aiPg._ed.unmount(); if (aiPg && aiPg._un) aiPg._un(); aiPg = null; } });

  /* ================= Lesson Builder ================= */
  const L = C.lesson = {};
  /** what the learner will see, checked: errors block publishing, warnings need a look */
  L.validate = () => {
    const p = P(), out = [], add = (lvl, key, ok, detail) => out.push({ lvl: ok ? 'ok' : lvl, key, detail: detail || '' }), m = p.meta;
    add('err', 'cpro.ls.v.title', !!((m.title.ka || '').trim() && (m.title.en || '').trim()));
    add('err', 'cpro.ls.v.cat', (m.cats || []).length > 0);
    const ch = p.events.filter(e => e.type === 'chord'), st = p.events.filter(e => e.type === 'rhythm'), nt = p.events.filter(e => e.type === 'note');
    add('err', 'cpro.ls.v.content', ch.length + st.length + nt.length > 0, ch.length + ' / ' + st.length + ' / ' + nt.length);
    const miss = p.assets.filter(a => a.missing); add('err', 'cpro.ls.v.audio', !miss.length, miss.map(a => a.name).join(', '));
    // the recording as placed on the timeline (regions: their start, trim and length), not the file's length from 0;
    // an event before it counts only when it is not a pickup marked as one
    const regs = p.events.filter(e => e.type === 'audio' && !e.muted), ca = regs.length ? Math.min(...regs.map(e => C.ev.s(e))) : 0, cb = regs.length ? Math.max(...regs.map(e => C.ev.e(e))) : Math.max(0, ...p.assets.map(a => a.dur || 0));
    const oobL = cb ? p.events.filter(e => ['chord', 'rhythm', 'note', 'lyric', 'section'].includes(e.type) && ((C.ev.s(e) < ca - .001 && !e.pickup) || C.ev.e(e) > cb + .5)).sort((a, b) => C.ev.s(a) - C.ev.s(b)) : [];
    add('warn', 'cpro.ls.v.bounds', !oobL.length, oobL.length ? oobL.length + ' · ' + C.fmt(ca) + '–' + C.fmt(cb) : ''); if (oobL.length) out[out.length - 1].items = oobL.map(e => ({ e, label: (S().track(e.trackId) ? (S().track(e.trackId).name || t('cpro.k.' + S().track(e.trackId).kind)) : (ka() ? 'ნაწილები' : 'Sections')) + ' · ' + t('cpro.ls.ev.' + e.type) + ' ' + (e.name || (e.k && C.STROKES[e.k] ? C.STROKES[e.k].sym : '') || (e.m != null ? PD.theory.name(e.m) : '') || e.text || '') + ' · ' + C.fmt(C.ev.s(e)) + '–' + C.fmt(C.ev.e(e)) + (C.ev.s(e) < ca ? ' ← ' + C.fmt(ca) : ' → ' + C.fmt(cb)) }));
    const T = tm(), bad = T.bad.length || T.tempos.some(x => !(x.bpm > 10 && x.bpm < 500)); add('err', 'cpro.ls.v.tempo', !bad, bad ? T.bad.length + ' anchors' : '');
    const unp = [...new Set(ch.filter(e => e.name && !(e.voicing || C.voicingsOf(e.name).length)).map(e => e.name))]; add('err', 'cpro.ls.v.chords', !unp.length, unp.join(', '));
    const tabErr = C.validateNotes ? C.validateNotes(nt).filter(x => x.lvl === 'err') : []; add('err', 'cpro.ls.v.tab', !tabErr.length, tabErr.slice(0, 3).map(x => x.msg).join(' · '));
    add('warn', 'cpro.ls.v.secs', p.events.some(e => e.type === 'section'), '');
    const pend = p.ai.suggestions.filter(s => s.status === 'pending').length; add('warn', 'cpro.ls.v.ai', !pend, pend ? pend + '' : '');
    const unc = st.filter(e => e.unconfirmed).length; add('warn', 'cpro.ls.v.unconf', !unc, unc ? unc + '' : '');
    const ty = C.typeOf ? C.typeOf(m.type) : m.type;
    if (st.some(e => !e.guide && e.k !== 'r') && !ch.length) add('err', 'cph.need.chord', false, st.length + '');
    if (ty === 'doli') { const dt = p.tracks.filter(x => x.kind === 'audio' && x.role === 'doli').map(x => x.id); add('warn', 'cph.v.doli', regs.some(e => dt.includes(e.trackId)), ''); }
    if (!p.assets.some(a => a.main && a.kind === 'audio') && regs.length) add('warn', 'cph.v.audioMix', false, regs.length + '');
    if (m.override) add('ok', 'cpa.v', true, (PD.i18n.pick(m.override.title || m.title) || p.id) + ' · ' + t('cpa.k.' + (m.override.kind === 'musiclib' ? 'musiclib' : 'lesson')));
    add('ok', 'cph.v.access', true, t(m.access === 'free' ? 'cph.acc.free' : 'cph.acc.premium'));
    add('ok', 'cph.v.assess', true, t('cph.as.' + ((m.assess || {}).timing || 'normal')) + ((m.assess || {}).tol ? ' · ±' + m.assess.tol + '¢' : ''));
    return out;
  };
  /** an event in the editor it belongs to: selected, the playhead on it, that workspace in front */
  L.openEvent = e => { const ws = { chord: 'chords', rhythm: 'rhythm', note: 'piano', lyric: 'arrange', section: 'arrange', marker: 'arrange' }[e.type] || 'arrange'; E().seek(C.ev.s(e)); C.sel.set([e.id]); U().go(ws); if (C.arr && C.arr.scrollTo) C.arr.scrollTo(C.ev.s(e)); };
  /** the learner's real lesson page with this draft; Creator Pro waits behind it */
  L.preview = async () => {
    const p = P(); if (!p || !PD.musicLib) return;
    const D = C.compile(p, { public: true }), audio = p.assets.find(a => a.main && a.kind === 'audio');
    const key = audio && C.eng.blobKey(p.id, audio.id);
    const reference = audio && await lessonRecording(p, audio).catch(() => null);
    if (P() !== p || document.getElementById('cpro-back')) return;
    const previewKey = reference?.rendered ? key + ':lesson-preview' : key;
    if (reference?.rendered) await PD.blobs.put(previewKey, reference.blob);
    const blob = reference?.blob;
    if (P() !== p || document.getElementById('cpro-back')) return;
    const keepPos = E().position(), keepWs = C.ws.active, keepSel = [...C.sel.ids];
    D.creator.preview = true;
    PD.store.set('ml.student', p.id);
    PD.musicLib.setPreview(p.id, D, { blobKey: blob ? previewKey : null, start: keepPos });
    E().pause(); C.ui.hide(); PD.app.go('lesson', p.id);
    const at = h('input', { type: 'text', value: C.fmt(keepPos), class: 'mono', style: 'width:96px;background:#1C1C20;color:#fff;border:1px solid #444;border-radius:5px;padding:3px 6px' }), ws = U().sel([['chords', t('cpro.ws.chords')], ['rhythm', t('cpro.ws.rhythm')], ['piano', t('cpro.ws.piano')], ['arrange', t('cpro.ws.arrange')], ['lesson', t('cpro.ws.lesson')]], keepWs === 'lesson' ? 'chords' : keepWs || 'arrange');
    const bar = h('div', { id: 'cpro-back', style: 'position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483000;background:#18181B;border:1px solid #D7A574;border-radius:12px;padding:8px 10px;display:flex;gap:8px;align-items:center;box-shadow:0 18px 50px rgba(0,0,0,.6);color:#F5F5F7;font:12px system-ui;max-width:94vw;flex-wrap:wrap' }, [h('b', { text: t('cpro.app') }), h('span', { style: 'color:#9A9AA3;max-width:360px', text: t('cpro.ls.previewNote') }), h('span', { text: t('cpro.ls.backAt') }), at, ws, h('button', { style: 'background:#D7A574;color:#18110C;border:0;border-radius:6px;padding:5px 10px;font-weight:650;cursor:pointer', text: t('cpro.ls.back'), onclick: () => { PD.practice.close(); bar.remove(); PD.musicLib.setPreview(p.id, null); if (reference?.rendered) PD.blobs.del(previewKey).catch(() => {}); PD.store.del('ml.student'); PD.lessons.reload(); C.ui.show(); const s = C.parseTime(at.value); if (s != null) { E().seek(s); if (at.value === C.fmt(keepPos) && keepSel.length) C.sel.set(keepSel.filter(id => S().ev(id))); else { const c = P().events.find(e => e.type === 'chord' && C.ev.s(e) <= s + .001 && C.ev.e(e) > s); if (c) C.sel.set([c.id]); } } U().go(ws.value); } })]);
    document.body.append(bar);
  };
  /** the recording the learner would get: there, a format every learner device plays, at most 50 MB (the bucket's limit) */
  const AUD_OK = ['mp3', 'm4a', 'aac', 'mp4', 'wav', 'flac'];
  async function lessonRecording(p, asset) {
    const regions = p.events.filter(e => e.asset === asset.id && e.type === 'audio' && !e.muted);
    if (!regions.length) return null;
    const region = regions[0], track = S().track(region.trackId);
    const original = regions.length === 1 && !track?.mute && Math.abs(C.ev.s(region)) < .0005 &&
      !(region.off || region.gain || region.fin || region.fout) && Math.abs(C.ev.d(region) - asset.dur) < .001;
    const ext = (asset.ext || ((asset.name || '').match(/\.([a-z0-9]{1,5})$/i) || [])[1] || '').toLowerCase();
    if (original) {
      let blob = await PD.blobs.get(C.eng.blobKey(p.id, asset.id)).catch(() => null);
      if (!blob && (asset.path || asset.playPath) && PD.cloud.storage) {
        blob = await PD.cloud.storage.read(asset.path || asset.playPath, 'creator-audio').catch(() => null);
      }
      return blob?.size ? { blob, ext, rendered: false } : null;
    }
    if (P() !== p || regions.every(e => S().track(e.trackId)?.mute)) return null;
    const only = new Set(regions.map(e => e.trackId));
    const to = Math.max(...regions.map(C.ev.e));
    const buffer = await E().render({ from: 0, to, sr: 44100, tail: 0, only, click: false, audioAsset: asset.id });
    return { blob: new Blob([E().wav(buffer, { bits: 16 })], { type: 'audio/wav' }), ext: 'wav', rendered: true };
  }
  async function publishAudio(p) {
    const a = p.assets.find(x => x.main && x.kind === 'audio') || null; if (!a) return { ok: false, why: t('cpro.ls.aud.noMain') };
    const recording = await lessonRecording(p, a).catch(() => null);
    if (!recording) return { ok: false, a, why: t('cpro.ls.aud.missing', { f: a.name }) };
    const { blob: b, ext } = recording;
    if (!AUD_OK.includes(ext)) return { ok: false, a, why: t('cpro.ls.aud.fmt', { f: a.name, x: ext || a.mime || '?' }) };
    if (b.size > 50 * 1024 * 1024) return { ok: false, a, why: t('cpro.ls.aud.big', { f: a.name, m: (b.size / 1048576).toFixed(1) }) };
    return { ok: true, a, b, ext };
  }
  let bundling = null;
  L.exportBundle = () => bundling || (bundling = exportBundle().finally(() => { bundling = null; }));
  async function exportBundle() {
    const p = P();
    if (!p || L.validate().some(x => x.lvl === 'err')) {
      U().toast(t('cpro.ls.blocked'));
      return false;
    }
    const a = p.assets.find(x => x.main && x.kind === 'audio');
    if (a && !p.meta.rights) {
      U().toast(t('cpro.ls.aud.rights'));
      return false;
    }
    const d = C.compile(p, { public: true });
    d.assets = [];
    delete d.creator.preview;
    const encoder = new TextEncoder(), files = [];
    try {
      if (a) {
        U().toast(t('cpro.ls.bundleWork'));
        const recording = await lessonRecording(p, a);
        if (!recording || !AUD_OK.includes(recording.ext)) {
          U().toast(t('cpro.ls.aud.missing', { f: a.name }));
          return false;
        }
        files.push(await C.zipFile('reference.' + recording.ext, recording.blob));
      }
      files.unshift({ name: 'lesson.json', data: encoder.encode(JSON.stringify(d)) });
      C.ui.download(C.zip(files), p.id + '.panduri-lesson.zip');
      U().toast(t('cpro.ls.bundleDone'));
      return true;
    } catch (e) {
      U().toast(t('cpro.err', { e: e.message || e }));
      return false;
    }
  }
  /** Publish: one at a time (a double click or a retry while it runs joins the same run) */
  let publishing = null, lastSnap = null;
  L.publish = () => publishing || (publishing = doPublish().finally(() => { publishing = null; }));
  L.isPublishing = () => !!publishing;
  async function doPublish() {
    const p = P(); if (!p) return false; const V = L.validate(); if (V.some(x => x.lvl === 'err')) { U().toast(t('cpro.ls.blocked')); return false; }
    if (!(PD.cloud && PD.cloud.configured && PD.cloud.user && PD.cloud.isOwner)) { U().toast(t('cpro.ls.needServer'), { ms: 6000 }); return false; }
    // the recording: checked before anything is written; publishing without it is an explicit choice
    let aud = null;
    if (p.lesson.publishAudio || p.meta.rights) {
      const chk = !p.meta.rights ? { ok: false, why: t('cpro.ls.aud.rights') } : await publishAudio(p);
      if (chk.ok) aud = chk;
      else { const v = await U().dialog({ title: t('cpro.ls.aud.title'), body: h('div', { class: 'col', style: 'gap:8px;max-width:520px' }, [h('p', { style: 'margin:0', text: chk.why }), h('p', { class: 'dim', style: 'margin:0', text: t('cpro.ls.aud.q') })]), buttons: [{ label: t('cpro.cancel'), value: null }, { label: t('cpro.ls.aud.without'), pri: true, value: 'without' }] }); if (v !== 'without') return false; }
    }
    if (!await U().confirm(t('cpro.ls.pubQ') + '\n\n' + t('cpro.ls.pubSum', { n: p.events.length, a: aud ? t('cpro.ls.pubWithA', { f: aud.a.name }) : t('cpro.ls.pubNoA') }), { ok: t('cpro.ls.publish') })) return false;
    if (P() !== p) return false;
    // 1 · the snapshot: this project saved to the account without the DAW project → its exact revision (a retry with nothing changed reuses it)
    let r = null;
    if (lastSnap && lastSnap.id === p.id && lastSnap.seq === S().seq && !S().dirty) r = lastSnap.rev;
    if (r == null) {
      if (!await C.project.save({ label: 'publish', noPro: true, quiet: true, requireCloud: true })) { const sy = C.project.syncOf() || {}, why = sy.msg || t('cpro.sync.s.' + (sy.state || 'error')); U().toast(t('cpro.ls.pubNoSave', { w: why }), { ms: 9000, action: sy.state === 'conflict' ? { label: t('cpro.sync.resolve'), run: () => C.project.resolve() } : null }); return false; }
      r = C.project.last.rev; lastSnap = { id: p.id, seq: S().seq, rev: r };
    }
    try {
      // 2 · the account holds exactly that revision
      const row = (await PD.cloud.db.select('song_lesson_drafts', { select: 'rev', id: 'eq.' + p.id }) || [])[0];
      if (!row || +row.rev !== +r) { lastSnap = null; U().toast(t('cpro.ls.pubMoved', { s: row ? row.rev : '—', r }), { ms: 9000 }); return false; }
      // 3 · the recording goes up before anything public changes
      let path = null; const keep = p.meta.keepAudio, keepA = keep && p.assets.find(a => a.id === keep.asset && a.main);
      if (!aud && keepA && keep.path) path = keep.path;   // the recording the app already plays (unchanged in this project)
      if (aud) { path = p.id + '/' + Date.now().toString(36) + '.' + aud.ext; try { await PD.cloud.storage.upload(path, aud.b, null, 'lesson-audio'); } catch (e) { U().toast(t('cpro.ls.pubAudioErr', { e: e.message || e }), { ms: 9000 }); return false; } }
      // 4 · publish: the server copies the draft's current revision; the published copy before it stays until this succeeds
      const pub = +await PD.cloud.db.rpc('song_lesson_publish', { p_id: p.id, p_note: 'Creator Pro', p_categories: p.meta.cats });
      if (pub !== +r) U().toast(t('cpro.ls.pubOther', { p: pub, r }), { ms: 9000 });
      // 5 · the recording joins the published lesson (or the lesson is published without one, as chosen)
      let attachErr = null; try { await PD.cloud.db.rpc('song_lesson_set_audio', { p_id: p.id, p_path: path }); } catch (e) { attachErr = e.message || String(e); }
      lastSnap = null;
      if (P() !== p) { await PD.musicLib?.loadPublished(); PD.lessons.reload(); return true; }
      S().tx('Published', () => { S().setPath('lesson.status', 'published'); S().setPath('lesson.publishedRev', pub); S().setPath('lesson.publishedAt', Date.now()); S().setPath('lesson.publishedAudio', path && !attachErr ? (aud ? aud.a.name : keepA.name) : null); });
      await C.project.save({ quiet: true, label: 'published' }); if (PD.musicLib && PD.musicLib.loadPublished) { await PD.musicLib.loadPublished(); PD.lessons.reload(); }
      if (attachErr && path) U().toast(t('cpro.ls.pubAttachErr', { r: pub, e: attachErr }), { ms: 10000 });
      else U().toast(path ? t('cpro.ls.pubDoneAudio', { r: pub, f: aud ? aud.a.name : keepA.name }) : t('cpro.ls.pubDoneNoAudio', { r: pub }), { ms: 6000 });
      return true;
    } catch (e) { U().toast(/PGRST20|relation|does not exist|404|42883|function/.test(e && (e.code || e.message) || '') ? t('cpro.ls.needServer') : t('cpro.err', { e: e.message || e }), { ms: 8000 }); return false; }
  }
  L.unpublish = async () => { if (!await U().confirm(ka() ? 'მოსწავლეებს ეს გაკვეთილი აღარ გამოუჩნდებათ (Draft რჩება). გავაგრძელო?' : 'Learners will no longer see this lesson (the draft stays). Continue?')) return; try { await PD.cloud.db.rpc('song_lesson_unpublish', { p_id: P().id }); S().setPath('lesson.status', 'unpublished'); if (PD.musicLib) { await PD.musicLib.loadPublished(); PD.lessons.reload(); } U().toast(t('cpro.ls.s.unpublished')); } catch (e) { U().toast(t('cpro.err', { e: e.message || e })); } };
  /** exercises from the project itself: the chords and their changes, the rhythm of each section, the melody, the solo, all together, slowly */
  L.generate = () => {
    const p = P(), ch = p.events.filter(e => e.type === 'chord').sort((a, b) => C.ev.s(a) - C.ev.s(b)), secs = p.events.filter(e => e.type === 'section'), out = [];
    const uniq = [...new Set(ch.map(e => e.name))]; if (uniq.length) out.push({ kind: 'chords', title: { ka: 'აკორდები: ' + uniq.join(' · '), en: 'Chords: ' + uniq.join(' · ') }, chords: uniq, changes: ch.slice(1).map((e, i) => ch[i].name + '→' + e.name).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8) });
    secs.forEach(s => { const a = C.ev.s(s), b = C.ev.e(s), st = p.events.filter(e => e.type === 'rhythm' && C.ev.s(e) >= a && C.ev.s(e) < b), nt = p.events.filter(e => e.type === 'note' && C.ev.s(e) >= a && C.ev.s(e) < b);
      if (st.length) out.push({ kind: 'rhythm', section: s.id, title: { ka: 'რითმი · ' + (s.name || ''), en: 'Rhythm · ' + (s.name || '') }, n: st.length, from: a, to: b });
      if (nt.length) out.push({ kind: s.kind === 'solo' ? 'solo' : 'melody', section: s.id, title: { ka: (s.kind === 'solo' ? 'სოლო · ' : 'მელოდია · ') + (s.name || ''), en: (s.kind === 'solo' ? 'Solo · ' : 'Melody · ') + (s.name || '') }, n: nt.length, from: a, to: b });
      if (s.practice && s.practice.slow) out.push({ kind: 'slow', section: s.id, title: { ka: 'ნელა · ' + (s.name || ''), en: 'Slowly · ' + (s.name || '') }, from: a, to: b, rates: [.6, .75, .9] }); });
    out.push({ kind: 'combined', title: { ka: 'მუსიკასთან ერთად', en: 'Play along with the music' } });
    S().setPath('lesson.exercises', out, 'meta'); return out;
  };
  function lessonPage(el) {
    const page = {}; const p = P(), m = p.meta, setM = (k, v) => S().setPath('meta.' + k, v);
    const txt = (v, on, multi) => { const i = h(multi ? 'textarea' : 'input', multi ? { rows: '3' } : { type: 'text' }); i.value = v || ''; i.onchange = () => on(i.value); return i; };
    const cats = h('div', { class: 'row', style: 'flex-wrap:wrap;gap:10px' }, ['songs', 'melodies', 'solos', 'teaching'].map(c => { const x = h('input', { type: 'checkbox' }); x.checked = (m.cats || []).includes(c); x.onchange = () => setM('cats', ['songs', 'melodies', 'solos', 'teaching'].filter(k => k === c ? x.checked : (P().meta.cats || []).includes(k))); return h('label', { class: 'row' }, [x, h('span', { text: { songs: ka() ? 'სიმღერები' : 'Songs', melodies: ka() ? 'მელოდიები' : 'Melodies', solos: ka() ? 'სოლოები' : 'Solos', teaching: ka() ? 'სწავლება' : 'Teaching' }[c] })]); }));
    const cover = h('div', { class: 'row' }, [m.cover ? h('img', { src: m.cover, style: 'width:64px;height:64px;border-radius:8px;object-fit:cover' }) : null, h('button', { text: t('cpro.ls.f.cover'), onclick: async () => { const [f] = await U().pickFile('image/*'); if (!f) return; const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(f); }); const c = document.createElement('canvas'), S2 = 512, k = Math.max(S2 / img.width, S2 / img.height); c.width = c.height = S2; c.getContext('2d').drawImage(img, (S2 - img.width * k) / 2, (S2 - img.height * k) / 2, img.width * k, img.height * k); setM('cover', c.toDataURL('image/jpeg', .8)); U().go('arrange'); U().go('lesson'); } })]);
    const meta = U().panel(t('cpro.ls.meta'), [h('div', { class: 'cpr-fr', style: 'grid-template-columns:1fr 1fr' }, [U().field(t('cpro.ls.f.titleKa'), txt(m.title.ka, v => setM('title', Object.assign({}, P().meta.title, { ka: v })))), U().field(t('cpro.ls.f.titleEn'), txt(m.title.en, v => setM('title', Object.assign({}, P().meta.title, { en: v })))), U().field(t('cpro.ls.f.author'), txt(m.author, v => setM('author', v))), U().field(t('cpro.ls.f.artist'), txt(m.artist, v => setM('artist', v))),
      U().field(t('cpro.ls.f.type'), U().sel((C.LESSON_TYPES || ['song', 'melody', 'solo', 'full']).map(k => [k, t('cpro.type.' + k)]), C.typeOf ? C.typeOf(m.type) : m.type, v => setM('type', v))), U().field(t('cph.as.timing'), (() => { const a = U().sel(['strict', 'normal', 'relaxed'].map(k => [k, t('cph.as.' + k)]), (m.assess || {}).timing || 'normal', v => setM('assess', Object.assign({}, P().meta.assess, { timing: v }))); a.setAttribute('data-tip', t('cph.as.D')); return a; })()), U().field(t('cph.as.tol'), U().sel([['', t('cph.as.tolApp')], ['25', '25'], ['35', '35'], ['50', '50']], String((m.assess || {}).tol || ''), v => setM('assess', Object.assign({}, P().meta.assess, { tol: v ? +v : null })))), U().field(t('cph.acc'), (() => { const a = U().sel([['premium', t('cph.acc.premium')], ['free', t('cph.acc.free')]], m.access === 'free' ? 'free' : 'premium', v => setM('access', v)); a.setAttribute('data-tip', t('cph.acc.D')); a.setAttribute('aria-label', t('cph.acc')); return a; })()), U().field(t('cpro.ls.f.level'), U().sel([[1, ka() ? 'დამწყები' : 'Beginner'], [2, ka() ? 'საშუალო' : 'Intermediate'], [3, ka() ? 'რთული' : 'Advanced']], m.level, v => setM('level', +v))), U().field(t('cpro.ls.f.genre'), txt(m.genre, v => setM('genre', v))), U().field(t('cpro.ls.f.key'), txt(m.key, v => { setM('key', v); setM('keyManual', true); })),
      U().field(t('cpro.ls.f.tuning'), h('span', { class: 'mono', text: PD.instrument.profile.strings.map(s => s.label).join(' · ') + ' · ' + PD.instrument.fretCount + (ka() ? ' ლადი' : ' frets') })), U().field(t('cpro.ls.f.tempo') + ' / ' + t('cpro.ls.f.meter'), h('span', { class: 'mono', text: tm().tempos.length + ' · ' + Math.round(tm().tempos[0].bpm) + (tm().tempos.length > 1 ? '…' : '') + ' BPM · ' + tm().sigs.map(s => s.num + '/' + s.den).join(', ') }))]),
      U().field(t('cpro.ls.f.descKa'), txt(m.desc.ka, v => setM('desc', Object.assign({}, P().meta.desc, { ka: v })), true)), U().field(t('cpro.ls.f.descEn'), txt(m.desc.en, v => setM('desc', Object.assign({}, P().meta.desc, { en: v })), true)), U().field(t('cpro.ls.f.cats'), cats), U().field(t('mlst.theory') + ' (ქართ. / Eng.)', h('div', { class: 'col' }, [txt((m.goals || {}).ka, v => setM('goals', Object.assign({}, P().meta.goals, { ka: v })), true), txt((m.goals || {}).en, v => setM('goals', Object.assign({}, P().meta.goals, { en: v })), true)])), U().field(t('cpro.ls.f.cover'), cover)]);
    const secBox = h('div'); const paintSecs = () => { secBox.innerHTML = ''; const L2 = P().events.filter(e => e.type === 'section').sort((a, b) => C.ev.s(a) - C.ev.s(b)); const tb = h('table', { class: 'cpr-tbl' }, [h('tr', {}, [ka() ? 'ნაწილი' : 'Section', ka() ? 'დასაწყისი' : 'Start', ka() ? 'დასასრული' : 'End', ka() ? 'ვარჯიში' : 'Practice', ''].map(x => h('th', { text: x })))]);
      L2.forEach(s => tb.append(h('tr', { class: C.sel.ids.has(s.id) ? 'sel' : '', onclick: () => C.sel.set([s.id]) }, [h('td', { text: (s.hard ? '★ ' : '') + (s.name || s.kind) }), h('td', { class: 'mono', text: C.fmt(C.ev.s(s)) }), h('td', { class: 'mono', text: C.fmt(C.ev.e(s)) }), h('td', { class: 'dim', text: Object.keys(s.practice || {}).filter(k => s.practice[k]).join(', ') || '—' }), h('td', {}, [h('button', { text: 'Loop', onclick: e => { e.stopPropagation(); E().setLoop(C.ev.s(s), C.ev.e(s), true); E().seek(C.ev.s(s)); } }), h('button', { text: ka() ? 'რედაქტირება' : 'Edit', onclick: e => { e.stopPropagation(); C.sel.set([s.id]); U().go('arrange'); U().layout.showRight = true; } })])])));
      secBox.append(tb, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: t('cpro.ls.addSec'), onclick: async () => { const T = E().T, n = await U().prompt(ka() ? 'ნაწილის სახელი' : 'Section name', 'Verse'); if (!n) return; S().tx('Add section', () => S().add({ type: 'section', trackId: '_sections', tb: 'abs', s: T.loop.a, d: Math.max(.5, T.loop.b - T.loop.a), name: n, kind: 'verse', practice: { chords: true, rhythm: true, loop: true } })); } }), h('button', { text: t('cpro.ls.addHard'), onclick: () => { const r = C.sel.range || { a: E().T.loop.a, b: E().T.loop.b }; S().tx('Hard passage', () => S().add({ type: 'section', trackId: '_sections', tb: 'abs', s: r.a, d: Math.max(.5, r.b - r.a), name: ka() ? 'რთული ადგილი' : 'Hard passage', kind: 'custom', hard: true, practice: { rhythm: true, loop: true, slow: true, mic: true } })); } })])); };
    const phrBtn = h('button', { text: t('cph.phr'), 'data-tip': t('cph.phrD'), onclick: () => { if (C.suggestPhrases) C.suggestPhrases(); } });
    const exBox = h('div', { class: 'col' }); const paintEx = () => { exBox.innerHTML = ''; (P().lesson.exercises || []).forEach(x => exBox.append(h('div', { class: 'row', style: 'padding:4px 0;border-bottom:1px solid #222' }, [h('span', { class: 'cpr-badge', text: x.kind }), h('span', { text: PD.i18n.pick(x.title) }), x.from != null ? h('button', { text: 'Loop', onclick: () => E().setLoop(x.from, x.to, true) }) : null])));
      const stages = ['intro', 'chords', 'rhythm', 'notes', 'phrases', 'hard', 'full', 'final'], cur = P().lesson.stages || (PD.musicLib && PD.musicLib.builderStages ? PD.musicLib.builderStages(C.compile(P())) : stages);
      exBox.append(h('div', { class: 'lbl', text: t('cpro.ls.stages') }), h('div', { class: 'row', style: 'flex-wrap:wrap;gap:8px' }, stages.map(s => { const c = h('input', { type: 'checkbox' }); c.checked = cur.includes(s); c.onchange = () => S().setPath('lesson.stages', stages.filter(k => k === s ? c.checked : (P().lesson.stages || cur).includes(k)), 'meta'); return h('label', { class: 'row' }, [c, h('span', { text: t('cr.b.' + s) })]); }))); };
    const lyrBox = h('div', { class: 'col' }); const paintLyr = () => { lyrBox.innerHTML = ''; const tr = P().tracks.find(x => x.kind === 'lyrics'), L2 = tr ? S().of(tr.id).filter(e => e.type === 'lyric') : [], ta = h('textarea', { rows: '4', placeholder: ka() ? 'ერთი სტრიქონი ერთ ხაზზე' : 'One line per row' }); ta.value = P().meta.lyricsText || '';
      lyrBox.append(ta, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: ka() ? 'ტექსტის შენახვა' : 'Save the text', onclick: () => setM('lyricsText', ta.value) }), h('button', { text: t('cpro.ls.lyrSpread'), onclick: () => { const lines = ta.value.split('\n').map(x => x.trim()).filter(Boolean); if (!lines.length) return; const T = E().T, a = T.loop.a, b = T.loop.b, d = (b - a) / lines.length, tr2 = tr || null; S().tx('Lyrics', () => { const t2 = tr2 || S().addTrack({ kind: 'lyrics', tb: 'abs' }); setM('lyricsText', ta.value); lines.forEach((l, i) => S().add({ type: 'lyric', trackId: t2.id, tb: 'abs', s: a + i * d, d: d * .95, text: l, kind: 'line', src: 'manual' })); }); } }), h('button', { text: ka() ? 'AI სინქრონი' : 'AI alignment', onclick: () => { setM('lyricsText', ta.value); U().go('ai'); } }), U().btn({ text: ka() ? 'სიტყვებად' : 'Into words', cmd: 'lyrics.splitWords' }), U().btn({ text: ka() ? 'მარცვლებად' : 'Into syllables', cmd: 'lyrics.splitSyl' })]), (() => { const k = h('div', { class: 'cpr-karaoke', style: 'font-size:16px;line-height:1.8;padding:8px;background:#121215;border-radius:8px;min-height:60px' }); lyrBox._k = k; return k; })()); lyrBox._L = L2; };
    const valBox = h('div', { class: 'col' }); const paintVal = () => { valBox.innerHTML = ''; const V = L.validate(), errs = V.filter(x => x.lvl === 'err'), warns = V.filter(x => x.lvl === 'warn');
      V.forEach(x => { valBox.append(h('div', { class: 'row', style: 'padding:3px 0' }, [h('span', { class: x.lvl === 'ok' ? 'grn' : x.lvl === 'err' ? 'red' : 'cu', text: x.lvl === 'ok' ? '✓' : x.lvl === 'err' ? '✗' : '!' }), h('span', { style: 'flex:1', text: t(x.key) }), h('span', { class: 'mono dim', style: 'font-size:10.5px;max-width:240px;overflow:hidden;text-overflow:ellipsis', title: x.detail, text: x.detail })]));
        (x.items || []).slice(0, 12).forEach(it => valBox.append(h('div', { class: 'row', style: 'padding:1px 0 1px 18px;font-size:11px' }, [h('span', { class: 'mono', style: 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', title: it.label, text: it.label }), h('button', { type: 'button', text: t('cpro.ls.openEd'), onclick: () => L.openEvent(it.e) })]))); });
      const rights = h('input', { type: 'checkbox' }); rights.checked = !!P().meta.rights; rights.onchange = () => { setM('rights', rights.checked); S().setPath('lesson.publishAudio', rights.checked, 'meta'); };
      const ack = h('input', { type: 'checkbox' }), pub = h('button', { class: 'pri', text: P().lesson.status === 'published' ? (ka() ? 'ახალი ვერსიის გამოქვეყნება' : 'Publish a new version') : t('cpro.ls.publish') }); pub.disabled = !!errs.length || (warns.length && !ack.checked); ack.onchange = () => { pub.disabled = !!errs.length || (warns.length && !ack.checked); };
      pub.onclick = async () => { if (L.isPublishing()) return; pub.disabled = true; pub.textContent = t('cpro.ls.publishing'); await L.publish(); paintVal(); };
      valBox.append(...[h('label', { class: 'row' }, [rights, h('span', { text: t('cpro.ls.rights') })]), warns.length ? h('label', { class: 'row' }, [ack, h('span', { text: t('cpro.ls.ackWarn') })]) : null, errs.length ? h('div', { class: 'cpr-note warn', text: t('cpro.ls.blocked') }) : null, h('div', { class: 'row', style: 'flex-wrap:wrap' }, [h('button', { text: t('cpro.ls.preview'), onclick: L.preview }), h('button', { text: t('cpro.ls.bundle'), disabled: !!errs.length, onclick: L.exportBundle }), pub, P().lesson.status === 'published' ? h('button', { class: 'danger', text: t('cpro.ls.unpublish'), onclick: L.unpublish }) : null]), P().lesson.publishedRev ? h('div', { class: 'mut', text: (ka() ? 'გამოქვეყნებული ვერსია: ' : 'Published revision: ') + P().lesson.publishedRev + (P().lesson.publishedAt ? ' · ' + new Date(P().lesson.publishedAt).toLocaleString() : '') }) : null].filter(Boolean)); };
    const stNow = C.statusOf ? C.statusOf(p.lesson.status) : p.lesson.status, status = U().sel([['draft', t('cph.st.draft')], ['review', t('cph.st.ready')]].concat(stNow === 'published' ? [['published', t('cph.st.published')]] : []).concat([['archived', t('cph.st.archived')]]), stNow === 'ready' ? 'review' : stNow, v => { if (v === 'published') return; if (C.project.archive) C.project.archive(P().id, v === 'archived'); S().setPath('lesson.status', v, 'meta'); });
    /* one part of the lesson at a time: details · sections and practice · lyrics · check and publish */
    if (!document.getElementById('cpr-ls-css')) document.head.append(h('style', { id: 'cpr-ls-css', text: '.ls-body{position:absolute;inset:0;overflow:auto;padding:16px 20px 40px}.ls-body>.ls-in{max-width:920px;margin:0 auto;display:flex;flex-direction:column;gap:14px}.ls-body .cpr-panel{background:transparent;border:0;border-radius:0}.ls-body .cpr-panel>.hd{background:transparent;border-bottom:1px solid var(--line);padding:6px 0}.ls-body .cpr-panel>.bd{padding:12px 0;overflow:visible}' }));
    const ov = m.override, ovNote = ov ? h('div', { class: 'cph-note', style: 'margin:0 0 12px;padding:10px 12px;border-radius:10px;border:1px solid rgba(215,165,116,.35);background:rgba(215,165,116,.08);font-size:12.5px;line-height:1.45', text: t('cpa.banner', { t: PD.i18n.pick(ov.title || m.title) || p.id }) }) : null;
    const tabs = { meta: [ovNote, meta].filter(Boolean), secs: [U().panel(t('cpro.ls.secs'), [secBox, h('div', { class: 'row', style: 'flex-wrap:wrap;margin-top:8px' }, [phrBtn, h('small', { class: 'dim', text: t('cph.phrD') })])]), U().panel(t('cpro.ls.ex'), [h('button', { text: t('cpro.ls.genEx'), onclick: () => { L.generate(); paintEx(); } }), exBox])], lyr: [U().panel(t('cpro.ls.lyrics'), [lyrBox])], pub: [U().panel(t('cpro.ls.check'), [valBox]), U().panel(t('cph.rend'), [h('p', { class: 'dim', style: 'margin:0 0 8px', text: t('cph.rendD') }), h('button', { text: t('cph.rend'), onclick: async e => { const b = e.currentTarget; b.disabled = true; try { if (C.flex && C.flex.renderLesson) await C.flex.renderLesson(); } finally { b.disabled = false; paintVal(); } } })])] };
    const body = h('div', { class: 'ls-in' }), show = k => { PD.store.set('cpro.ls.tab', k); body.innerHTML = ''; body.append(...tabs[k]); U().emit('lessonPane'); };
    const cur0 = PD.store.get('cpro.ls.tab', 'meta');
    const ed = U().editor(el, { id: 'lesson', bar: [h('span', { class: 'cpe-t', text: t('cpro.ls.title') }), U().seg([['meta', ka() ? 'დეტალები' : 'Details', 'lesson'], ['secs', ka() ? 'ნაწილები და ვარჯიში' : 'Sections & practice', 'marq'], ['lyr', ka() ? 'ტექსტი' : 'Lyrics', 'text'], ['pub', ka() ? 'შემოწმება და გამოქვეყნება' : 'Check & publish', 'check']], tabs[cur0] ? cur0 : 'meta', show)],
      barEnd: [(status.setAttribute('data-tip', t('cpro.ls.status')), status.setAttribute('aria-label', t('cpro.ls.status')), status), h('button', { type: 'button', text: t('cpro.ver.title'), onclick: () => C.project.versions && C.project.versions() }), h('button', { type: 'button', class: 'pri', text: t('cpro.ls.preview'), onclick: L.preview })],
      main: h('div', { class: 'ls-body' }, [body]) });
    show(tabs[cur0] ? cur0 : 'meta'); page._ed = ed;
    paintSecs(); paintEx(); paintLyr(); paintVal(); const un = S().on(f => { if (f.ev || f.meta || f.tempo) { paintSecs(); paintVal(); if (f.ev) paintLyr(); } });
    page._un = un; page._frame = pos => { const k = lyrBox._k; if (!k) return; const tr = P().tracks.find(x => x.kind === 'lyrics'), L2 = tr ? S().of(tr.id).filter(e => e.type === 'lyric') : [], cur = L2.find(e => C.ev.s(e) <= pos && C.ev.e(e) > pos); const key = cur ? cur.id + ':' + Math.floor(pos * 10) : ''; if (k._key === key) return; k._key = key; if (!cur) { k.textContent = ''; return; }
      const chT = P().tracks.find(x => x.kind === 'chords'), chordNow = chT && C.chordAt(chT.id, pos); k.innerHTML = ''; const syl = cur.syl && cur.syl.length ? cur.syl : null, text = cur.text || '';
      if (chordNow && !chordNow.gap) k.append(h('div', { class: 'cu', style: 'font-weight:700', text: chordNow.ev.name }));
      if (syl) { let last = 0; syl.forEach((s, i) => { const nx = syl[i + 1], part = text.slice(s.i, nx ? nx.i : text.length); k.append(h('span', { style: s.t != null && s.t <= pos ? 'color:#F3C89E' : 'color:#77777F', text: part })); last = i; }); } else { const words = text.split(' '), frac = (pos - C.ev.s(cur)) / Math.max(.01, C.ev.d(cur)), upto = Math.floor(frac * words.length); words.forEach((w, i) => k.append(h('span', { style: i <= upto ? 'color:#F3C89E' : 'color:#77777F', text: w + ' ' }))); } };
    return page;
  }
  let lsPg = null;
  /* ================= the lesson's way, in the title bar =================
     From an empty project to a published lesson, in the order a teacher works. Each step reads the project itself (nothing is
     ticked by hand), opens the editor where it is done, and says what is missing. Steps the lesson type does not need are optional. */
  const FLOW = [['details', 'lesson'], ['audio', 'arrange'], ['tempo', 'beat'], ['chords', 'chords'], ['rhythm', 'rhythm'], ['melody', 'piano'], ['sections', 'lesson'], ['check', 'lesson'], ['publish', 'lesson']];
  function flowState(p) {
    const ty = p.meta.type || 'song', ev = k => p.events.filter(e => e.type === k), T = tm(), V = L.validate(), out = {};
    out.details = (p.meta.title.ka || '').trim() && (p.meta.title.en || '').trim() && (p.meta.cats || []).length ? ['done'] : ['todo', t('cpro.fl.d.details')];
    out.audio = !p.assets.length ? ['todo', t('cpro.fl.d.audio')] : p.assets.some(a => a.missing) ? ['err', p.assets.filter(a => a.missing).map(a => a.name).join(', ')] : ['done', p.assets.map(a => a.name).join(', ')];
    out.tempo = T.bad.length ? ['err', T.bad.length + ' anchors'] : (T.anchors.length || T.tempos.filter(x => !x.anc).length > 1) ? ['done', T.anchors.length + ' anchors'] : ['opt', t('cpro.fl.d.tempo')];
    const ch = ev('chord'), unp = ch.filter(e => e.name && !(e.voicing || C.voicingsOf(e.name).length));
    const need = C.typeNeeds ? C.typeNeeds(ty) : { chords: ty === 'song' || ty === 'full', rhythm: ty === 'song' || ty === 'full', melody: ty === 'melody' || ty === 'solo' || ty === 'full' };
    out.chords = ch.length ? (unp.length ? ['err', [...new Set(unp.map(e => e.name))].join(', ')] : ['done', ch.length + '']) : (need.chords ? ['todo', ty === 'rhythm' || ty === 'doli' ? t('cph.need.chord') : t('cpro.fl.d.chords')] : ['opt']);
    out.rhythm = ev('rhythm').length ? ['done', ev('rhythm').length + ''] : (need.rhythm ? ['todo', t('cpro.fl.d.rhythm')] : ['opt']);
    const nt = ev('note'), te = C.validateNotes ? C.validateNotes(nt).filter(x => x.lvl === 'err') : [];
    out.melody = nt.length ? (te.length ? ['err', te.slice(0, 2).map(x => x.msg).join(' · ')] : ['done', nt.length + '']) : (need.melody ? ['todo', t('cpro.fl.d.melody')] : ['opt']);
    out.sections = ev('section').length ? ['done', ev('section').length + ''] : ['warn', t('cpro.fl.d.sections')];
    const errs = V.filter(x => x.lvl === 'err'), warns = V.filter(x => x.lvl === 'warn');
    out.check = errs.length ? ['err', errs.map(x => t(x.key)).join(' · ')] : warns.length ? ['warn', warns.map(x => t(x.key)).join(' · ')] : ['done'];
    out.publish = p.lesson.publishedRev ? ['done', p.lesson.status === 'published' ? '' : t('cpro.fl.d.changed')] : ['todo', errs.length ? t('cpro.fl.d.blocked') : t('cpro.fl.d.ready')];
    return out;
  }
  const lessonPane = { details: 'meta', sections: 'secs', check: 'pub', publish: 'pub' };
  L.openPane = pane => {
    PD.store.set('cpro.ls.tab', pane);
    U().go('lesson', true);
  };
  C.lessonFlow = host => {
    if (!host) return;
    let timer = 0;
    const buttons = FLOW.map(([key, workspace]) => h('button', {
      class: 'fl-st', type: 'button', 'data-step': key,
      onclick: () => {
        if (workspace === 'lesson') L.openPane(lessonPane[key]);
        else U().go(workspace);
      }
    }, [h('span', { class: 'dot', 'aria-hidden': 'true' }), h('span', { text: t('cpro.fl.' + key) })]));
    const paint = () => {
      const p = P();
      if (!p) { host.replaceChildren(); return; }
      if (!host.firstChild) host.append(...buttons);
      const state = flowState(p);
      const next = FLOW.findIndex(([key]) => ['todo', 'err'].includes(state[key][0]));
      const pane = PD.store.get('cpro.ls.tab', 'meta');
      const active = FLOW.flatMap(([key, workspace], i) => workspace === C.ws.active &&
        (workspace !== 'lesson' || lessonPane[key] === pane) ? [i] : []);
      const current = active.includes(next) ? next : (active[0] ?? -1);
      buttons.forEach((button, i) => {
        const key = FLOW[i][0], [status, detail] = state[key];
        const name = t('cpro.fl.' + key) + ' · ' + t('cpro.fl.s.' + status);
        button.className = 'fl-st fl-' + status + (i === current ? ' fl-on' : '') + (i === next ? ' fl-next' : '');
        button.setAttribute('aria-label', name);
        button.setAttribute('data-tip', detail ? name + ' — ' + detail : name);
        if (i === current) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
      });
    };
    const soon = () => { clearTimeout(timer); timer = setTimeout(paint, 150); };
    const un = [S().on(f => { if (!f.live) soon(); }), U().on(k => { if (k === 'ws' || k === 'project' || k === 'lessonPane') paint(); })];
    paint();
    host._un = () => { clearTimeout(timer); un.forEach(fn => fn()); };
    return host;
  };
  C.ws.add('lesson', { mount(el) { lsPg = lessonPage(el); }, unmount() { if (lsPg && lsPg._ed) lsPg._ed.unmount(); if (lsPg && lsPg._un) lsPg._un(); lsPg = null; }, frame(pos) { if (lsPg && lsPg._frame) lsPg._frame(pos); } });

  /* ---- lyrics: a line into words, words into syllables (Georgian syllables from the app's own rule) ---- */
  L.splitWords = () => { const evs = C.sel.events().filter(e => e.type === 'lyric' && (e.text || '').includes(' ')); S().tx('Split into words', () => evs.forEach(e => { const w = e.text.split(/\s+/).filter(Boolean), a = C.ev.s(e), d = C.ev.d(e), tot = w.reduce((x, y) => x + y.length, 0) || 1; let at = a; S().del(e.id); w.forEach(x => { const dd = d * x.length / tot; S().add({ type: 'lyric', trackId: e.trackId, tb: 'abs', s: at, d: dd * .96, text: x, kind: 'word', line: e.id, src: 'manual' }); at += dd; }); })); };
  L.splitSyl = () => { const evs = C.sel.events().filter(e => e.type === 'lyric'); S().tx('Split into syllables', () => evs.forEach(e => { const sy = (PD.musicLib && PD.musicLib.syllables ? PD.musicLib.syllables(e.text || '') : [{ s: e.text, i: 0 }]).filter(x => x.s.trim()); if (sy.length < 2) return; const a = C.ev.s(e), d = C.ev.d(e) / sy.length; S().del(e.id); sy.forEach((x, i) => S().add({ type: 'lyric', trackId: e.trackId, tb: 'abs', s: a + i * d, d: d * .95, text: x.s.trim(), kind: 'syl', line: e.line || e.id, src: 'manual' })); })); };
})();
