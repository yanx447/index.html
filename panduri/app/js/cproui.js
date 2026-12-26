/* =====================================================================
   PANDURI Creator Pro — the workspace shell.

   One full-window surface over the app (owner only, macOS / Windows
   desktop): header · view buttons and transport · lesson steps ·
   workspace · status bar.
   Commands are one registry: the menus,
   the Command Palette (⌘/Ctrl K), the context menus, the shortcuts and MIDI
   Learn all run the same command, so nothing is a button that does
   nothing. Shortcuts use the physical key (e.code), so they work on a
   Georgian keyboard layout too; while typing in a field none of them fire,
   and in "musical typing" the note keys never reach them.
   Panel sizes, what is shown and the layout presets are kept per device.
   ===================================================================== */
PD.i18n.add({
  'cpro.desk.projects': ['პროექტები', 'Projects'],
  'cpro.desk.tools': ['სტუდიის ხელსაწყოები', 'Studio tools'],
  'cpro.ov.title': ['სიმღერა მთლიანად', 'The whole song'], 'cpro.ov.tip': ['სიმღერა მთლიანად — დააჭირე ან გადაათრიე, რომ იქ გადახვიდე', 'The whole song — click or drag to move the playhead there'], 'cpro.ov.meter': ['Master — გამომავალი ხმის დონე', 'Master — output level'],
  'cpro.desk.toolsShort': ['ხელსაწყოები', 'Tools'],
  'cpro.desk.timeline': ['დროის ხაზი', 'Timeline'],
  'cpro.desk.melody': ['მელოდია', 'Melody'],
  'cpro.desk.layout': ['სამუშაო სივრცის განლაგება', 'Workspace layout'],
  'cpro.desk.focus': ['მთელი სივრცე დროის ხაზისთვის', 'Focus the timeline'],
  'cpro.desk.checklist': ['გაკვეთილის მომზადება', 'Lesson preparation'],
  'cpro.desk.export': ['გაკვეთილის ექსპორტი', 'Export lesson'],
  'cpro.desk.empty': ['გახსენი პროექტი ან დაიწყე ახალი გაკვეთილი', 'Open a project or start a new lesson'],
  'cpro.app': ['PANDURI CREATOR PRO', 'PANDURI CREATOR PRO'], 'cpro.exit': ['გასვლა', 'Exit workspace'], 'cpro.only': ['Creator Pro მხოლოდ აპის მფლობელისთვისაა, macOS-ისა და Windows-ის აპში.', 'Creator Pro is for the app\'s owner only, in the macOS and Windows app.'],
  'cpro.onlyDesk': ['Creator Pro კომპიუტერის აპისთვისაა (macOS · Windows). ტელეფონზე და ტელევიზორში მოსწავლეები მხოლოდ გამოქვეყნებულ გაკვეთილებს ხედავენ.', 'Creator Pro is made for the computer app (macOS · Windows). On phones and TVs learners only see published lessons.'],
  'cpro.ws.arrange': ['Arrangement', 'Arrangement'], 'cpro.ws.rhythm': ['რითმი', 'Rhythm'], 'cpro.ws.piano': ['Piano Roll', 'Piano Roll'], 'cpro.ws.chords': ['აკორდები', 'Chords'], 'cpro.ws.beat': ['Beat Mapping', 'Beat Mapping'], 'cpro.ws.mixer': ['მიქსერი', 'Mixer'],
  'cpro.ws.ai': ['AI Studio', 'AI Studio'], 'cpro.ws.sampler': ['ინსტრუმენტები', 'Instruments'], 'cpro.ws.lesson': ['გაკვეთილი', 'Lesson'], 'cpro.ws.export': ['ექსპორტი', 'Export'], 'cpro.ws.settings': ['პარამეტრები', 'Settings'],
  'cpro.m.file': ['ფაილი', 'File'], 'cpro.m.edit': ['რედაქტირება', 'Edit'], 'cpro.m.track': ['ტრეკი', 'Track'], 'cpro.m.audio': ['აუდიო', 'Audio'], 'cpro.m.midi': ['MIDI', 'MIDI'], 'cpro.m.rhythm': ['რითმი', 'Rhythm'], 'cpro.m.chords': ['აკორდები', 'Chords'], 'cpro.m.tempo': ['ტემპი', 'Tempo'], 'cpro.m.view': ['ხედი', 'View'], 'cpro.m.tools': ['ხელსაწყოები', 'Tools'], 'cpro.m.window': ['ფანჯარა', 'Window'], 'cpro.m.help': ['დახმარება', 'Help'],
  'cpro.set.search': ['პარამეტრის ძებნა', 'Search settings'], 'cpro.set.found': ['ძებნა: „{q}“', 'Search: “{q}”'], 'cpro.set.none': ['ვერაფერი მოიძებნა.', 'Nothing found.'],
  'cpro.tr.play': ['დაკვრა (Space)', 'Play (Space)'], 'cpro.tr.pause': ['პაუზა (Space)', 'Pause (Space)'], 'cpro.tr.starting': ['აუდიო ირთვება', 'Starting audio'], 'cpro.tr.stall': ['აუდიო მოწყობილობა არ პასუხობს', 'Audio device not responding'], 'cpro.tr.noStart': ['აუდიო ვერ ჩაირთო', 'Audio did not start'], 'cpro.tr.loading': ['ჩანაწერი იტვირთება', 'loading the recording'],
  'cpro.tr.noStartLong': ['აუდიო ვერ ჩაირთო (მდგომარეობა: {s}). შეამოწმე გამოსასვლელი მოწყობილობა ან დააჭირე თავიდან.', 'Audio did not start (state: {s}). Check the output device or press Play again.'], 'cpro.tr.stallLong': ['აუდიო მოწყობილობის საათი გაჩერდა (მდგომარეობა: {s}) — გამოსასვლელი გაითიშა ან იძინებს. ვცდი ხელახლა ჩართვას.', 'The audio device clock stopped (state: {s}) — the output was disconnected or is asleep. Trying to wake it.'], 'cpro.tr.audioSet': ['აუდიოს პარამეტრები', 'Audio settings'], 'cpro.tr.reconnect': ['აუდიოს ხელახლა მიერთება', 'Reconnect audio'], 'cpro.tr.loadingLong': ['ჩანაწერი ჯერ იტვირთება — ჩაირთვება, როგორც კი მზად იქნება.', 'The recording is still loading — it joins as soon as it is ready.'],
  'cpro.tr.time': ['დრო · წამი', 'Time · seconds'], 'cpro.tr.bbt': ['ტაქტი · დარტყმა · tick', 'Bars · beats · ticks'], 'cpro.tr.tempo': ['ტემპი', 'Tempo'], 'cpro.tr.meter': ['ზომა', 'Meter'], 'cpro.tr.snap': ['Snap', 'Snap'], 'cpro.tr.speed': ['სიჩქარე', 'Speed'], 'cpro.tr.speedTip': ['Varispeed: ტემპთან ერთად ბგერის სიმაღლეც იცვლება (მოსწავლის ნელი ვარჯიში სიმაღლეს ინარჩუნებს).', 'Varispeed: the pitch changes with the speed (the learner\'s slow practice keeps the pitch).'],
  'cpro.tr.midiIn': ['MIDI შემავალი', 'MIDI input'], 'cpro.tr.audioIn': ['აუდიო შემავალი', 'Audio input'], 'cpro.tr.dsp': ['Scheduler-ის მარაგი', 'Scheduler headroom'], 'cpro.tr.dspTip': ['ბრაუზერი DSP-ის დატვირთვას არ აჩვენებს; აქ ჩანს, რამდენით გვიანდება ყველაზე ცუდი scheduler tick (ms).', 'The browser does not expose DSP load; this shows the worst scheduler lateness (ms).'],
  'cpro.st.saved': ['შენახულია', 'Saved'], 'cpro.st.unsaved': ['შეუნახავი', 'Unsaved'], 'cpro.st.saving': ['ინახება…', 'Saving…'], 'cpro.st.local': ['ამ კომპიუტერზე', 'On this computer'], 'cpro.st.cloud': ['ანგარიშში', 'In the account'],
  'cpro.save': ['შენახვა', 'Save'], 'cpro.preview': ['მოსწავლის თვალით', 'Preview'], 'cpro.commands': ['ბრძანებები', 'Commands'], 'cpro.cycle': ['Cycle', 'Cycle'], 'cpro.follow': ['მიყოლა', 'Follow'], 'cpro.tracks': ['ტრეკები', 'Tracks'], 'cpro.inspector': ['Inspector', 'Inspector'], 'cpro.editor': ['რედაქტორი', 'Editor'], 'cpro.resetLayout': ['განლაგების აღდგენა', 'Reset layout'],
  'cpro.menu': ['მენიუ', 'Menu'], 'cpro.more': ['სხვა', 'More'], 'cpro.library': ['ბიბლიოთეკა', 'Library'], 'cpro.panels': ['სამუშაო პანელები', 'Workspace panels'], 'cpro.backMenu': ['მთავარ მენიუში დაბრუნება', 'Back to main menu'],
  'cpro.tr.tools': ['დაკვრის პარამეტრები', 'Playback options'],
  'cpro.status.samples': ['ჩატვირთული ჩანაწერები · ✗ — ნოტები, რომლებიც ვერ დაიკრა', 'Recordings loaded · ✗ — notes that could not play'],
  'cpro.session': ['სესია', 'Session'], 'cpro.noSel': ['არაფერია მონიშნული', 'No selection'], 'cpro.nSel': ['მონიშნულია {n}', '{n} selected'], 'cpro.engine': ['Web Audio · {sr} Hz · {lat} ms', 'Web Audio · {sr} Hz · {lat} ms'], 'cpro.ppq': ['MIDI · 960 PPQ', 'MIDI · 960 PPQ'],
  'cpro.pal.ph': ['ბრძანების ძებნა…', 'Search a command…'], 'cpro.pal.none': ['ვერაფერი მოიძებნა', 'Nothing found'], 'cpro.cancel': ['გაუქმება', 'Cancel'], 'cpro.ok': ['კარგი', 'OK'], 'cpro.apply': ['გამოყენება', 'Apply'], 'cpro.close': ['დახურვა', 'Close'], 'cpro.discard': ['არ შეინახოს', 'Discard'],
  'cpro.unsavedQ': ['პროექტში შეუნახავი ცვლილებებია. შევინახო?', 'The project has unsaved changes. Save them?'], 'cpro.undone': ['გაუქმდა: {l}', 'Undone: {l}'], 'cpro.redone': ['დაბრუნდა: {l}', 'Redone: {l}'], 'cpro.undo': ['Undo', 'Undo'],
  'cpro.loading': ['იტვირთება…', 'Loading…'], 'cpro.err': ['შეცდომა: {e}', 'Error: {e}'], 'cpro.ctxResume': ['ხმის ჩასართავად დააჭირე ნებისმიერ ადგილას', 'Click anywhere to enable sound'],
  'cpro.L.title': ['განლაგება', 'Layout'], 'cpro.L.default': ['სტანდარტული', 'Default'], 'cpro.L.edit': ['რედაქტირება', 'Editing'], 'cpro.L.mix': ['მიქსი', 'Mixing'], 'cpro.L.record': ['ჩაწერა', 'Recording'], 'cpro.L.save': ['განლაგების შენახვა', 'Save layout'],
  'cpro.k.title': ['კლავიატურის Shortcut-ები', 'Keyboard shortcuts'], 'cpro.k.search': ['ძებნა', 'Search'], 'cpro.k.press': ['დააჭირე ახალ კომბინაციას… (Esc — გაუქმება)', 'Press the new keys… (Esc cancels)'], 'cpro.k.conflict': ['{k} უკვე აქვს: {c}. შევცვალო?', '{k} is already used by: {c}. Reassign?'],
  'cpro.k.clear': ['წაშლა', 'Clear'], 'cpro.k.reset': ['ყველას აღდგენა', 'Reset all'], 'cpro.k.preset': ['Preset', 'Preset'], 'cpro.k.import': ['იმპორტი', 'Import'], 'cpro.k.export': ['ექსპორტი', 'Export'], 'cpro.k.none': ['—', '—'],
  'cpro.p.default': ['PANDURI (ნაგულისხმევი)', 'PANDURI (default)'], 'cpro.p.logic': ['Logic-ის სტილი', 'Logic style'], 'cpro.p.fl': ['FL Studio-ს სტილი', 'FL Studio style'], 'cpro.p.pt': ['Pro Tools-ის სტილი', 'Pro Tools style'], 'cpro.p.custom': ['საკუთარი', 'Custom'],
  'cpro.typing': ['მუსიკალური ბეჭდვა (კლავიატურა = MIDI)', 'Musical typing (keyboard = MIDI)'], 'cpro.typingOn': ['კლავიატურა ახლა MIDI-ა: A S D F G H J … · Z/X ოქტავა', 'The keyboard is now MIDI: A S D F G H J … · Z/X octave'],
  /* command categories */
  'cpro.cat.file': ['ფაილი', 'File'], 'cpro.cat.edit': ['რედაქტირება', 'Edit'], 'cpro.cat.transport': ['Transport', 'Transport'], 'cpro.cat.view': ['ხედი', 'View'], 'cpro.cat.track': ['ტრეკი', 'Track'], 'cpro.cat.tools': ['ხელსაწყო', 'Tool'], 'cpro.cat.rhythm': ['რითმი', 'Rhythm'], 'cpro.cat.chords': ['აკორდები', 'Chords'], 'cpro.cat.tempo': ['ტემპი', 'Tempo'], 'cpro.cat.midi': ['MIDI', 'MIDI'], 'cpro.cat.audio': ['აუდიო', 'Audio'], 'cpro.cat.ws': ['სამუშაო სივრცე', 'Workspace'], 'cpro.cat.ai': ['AI', 'AI'], 'cpro.cat.lesson': ['გაკვეთილი', 'Lesson'], 'cpro.cat.help': ['დახმარება', 'Help']
});
PD.cpro = PD.cpro || {};
(() => {
  const C = PD.cpro, h = PD.h, t = (k, v) => PD.i18n.t(k, v), mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const ui = C.ui = {}; let root = null, main = null, raf = 0, active = null, opened = false;

  /* ================= who may open it ================= */
  const platform = () => window.Capacitor && window.Capacitor.getPlatform ? window.Capacitor.getPlatform() : 'web';
  C.desktop = () => platform() === 'electron' || (platform() === 'web' && !PD.device.mobile && !PD.device.tablet && /Mac|Win|Linux|X11|CrOS/.test(navigator.userAgent) && !/TV|Tizen|WebOS|SMART-TV|Android/.test(navigator.userAgent));
  C.allowed = () => !!(PD.cloud && PD.cloud.isOwner) && C.desktop();

  /* ================= styles ================= */
  function css() {
    if (document.getElementById('cpro-css')) return;
    document.head.appendChild(h('style', { id: 'cpro-css', text: `
.cpro{--bg:#11100F;--bg2:#181716;--panel:#1E1D1C;--el:#282726;--line:#323130;--c:#D7A574;--c2:#F3C89E;--fg:#F3F2EF;--mut:#A4A8B1;--dim:#7F8590;--red:#FF655B;--grn:#57BD83;--blu:#91B5D7;--vio:#B3A0DC;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
position:fixed;inset:0;z-index:2147483000;background:var(--bg);color:var(--fg);font:12px/1.4 -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans Georgian',Inter,Arial,sans-serif;display:grid;grid-template-rows:auto auto auto minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr);overflow:hidden;user-select:none;-webkit-user-select:none;animation:cpIn .22s ease}
@keyframes cpIn{from{opacity:0;transform:scale(.995)}to{opacity:1;transform:none}}
.cpro *{box-sizing:border-box}.cpro button,.cpro input,.cpro select,.cpro textarea{font:inherit;color:inherit}
.cpro button{background:var(--el);border:1px solid #333337;border-radius:6px;padding:4px 9px;cursor:pointer;transition:background .14s,border-color .14s,transform .1s,color .14s;white-space:nowrap;min-height:24px}
.cpro button:hover{background:#2E2D2C;border-color:#55505A}.cpro button:active{transform:scale(.97)}.cpro button:disabled{opacity:.35;cursor:not-allowed;transform:none}
.cpro button:focus-visible,.cpro input:focus-visible,.cpro select:focus-visible,.cpro textarea:focus-visible,.cpro [tabindex]:focus-visible{outline:2px solid var(--c);outline-offset:1px}
.cpro button.on,.cpro button[aria-pressed=true]{background:rgba(215,165,116,.18);border-color:var(--c);color:var(--c2)}.cpro button.pri{background:var(--c);color:#18110C;border-color:var(--c);font-weight:650}.cpro button.pri:hover{background:#EDBF91}
.cpro button.ghost{background:transparent;border-color:transparent}.cpro button.ghost:hover{background:#232327;border-color:#333337}.cpro button.danger{color:#FF8A82}.cpro button.ico{width:28px;height:26px;padding:0;display:inline-grid;place-items:center}
.cpro input:not([type=range]):not([type=checkbox]):not([type=radio]),.cpro select,.cpro textarea{background:#1C1C20;border:1px solid #333337;border-radius:5px;padding:4px 7px;min-height:24px;user-select:text;-webkit-user-select:text}
.cpro select{padding-right:4px}.cpro input[type=range]{accent-color:var(--c)}.cpro textarea{resize:vertical}
.cpro .mono{font-family:var(--mono);font-variant-numeric:tabular-nums}.cpro .mut{color:var(--mut)}.cpro .dim{color:var(--dim)}.cpro .cu{color:var(--c)}.cpro .red{color:var(--red)}.cpro .grn{color:var(--grn)}
.cpro .row{display:flex;flex-direction:row;flex-wrap:nowrap;align-items:center;gap:6px;min-width:0}.cpro input[type=checkbox]{-webkit-appearance:checkbox;appearance:auto;width:14px;height:14px;min-height:0;border-radius:3px;background:none;box-shadow:none;border:0;margin:0;padding:0;accent-color:var(--c);flex:none;transition:none}.cpro input[type=checkbox]::before,.cpro input[type=checkbox]::after{content:none;display:none}.cpro input[type=range]{-webkit-appearance:auto;appearance:auto;height:16px;width:auto;background:transparent;accent-color:var(--c);min-width:40px;padding:0;margin:0}.cpro .tag{display:inline;padding:0;background:none;border-radius:0;border:0}.cpro label,.cpro table{width:auto;margin-inline:0}.cpro table.cpr-tbl{width:100%}.cpro h1,.cpro h2,.cpro h3{width:auto;margin-inline:0;font-family:inherit;letter-spacing:-.01em;color:inherit}.cpro small{font-size:11px}.cpro .sp{flex:1}.cpro .col{display:flex;flex-direction:column;gap:6px;min-width:0}.cpro .sep{width:1px;height:22px;background:#373635;margin:0 4px;flex:none}
.cpro svg.i{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none;vertical-align:middle}
.cpro .tag{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--c);font-weight:650}.cpro .lbl{font-size:10px;letter-spacing:.07em;text-transform:uppercase;color:var(--mut)}
.cpr-title{min-height:51px;display:flex;align-items:center;gap:15px;padding:0 14px;background:#1D1C1B;border-bottom:1px solid var(--line);-webkit-app-region:drag}
.cpr-title button{-webkit-app-region:no-drag}.cpr-title .brand{display:flex;align-items:center;gap:8px;flex:none;font-weight:700;white-space:nowrap}.cpr-title .brand .tag{color:var(--c);font-size:10px}.cpr-title .brand strong{font-size:14px;letter-spacing:-.02em}
.cpr-title .nm{display:flex;align-items:center;gap:8px;min-width:0;color:var(--fg)}.cpr-title .pn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.cpr-tr button.play.busy{animation:cpBusy .9s ease-in-out infinite alternate}@keyframes cpBusy{from{opacity:1}to{opacity:.45}}.cpr-status .sx.warn{color:#FF8A80}.cpc-q{width:100%;box-sizing:border-box;margin:0 0 8px;height:28px}.cpc-hit{display:block;margin:12px 0 4px;background:transparent!important;border:0!important;padding:0!important;color:var(--c2)!important;cursor:pointer;text-align:left}.cpr-title .cl{flex:none;height:22px;padding:0 8px;border-radius:11px;font-size:11px;border:1px solid var(--line);background:transparent;color:var(--mut);cursor:pointer;white-space:nowrap}.cpr-title .cl[data-s=synced]{color:#8FD19E;border-color:rgba(143,209,158,.35)}.cpr-title .cl[data-s=conflict],.cpr-title .cl[data-s=stale],.cpr-title .cl[data-s=error]{color:#FF8A80;border-color:rgba(255,138,128,.5)}.cpr-title .cl[data-s=offline],.cpr-title .cl[data-s=pending]{color:var(--c);border-color:rgba(215,165,116,.45)}.cpr-title .st{flex:none;color:var(--grn);font-size:11px}.cpr-title .st.dirty{color:var(--c)}
.cpw{position:fixed;z-index:2147483300;background:#191817;border:1px solid #3E3D3C;border-radius:12px;box-shadow:0 24px 70px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.4);display:flex;flex-direction:column;max-height:calc(100vh - 40px);max-width:calc(100vw - 20px);overflow:hidden;animation:cpPop .12s ease}
.cpw-h{display:flex;align-items:center;gap:8px;padding:7px 8px 7px 12px;background:linear-gradient(#292827,#1F1E1D);border-bottom:1px solid #31302F;cursor:grab;user-select:none;flex:none}.cpw-h:active{cursor:grabbing}.cpw-t{flex:1;font-weight:650;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cpw-x{width:24px;height:24px;min-height:0!important;padding:0!important;border-radius:6px!important;font-size:16px;line-height:1;background:transparent!important;border-color:transparent!important;color:#A1A1AA!important}.cpw-x:hover{background:#373635!important;color:#fff!important}
.cpw-b{overflow:auto;min-height:0}
.cpc{display:grid;grid-template-columns:200px minmax(0,1fr);height:100%;min-height:0}.cpc-nav{display:flex;flex-direction:column;gap:2px;padding:10px 8px;background:#151413;border-right:1px solid #2A2928;overflow:auto}
.cpc-nav button{display:flex!important;align-items:center;gap:9px;justify-content:flex-start;text-align:left;border:0!important;background:transparent!important;padding:7px 10px!important;border-radius:7px!important;color:#A1A1AA!important;min-height:0!important;font-size:12.5px}.cpc-nav button:hover{background:#1F1E1D!important;color:var(--fg)!important}.cpc-nav button.on{background:rgba(216,165,115,.14)!important;color:var(--c2)!important}.cpc-nav svg.i{width:15px;height:15px}
.cpc-pane{overflow:auto;padding:18px 22px 28px;min-width:0}.cpc-pane>h2{margin:0 0 4px;font-size:18px;letter-spacing:-.02em}.cpc-d{margin:0 0 12px;color:#8A8A93;font-size:12px}.cpc-body{display:flex;flex-direction:column;gap:12px}
.cpc-body .cpr-panel{background:transparent;border:0;border-radius:0}.cpc-body .cpr-panel>.hd{background:transparent;padding:6px 0;border-bottom:1px solid #2A2928}.cpc-body .cpr-panel>.bd{padding:10px 0;overflow:visible}
.cpc-row{display:flex;align-items:center;gap:16px;padding:10px 0;border-bottom:1px solid #222120}.cpc-l{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}.cpc-l b{font-weight:600;font-size:13px}.cpc-l small{color:#8A8A93;font-size:11.5px;line-height:1.4}.cpc-c{display:flex;align-items:center;gap:6px;flex:none}
.cpc-sw{width:38px!important;height:22px!important;min-height:0!important;padding:0!important;border-radius:999px!important;background:#2E2D2C!important;border:0!important;position:relative}.cpc-sw i{position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50%;background:#D4D4D8;transition:left .15s}.cpc-sw.on{background:var(--c)!important}.cpc-sw.on i{left:19px;background:#1A120B}
.cpc-info{font:12px var(--mono);color:#D4D4D8;background:#101114;border:1px solid #272625;border-radius:8px;padding:10px 12px;display:grid;grid-template-columns:auto 1fr;gap:4px 16px}.cpc-info span{color:#8A8A93}
.cpe{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);background:#0D0E11}
.cpe-bar{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px;padding:6px 10px;min-height:40px;box-sizing:border-box;border-bottom:1px solid var(--line);background:#181716;min-width:0}.cpe-side .row,.cpr-panel .row{flex-wrap:wrap}.cpe-bar>*{flex:none}.cpe-bar>.sp{flex:1 1 0}.cpe-bar .cpe-sep{width:1px;height:20px;background:#2E2D2C}
.cpe-bar .cpe-t{font-size:13px;font-weight:650;letter-spacing:-.01em;color:var(--fg);margin-right:4px}.cpe-bar .cpe-i{font:500 11.5px var(--mono);color:#D4D4D8;padding:5px 10px;border-radius:6px;background:#1F1E1D;white-space:nowrap}
.cpe-main{position:relative;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.cpe-side{position:relative;width:312px;border-left:1px solid var(--line);background:#111215;overflow:auto;display:flex;flex-direction:column;min-height:0}.cpe-side.hide{display:none}
.cpe-grip{position:absolute;left:0;top:0;bottom:0;width:5px;cursor:ew-resize;z-index:2}.cpe-grip:hover{background:rgba(216,165,115,.35)}
.cpe-sec{border-bottom:1px solid var(--line);flex:none}.cpe-sh{width:100%;display:flex!important;align-items:center;gap:7px;padding:9px 12px!important;border:0!important;border-radius:0!important;background:transparent!important;color:#D9D9DE!important;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;font-weight:650;text-align:left;min-height:0!important}
.cpe-sh:hover{background:#1A1918!important}.cpe-sh svg.i{width:13px;height:13px;transform:rotate(90deg);transition:transform .15s;color:#7C7D86}.cpe-sec.shut .cpe-sh svg.i{transform:none}.cpe-sh>span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cpe-sb{padding:2px 12px 12px;display:flex;flex-direction:column;gap:8px;min-width:0}.cpe-sec.shut .cpe-sb{display:none}.cpe-sb .row{flex-wrap:wrap}.cpe-sb .cpr-tbl{font-size:11px}
.cpe-seg{display:inline-flex;border:1px solid #323130;border-radius:7px;overflow:hidden}.cpe-seg button{border:0!important;border-radius:0!important;background:transparent!important;padding:0 11px!important;min-height:26px;color:var(--mut);display:inline-flex;align-items:center;gap:6px}.cpe-seg button+button{border-left:1px solid #323130!important}.cpe-seg button.on{background:rgba(216,165,115,.16)!important;color:var(--c2)}
.cpe-bar .pr-rec{background:rgba(239,98,98,.12);border-color:#6B2E2E;color:#EF8A8A;display:inline-flex;align-items:center;gap:6px}.cpe-bar .pr-rec.on{background:#EF6262;color:#1A0B0B;border-color:#EF6262;animation:recP 1s infinite}.cpe-tog.on{background:#262524;border-color:#3A3E46;color:var(--fg)}
.cpe-split{display:flex;flex-direction:column;min-height:0;flex:1}.cpe-pane{position:relative;min-height:0;display:flex;flex-direction:column}.cpe-pane.fill{flex:1 1 0}.cpe-ph{display:flex;align-items:center;gap:8px;padding:5px 12px;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#8A8A93;font-weight:650;border-top:1px solid var(--line);background:#151413;flex:none}.cpe-ph:first-child{border-top:0}.cpe-ph .sp{flex:1}
.cpe-hsplit{height:6px;cursor:ns-resize;background:#151413;border-top:1px solid var(--line);flex:none;position:relative}.cpe-hsplit::after{content:'';position:absolute;left:50%;top:2px;width:28px;height:2px;margin-left:-14px;border-radius:2px;background:#3E3D3C}.cpe-hsplit:hover::after{background:var(--c)}
.cpr-flow{display:flex;align-items:center;gap:4px;min-width:0;overflow-x:auto;padding:5px 14px;background:#161514;border-bottom:1px solid var(--line);scrollbar-width:thin}
.cpr-flow:empty{padding:0;border:0;overflow:hidden}.cpr-flow .fl-st{display:inline-flex;align-items:center;gap:6px;flex:none;padding:3px 8px;border:1px solid transparent;background:transparent;color:var(--mut)}
.cpr-flow{justify-content:space-between;padding-block:6px;background:#161514 linear-gradient(90deg,#3A3633,#3A3633) no-repeat center/calc(100% - 60px) 1px}.cpr-flow .fl-st{background:#161514;padding-inline:10px;border-radius:999px}.cpr-flow .fl-st:hover{background:#2a2928}
.cpr-flow .fl-st:hover{background:#2a2928;color:var(--fg)}.cpr-flow .dot{width:8px;height:8px;border:1px solid #75706A;border-radius:50%;flex:none}
.cpr-flow .fl-done .dot{border-color:#71c89b;background:#71c89b}.cpr-flow .fl-err .dot{border-color:#f78b82;background:#f78b82}.cpr-flow .fl-warn .dot{border-color:#e8c585;background:#e8c585}
.cpr-flow .fl-opt .dot{border-color:#57524D}.cpr-flow .fl-on{background:#29231f;color:var(--c2);border-color:#5d493b}.cpr-flow .fl-next:not(.fl-on){color:var(--c2)}.cpr-flow .fl-next:not(.fl-on) .dot{border-color:var(--c2)}
.cpr-title .brand{font-weight:750}.cpr-title .brand strong{font-size:16px}.cpr-title .nm{flex:1;align-items:flex-start;flex-direction:column;gap:2px}.cpr-title .pn{max-width:100%;font-size:15px;line-height:1.25}
.cpr-title .cpr-save-state{display:flex;align-items:center;gap:8px;font-size:10px}.cpr-title .cpr-save-state button.cl{height:auto;min-height:18px;line-height:1.15;padding:1px 7px}
.cpr-title .actions{display:flex;align-items:center;gap:6px;flex:none}.cpr-title .actions>button:not(.ico){display:inline-flex;align-items:center;gap:7px;height:32px;padding:0 13px;border-radius:7px}.cpr-title .actions>button:not(.ico) svg{flex:none}.cpr-title .actions .sep{width:1px;height:22px;background:#333231;margin:0 4px}
.cpr-title .cpr-projects{background:#262524;color:#e5ddd5;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 12px;flex:none}.cpr-title .cpr-review{background:#292827;color:#cce1d9;border-color:#3c5550}.cpr-title .cpr-deliver{background:transparent;border-color:#464449;color:var(--fg)}
.cpr-project-list{max-height:52vh;overflow:auto;min-width:0}.cpr-project-list>.row{min-width:0}.cpr-project-list b,.cpr-project-list small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cpr-start h2{font-size:20px;margin:0 0 10px}
@media (max-width:1080px){.cpr-title{gap:9px}.cpr-title .brand .tag{display:none}.cpr-title .actions .sep{display:none}.cpr-title .cpr-deliver .caption{display:none}}
@media (max-width:820px){.cpr-title .cpr-projects .caption,.cpr-title .cpr-review .caption,.cpr-title .save .caption{display:none}.cpr-flow{padding-inline:8px}}
.cpr-title{min-height:56px}.cpr-lead{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:15px}.cpr-title .actions{flex:1 1 0;justify-content:flex-end}.cpr-title .cpr-tabs{-webkit-app-region:no-drag}
.cpr-bar{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px;padding:7px 14px;background:linear-gradient(#1D1C1B,#171615);border-bottom:1px solid var(--line);min-width:0}
.cpr-tabs{display:flex;align-items:center;gap:2px;flex:none;padding:3px;border:1px solid #2C2B2A;border-radius:10px;background:#0E0D0C;box-shadow:inset 0 1px 3px rgba(0,0,0,.55)}
.cpr-tabs>button{position:relative;display:inline-grid;place-items:center;width:40px;height:36px;min-height:0;padding:0;border:1px solid transparent;border-radius:7px;background:transparent;color:#9C978F}
.cpr-tabs>button svg.i{width:20px;height:20px;stroke-width:1.6}.cpr-tabs>button:hover{background:#252321;border-color:#34312E;color:var(--fg)}
.cpr-tabs>button.on{background:linear-gradient(#3B2C1F,#271E16);border-color:#6E5037;color:var(--c2);box-shadow:0 0 12px rgba(215,165,116,.14)}
.cpr-tabs>button.on::after{content:'';position:absolute;left:11px;right:11px;bottom:3px;height:2px;border-radius:2px;background:var(--c);box-shadow:0 0 6px rgba(215,165,116,.8)}
.cpr-tabs .tsep{width:1px;height:24px;margin:0 4px;background:#2E2C2A;flex:none}
.cpr-ov{flex:1 1 0;min-width:140px;display:flex;align-items:stretch;gap:5px;height:46px;padding:3px;border:1px solid #2C2B2A;border-radius:10px;background:#0E0D0C;box-shadow:inset 0 1px 3px rgba(0,0,0,.55)}
.cpr-ov-in{position:relative;flex:1;min-width:0;border-radius:7px;overflow:hidden;cursor:pointer;background:linear-gradient(#15130F,#0A0908);touch-action:none}
.cpr-ov-cv{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}.cpr-ov-in>i{position:absolute;top:0;bottom:0;left:0;pointer-events:none}
.cpr-ov-done{width:0;background:linear-gradient(90deg,rgba(215,165,116,0),rgba(215,165,116,.13))}.cpr-ov-loop{background:rgba(215,165,116,.16);border-left:1px solid var(--c);border-right:1px solid var(--c)}
.cpr-ov-ph{width:2px;margin-left:-1px;background:#FFF;box-shadow:0 0 7px rgba(255,255,255,.55);will-change:transform}
.cpr-ov-s,.cpr-ov-t{position:absolute;pointer-events:none;font-size:10px;line-height:15px;padding:0 5px;border-radius:4px;background:rgba(10,9,8,.72);white-space:nowrap;max-width:60%;overflow:hidden;text-overflow:ellipsis}.cpr-ov-s{left:4px;top:3px;color:var(--c2);font-weight:650}.cpr-ov-s[hidden]{display:none}.cpr-ov-t{right:4px;bottom:3px;color:#E4DED5}
.cpr-ov-m{display:flex;gap:2px;width:13px;flex:none;padding:1px 0}.cpr-ov-m i{flex:1;position:relative;border-radius:2px;overflow:hidden;background:linear-gradient(to top,#8A6A42,#D9B074 62%,#F6E7CB 86%,#FF655B 95%)}.cpr-ov-m i::after{content:'';position:absolute;left:0;right:0;top:0;height:calc((1 - var(--v,0)) * 100%);background:#1C1A18}
.cpr-tr{display:flex;align-items:center;gap:10px;flex:none;margin-left:auto;min-width:0}.cpr-tr>*{flex:none}.cpr-tr .grp{display:flex;align-items:center;gap:4px}
.cpr-tr .keys{padding:3px;gap:3px;border:1px solid #2C2B2A;border-radius:10px;background:#0E0D0C;box-shadow:inset 0 1px 3px rgba(0,0,0,.55)}
.cpr-tr button.ico{width:38px;height:36px;border-radius:7px}.cpr-tr button.ico svg.i{width:18px;height:18px}.cpr-tr .keys button.ico{background:#1F1E1D;border-color:#2F2D2B}.cpr-tr .keys button.ico:hover{background:#2C2A28;border-color:#4A4540}
.cpr-tr button.rec{color:#E79591}.cpr-tr button.rec.on{background:rgba(255,69,58,.2);border-color:var(--red);color:var(--red);animation:recP 1s infinite}
@keyframes recP{50%{box-shadow:0 0 0 3px rgba(255,69,58,.18)}}.cpr-tr .keys button.play{width:52px;background:#423126;color:var(--c2);border-color:#624A36}.cpr-tr button.play svg.i{width:21px;height:21px}.cpr-tr .keys button.play.on{color:var(--grn);border-color:#2E6B41;background:rgba(48,209,88,.1)}
.cpr-clock{display:flex;align-items:stretch;gap:1px;border:1px solid #302F2E;border-radius:9px;background:#0E0D0C;overflow:hidden;box-shadow:inset 0 1px 3px rgba(0,0,0,.5)}
.cpr-lcd{display:flex;flex-direction:column;justify-content:center;gap:3px;height:44px;padding:5px 11px;cursor:text}.cpr-lcd+.cpr-lcd{border-left:1px solid #2A2928}.cpr-lcd:hover{background:#1A1918}
.cpr-lcd .lbl{font-size:9px;line-height:1;white-space:nowrap}.cpr-lcd input{background:transparent!important;border:0!important;padding:0!important;min-height:0!important;font:500 20px/1.1 var(--mono)!important;color:var(--fg);width:9.4ch;outline:none}.cpr-lcd.n input{width:5ch}.cpr-lcd.s input{width:3.6ch}.cpr-lcd.cu input{color:var(--c2)}
.cpr-lcd.pick{cursor:pointer}.cpr-lcd.pick select{max-width:86px;background:transparent!important;border:0!important;padding:0 2px 0 0!important;min-height:0!important;height:22px;font:500 16px/1.1 var(--mono)!important;color:var(--fg);cursor:pointer}
.cpr-led{width:7px;height:7px;border-radius:50%;background:#3D3C3B;display:inline-block;transition:background .06s}.cpr-led.on{background:var(--grn);box-shadow:0 0 6px var(--grn)}.cpr-led.rec{background:var(--red);box-shadow:0 0 6px var(--red)}
.cpr-viewpanels{display:flex;align-items:center;gap:3px}.cpr-viewpanels[hidden]{display:none}.cpr-viewpanels button{min-height:27px;padding:3px 7px;border-color:transparent;background:transparent;color:var(--mut)}.cpr-viewpanels button .caption{display:none}.cpr-viewpanels button[aria-pressed=true]{color:var(--c2);background:#282019;border-color:#5C412E}
@media (max-width:1439px){.cpr-title .brand .tag{display:none}.cpr-title .cpr-deliver .caption,.cpr-title .save .caption{display:none}.cpr-title .actions .sep{display:none}}
@media (max-width:1199px){.cpr-title .cpr-projects .caption,.cpr-title .cpr-review .caption{display:none}.cpr-lead{gap:9px}}
@media (max-width:1599px){.cpr-bar{column-gap:12px;padding-inline:12px}.cpr-tr{gap:7px}.cpr-tabs>button{width:36px}.cpr-lcd{padding-inline:9px}.cpr-lcd input{font-size:19px!important}.cpr-tr button.ico{width:36px}.cpr-tr .keys button.play{width:46px}.cpr-lcd.pick select{max-width:76px;font-size:15px!important}}
@media (max-width:1479px){.cpr-tr button.transport-skip{display:none}.cpr-lcd input{font-size:18px!important}.cpr-tr button.ico{width:34px}}
@media (max-width:1365px){.cpr-bar{column-gap:10px;padding-inline:10px}.cpr-tr{gap:6px}.cpr-tabs>button{width:33px;height:34px}.cpr-tabs>button svg.i{width:18px;height:18px}.cpr-lcd{padding-inline:7px}.cpr-lcd input{font-size:16px!important}.cpr-tr button.ico{width:32px;height:34px}.cpr-tr .keys button.play{width:40px}.cpr-lcd.pick select{font-size:14px!important;max-width:70px}}
@media (max-width:760px){.cpr-title,.cpr-bar{gap:8px;padding-inline:9px}.cpr-title .brand .tag,.cpr-title .actions .caption{display:none}.cpr-tabs>button{width:34px;height:32px}}
.cpr-main{position:relative;min-height:0;overflow:hidden;background:var(--bg)}
.cpr-status{height:24px;display:flex;align-items:center;gap:12px;padding:0 12px;background:#181716;border-top:1px solid var(--line);color:var(--mut);font-size:10.5px;white-space:nowrap;overflow:hidden}.cpr-status .dot{width:6px;height:6px;border-radius:50%;background:var(--grn);display:inline-block;margin-right:5px}.cpr-status .inputs{font-size:10px}.cpr-status .cyc{color:var(--c2)}
.cpr-pop{position:fixed;z-index:2147483600;background:#1B1B1F;border:1px solid #3B3A39;border-radius:8px;box-shadow:0 18px 50px rgba(0,0,0,.55);padding:4px;min-width:210px;max-height:80vh;overflow:auto;animation:cpPop .12s ease;font-size:12px}
@keyframes cpPop{from{opacity:0;transform:translateY(-3px) scale(.98)}to{opacity:1;transform:none}}
.cpr-pop .it{display:flex;align-items:center;gap:10px;padding:5px 10px;border-radius:5px;cursor:default;color:#E2E2E6;white-space:nowrap}.cpr-pop .it:hover,.cpr-pop .it.hl{background:rgba(215,165,116,.16);color:#fff}.cpr-pop .it.dis{opacity:.38;pointer-events:none}
.cpr-pop .it .k{margin-left:auto;padding-left:18px;font:10.5px var(--mono);color:var(--dim)}.cpr-pop .it .ck{width:12px;color:var(--c)}.cpr-pop .hr{height:1px;background:#302F2E;margin:4px 2px}.cpr-pop .hd{padding:6px 10px 3px;font-size:10px;letter-spacing:.07em;text-transform:uppercase;color:var(--dim)}
.cpr-tip{position:fixed;z-index:2147483646;pointer-events:none;background:#2D2C2B;color:#F0F0F2;border:1px solid #44444C;border-radius:6px;padding:5px 8px;font-size:11px;max-width:340px;box-shadow:0 8px 24px rgba(0,0,0,.4);animation:cpPop .1s ease;line-height:1.4}.cpr-tip kbd{font:10px var(--mono);color:var(--c2);margin-left:8px}
.cpr-scrim{position:fixed;inset:0;z-index:2147483500;background:rgba(0,0,0,.46);display:grid;place-items:center;animation:cpIn .14s ease}
.cpr-dlg{background:#18181B;border:1px solid #3D3C3B;border-radius:12px;box-shadow:0 30px 90px rgba(0,0,0,.6);width:min(560px,92vw);max-height:86vh;display:flex;flex-direction:column;overflow:hidden}
.cpr-dlg>header{padding:13px 16px 9px;font-size:14px;font-weight:650;display:flex;align-items:center;gap:8px}.cpr-dlg>.bd{padding:4px 16px 12px;overflow:auto;display:flex;flex-direction:column;gap:9px;user-select:text}.cpr-dlg>footer{padding:10px 16px;border-top:1px solid #2D2C2B;display:flex;gap:8px;justify-content:flex-end}
.cpr-pal{position:fixed;left:50%;top:12vh;transform:translateX(-50%);width:min(640px,92vw);z-index:2147483550;background:#19191C;border:1px solid #3C3A40;border-radius:12px;box-shadow:0 30px 90px rgba(0,0,0,.6);overflow:hidden;animation:cpPop .12s ease}
.cpr-pal input{width:100%;border:0!important;border-bottom:1px solid #31302F!important;border-radius:0!important;padding:13px 15px!important;font-size:15px!important;background:transparent!important;outline:none}
.cpr-pal .ls{max-height:52vh;overflow:auto;padding:5px}.cpr-pal .it{display:grid;grid-template-columns:1fr auto auto;gap:12px;align-items:center;padding:7px 10px;border-radius:6px;cursor:pointer}.cpr-pal .it.hl{background:rgba(215,165,116,.17)}.cpr-pal .it .cat{font-size:10.5px;color:var(--dim);text-transform:uppercase;letter-spacing:.05em}.cpr-pal .it kbd{font:11px var(--mono);color:var(--c2)}
.cpr-toast{position:fixed;left:50%;bottom:44px;transform:translateX(-50%);z-index:2147483640;background:#232327;border:1px solid #41403F;border-radius:9px;padding:8px 12px;display:flex;gap:12px;align-items:center;box-shadow:0 14px 40px rgba(0,0,0,.5);animation:cpPop .15s ease;max-width:80vw}
.cpr-panel{background:var(--panel);border:1px solid var(--line);border-radius:9px;min-width:0;display:flex;flex-direction:column;overflow:hidden}.cpr-panel>.hd{padding:8px 11px;border-bottom:1px solid var(--line);display:flex;align-items:center;gap:8px;background:#1B1B1F}.cpr-panel>.hd .tag{color:#D9D9DE}.cpr-panel>.bd{padding:10px;overflow:auto;min-height:0;display:flex;flex-direction:column;gap:8px}
.cpr-page{position:absolute;inset:0;overflow:auto;padding:14px 16px 30px;display:grid;gap:12px;align-content:start}.cpr-page>h1{margin:0;font-size:22px;letter-spacing:-.02em;font-weight:650}.cpr-page .sub{color:var(--mut);margin-top:-8px}
.cpr-grid2{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:12px;align-items:start}.cpr-grid2e{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:start}
@media (max-width:1180px){.cpr-grid2{grid-template-columns:1fr}.cpr-grid2e{grid-template-columns:1fr}}
.cpr-f{display:flex;flex-direction:column;gap:3px;font-size:11px;color:var(--mut);min-width:0}.cpr-f>input,.cpr-f>select,.cpr-f>textarea{color:var(--fg);width:100%}
.cpr-fr{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:7px}
.cpr-tbl{width:100%;border-collapse:collapse;font-size:11.5px}.cpr-tbl th{position:sticky;top:0;background:#1B1B1F;text-align:left;font-weight:600;color:var(--mut);font-size:10.5px;letter-spacing:.04em;padding:6px 8px;border-bottom:1px solid var(--line);z-index:1}
.cpr-tbl td{padding:3px 8px;border-bottom:1px solid #222226;white-space:nowrap}.cpr-tbl tr:hover td{background:#1D1D21}.cpr-tbl tr.sel td{background:rgba(215,165,116,.12)}.cpr-tbl td input,.cpr-tbl td select{min-height:21px!important;padding:1px 5px!important;width:100%;font:11.5px var(--mono)!important}
.cpr-note{background:#1E1A17;border:1px solid #3A2F26;border-radius:7px;padding:8px 10px;color:#D8C9BB;font-size:11.5px;line-height:1.5}.cpr-note.warn{background:#241A17;border-color:#5A3A2C;color:#F2C7B5}.cpr-note.ok{background:#152019;border-color:#24452F;color:#B6E3C3}
.cpr-badge{display:inline-block;font-size:9.5px;letter-spacing:.05em;text-transform:uppercase;padding:1px 5px;border-radius:4px;border:1px solid #3D3C3B;color:var(--mut)}.cpr-badge.ai{border-color:#5B4B8A;color:#C8B8F0}.cpr-badge.man{border-color:#3C6B4C;color:#9EE0B3}.cpr-badge.midi{border-color:#3D5B78;color:#A9CCEB}.cpr-badge.mic{border-color:#7A3D38;color:#F2A49C}.cpr-badge.imp{border-color:#5A5A60}.cpr-badge.demo{border-color:#7A5B2C;color:#F0C98A}
.cpr-split{position:absolute;z-index:6;background:transparent;transition:background .12s}.cpr-split:hover,.cpr-split.drag{background:rgba(215,165,116,.45)}.cpr-split.v{cursor:col-resize;width:5px;top:0;bottom:0;margin-left:-2px}.cpr-split.h{cursor:row-resize;height:5px;left:0;right:0;margin-top:-2px}
.cpr-empty{display:grid;place-items:center;color:var(--dim);padding:30px;text-align:center;gap:8px}
.cpr-kb{display:flex;position:relative;height:90px;user-select:none;touch-action:none}.cpr-kb .w{flex:1;background:linear-gradient(#F3F1EC,#D9D6CF);border:1px solid #8A8780;border-radius:0 0 5px 5px;margin-right:1px;color:#2A2622;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font:10px var(--mono);padding-bottom:4px;cursor:pointer}.cpr-kb .w.down{background:linear-gradient(#E9C79E,#D7A574)}
.cpr-kb .b{position:absolute;top:0;height:58%;background:linear-gradient(#2B2B2F,#111113);border:1px solid #000;border-radius:0 0 4px 4px;z-index:2;cursor:pointer}.cpr-kb .b.down{background:linear-gradient(#8E6A47,#5A4230)}.cpr-kb .w b{font-size:15px;line-height:1.1;font-family:inherit}
@media (prefers-reduced-motion:reduce){.cpro,.cpro .cpr-wsroot,.cpro .cpr-pop,.cpro .rec.on{animation:none!important}}
` }));
  }

  /* ================= icons ================= */
  const P_ = { play: '<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>', pause: '<path d="M8 5h3v14H8zM14 5h3v14h-3z" fill="currentColor" stroke="none"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" stroke="none"/>', rec: '<circle cx="12" cy="12" r="6.5" fill="currentColor" stroke="none"/>',
    start: '<path d="M5 5v14M19 5l-10 7 10 7z" fill="currentColor"/>', rew: '<path d="M11 6 4 12l7 6zM20 6l-7 6 7 6z" fill="currentColor"/>', fwd: '<path d="m13 6 7 6-7 6zM4 6l7 6-7 6z" fill="currentColor"/>', loop: '<path d="M17 2l4 4-4 4M21 6H7a4 4 0 0 0-4 4M7 22l-4-4 4-4M3 18h14a4 4 0 0 0 4-4"/>',
    click: '<path d="M9 3h6l3 18H6zM12 14l5-9"/>', count: '<path d="M4 6h3M4 12h5M4 18h7M15 6v12M15 6l4 4"/>', exp: '<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>', ptr: '<path d="m5 3 14 10-7 1-4 6z"/>', pen: '<path d="m4 20 4-1 12-12-3-3L5 16zM14 7l3 3"/>', eras: '<path d="m7 21-4-4 11-11 7 7-8 8zM3 17h8"/>', cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4"/>',
    glue: '<path d="M8 4v6a4 4 0 0 0 8 0V4M12 14v6"/>', marq: '<rect x="4" y="5" width="16" height="14" rx="1" stroke-dasharray="3 2"/>', hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6m0-1V3.5a1.5 1.5 0 0 1 3 0V11m0-6a1.5 1.5 0 0 1 3 0v7m0-3a1.5 1.5 0 0 1 3 0v5c0 4-3 7-7 7s-6-2-8-6l-2-4a1.5 1.5 0 0 1 2.6-1.4L8 13"/>', zoom: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M10 7v6M7 10h6"/>',
    fade: '<path d="M3 20 21 4M3 20h18"/>', vel: '<path d="M5 20V10M10 20V4M15 20v-7M20 20v-4"/>', auto: '<path d="M3 17l5-6 4 3 5-8 4 4"/><circle cx="8" cy="11" r="1.5"/><circle cx="17" cy="6" r="1.5"/>', beat: '<path d="M3 20h18M6 20V8M12 20V4M18 20V10"/><circle cx="12" cy="4" r="1.5"/>',
    arrange: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M8 4v16"/>', rhythm: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>', piano: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M12 4v16M17 4v16M9 4v9M14 4v9"/>',
    chords: '<path d="M5 3v18M12 3v18M19 3v18M3 7h18M3 12h18M3 17h18"/>', mixer: '<path d="M5 3v7m0 4v7M12 3v12m0 4v2M19 3v3m0 4v11"/><path d="M2 10h6v4H2zM9 15h6v4H9zM16 6h6v4h-6z"/>', ai: '<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>', sampler: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    lesson: '<path d="M12 5c-4-3-7-3-10-2v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-3-1-6-1-10 2v16"/>', export: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    undo: '<path d="M9 5 4 10l5 5M4 10h10a6 6 0 0 1 6 6"/>', redo: '<path d="m15 5 5 5-5 5m5-5H10a6 6 0 0 0-6 6"/>', lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/>', mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3"/>', key: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m3 0h2m3 0h2m2 0h1M5 13h2m3 0h2m3 0h2M8 16h8"/>',
    folder: '<path d="M3 6h7l2 3h9v11H3z"/>', search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/>', wave: '<path d="M3 12h2l2-7 3 14 4-17 3 14 2-4h2"/>', note: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/>', text: '<path d="M4 6h16M4 12h10M4 18h13"/>', chev: '<path d="m9 5 7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m4 12 5 5L20 6"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>' };
  Object.assign(P_, {
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    panelLeft: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    panelRight: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
    panelBottom: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18"/>',
  });
  ui.icon = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'i'); s.innerHTML = P_[n] || ''; return s; };

  /* ================= commands ================= */
  const CMDS = new Map();
  C.cmd = {
    add(d) { CMDS.set(d.id, d); },
    get: id => CMDS.get(id),
    all: () => [...CMDS.values()],
    label: d => typeof d.label === 'function' ? d.label() : t(d.label),
    enabled: d => !d.when || d.when(),
    run(id, arg) { const d = CMDS.get(id); if (!d) { console.warn('no command', id); return false; } if (!C.cmd.enabled(d)) return false; try { const r = d.run(arg); recent.unshift(id); if (recent.length > 12) recent.pop(); PD.store.set('cpro.recentCmd', [...new Set(recent)]); return r === undefined ? true : r; } catch (e) { console.error('command', id, e); ui.toast(t('cpro.err', { e: e.message || e })); return false; } }
  };
  const recent = PD.store.get('cpro.recentCmd', []);

  /* ================= shortcuts ================= */
  const PRESETS = {
    default: { 'transport.toggle': ['Space'], 'transport.start': ['Enter'], 'transport.record': ['R'], 'transport.loop': ['C'], 'rhythm.down': ['Alt+ArrowDown'], 'rhythm.up': ['Alt+ArrowUp'], 'view.focusTime': ['Shift+Z'], 'tempo.tap': ['T'], 'edit.quantize': ['Q'], 'ws.beat': ['B'], 'tool.pencil': ['P'], 'tool.pointer': ['V'], 'edit.split': ['S'], 'tool.eraser': ['E'], 'marker.add': ['M'], 'view.inspector': ['I'], 'ws.mixer': ['X'], 'view.zoomSel': ['Z'], 'edit.loopSel': ['L'],
      'edit.delete': ['Delete', 'Backspace'], 'edit.undo': ['Mod+Z'], 'edit.redo': ['Mod+Shift+Z', 'Mod+Y'], 'edit.duplicate': ['Mod+D'], 'file.save': ['Mod+S'], 'file.saveAs': ['Mod+Shift+S'], 'edit.selectAll': ['Mod+A'], 'edit.copy': ['Mod+C'], 'edit.paste': ['Mod+V'], 'edit.cut': ['Mod+X'], 'file.new': ['Mod+N'], 'file.open': ['Mod+O'], 'palette.open': ['Mod+K'], 'ws.export': ['Mod+Shift+E'],
      'view.zoomIn': ['Equal', 'NumpadAdd'], 'view.zoomOut': ['Minus', 'NumpadSubtract'], 'view.vzoomIn': ['Shift+Equal'], 'view.vzoomOut': ['Shift+Minus'], 'edit.nudgeL': ['ArrowLeft'], 'edit.nudgeR': ['ArrowRight'], 'edit.nudgeLL': ['Shift+ArrowLeft'], 'edit.nudgeRR': ['Shift+ArrowRight'], 'view.editor': ['Shift+Tab'], 'edit.escape': ['Escape'],
      'ws.arrange': ['1'], 'ws.rhythm': ['2'], 'ws.piano': ['3'], 'ws.chords': ['4'], 'ws.beat2': ['5'], 'ws.mixer2': ['6'], 'ws.ai': ['7'], 'ws.sampler': ['8'], 'ws.lesson': ['9'], 'ws.export2': ['0'], 'midi.typing': ['Mod+Shift+K'], 'edit.unquantize': ['Shift+Q'], 'transport.click': ['K'], 'tool.marquee': ['Shift+M'], 'tool.scissors': ['Shift+S'],
      'note.fingerT': ['Alt+T'], 'note.finger1': ['Alt+1'], 'note.finger2': ['Alt+2'], 'note.finger3': ['Alt+3'], 'note.finger4': ['Alt+4'], 'note.finger0': ['Alt+0'] },
    logic: { 'edit.split': ['Mod+T'], 'tool.pencil': ['Alt+P'], 'transport.start': ['Enter', 'Home'], 'view.zoomIn': ['Mod+ArrowRight', 'Equal'], 'view.zoomOut': ['Mod+ArrowLeft', 'Minus'], 'ws.mixer': ['X'], 'view.inspector': ['I'], 'edit.quantize': ['Q'] },
    fl: { 'transport.toggle': ['Space'], 'tool.pencil': ['P'], 'tool.eraser': ['D'], 'tool.scissors': ['C'], 'transport.loop': ['L'], 'edit.loopSel': ['Mod+L'], 'ws.mixer': ['F9'], 'ws.piano': ['F7'], 'ws.rhythm': ['F6'], 'edit.quantize': ['Alt+Q'] },
    pt: { 'transport.toggle': ['Space'], 'edit.split': ['B'], 'tool.pointer': ['F8'], 'tool.pencil': ['F10'], 'tool.scissors': ['F7'], 'view.zoomIn': ['T'], 'view.zoomOut': ['R'], 'transport.record': ['Mod+Space', 'F12'], 'ws.mixer': ['Mod+Equal'], 'edit.duplicate': ['Mod+D'], 'edit.quantize': ['Alt+Digit0'] }
  };
  let presetName = PD.store.get('cpro.keyPreset', 'default'), overrides = PD.store.get('cpro.keys', {});
  const bindings = () => { const b = Object.assign({}, PRESETS.default, presetName !== 'default' ? PRESETS[presetName] : {}); for (const k in overrides) b[k] = overrides[k]; return b; };
  let keyIndex = null;
  const reindexKeys = () => { keyIndex = new Map(); const b = bindings(); for (const id in b) (b[id] || []).forEach(k => { if (!keyIndex.has(k)) keyIndex.set(k, id); }); };
  /** the physical key, with modifiers: "Mod+Shift+Z", "Space", "1", "Equal" */
  ui.combo = e => {
    const c = e.code || ''; let k = /^Key[A-Z]$/.test(c) ? c.slice(3) : /^Digit\d$/.test(c) ? c.slice(5) : c === 'NumpadEnter' ? 'Enter' : c || e.key;
    if (['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'].includes(c)) return null;
    return ((mac ? e.metaKey : e.ctrlKey) ? 'Mod+' : '') + (mac && e.ctrlKey ? 'Ctrl+' : '') + (e.altKey ? 'Alt+' : '') + (e.shiftKey ? 'Shift+' : '') + k;
  };
  ui.keyText = k => k ? k.replace('Mod+', mac ? '⌘' : 'Ctrl+').replace('Shift+', mac ? '⇧' : 'Shift+').replace('Alt+', mac ? '⌥' : 'Alt+').replace('Ctrl+', mac ? '⌃' : 'Ctrl+').replace('Equal', '+').replace('Minus', '−').replace('NumpadAdd', 'Num+').replace('NumpadSubtract', 'Num−').replace('ArrowLeft', '←').replace('ArrowRight', '→').replace('ArrowUp', '↑').replace('ArrowDown', '↓').replace('Escape', 'Esc').replace('Backspace', '⌫').replace('Delete', 'Del').replace('Space', 'Space') : '';
  ui.keysOf = id => (bindings()[id] || []).map(ui.keyText).join(' / ');
  C.keys = {
    get preset() { return presetName; }, presets: Object.keys(PRESETS), bindings, overrides: () => overrides,
    setPreset(n) { presetName = n; PD.store.set('cpro.keyPreset', n); reindexKeys(); },
    set(id, keys) { overrides[id] = keys; PD.store.set('cpro.keys', overrides); reindexKeys(); },
    reset() { overrides = {}; PD.store.set('cpro.keys', overrides); presetName = 'default'; PD.store.set('cpro.keyPreset', 'default'); reindexKeys(); },
    conflict(k, except) { const b = bindings(); for (const id in b) if (id !== except && (b[id] || []).includes(k)) return id; return null; },
    export: () => ({ app: 'PANDURI Creator Pro', preset: presetName, overrides }), import(j) { if (!j || typeof j !== 'object') throw new Error('bad file'); presetName = PRESETS[j.preset] ? j.preset : 'default'; overrides = j.overrides || {}; PD.store.set('cpro.keyPreset', presetName); PD.store.set('cpro.keys', overrides); reindexKeys(); }
  };
  const typing = el => el && (el.tagName === 'INPUT' && !/^(checkbox|radio|range|button)$/.test(el.type) || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
  function onKey(e) {
    if (!opened) return;
    if (pop && pop.contains(e.target)) return;
    if (e.target.classList?.contains('cpr-split') && /^Arrow/.test(e.code)) return;
    if (document.querySelector('.cpr-pal') && e.code !== 'Escape') return;   // the palette handles its own keys
    if (capturing) return;
    if (typing(e.target)) { if (e.code === 'Escape') { if (!e.target.hasAttribute('data-own-esc')) e.target.blur(); return; } else if (!(e.metaKey || e.ctrlKey) || !/^(KeyS|KeyK)$/.test(e.code)) return; }
    if (C.midi && C.midi.key(e, true)) { e.preventDefault(); e.stopPropagation(); return; }
    if (!keyIndex) reindexKeys(); const k = ui.combo(e); if (!k) return;
    const id = keyIndex.get(k); if (!id) return;
    if (e.repeat && !/nudge|zoom/.test(id)) { e.preventDefault(); return; }
    e.preventDefault(); e.stopPropagation(); C.cmd.run(id);
  }
  function onKeyUp(e) { if (opened && C.midi && C.midi.key(e, false)) { e.preventDefault(); e.stopPropagation(); } }
  let capturing = null;
  /** wait for a key combination (the Shortcut Manager) */
  ui.captureKey = () => new Promise(res => { capturing = e => { const k = ui.combo(e); if (!k) return; e.preventDefault(); e.stopPropagation(); document.removeEventListener('keydown', capturing, true); capturing = null; res(e.code === 'Escape' ? null : k); }; document.addEventListener('keydown', capturing, true); });

  /* ================= popups: menus, context menus, tooltips, toasts, dialogs ================= */
  let pop = null;
  let popAnchor = null;
  ui.closePop = () => {
    if (!pop) return;
    pop.remove(); pop = null;
    if (popAnchor) popAnchor.setAttribute('aria-expanded', 'false');
    popAnchor = null;
  };
  /** items: { cmd } | { label, keys, run, disabled, check } | '-' | { head } */
  ui.menu = (x, y, items, o) => {
    ui.closePop(); o = o || {}; const el = h('div', { class: 'cpr-pop', role: 'menu' });
    items.filter(Boolean).forEach(it => {
      if (it === '-') return el.append(h('div', { class: 'hr' }));
      if (it.head) return el.append(h('div', { class: 'hd', text: it.head }));
      const d = it.cmd ? C.cmd.get(it.cmd) : null; if (it.cmd && !d) return;
      const dis = d ? !C.cmd.enabled(d) : !!it.disabled, chk = d && d.check ? d.check() : it.check;
      const row = h('div', { class: 'it' + (dis ? ' dis' : ''), role: 'menuitem', tabindex: '-1' }, [h('span', { class: 'ck', text: chk ? '✓' : '' }), h('span', { text: d ? C.cmd.label(d) : it.label }), h('span', { class: 'k', text: d ? ui.keysOf(d.id) : (it.keys || '') })]);
      if (dis) row.setAttribute('aria-disabled', 'true');
      row.onclick = ev => { ev.stopPropagation(); if (dis) return; ui.closePop(); if (o.anchor) o.anchor.focus(); if (d) C.cmd.run(d.id, it.arg); else if (it.run) it.run(); };
      el.append(row);
    });
    root.append(el); const r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    el.style.left = Math.max(4, Math.min(x, W - r.width - 4)) + 'px'; el.style.top = Math.max(4, y + r.height > H - 4 ? Math.max(4, (o.above != null ? o.above : y) - r.height) : y) + 'px';
    pop = el; popAnchor = o.anchor || null;
    if (popAnchor) {
      const anchor = popAnchor, rows = [...el.querySelectorAll('.it:not(.dis)')];
      anchor.setAttribute('aria-expanded', 'true');
      el.onkeydown = e => {
        const i = rows.indexOf(document.activeElement);
        if (e.key === 'Escape') { e.preventDefault(); ui.closePop(); anchor.focus(); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); rows[(i + rows.length + (e.key === 'ArrowDown' ? 1 : -1)) % rows.length]?.focus();
        }
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); rows[i]?.click(); }
      };
      rows[0]?.focus();
    }
    return el;
  };
  document.addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && !popAnchor?.contains(e.target)) ui.closePop(); }, true);
  let tipEl = null, tipT = 0;
  function tipShow(el) {
    const txt = el.getAttribute('data-tip') || '', cmd = el.getAttribute('data-cmd'), k = cmd ? ui.keysOf(cmd) : el.getAttribute('data-keys') || ''; if (!txt && !k) return;
    tipHide(); tipEl = h('div', { class: 'cpr-tip' }, [document.createTextNode(txt), k ? h('kbd', { text: k }) : null]); root.append(tipEl);
    const r = el.getBoundingClientRect(), tr = tipEl.getBoundingClientRect(); let x = r.left + r.width / 2 - tr.width / 2, y = r.bottom + 6; if (y + tr.height > innerHeight - 4) y = r.top - tr.height - 6;
    tipEl.style.left = Math.max(4, Math.min(innerWidth - tr.width - 4, x)) + 'px'; tipEl.style.top = y + 'px';
  }
  function tipHide() { clearTimeout(tipT); if (tipEl) { tipEl.remove(); tipEl = null; } }
  function tipOver(e) { const el = e.target.closest && e.target.closest('[data-tip],[data-cmd]'); if (!el || !root || !root.contains(el)) return; clearTimeout(tipT); tipT = setTimeout(() => tipShow(el), 450); el.addEventListener('pointerleave', tipHide, { once: true }); }
  let toastEl = null, toastT = 0;
  ui.toast = (msg, o) => { o = o || {}; if (toastEl) toastEl.remove(); toastEl = h('div', { class: 'cpr-toast', role: 'status' }, [h('span', { text: msg }), o.action ? h('button', { class: 'pri', text: o.action.label, onclick: () => { o.action.run(); toastEl.remove(); toastEl = null; } }) : null]); (root || document.body).append(toastEl); clearTimeout(toastT); toastT = setTimeout(() => { if (toastEl) { toastEl.remove(); toastEl = null; } }, o.ms || 2600); };
  /** a modal dialog: { title, body: el | (box, close) => void, buttons: [{ label, pri, danger, run(close) → false keeps it open }], width } */
  ui.dialog = o => new Promise(res => {
    const scrim = h('div', { class: 'cpr-scrim' }), dlg = h('div', { class: 'cpr-dlg', role: 'dialog', 'aria-modal': 'true', style: o.width ? 'width:min(' + o.width + 'px,94vw)' : '' }), bd = h('div', { class: 'bd' });
    const back = document.activeElement;   // Tab stays inside (below); focus goes back where it was
    const close = v => { scrim.remove(); document.removeEventListener('keydown', esc, true); if (back && back.isConnected && back.focus) back.focus({ preventScroll: true }); res(v); };
    const esc = e => { if (e.code === 'Tab') { const F = [...dlg.querySelectorAll('button,input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent); if (!F.length) return; const i = F.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); F[F.length - 1].focus(); } else if (!e.shiftKey && i === F.length - 1) { e.preventDefault(); F[0].focus(); } else if (i < 0) { e.preventDefault(); F[0].focus(); } return; } if (e.code === 'Escape') { e.stopPropagation(); e.preventDefault(); close(null); } else if (e.code === 'Enter' && !typing(e.target) && o.enter !== false) { const p = (o.buttons || []).find(b => b.pri); if (p) { e.preventDefault(); const r = p.run ? p.run(close) : undefined; if (r !== false) close(p.value != null ? p.value : true); } } };
    document.addEventListener('keydown', esc, true);
    if (typeof o.body === 'function') o.body(bd, close); else if (o.body) bd.append(o.body);
    const ft = h('footer', {}, (o.buttons || [{ label: t('cpro.close'), pri: true }]).map(b => h('button', { class: b.pri ? 'pri' : b.danger ? 'danger' : '', text: b.label, onclick: async () => { const r = b.run ? await b.run(close) : undefined; if (r !== false) close(b.value != null ? b.value : !!b.pri); } })));
    dlg.append(h('header', { text: o.title || '' }), bd, ft); scrim.append(dlg); scrim.addEventListener('pointerdown', e => { if (e.target === scrim && o.dismiss !== false) close(null); });
    (root || document.body).append(scrim); setTimeout(() => { const f = dlg.querySelector('input,select,textarea,button.pri'); if (f) f.focus(); }, 30);
  });
  ui.confirm = (msg, o) => ui.dialog({ title: (o && o.title) || t('cpro.app'), body: h('p', { text: msg, style: 'margin:0;line-height:1.5;white-space:pre-line;max-width:560px' }), buttons: [{ label: t('cpro.cancel'), value: false }, { label: (o && o.ok) || t('cpro.ok'), pri: true, value: true }] }).then(v => !!v);
  ui.prompt = (title, value, o) => new Promise(res => { let inp; ui.dialog({ title, body: box => { inp = h('input', { type: 'text', value: value || '' }); if (o && o.placeholder) inp.placeholder = o.placeholder; box.append(inp); setTimeout(() => inp.select(), 40); }, buttons: [{ label: t('cpro.cancel'), value: false }, { label: t('cpro.ok'), pri: true, run: () => { res(inp.value); } }] }).then(v => { if (!v) res(null); }); });
  ui.pickFile = (accept, multiple) => new Promise(res => { const i = h('input', { type: 'file', accept: accept || '', hidden: true }); if (multiple) i.multiple = true; i.onchange = () => { res([...i.files]); i.remove(); }; document.body.append(i); i.click(); });
  ui.download = (data, name, type) => { const b = data instanceof Blob ? data : new Blob([data], { type: type || 'application/octet-stream' }), u = URL.createObjectURL(b), a = h('a', { href: u, download: name }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  /** a button with an icon, a tooltip and (when it runs a command) the shortcut */
  ui.btn = (o) => { const b = h('button', { class: (o.cls || '') + (o.icon && !o.text ? ' ico' : ''), type: 'button', 'aria-label': o.aria || o.tip || o.text || '' }); if (o.icon) b.append(ui.icon(o.icon)); if (o.text) b.append(h('span', { class: 'caption', text: o.text })); if (o.tip) b.setAttribute('data-tip', o.tip); if (o.cmd) { b.setAttribute('data-cmd', o.cmd); b.onclick = () => C.cmd.run(o.cmd, o.arg); } else if (o.run) b.onclick = o.run; return b; };
  ui.menuAt = (anchor, items) => {
    const r = anchor.getBoundingClientRect();
    return ui.menu(r.left, r.bottom + 5, items, { anchor, above: r.top });
  };
  ui.menuButton = (opts, items) => {
    const b = ui.btn(opts);
    b.setAttribute('aria-haspopup', 'menu'); b.setAttribute('aria-expanded', 'false');
    b.onclick = () => { if (popAnchor === b) ui.closePop(); else ui.menuAt(b, items(b)); };
    return b;
  };
  ui.field = (label, el) => h('label', { class: 'cpr-f' }, [h('span', { text: label }), el]);
  ui.num = (v, o) => { o = o || {}; const i = h('input', { type: 'number', value: v, step: o.step || 'any' }); if (o.min != null) i.min = o.min; if (o.max != null) i.max = o.max; if (o.on) i.onchange = () => o.on(parseFloat(i.value)); return i; };
  ui.sel = (opts, v, on) => { const s = h('select', {}, opts.map(o => h('option', { value: o[0], text: o[1], selected: String(o[0]) === String(v) }))); if (on) s.onchange = () => on(s.value); return s; };
  ui.panel = (title, body, extra) => h('section', { class: 'cpr-panel' }, [h('div', { class: 'hd' }, [h('span', { class: 'tag', text: title }), h('span', { class: 'sp' })].concat(extra || [])), h('div', { class: 'bd' }, [].concat(body || []))]);
  ui.srcBadge = e => { const m = { ai: ['ai', 'AI'], manual: ['man', PD.i18n.lang === 'ka' ? 'ხელით' : 'Manual'], midi: ['midi', 'MIDI'], mic: ['mic', PD.i18n.lang === 'ka' ? 'მიკროფონი' : 'Mic'], import: ['imp', PD.i18n.lang === 'ka' ? 'იმპორტი' : 'Imported'], preset: ['imp', 'Preset'] }[e.src] || ['imp', e.src || '—']; return h('span', { class: 'cpr-badge ' + m[0], text: m[1] + (e.edited && e.src === 'ai' ? ' ✎' : '') }); };
  ui.conf = e => e.conf == null ? (PD.i18n.lang === 'ka' ? 'უცნობია' : 'Unknown') : Math.round(e.conf * 100) + '%';

  /* ================= one editor frame for every workspace =================
     A bar of the few controls that matter here · the editor itself, as large as the window allows · a side column of
     sections that fold (closed ones take one line), whose width is dragged and whose state is kept per editor.
     Existing panels (ui.panel) drop in unchanged: their title becomes the section's header. */
  const edSt = (id, w) => Object.assign({ side: true, w: w || 312, open: {} }, PD.store.get('cpro.ed.' + id, {}));
  ui.section = (panel, o) => {
    o = o || {}; const title = o.title || (panel.querySelector && panel.querySelector(':scope > .hd .tag') || {}).textContent || '', body = panel.classList && panel.classList.contains('cpr-panel') ? [...panel.querySelector(':scope > .bd').childNodes] : [panel];
    const sec = h('section', { class: 'cpe-sec', 'data-k': o.k || title }, [h('button', { class: 'cpe-sh', type: 'button', 'aria-expanded': 'true' }, [ui.icon('chev'), h('span', { text: title })].concat(o.extra || [])), h('div', { class: 'cpe-sb' }, body)]);
    if (panel._un) sec._un = panel._un; return sec;
  };
  ui.editor = (el, o) => {
    const st = edSt(o.id, o.w), save = () => PD.store.set('cpro.ed.' + o.id, st);
    const root = h('div', { class: 'cpe', 'data-ed': o.id }), bar = h('div', { class: 'cpe-bar' }), main = h('div', { class: 'cpe-main' }), side = h('aside', { class: 'cpe-side' }), grip = h('div', { class: 'cpe-grip', title: PD.i18n.lang === 'ka' ? 'გადაათრიე სიგანის შესაცვლელად' : 'Drag to resize' });
    const tog = h('button', { class: 'cpe-tog' + (st.side ? ' on' : ''), type: 'button', 'aria-pressed': String(st.side), 'data-tip': o.sideTip || (PD.i18n.lang === 'ka' ? 'გვერდითი პანელი' : 'Side panel') }, [ui.icon('exp'), h('span', { class: 'caption', text: o.sideLabel || (PD.i18n.lang === 'ka' ? 'პანელი' : 'Panel') })]);
    bar.append(...[...(o.bar || []), h('span', { class: 'sp' }), ...(o.barEnd || []), (o.side || []).filter(Boolean).length ? tog : null].filter(Boolean));
    if (o.main) main.append(o.main);
    const secs = (o.side || []).filter(Boolean).map(p => { const sec = p.tagName === 'SECTION' && p.classList.contains('cpe-sec') ? p : ui.section(p); const k = sec.dataset.k, open = st.open[k] != null ? st.open[k] : !!(p._open || sec._open); sec.classList.toggle('shut', !open); sec.firstChild.setAttribute('aria-expanded', String(open)); sec.firstChild.onclick = () => { const v = sec.classList.contains('shut'); sec.classList.toggle('shut', !v); sec.firstChild.setAttribute('aria-expanded', String(v)); st.open[k] = v; save(); }; return sec; });
    side.append(grip, ...secs);
    const apply = () => { side.classList.toggle('hide', !st.side || !secs.length); tog.classList.toggle('on', st.side); tog.setAttribute('aria-pressed', String(st.side)); side.style.width = C.clamp(st.w, 240, 560) + 'px'; };
    tog.onclick = () => { st.side = !st.side; save(); apply(); };
    grip.onpointerdown = e => { e.preventDefault(); grip.setPointerCapture(e.pointerId); const x0 = e.clientX, w0 = side.getBoundingClientRect().width; grip.onpointermove = m => { st.w = C.clamp(Math.round(w0 - (m.clientX - x0)), 240, 560); side.style.width = st.w + 'px'; }; grip.onpointerup = () => { grip.onpointermove = null; save(); }; };
    root.append(bar, main, side); el.append(root); apply();
    return { root, bar, main, side, secs, unmount() { secs.forEach(x => x._un && x._un()); } };
  };
  /** editors stacked in the main area: a header line each, fixed panes resized by the line between them, one pane fills the rest */
  ui.stack = (id, parts) => {
    const key = 'cpro.stk.' + id, H = PD.store.get(key, {}), wrap = h('div', { class: 'cpe-split' }), panes = [];
    parts.filter(Boolean).forEach((p, i) => {
      const pane = h('div', { class: 'cpe-pane' + (p.fill ? ' fill' : ''), 'data-k': p.k || String(i) });
      if (p.title) pane.append(h('div', { class: 'cpe-ph' }, [h('span', { text: p.title }), h('span', { class: 'sp' })].concat(p.extra || [])));
      const body = h('div', { class: 'cpe-pb', style: 'position:relative;min-height:0;' + (p.fill ? 'flex:1 1 0;' : '') + (p.scroll ? 'overflow:auto;' : 'overflow:hidden;') }); body.append(p.el); pane.append(body);
      if (!p.fill && p.h !== 'auto') { const hh = H[pane.dataset.k] || p.h || 220; body.style.height = hh + 'px'; }
      if (panes.length) { const prev = panes[panes.length - 1], target = !prev.p.fill && prev.p.h !== 'auto' ? prev : (!p.fill && p.h !== 'auto' ? { pane, body, p, below: true } : null);
        if (target) { const hs = h('div', { class: 'cpe-hsplit', role: 'separator', 'aria-orientation': 'horizontal' }); wrap.append(hs);
          hs.onpointerdown = e => { e.preventDefault(); hs.setPointerCapture(e.pointerId); const y0 = e.clientY, h0 = target.body.getBoundingClientRect().height; hs.onpointermove = m => { const v = C.clamp(Math.round(h0 + (target.below ? -(m.clientY - y0) : (m.clientY - y0))), 60, 900); target.body.style.height = v + 'px'; H[target.pane.dataset.k] = v; }; hs.onpointerup = () => { hs.onpointermove = null; PD.store.set(key, H); }; }; } }
      wrap.append(pane); panes.push({ pane, body, p });
    });
    return wrap;
  };
  ui.frames = new Set();
  /** a window of its own inside Creator Pro: dragged by its title, never covering the whole DAW, its place remembered; one per id */
  const WINS = new Map(); let winZ = 2147483300;
  ui.float = o => {
    if (WINS.has(o.id)) { const w = WINS.get(o.id); w.front(); return w; }
    const root = document.getElementById('cpro') || document.body, pos = PD.store.get('cpro.win.' + (o.key || o.id), null), W0 = o.w || 560;
    const title = h('span', { class: 'cpw-t', text: o.title || '' }), close = h('button', { class: 'cpw-x', type: 'button', 'aria-label': PD.i18n.lang === 'ka' ? 'დახურვა' : 'Close', text: '×' });
    const head = h('div', { class: 'cpw-h' }, [o.icon ? ui.icon(o.icon) : null, title].filter(Boolean).concat(o.head || [], [close])), body = h('div', { class: 'cpw-b' });
    const el = h('section', { class: 'cpw', role: 'dialog', 'aria-label': o.title || '', style: 'width:' + W0 + 'px' }, [head, body]); if (o.h) body.style.height = Math.min(o.h, innerHeight - 90) + 'px';
    const n = WINS.size, x = pos ? pos.x : Math.max(20, innerWidth - W0 - 40 - n * 28), y = pos ? pos.y : 120 + n * 28;
    const place = (px, py) => { const ww = el.offsetWidth, hh = el.offsetHeight; el.style.left = C.clamp(px, 0, Math.max(0, innerWidth - Math.min(ww, innerWidth))) + 'px'; el.style.top = C.clamp(py, 0, Math.max(0, innerHeight - Math.min(hh, innerHeight) - 4)) + 'px'; };   // layout size, not the opening animation's scaled one   // the whole window stays on the screen
    const w = { el, body, title, front() { el.style.zIndex = String(++winZ); }, close() { if (!WINS.has(o.id)) return; WINS.delete(o.id); el.remove(); if (w._frame) ui.frames.delete(w._frame); if (o.onClose) o.onClose(); }, set frame(fn) { if (w._frame) ui.frames.delete(w._frame); w._frame = fn; if (fn) ui.frames.add(fn); } };
    head.onpointerdown = e => { if (e.target.closest('button,select,input')) return; e.preventDefault(); head.setPointerCapture(e.pointerId); w.front(); const r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; head.onpointermove = m => place(m.clientX - dx, m.clientY - dy); head.onpointerup = () => { head.onpointermove = null; const r2 = el.getBoundingClientRect(); PD.store.set('cpro.win.' + (o.key || o.id), { x: Math.round(r2.left), y: Math.round(r2.top) }); }; };
    el.addEventListener('pointerdown', () => w.front(), true); close.onclick = () => w.close();
    el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); w.close(); } });
    root.append(el); place(x, y); w.front(); WINS.set(o.id, w); requestAnimationFrame(() => { if (el.isConnected) place(el.offsetLeft, el.offsetTop); });   // again once its content has its height
    return w;
  };
  /** a window's categories on the left and the chosen one on the right (Settings, Export Center); the choice is kept */
  ui.center = (host, items, key, cur, o) => {
    const nav = h('nav', { class: 'cpc-nav', role: 'tablist' }), pane = h('div', { class: 'cpc-pane' }), root = h('div', { class: 'cpc' }, [nav, pane]); host.append(root); let undos = [];
    const clean = () => { undos.forEach(u => { try { u(); } catch (_) {} }); undos = []; };
    const show = k => { const it = items.find(x => x.k === k) || items[0]; clean(); PD.store.set(key, it.k); nav.querySelectorAll('button[data-k]').forEach(b => { const on = b.dataset.k === it.k; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
      pane.innerHTML = ''; pane.append(h('h2', { text: it.label })); if (it.desc) pane.append(h('p', { class: 'cpc-d', text: it.desc })); const box = h('div', { class: 'cpc-body' }); pane.append(box); const u = it.build(box); if (u) undos.push(u); };   // only the category in view is built
    /** search: every category is built once for the query and only the matching rows are shown (they keep working) */
    const find = v => { clean(); pane.innerHTML = ''; nav.querySelectorAll('button[data-k]').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-selected', 'false'); }); pane.append(h('h2', { text: t('cpro.set.found', { q: v }) })); let n = 0;
      items.forEach(it => { const box = h('div'), u = it.build(box); if (u) undos.push(u); const all = (it.label + ' ' + (it.desc || '')).toLowerCase().includes(v), rows = [...box.querySelectorAll('.cpc-row')].filter(r => all || r.textContent.toLowerCase().includes(v)); if (!rows.length) return; n += rows.length; pane.append(h('button', { type: 'button', class: 'lbl cpc-hit', text: it.label + ' →', onclick: () => { q.value = ''; show(it.k); } }), h('div', { class: 'cpc-body' }, rows)); });
      if (!n) pane.append(h('p', { class: 'cpc-d', text: t('cpro.set.none') })); };
    const q = o && o.search ? h('input', { type: 'search', class: 'cpc-q', placeholder: t('cpro.set.search'), 'aria-label': t('cpro.set.search'), spellcheck: 'false' }) : null;
    if (q) { let tm2 = 0; q.oninput = () => { clearTimeout(tm2); tm2 = setTimeout(() => { const v = q.value.trim().toLowerCase(); if (v.length < 2) show(PD.store.get(key, items[0].k)); else find(v); }, 160); }; q.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape' && q.value) { e.preventDefault(); q.value = ''; show(PD.store.get(key, items[0].k)); } }; nav.append(q); }
    items.forEach(it => nav.append(h('button', { type: 'button', role: 'tab', 'data-k': it.k, onclick: () => { if (q) q.value = ''; show(it.k); } }, [it.icon ? ui.icon(it.icon) : null, h('span', { text: it.label })].filter(Boolean))));
    show(cur || PD.store.get(key, items[0].k)); return { root, show, destroy() { clean(); } };
  };
  /** a row of a settings list: the label (and what it does) on the left, the control on the right */
  ui.setRow = (label, ctl, desc) => h('div', { class: 'cpc-row' }, [h('div', { class: 'cpc-l' }, [h('b', { text: label }), desc ? h('small', { text: desc }) : null].filter(Boolean)), h('div', { class: 'cpc-c' }, [].concat(ctl))]);
  ui.toggle = (v, on) => { const b = h('button', { type: 'button', class: 'cpc-sw' + (v ? ' on' : ''), role: 'switch', 'aria-checked': String(!!v) }, [h('i')]); b.onclick = () => { v = !v; b.classList.toggle('on', v); b.setAttribute('aria-checked', String(v)); on(v); }; return b; };
  ui.closeFloats = () => [...WINS.values()].forEach(w => w.close());
  /** a group of buttons where one is chosen */
  ui.seg = (opts, v, on) => { const g = h('div', { class: 'cpe-seg', role: 'group' }); opts.forEach(([k, label, icon, tip]) => { const b = h('button', { type: 'button', class: String(k) === String(v) ? 'on' : '', 'data-k': k, 'data-tip': tip || '' }, [icon ? ui.icon(icon) : null, label ? h('span', { text: label }) : null].filter(Boolean)); b.onclick = () => { g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); on(k); }; g.append(b); }); return g; };

  /* ================= layout (panels) ================= */
  const LDEF = { left: 218, right: 268, bottom: 282, showLeft: false, showRight: false, showBottom: false, max: null, follow: true, rulerTime: true, rulerBars: true, globals: false };
  const savedLayout = PD.store.get('cpro.layout', {}) || {};
  const oldDefault = { left: 230, right: 290, bottom: 270, showLeft: true, showRight: true, showBottom: true, globals: true, max: null };
  const hasOldDefault = Object.entries(oldDefault).every(([key, value]) => savedLayout[key] === value);
  let L = { ...LDEF, ...savedLayout };
  if (hasOldDefault) Object.keys(oldDefault).forEach(key => { L[key] = LDEF[key]; });
  ui.layout = new Proxy({}, { get: (_, k) => L[k], set: (_, k, v) => { L[k] = v; PD.store.set('cpro.layout', L); ui.emit('layout'); return true; } });
  ui.layoutOn = k => {
    if (L.max && ['showLeft', 'showRight', 'showBottom'].includes(k)) return L.max === 'editor' && k === 'showBottom';
    return !!L[k];
  };
  ui.layoutPreset = n => {
    const presets = { default: LDEF, edit: { showRight: true, showBottom: true, bottom: 380 }, mix: LDEF, record: { showLeft: true } };
    const own = PD.store.get('cpro.layouts', {});
    L = { ...LDEF, ...(presets[n] || own[n]) };
    PD.store.set('cpro.layout', L); ui.emit('layout');
    if (n === 'mix') ui.go('mixer');
  };
  ui.saveLayout = name => { const own = PD.store.get('cpro.layouts', {}); own[name] = Object.assign({}, L); PD.store.set('cpro.layouts', own); };
  /** a drag handle between two panels; o.get() → size, o.set(v), o.dir: 'v' (vertical bar, x drag) | 'h' */
  ui.splitter = o => { const el = h('div', { class: 'cpr-split ' + o.dir, role: 'separator', 'aria-orientation': o.dir === 'v' ? 'vertical' : 'horizontal', tabindex: '0' });
    el.onpointerdown = e => { e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('drag'); const x0 = e.clientX, y0 = e.clientY, s0 = o.get();
      el.onpointermove = m => o.set(C.clamp(s0 + (o.dir === 'v' ? (m.clientX - x0) : (m.clientY - y0)) * (o.sign || 1), o.min || 120, o.max || 900), true);
      el.onlostpointercapture = () => { el.classList.remove('drag'); el.onpointermove = null; }; };
    el.onkeydown = e => { const d = { ArrowLeft: -16, ArrowUp: -16, ArrowRight: 16, ArrowDown: 16 }[e.key]; if (d) { e.preventDefault(); o.set(C.clamp(o.get() + d * (o.sign || 1), o.min || 120, o.max || 900), false); } };
    return el; };
  const lsubs = new Set(); ui.on = fn => { lsubs.add(fn); return () => lsubs.delete(fn); }; ui.emit = k => lsubs.forEach(fn => { try { fn(k); } catch (e) { console.error(e); } });

  /* ================= workspaces ================= */
  const WS = new Map(), ORDER = ['arrange', 'rhythm', 'piano', 'chords', 'beat', 'mixer', 'ai', 'sampler', 'lesson', 'export', 'settings'], ICON = { arrange: 'arrange', rhythm: 'rhythm', piano: 'piano', chords: 'chords', beat: 'beat', mixer: 'mixer', ai: 'ai', sampler: 'sampler', lesson: 'lesson', export: 'export', settings: 'settings' };
  const MAIN_TABS = ['arrange', 'chords', 'rhythm', 'piano', 'lesson'];
  const tabName = id => t(({ arrange: 'cpro.desk.timeline', piano: 'cpro.desk.melody' })[id] || 'cpro.ws.' + id);
  C.ws = { add(id, def) { WS.set(id, def); }, get: id => WS.get(id), get active() { return active; } };
  ui.go = (id, force) => {
    if (!WS.has(id) || !main) return; if (active === id && !force) return;
    const prev = WS.get(active); if (prev && prev.unmount && prev._mounted) { try { prev.unmount(); } catch (e) { console.warn(e); } } if (prev) prev._mounted = false;
    main.innerHTML = ''; active = id; PD.store.set('cpro.ws', id);
    const page = h('div', { class: 'cpr-wsroot', style: 'position:absolute;inset:0;animation:cpIn .16s ease' }); main.append(page);
    if (C.store.P) { WS.get(id).mount(page); WS.get(id)._mounted = true; }
    else page.append(h('div', { class: 'cpr-empty cpr-start', style: 'height:100%' }, [
      h('h2', { text: t('cpro.desk.empty') }),
      h('div', { class: 'row' }, [
        ui.btn({ icon: 'plus', text: t('cpro.c.file.new'), cls: 'pri', cmd: 'file.new' }),
        ui.btn({ icon: 'arrange', text: t('cpro.desk.projects'), cmd: 'file.browser' })
      ])
    ]));
    root.querySelectorAll('.cpr-tabs button').forEach(b => {
      const selected = b.dataset.ws === id;
      b.classList.toggle('on', selected);
      b.setAttribute('aria-selected', selected);
      b.tabIndex = selected || (!b.parentNode.querySelector('button.on') && b.dataset.ws === MAIN_TABS[0]) ? 0 : -1;
    });
    paintStatus();
    ui.emit('ws');
  };

  /* ================= the shell ================= */
  const fmtBpm = b => (Math.round(b * 100) / 100).toString();
  /* the whole song at a glance (FL's song position, in the top bar): the recording's waveform, the sections, the notes,
     the loop and the playhead — press or drag to move the playhead; a stereo meter of the master beside it */
  function songView() {
    const E = C.eng, cv = h('canvas', { class: 'cpr-ov-cv' }), loop = h('i', { class: 'cpr-ov-loop' }), done = h('i', { class: 'cpr-ov-done' }), ph = h('i', { class: 'cpr-ov-ph' });
    const sec = h('span', { class: 'cpr-ov-s' }), tm = h('span', { class: 'cpr-ov-t mono' }), mL = h('i'), mR = h('i');
    const box = h('div', { class: 'cpr-ov-in', 'data-tip': t('cpro.ov.tip'), 'aria-label': t('cpro.ov.title') }, [cv, loop, done, ph, sec, tm]);
    const el = h('div', { class: 'cpr-ov' }, [box, h('div', { class: 'cpr-ov-m', 'data-tip': t('cpro.ov.meter') }, [mL, mR])]);
    let W = 0, H = 0, len = 60, dirty = true, lastT = '', lastS = null, mv = [0, 0];
    const P = () => C.store.P, xOf = s => s / len * W;
    function paint() {
      dirty = false; const p = P(), dpr = devicePixelRatio || 1; W = box.clientWidth; H = box.clientHeight; if (!W || !H) return;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      if (!p) return; len = Math.max(1, C.projEnd ? C.projEnd() : 60);
      const evs = p.events, secs = evs.filter(e => e.type === 'section').sort((a, b) => C.ev.s(a) - C.ev.s(b));
      secs.forEach((e, i) => { const a = xOf(C.ev.s(e)), b = xOf(C.ev.e(e)); g.fillStyle = i % 2 ? 'rgba(215,165,116,.05)' : 'rgba(215,165,116,.11)'; g.fillRect(a, 0, b - a, H); g.fillStyle = 'rgba(243,200,158,.55)'; g.fillRect(Math.round(a), 0, 1, H); });
      const mid = H * .56, amp = H * .36;   // the recordings, from the peaks the timeline already made
      evs.forEach(e => { if (!e.asset) return; const b = E.buffers && E.buffers.get(e.asset), pk = E.peaks && E.peaks.get(e.asset), L = pk && pk.levels && pk.levels[4096]; if (!b || !L) return;
        const per = 4096 / b.sampleRate, rs = C.ev.s(e), off = e.off || 0, xa = Math.max(0, Math.floor(xOf(rs))), xb = Math.min(W, Math.ceil(xOf(C.ev.e(e)))), gain = C.dbToGain ? C.dbToGain(e.gain || 0) : 1;
        g.fillStyle = 'rgba(243,226,196,.5)';
        for (let x = xa; x < xb; x++) { const i0 = Math.floor((x / W * len - rs + off) / per), i1 = Math.max(i0 + 1, Math.floor(((x + 1) / W * len - rs + off) / per)); let mn = 0, mx = 0; for (let i = Math.max(0, i0); i < Math.min(L.length / 2, i1); i++) { if (L[2 * i] < mn) mn = L[2 * i]; if (L[2 * i + 1] > mx) mx = L[2 * i + 1]; } const hh = Math.max(1, (mx - mn) * amp * gain); g.fillRect(x, mid - mx * amp * gain, 1, hh); } });
      const notes = evs.filter(e => e.type === 'note');   // the melody: a dash per note, higher notes higher
      if (notes.length) { const ms = notes.map(e => e.m), lo = Math.min(...ms), hi = Math.max(lo + 12, ...ms); g.fillStyle = '#F3C89E'; notes.forEach(e => { const a = xOf(C.ev.s(e)), y = H - 4 - (e.m - lo) / (hi - lo) * (H - 10); g.fillRect(a, y, Math.max(1.5, xOf(C.ev.e(e)) - a - .5), 1.5); }); }
      lastS = null;
    }
    const at = x => C.clamp(x / Math.max(1, W) * len, 0, len);
    box.addEventListener('pointerdown', ev => { if (ev.button !== 0 || !P()) return; ev.preventDefault(); box.setPointerCapture(ev.pointerId); const r = box.getBoundingClientRect(); E.seek(at(ev.clientX - r.left));
      box.onpointermove = m => E.seek(at(m.clientX - r.left)); box.onpointerup = box.onlostpointercapture = () => { box.onpointermove = null; }; });
    const fr = pos => {
      if (dirty || box.clientWidth !== W || box.clientHeight !== H) paint(); if (!W) return;
      const x = xOf(C.clamp(pos, 0, len)); ph.style.transform = 'translateX(' + x + 'px)'; done.style.width = x + 'px';
      const Lp = E.T.loop; loop.style.display = Lp && Lp.on && Lp.b > Lp.a ? '' : 'none'; if (Lp && Lp.on) { loop.style.left = xOf(Lp.a) + 'px'; loop.style.width = Math.max(2, xOf(Lp.b) - xOf(Lp.a)) + 'px'; }
      const tt = PD.fmtTime(pos) + ' / ' + PD.fmtTime(len); if (tt !== lastT) { lastT = tt; tm.textContent = tt; }
      const s = P() && P().events.find(e => e.type === 'section' && C.ev.s(e) <= pos && pos < C.ev.e(e)), sn = s ? (s.name || '') : ''; if (sn !== lastS) { lastS = sn; sec.textContent = sn; sec.hidden = !sn; }
      const m = E.meter ? E.meter('master') : null; [mL, mR].forEach((b, i) => { const db = m ? m.peak[i] : -Infinity, v = isFinite(db) ? C.clamp((db + 54) / 54, 0, 1) : 0; mv[i] = Math.max(v, mv[i] * .9); b.style.setProperty('--v', mv[i].toFixed(3)); });
    };
    const un = [C.store.on(() => { dirty = true; }), E.on(k => { if (k === 'peaks' || k === 'assets') dirty = true; }), ui.on(k => { if (k === 'project') dirty = true; })];
    return { el, frame: fr, destroy() { un.forEach(f => f()); } };
  }
  function transportBar() {
    const E = C.eng, tb = h('div', { class: 'cpr-tr' });
    /* transport buttons act on the press itself (as a hardware transport does): the action never depends on a click
       arriving after the icon changed under the pointer; the click that follows a press is ignored, a keyboard click
       (Enter / Space on the focused button, detail 0) still runs it once. A text field being edited is left first, so
       the clock it was holding starts moving again. */
    const tbtn = (icon, cmd, cls) => {
      const b = ui.btn({ icon, cls: 'ico ' + (cls || ''), tip: C.cmd.get(cmd) ? C.cmd.label(C.cmd.get(cmd)) : '' }); b.setAttribute('data-cmd', cmd);
      let pressed = 0;
      b.addEventListener('pointerdown', e => { if (e.button !== 0 || e.pointerType === 'touch') return; const a = document.activeElement; if (a && a.dataset && a.dataset.edit) a.blur(); pressed = performance.now(); C.cmd.run(cmd); });
      b.onclick = e => { if (e.detail > 0 && performance.now() - pressed < 1500) return; C.cmd.run(cmd); };
      return b;
    };
    const play = tbtn('play', 'transport.toggle', 'play'); play.replaceChildren(ui.icon('play'), ui.icon('pause')); play.lastChild.style.display = 'none'; play.setAttribute('aria-label', t('cpro.tr.play')); play.setAttribute('aria-pressed', 'false');
    const rec = tbtn('rec', 'transport.record', 'rec'), loop = tbtn('loop', 'transport.loop'), click = tbtn('click', 'transport.click'), count = tbtn('count', 'transport.countIn');
    const lcd = (label, cls, onEnter) => { const inp = h('input', { type: 'text', spellcheck: 'false', 'aria-label': label }), box = h('label', { class: 'cpr-lcd ' + (cls || '') }, [h('span', { class: 'lbl', text: label }), inp]); inp.onkeydown = e => { if (e.key === 'Enter') { onEnter(inp.value); inp.blur(); } else if (e.key === 'Escape') inp.blur(); }; inp.onfocus = () => { inp.dataset.edit = '1'; setTimeout(() => inp.select(), 0); }; inp.onblur = () => { delete inp.dataset.edit; }; return { box, inp }; };
    const time = lcd(t('cpro.tr.time'), '', v => { const s = C.parseTime(v); if (s != null) E.seek(s); else ui.toast('00:06.125'); });
    const bbt = lcd(t('cpro.tr.bbt'), '', v => { const s = C.tm.parseBBT(v); if (s != null) E.seek(s); else ui.toast('001.1.000'); });
    const bpm = lcd(t('cpro.tr.tempo'), 'cu n', v => { const b = parseFloat(v); if (b > 4 && b < 1000) C.cmd.run('tempo.setAtPlayhead', b); });
    const met = lcd(t('cpro.tr.meter'), 's', v => C.cmd.run('tempo.setSig', v));
    const snap = ui.sel(C.SNAPS.map(s => [s, s === 'off' ? 'Off' : s === 'bar' ? 'Bar' : s === 'beat' ? 'Beat' : /^[a-z]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s]), (C.store.P && C.store.P.prefs.snap) || '1/16', v => { C.store.P.prefs.snap = v; ui.emit('snap'); });
    snap.setAttribute('data-tip', t('cpro.tr.snap')); snap.className = 'cpr-snap';
    const options = ui.menuButton({ icon: 'more', tip: t('cpro.tr.tools') }, () => [
      { cmd: 'transport.rewind' }, { cmd: 'transport.forward' }, { cmd: 'edit.quantize' }, { cmd: 'view.follow' }
    ]);
    const speed = ui.sel([.5, .75, 1, 1.25, 1.5].map(rate => [rate, rate * 100 + '%']), E.T.rate, rate => E.setRate(+rate));
    speed.setAttribute('data-tip', t('cpro.tr.speedTip'));
    speed.setAttribute('aria-label', t('cpro.tr.speed'));
    snap.setAttribute('aria-label', t('cpro.tr.snap'));
    const pick = (label, el) => h('label', { class: 'cpr-lcd pick' }, [h('span', { class: 'lbl', text: label }), el]);
    tb.append(
      h('div', { class: 'grp keys' }, [tbtn('start', 'transport.start'), tbtn('rew', 'transport.rewind', 'transport-skip'), play, tbtn('stop', 'transport.stop'), rec, tbtn('fwd', 'transport.forward', 'transport-skip')]),
      h('div', { class: 'cpr-clock' }, [time.box, bbt.box, bpm.box, met.box]),
      h('div', { class: 'grp keys' }, [loop, click, count]),
      h('div', { class: 'cpr-clock' }, [pick(t('cpro.tr.snap'), snap), pick(t('cpro.tr.speed'), speed)]),
      options
    );
    ui.tr = { play, rec, loop, click, count, time: time.inp, bbt: bbt.inp, bpm: bpm.inp, met: met.inp, snap, speed };
    return tb;
  }
  function shell() {
    root = h('div', { class: 'cpro', id: 'cpro', role: 'application', 'aria-label': t('cpro.app') });
    const categories = anchor => Object.keys(MENUS).map(key => ({
      label: t('cpro.m.' + key) + '  ›',
      run: () => ui.menuAt(anchor, [{ label: '‹  ' + t('cpro.backMenu'), run: () => ui.menuAt(anchor, categories(anchor)) }, '-', ...MENUS[key]()]),
    }));
    const title = h('header', { class: 'cpr-title' }, [h('div', { class: 'cpr-lead' }, [
      h('div', { class: 'brand' }, [h('span', { class: 'tag', text: 'PANDURI' }), h('strong', { text: 'Creator Pro' })]),
      ui.btn({ icon: 'arrange', text: t('cpro.desk.projects'), tip: t('cpro.desk.projects'), cmd: 'file.browser', cls: 'cpr-projects' }),
      h('div', { class: 'nm' }, [
        h('span', { class: 'pn' }),
        h('div', { class: 'cpr-save-state' }, [
          h('span', { class: 'st', role: 'status' }),
          h('button', { class: 'cl', type: 'button', hidden: true, onclick: e => cloudMenu(e.currentTarget) })
        ])
      ])]),
      h('div', { class: 'actions' }, [
        ui.btn({ icon: 'play', text: t('cpro.preview'), cmd: 'lesson.preview', cls: 'cpr-review' }),
        ui.btn({ icon: 'exp', text: t('cpro.ws.export'), tip: t('cpro.desk.export'), cmd: 'ws.export', cls: 'cpr-deliver' }),
        ui.btn({ icon: 'check', text: t('cpro.save'), cmd: 'file.save', cls: 'save' }),
        h('span', { class: 'sep' }),
        ui.btn({ icon: 'search', tip: t('cpro.commands'), cmd: 'palette.open', cls: 'ghost' }),
        ui.menuButton({ icon: 'menu', tip: t('cpro.menu'), cls: 'ghost' }, categories),
        ui.btn({ icon: 'x', tip: t('cpro.exit'), cls: 'ghost', run: () => ui.close() }),
      ]),
    ]);
    /* the workspaces, as a DAW's view buttons: one icon each, its name and key in the tooltip */
    const wsBtn = id => h('button', { type: 'button', role: 'tab', 'data-ws': id, 'data-tip': tabName(id), 'data-cmd': 'ws.' + id, 'aria-label': tabName(id), 'aria-selected': 'false', tabindex: '-1', onclick: () => ui.go(id) }, [ui.icon(ICON[id])]);
    const tabs = h('div', { class: 'cpr-tabs', role: 'tablist', 'aria-label': t('cpro.cat.ws'), onkeydown: e => { const B = [...tabs.querySelectorAll('button[role=tab]')], i = B.indexOf(document.activeElement); if (i < 0) return; const j = e.key === 'ArrowRight' ? (i + 1) % B.length : e.key === 'ArrowLeft' ? (i - 1 + B.length) % B.length : e.key === 'Home' ? 0 : e.key === 'End' ? B.length - 1 : -1; if (j < 0) return; e.preventDefault(); e.stopPropagation(); B[j].focus(); ui.go(B[j].dataset.ws); } },
      MAIN_TABS.map(wsBtn).concat([h('span', { class: 'tsep', 'aria-hidden': 'true' })], ORDER.filter(id => !MAIN_TABS.includes(id) && id !== 'export').map(wsBtn)));
    title.insertBefore(tabs, title.querySelector('.actions'));   // as in FL Studio: the view buttons in the middle of the top bar
    ui._ov = songView();
    const bar = h('div', { class: 'cpr-bar' }, [ui._ov.el, transportBar()]);
    main = h('div', { class: 'cpr-main' });
    const midiLed = h('span', { class: 'cpr-led', 'data-tip': t('cpro.tr.midiIn') }), audLed = h('span', { class: 'cpr-led', 'data-tip': t('cpro.tr.audioIn') }), dsp = h('span', { class: 'mono dim', 'data-tip': t('cpro.tr.dspTip') });
    const status = h('div', { class: 'cpr-status' }, [
      h('span', {}, [h('span', { class: 'dot' }), h('span', { class: 'sx' })]),
      h('span', { class: 'sel', text: t('cpro.noSel') }),
      h('span', { class: 'cyc mono', 'data-tip': t('cpro.cycle'), hidden: true }), h('span', { class: 'sp' }),
      h('div', { class: 'row inputs' }, [midiLed, h('span', { text: 'MIDI' }), audLed, h('span', { text: 'IN' }), dsp]),
      h('span', { class: 'vi', 'data-tip': t('cpro.status.samples') }), h('span', { class: 'eng mono' }),
    ]);
    const flow = h('nav', { class: 'cpr-flow', 'aria-label': t('cpro.desk.checklist') });
    root.append(title, bar, flow, main, status);
    Object.assign(ui.tr, { midiLed, audLed, dsp });
    root.addEventListener('pointerover', tipOver); root.addEventListener('pointerdown', () => { tipHide(); const c = C.eng.raw; if (c && c.state === 'suspended') c.resume().catch(() => {}); });
    root.addEventListener('contextmenu', e => { if (!e.target.closest('input,textarea')) e.preventDefault(); });
    return root;
  }
  ui.panelToggles = () => {
    const tog = (label, icon, key, cmd) => {
      const b = ui.btn({ icon, text: t(label), tip: t(label), cmd });
      b.dataset.lay = key; b.setAttribute('aria-pressed', String(!!ui.layoutOn(key)));
      return b;
    };
    return h('div', { class: 'cpr-viewpanels ar-tool-group', role: 'group', 'aria-label': t('cpro.panels') }, [
      tog('cpro.library', 'panelLeft', 'showLeft', 'view.browser'),
      tog('cpro.inspector', 'panelRight', 'showRight', 'view.inspector'),
      tog('cpro.editor', 'panelBottom', 'showBottom', 'view.editor'),
      ui.menuButton({ icon: 'settings', tip: t('cpro.desk.layout') }, () => [
        { cmd: 'view.maxTimeline', label: t('cpro.desk.focus') },
        { cmd: 'view.layoutDefault' }, { cmd: 'view.layoutEdit' }, { cmd: 'view.saveLayout' }
      ])
    ]);
  };
  /* ---- the menu bar: every item is a command ---- */
  const MENUS = {
    file: () => [{ cmd: 'file.new' }, { cmd: 'file.open' }, { cmd: 'file.browser' }, '-', { cmd: 'file.save' }, { cmd: 'file.saveAs' }, { cmd: 'file.versions' }, '-', { cmd: 'audio.import' }, { cmd: 'midi.import' }, { cmd: 'file.importPackage' }, '-', { cmd: 'lesson.preview' }, { cmd: 'ws.export' }, { cmd: 'file.exportPackage' }, '-', { cmd: 'file.close' }],
    edit: () => [{ cmd: 'edit.undo' }, { cmd: 'edit.redo' }, { cmd: 'edit.history' }, '-', { cmd: 'edit.cut' }, { cmd: 'edit.copy' }, { cmd: 'edit.paste' }, { cmd: 'edit.duplicate' }, { cmd: 'edit.delete' }, '-', { cmd: 'edit.selectAll' }, { cmd: 'edit.escape' }, '-', { cmd: 'edit.split' }, { cmd: 'edit.glue' }, { cmd: 'edit.lock' }, '-', { cmd: 'edit.quantize' }, { cmd: 'edit.unquantize' }, { cmd: 'edit.nudgeR' }, { cmd: 'edit.nudgeL' }, '-', { cmd: 'edit.timeBase' }],
    track: () => [{ cmd: 'track.addAudio' }, { cmd: 'track.addChords' }, { cmd: 'track.addRhythm' }, { cmd: 'track.addMelody' }, { cmd: 'track.addSolo' }, { cmd: 'track.addLyrics' }, { cmd: 'track.addMidi' }, { cmd: 'track.addBus' }, { cmd: 'track.addAux' }, '-', { cmd: 'track.duplicate' }, { cmd: 'track.rename' }, { cmd: 'track.delete' }, { cmd: 'track.group' }, '-', { cmd: 'track.mute' }, { cmd: 'track.solo' }, { cmd: 'track.arm' }, { cmd: 'track.lock' }],
    audio: () => [{ cmd: 'audio.import' }, { cmd: 'audio.record' }, '-', { cmd: 'edit.fadeIn' }, { cmd: 'edit.fadeOut' }, { cmd: 'edit.crossfade' }, '-', { cmd: 'audio.relink' }, { cmd: 'audio.settings' }],
    midi: () => [{ cmd: 'midi.connect' }, { cmd: 'midi.typing' }, '-', { cmd: 'midi.modeRhythm' }, { cmd: 'midi.modeChord' }, { cmd: 'midi.modeMelody' }, '-', { cmd: 'midi.step' }, { cmd: 'midi.capture' }, { cmd: 'midi.monitor' }, '-', { cmd: 'midi.import' }, { cmd: 'midi.export' }],
    rhythm: () => [{ cmd: 'rhythm.down' }, { cmd: 'rhythm.up' }, { cmd: 'rhythm.downAcc' }, { cmd: 'rhythm.upAcc' }, { cmd: 'rhythm.rest' }, { cmd: 'rhythm.triplet' }, { cmd: 'rhythm.mute' }, '-', { cmd: 'rhythm.library' }, { cmd: 'rhythm.expand' }],
    chords: () => [{ cmd: 'chord.add' }, { cmd: 'chord.library' }, { cmd: 'midi.modeChord' }, '-', { cmd: 'ws.chords' }],
    tempo: () => [{ cmd: 'tempo.add' }, { cmd: 'tempo.tap' }, { cmd: 'tempo.setAtPlayhead' }, { cmd: 'tempo.setSig' }, '-', { cmd: 'ws.beat' }, { cmd: 'beat.anchorPlayhead' }, { cmd: 'beat.reset' }],
    view: () => [{ cmd: 'view.zoomIn' }, { cmd: 'view.zoomOut' }, { cmd: 'view.zoomSel' }, { cmd: 'view.fit' }, { cmd: 'view.fitLoop' }, { cmd: 'view.vzoomIn' }, { cmd: 'view.vzoomOut' }, '-', { cmd: 'view.follow' }, { cmd: 'view.rulerTime' }, { cmd: 'view.rulerBars' }, { cmd: 'view.globals' }, '-', { cmd: 'view.browser' }, { cmd: 'view.inspector' }, { cmd: 'view.editor' }, { cmd: 'view.maxTimeline' }, { cmd: 'view.maxEditor' }, { cmd: 'view.fullscreen' }],
    tools: () => ['pointer', 'pencil', 'eraser', 'scissors', 'glue', 'marquee', 'hand', 'zoom', 'fade', 'velocity', 'automation', 'beatmap'].map(x => ({ cmd: 'tool.' + x })),
    window: () => ORDER.map(id => ({ cmd: 'ws.' + id })).concat(['-', { cmd: 'view.layoutDefault' }, { cmd: 'view.layoutEdit' }, { cmd: 'view.layoutMix' }, { cmd: 'view.layoutRecord' }, { cmd: 'view.saveLayout' }, { cmd: 'view.resetLayout' }]),
    help: () => [{ cmd: 'palette.open' }, { cmd: 'help.shortcuts' }, { cmd: 'help.about' }]
  };

  /* ================= the frame loop: transport displays, the active workspace ================= */
  let lastSt = 0, lastLu = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame); if (!C.store.P) return;
    const E = C.eng, T = E.T, pos = E.position(), tr = ui.tr;
    ui.frames.forEach(fn => { try { fn(pos, now); } catch (e) { console.warn(e); } });
    if (ui._ov) ui._ov.frame(pos);   // the song overview in the top bar   // floating windows (plugins) draw here, whatever workspace is open
    if (tr) {
      const shown = T.playing && !T.preRoll && pos < T.playFrom && pos > T.playFrom - .5 ? T.playFrom : pos;   // the first ~60 ms + output latency: the start, not a time before it
      if (!tr.time.dataset.edit) tr.time.value = C.fmt(shown);
      if (!tr.bbt.dataset.edit) tr.bbt.value = C.tm.fmtBBT(shown);
      if (!tr.bpm.dataset.edit) tr.bpm.value = fmtBpm(C.tm.getTempoAtTime(pos));
      if (!tr.met.dataset.edit) { const sg = C.tm.sigAtTime(pos); tr.met.value = sg.num + '/' + sg.den; }
      const ps = T.starting ? 'starting' : T.playing ? 'on' : 'off';
      if (tr.play.dataset.ps !== ps) {
        tr.play.dataset.ps = ps; tr.play.classList.toggle('on', T.playing); tr.play.classList.toggle('busy', !!T.starting);
        tr.play.firstChild.style.display = T.playing ? 'none' : ''; tr.play.lastChild.style.display = T.playing ? '' : 'none';   // two icons, shown in turn: the element under the pointer is never replaced
        tr.play.setAttribute('aria-label', t(T.playing ? 'cpro.tr.pause' : T.starting ? 'cpro.tr.starting' : 'cpro.tr.play')); tr.play.setAttribute('aria-pressed', String(T.playing)); tr.play.setAttribute('aria-busy', String(!!T.starting));
      }
      tr.rec.classList.toggle('on', !!(C.midi.Rec.on || E.R.on)); tr.loop.classList.toggle('on', T.loop.on); tr.click.classList.toggle('on', T.click); tr.count.classList.toggle('on', !!(C.store.P.prefs.countIn));
      tr.midiLed.classList.toggle('on', C.midi.active); const il = E.R.an ? E.inputLevel() : -Infinity; tr.audLed.classList.toggle('on', il > -45); tr.audLed.classList.toggle('rec', il > -1);
      if (now - lastSt > 400) { lastSt = now; tr.dsp.textContent = T.playing ? Math.round(T.lateMax * 1000) + ' ms' : ''; T.lateMax = 0; paintStatus(); }
    }
    if (T.playing && now - lastLu > 100) { lastLu = now; E.loudness(); }
    const w = WS.get(active); if (w && w.frame) w.frame(pos, now);
  }
  function paintStatus() {
    if (!root) return;
    const P = C.store.P;
    root.querySelectorAll('.cpr-review, .cpr-deliver, .cpr-title .save').forEach(b => { b.disabled = !P; });
    if (!P) return;
    const dirty = C.store.dirty;
    const pn = root.querySelector('.cpr-title .pn'), st = root.querySelector('.cpr-title .st');
    pn.textContent = PD.i18n.pick(P.meta.title) || P.id; pn.title = pn.textContent;
    st.classList.toggle('dirty', dirty || saving);
    st.textContent = saving ? t('cpro.st.saving') : ui.localError ? '⚠ ' + t('cpro.st.unsaved') : dirty ? t('cpro.st.unsaved') : t('cpro.st.saved'); st.title = t('cpro.sync.local') + ': ' + (ui.localError || st.textContent);
    { const cl = root.querySelector('.cpr-title .cl'), on = !!(PD.cloud && PD.cloud.configured && PD.cloud.user && PD.cloud.isOwner), sy = on && C.project && C.project.syncOf ? C.project.syncOf() : null; cl.hidden = !on;
      if (on) { const k = !sy ? 'pending' : sy.state === 'known' ? 'synced' : sy.state; cl.dataset.s = k; cl.textContent = '☁ ' + (k === 'synced' ? t('cpro.sync.s.synced', { r: sy.rev }) : t('cpro.sync.s.' + k)); cl.title = t('cpro.sync.acct') + ': ' + cl.textContent.slice(2) + (sy && sy.msg ? ' — ' + sy.msg : ''); } }
    const n = C.sel.ids.size, selected = n === 1 ? C.sel.events()[0] : null, range = C.sel.range;
    root.querySelector('.cpr-status .sel').textContent = range && range.b > range.a
      ? t('cpro.desk.selection', { a: C.fmt(range.a), b: C.fmt(range.b) })
      : selected ? C.fmt(C.ev.s(selected)) + ' · ' + t('cpro.nSel', { n })
      : n ? t('cpro.nSel', { n }) : t('cpro.noSel');
    if (ui.tr.speed !== document.activeElement && +ui.tr.speed.value !== C.eng.T.rate) ui.tr.speed.value = C.eng.T.rate;
    if (ui.tr.snap !== document.activeElement && ui.tr.snap.value !== (P.prefs.snap || '1/16')) ui.tr.snap.value = P.prefs.snap || '1/16';
    const c = C.eng.raw; root.querySelector('.cpr-status .eng').textContent = c ? t('cpro.engine', { sr: c.sampleRate, lat: Math.round(((c.baseLatency || 0) + (c.outputLatency || 0)) * 1000) }) : '';
    const vs = C.vi.stats(), br = C.vi.bankReady(); root.querySelector('.cpr-status .vi').textContent = 'PANDURI VI ' + br.ok + '/' + br.n + (vs.missed ? ' · ' + vs.missed + ' ✗' : '');
    { const T = C.eng.T, sx = root.querySelector('.cpr-status .sx'); sx.textContent = C.midi.Rec.on ? '● REC' : T.starting ? '… ' + t('cpro.tr.starting') : T.stall ? '⚠ ' + t('cpro.tr.stall') : T.err ? '⚠ ' + t('cpro.tr.noStart') : T.playing ? '▶' + (C.eng.loadingN ? ' · ' + t('cpro.tr.loading') : '') : '■'; sx.classList.toggle('warn', !!(T.stall || T.err)); }
    const cyc = root.querySelector('.cyc'), Lp = C.eng.T.loop;
    cyc.hidden = !Lp.on;
    if (Lp.on) cyc.textContent = '⟳ ' + C.fmt(Lp.a).slice(0, 8) + '–' + C.fmt(Lp.b).slice(0, 8);
    root.querySelectorAll('[data-lay]').forEach(b => b.setAttribute('aria-pressed', ui.layoutOn(b.dataset.lay)));
  }
  let saving = false, lastWhere = 'local'; ui.setSaving = (v, where) => { saving = v; if (where) lastWhere = where; paintStatus(); };
  function cloudMenu(anchor) {
    const sy = C.project.syncOf() || {}, I = [{ head: t('cpro.sync.acct') + ' · ' + anchor.textContent.slice(2) }];
    if (sy.server && sy.server.rev != null) I.push({ head: (PD.i18n.lang === 'ka' ? 'ანგარიშში: ვერსია ' : 'Account: revision ') + sy.server.rev });
    if (sy.msg) I.push({ head: sy.msg.slice(0, 140) });
    I.push('-');
    if (sy.state === 'conflict' || sy.state === 'stale') I.push({ label: t('cpro.sync.resolve'), run: () => C.project.resolve() });
    if (sy.state === 'offline' || sy.state === 'error' || sy.state === 'pending') I.push({ label: t('cpro.sync.retry'), run: () => C.project.retrySync() });
    I.push({ cmd: 'file.save' }, { cmd: 'file.versions' });
    ui.menuAt(anchor, I);
  }

  let behind = [];
  /** while Creator Pro is open the app page under it is out of the Tab order and the screen reader's tree */
  function inertBehind(on) { if (on) { behind = [...document.body.children].filter(x => x !== root && x.id !== 'cpro-back' && !x.inert && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(x.tagName)); behind.forEach(x => { x.inert = true; }); } else { behind.forEach(x => { x.inert = false; }); behind = []; } }
  ui.inertBehind = inertBehind;
  /* ================= open / close ================= */
  let unsub = [];
  ui.open = async (id) => {
    if (!C.allowed()) { ui.toast(C.desktop() ? t('cpro.only') : t('cpro.onlyDesk')); return false; }
    if (opened) { if (id) await C.project.open(id); return true; }
    css(); document.body.append(shell()); opened = true; inertBehind(true); if (C.lessonFlow) C.lessonFlow(document.querySelector('#cpro .cpr-flow'));
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey, true); document.addEventListener('keyup', onKeyUp, true);
    C.eng.ensure();
    unsub.push(ui.on(k => { if (k === 'project' && active) ui.go(active, true); if (k === 'layout') paintStatus(); }), () => { if (ui._ov) ui._ov.destroy(); ui._ov = null; });
    unsub.push(C.store.on(f => { if (f.trk || f.all) C.eng.sync(); if (f.ev && !f.live && C.eng.T.playing && !C.midi.Rec.on && !f.hist) C.eng.seek(C.eng.position()); paintStatus(); }), C.sel.on(paintStatus), C.eng.on(k => { if (k === 'play' || k === 'stop' || k === 'loop' || k === 'state' || k === 'starting' || k === 'assets') paintStatus(); if (k === 'error' || k === 'stall') { paintStatus(); ui.toast(t(k === 'error' ? 'cpro.tr.noStartLong' : 'cpro.tr.stallLong', { s: C.eng.raw ? C.eng.raw.state : '—' }), { ms: 12000, action: k === 'stall' ? { label: t('cpro.tr.reconnect'), run: () => { const at = C.eng.position(); C.eng.reopen(); C.eng.seek(at); C.eng.play(); } } : { label: t('cpro.tr.audioSet'), run: () => C.openSettings && C.openSettings('audio') } }); } if (k === 'play' && C.eng.loadingN) ui.toast(t('cpro.tr.loadingLong'), { ms: 3000 }); }));
    const ok = id ? await C.project.open(id) : await C.project.openLast();
    if (!ok) C.project.browser({ first: true });   // shown, not waited for: the workspace is ready behind it
    ui.go(PD.store.get('cpro.ws', 'arrange')); raf = requestAnimationFrame(frame); paintStatus();
    window.addEventListener('beforeunload', guard);
    return true;
  };
  const guard = e => { if (C.store.P && C.store.dirty) { C.project.autosave(true); e.preventDefault(); e.returnValue = ''; } };
  ui.close = async () => {
    if (C.store.P && C.project.flush) { ui.setSaving(true); try { await C.project.flush(); } catch (_) {} ui.setSaving(false); }   // a save in progress finishes first
    if (C.store.P && C.store.dirty) { const v = await ui.dialog({ title: t('cpro.app'), body: h('p', { text: t('cpro.unsavedQ'), style: 'margin:0' }), buttons: [{ label: t('cpro.cancel'), value: 'cancel' }, { label: t('cpro.discard'), value: 'discard', danger: true }, { label: t('cpro.save'), pri: true, value: 'save' }] }); if (!v || v === 'cancel') return false; if (v === 'save') { if (!await C.project.save()) return false; } else C.project.dropRecovery(); }
    { const fl = document.querySelector('#cpro .cpr-flow'); if (fl && fl._un) fl._un(); }
    ui.closeFloats();
    C.eng.pause(); C.midi.Rec.stop(); C.eng.closeInput(); cancelAnimationFrame(raf); const w = WS.get(active); if (w && w.unmount && w._mounted) w.unmount(); if (w) w._mounted = false; active = null;
    unsub.forEach(f => f()); unsub = []; document.removeEventListener('keydown', onKey, true); document.removeEventListener('keyup', onKeyUp, true); window.removeEventListener('beforeunload', guard);
    ui.closePop(); tipHide(); inertBehind(false); root.remove(); root = null; main = null; opened = false; document.documentElement.style.overflow = '';
    if (C.eng.raw && C.eng.raw.state === 'running') C.eng.raw.suspend().catch(() => {});
    C.store.close(); if (PD.app && PD.app.route === 'creatorpro') PD.app.go('profile');   // the retired Creator page is gone; #creator would open the DAW again
    return true;
  };
  ui.isOpen = () => opened; ui.root = () => root; ui.repaint = paintStatus;

  /* ================= the palette ================= */
  ui.palette = () => {
    if (document.querySelector('.cpr-pal')) return; const box = h('div', { class: 'cpr-pal', role: 'dialog' }), inp = h('input', { type: 'text', placeholder: t('cpro.pal.ph'), spellcheck: 'false', 'aria-label': t('cpro.pal.ph') }), ls = h('div', { class: 'ls', role: 'listbox' });
    let hl = 0, found = []; const close = () => { box.remove(); document.removeEventListener('pointerdown', out, true); };
    const out = e => { if (!box.contains(e.target)) close(); };
    const norm = s => String(s || '').toLowerCase();
    const paint = () => {
      const q = norm(inp.value).trim().split(/\s+/).filter(Boolean), all = C.cmd.all().filter(d => !d.hidden);
      found = all.map(d => { const hay = norm(C.cmd.label(d) + ' ' + (typeof d.label === 'string' && PD.i18n.en ? PD.i18n.en(d.label) || '' : '') + ' ' + t('cpro.cat.' + d.cat) + ' ' + (PD.i18n.en ? PD.i18n.en('cpro.cat.' + d.cat) || '' : '') + ' ' + d.id + ' ' + ui.keysOf(d.id)); let sc = 0; for (const w of q) { const i = hay.indexOf(w); if (i < 0) return null; sc += i; } const r = recent.indexOf(d.id); return { d, sc: sc - (r >= 0 ? 100 - r : 0) + (C.cmd.enabled(d) ? 0 : 500) }; }).filter(Boolean).sort((a, b) => a.sc - b.sc).slice(0, 60).map(x => x.d);
      hl = Math.min(hl, Math.max(0, found.length - 1)); ls.innerHTML = '';
      if (!found.length) ls.append(h('div', { class: 'cpr-empty', text: t('cpro.pal.none') }));
      found.forEach((d, i) => { const it = h('div', { class: 'it' + (i === hl ? ' hl' : '') + (C.cmd.enabled(d) ? '' : ' dim'), role: 'option' }, [h('span', { text: C.cmd.label(d) }), h('span', { class: 'cat', text: t('cpro.cat.' + d.cat) }), h('kbd', { text: ui.keysOf(d.id) })]); it.onclick = () => { close(); C.cmd.run(d.id); }; it.onpointermove = () => { if (hl !== i) { hl = i; ls.querySelectorAll('.it').forEach((x, j) => x.classList.toggle('hl', j === i)); } }; ls.append(it); });
    };
    inp.oninput = () => { hl = 0; paint(); };
    inp.onkeydown = e => { if (e.key === 'ArrowDown') { e.preventDefault(); hl = Math.min(found.length - 1, hl + 1); paint(); ls.querySelector('.hl') && ls.querySelector('.hl').scrollIntoView({ block: 'nearest' }); } else if (e.key === 'ArrowUp') { e.preventDefault(); hl = Math.max(0, hl - 1); paint(); ls.querySelector('.hl') && ls.querySelector('.hl').scrollIntoView({ block: 'nearest' }); } else if (e.key === 'Enter') { e.preventDefault(); const d = found[hl]; close(); if (d) C.cmd.run(d.id); } else if (e.key === 'Escape') { e.preventDefault(); close(); } };
    box.append(inp, ls); root.append(box); paint(); inp.focus(); setTimeout(() => document.addEventListener('pointerdown', out, true), 0);
  };

  /* ================= the on-screen MIDI keyboard ================= */
  /** keys from lo to hi; labels(n) → text under a key; onNote(n, on) */
  ui.keyboard = (lo, hi, labels, onNote) => {
    const el = h('div', { class: 'cpr-kb', role: 'group', 'aria-label': 'MIDI keyboard' }), whites = [], BL = [1, 3, 6, 8, 10];
    for (let n = lo; n <= hi; n++) if (!BL.includes(n % 12)) whites.push(n);
    const wW = 100 / whites.length, keys = new Map();
    whites.forEach(n => { const lab = labels ? labels(n) : null, k = h('div', { class: 'w', 'data-n': n }, lab ? [h('b', { text: lab[0] || '' }), h('span', { text: lab[1] || PD.theory.name(n) })] : [h('span', { text: n % 12 === 0 ? PD.theory.name(n) : '' })]); el.append(k); keys.set(n, k); });
    for (let n = lo; n <= hi; n++) if (BL.includes(n % 12)) { const wi = whites.indexOf(n - 1); if (wi < 0) continue; const k = h('div', { class: 'b', 'data-n': n, style: 'left:calc(' + ((wi + 1) * wW) + '% - ' + (wW * .3) + '%);width:' + (wW * .6) + '%' }); el.append(k); keys.set(n, k); }
    const on = new Map();
    el.onpointerdown = e => { const k = e.target.closest('[data-n]'); if (!k) return; e.preventDefault(); el.setPointerCapture(e.pointerId); const n = +k.dataset.n; on.set(e.pointerId, n); k.classList.add('down'); onNote(n, true, Math.round(40 + 87 * C.clamp((e.offsetY || 40) / (k.clientHeight || 80), 0, 1))); };
    const up = e => { const n = on.get(e.pointerId); if (n == null) return; on.delete(e.pointerId); const k = keys.get(n); if (k) k.classList.remove('down'); onNote(n, false); };
    el.onpointerup = up; el.onpointercancel = up;
    el.light = (n, v) => { const k = keys.get(n); if (k) k.classList.toggle('down', v); };
    return el;
  };
})();
