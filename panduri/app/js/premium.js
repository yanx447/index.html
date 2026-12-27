/* =====================================================================
   Levels · Premium / VIP · admin
   LEVELS start at 0 and never end: XP comes only from real practice
   (correct notes and strokes heard by the microphone, minutes played,
   steps completed, the daily goal). Each level band has a program.
   PREMIUM is active while the account's vip_until is in the future —
   set by a purchase (payment webhook) or by the admin (VIP).
   Without a server or a payment provider nothing is sold or unlocked
   by pretending: the paywall says what is missing.
   ===================================================================== */
PD.i18n.add({
  'fx.goalDone': ['დღევანდელი მიზანი შესრულდა!', "Today's goal is done!"],
  'lv.level': ['ლეველი {n}', 'Level {n}'], 'lv.xp': ['{a} / {b} XP', '{a} / {b} XP'], 'lv.toNext': ['{n} XP შემდეგ ლეველამდე', '{n} XP to the next level'],
  'lv.t0': ['დამწყები', 'Beginner'], 'lv.t1': ['მოსწავლე', 'Student'], 'lv.t2': ['მუსიკოსი', 'Musician'], 'lv.t3': ['ოსტატი', 'Master'], 'lv.t4': ['ლეგენდა', 'Legend'],
  'lv.t5': ['მოყვარული', 'Enthusiast'], 'lv.t6': ['დამკვრელი', 'Player'], 'lv.t7': ['ვირტუოზი', 'Virtuoso'], 'lv.t8': ['ფანდურის მაესტრო', 'Fanduri Maestro'],
  'lv.up': ['ახალი ლეველი!', 'Level up!'], 'lv.upD': ['ლეველი {n} · {t}', 'Level {n} · {t}'], 'lv.program': ['ლეველის პროგრამა', 'Level program'], 'lv.programD': ['შენი ლეველისთვის: {p}', 'For your level: {p}'],
  'lv.open': ['პროგრამის გახსნა', 'Open the program'], 'lv.great': ['მშვენიერია', 'Great'], 'lv.how': ['XP მოდის ნამდვილი დაკვრიდან (სწორი ნოტები და დარტყმები, ვარჯიშის წუთები, დასრულებული ნაბიჯები, დღის მიზანი) და სწავლიდან: წაკითხული თეორიის თავი +10, გავლილი სოლფეჯიოს დონე +20.', 'XP comes from real playing (correct notes and strokes, minutes practised, completed steps, the daily goal) and from learning: a theory chapter read +10, a solfège level passed +20.'],
  'pm.title': ['პრემიუმი', 'Premium'], 'pm.lead': ['მთელი სასწავლო პროგრამა და VIP შესაძლებლობები.', 'The whole programme and VIP features.'],
  'pm.monthly': ['თვიური', 'Monthly'], 'pm.yearly': ['წლიური', 'Yearly'], 'pm.perMonth': ['თვეში', 'per month'], 'pm.perYear': ['წელიწადში', 'per year'], 'pm.best': ['ყველაზე მომგებიანი', 'Best value'],
  'pm.buy': ['შეძენა', 'Buy Premium'], 'pm.restore': ['შეძენის აღდგენა', 'Restore purchase'], 'pm.active': ['პრემიუმი აქტიურია — {d}-მდე', 'Premium is active — until {d}'], 'pm.vip': ['VIP წევრი', 'VIP member'], 'pm.adminOn': ['ადმინი — ყველაფერი ჩართულია', 'Admin — everything is unlocked'], 'pm.priceSoon': ['ფასი მალე', 'Price soon'], 'pm.forever': ['ვადის გარეშე', 'no end date'],
  'pm.f1': ['ყველა ლეველის პროგრამა (საშუალო და რთული)', 'Every level programme (intermediate and advanced)'], 'pm.f2': ['ტრენაჟორის ყველა დონე: მთელი ტარი, სისწრაფე, სმენა', 'Every trainer level: full neck, speed, ear training'],
  'pm.f3': ['ჭკვიანი ვარჯიში შენი შეცდომებიდან', 'Smart practice from your own mistakes'], 'pm.f4': ['ვიდეო ზარი სხვა მოსწავლეებთან', 'Video calls with other learners'], 'pm.f5': ['ახალი სიმღერები და მასწავლებლის გაკვეთილები, როგორც კი დაემატება', 'New songs and teacher lessons as soon as they are added'], 'pm.f6': ['VIP ნიშანი საზოგადოებაში', 'VIP badge in the community'],
  'pm.f7': ['ნოტების ამოცნობა სიმღერიდან — ნოტი ნოტზე, ფანდურის სიმებზე და ლადებზე', 'Note-by-note transcription — mapped to fanduri strings and frets'],
  'pm.f8': ['6 ნოტაციის ხედი: სანოტო, roll, ასოები, სოლფეჯიო, ციფრები, ტაბი', 'Six notation views: staff, roll, letters, solfège, numbers, tab'],
  'pm.f9': ['ექსპორტი: MIDI · MusicXML · ფანდურის ტაბი · JSON', 'Export: MIDI · MusicXML · fanduri tab · JSON'],
  'pm.f10': ['ხელით შესწორება — ნოტი და აკორდი შეასწორე თავად', 'Manual correction — fix any note or chord yourself'],
  'pm.f11': ['ვიდეოს ანალიზი (mp4, mov, webm…)', 'Video analysis (mp4, mov, webm…)'],
  'pm.f12': ['სიმღერის დაყოფა ინსტრუმენტებად (ვოკალი · ბანი · დრამი · სხვა)', 'Stem splitting (vocals · bass · drums · other)'],
  'pm.f13': ['AI სტუდია შეზღუდვების გარეშე — რამდენი სიმღერა გინდა, როდის გინდა', 'The AI studio with no limits — as many songs as you like, whenever you like'],
  'pm.f14': ['შენი სიმღერის სწავლა — AI მას ბანი-აჭარულის მსგავს გაკვეთილად აქცევს', 'Learn your own song — the AI turns it into a lesson like Bani-Acharuli'],
  'pm.freeT': ['უფასოდ რჩება', 'Free forever'],
  'pm.free': ['დამწყების სრული პროგრამა · აკორდების ბიბლიოთეკა 3D ხელით · სიმების აწყობა · მეტრონომი · რითმები · თეორია და სოლფეჯიო · ვარჯიში მიკროფონით, ლეველები და პროგრესი · AI სტუდიაში ტემპი (BPM), ტონალობა, აკორდები, რითმის ამოცნობა და სრული ფლეირი — დღეში ერთი სიმღერა, {n} საათით ღია', 'The whole beginner programme · chord library with the 3D hand · tuner · metronome · rhythms · theory and solfège · practice with the microphone, levels and progress · in the AI studio: tempo (BPM), key, chords, rhythm detection and the full player — one song a day, open for {n} hours'],
  'pm.perYearM': ['≈ {p} თვეში · {d}% ნაკლები', '≈ {p} a month · {d}% less'],
  'pm.once': ['ერთჯერადი გადახდა — ავტომატურად არ განახლდება.', 'One-time payment — does not renew automatically.'],
  'pm.payError': ['გადახდა ვერ გაიხსნა. სცადე ხელახლა.', 'Checkout could not open. Please try again.'],
  'pm.checking': ['გადახდა მოწმდება. პრემიუმი ჩაირთვება სერვერის დადასტურების შემდეგ.', 'Payment is being checked. Premium starts after server confirmation.'],
  'pm.blocked': ['ამ ანგარიშზე პრემიუმი დაბლოკილია.', 'Premium is blocked for this account.'],
  'pm.noPay': ['შეძენა დროებით მიუწვდომელია. მოგვიანებით სცადე.', 'Purchases are temporarily unavailable. Please try again later.'],
  'pm.loadingPay': ['იტვირთება გადახდის მეთოდები…', 'Loading payment methods…'],
  'pm.tbc': ['ბარათი / Apple Pay / Google Pay', 'Card / Apple Pay / Google Pay'],
  'pm.paypal': ['PayPal', 'PayPal'],
  'pm.store': ['მაღაზიის მეშვეობით', 'Through the store'],
  'pm.renew': ['გამოწერა ავტომატურად განახლდება, თუ მაღაზიის პარამეტრებიდან არ გააუქმებ. ფასი და პერიოდი ნაჩვენებია მაღაზიის გადახდის ფანჯარაშიც.', 'Your subscription renews automatically unless cancelled in store settings. The store payment sheet also shows the price and period.'],
  'pm.restored': ['შეძენა აღდგენილია.', 'Purchase restored.'],
  'pm.noneFound': ['მოქმედი შეძენა ვერ მოიძებნა.', 'No active purchase found.'],
  'pm.termsLink': ['მომსახურების პირობები', 'Terms of use'],
  'pm.privacyLink': ['კონფიდენციალურობის პოლიტიკა', 'Privacy policy'],
  'pm.manageSub': ['გამოწერის მართვა', 'Manage subscription'],
  'pm.needAccount': ['პრემიუმისთვის საჭიროა ანგარიში — ჯერ შედი.', 'Premium needs an account — sign in first.'], 'pm.locked': ['პრემიუმ ფუნქცია', 'Premium feature'],
  'pa.title': ['პრემიუმის მართვა', 'Premium management'], 'pa.lead': ['ვის აქვს პრემიუმი და ვის არა. ცვლილებებს სერვერი ამოწმებს — მხოლოდ ადმინს შეუძლია.', 'Who has Premium and who does not. The server checks every change — only admins can make them.'],
  'pa.row': ['მომხმარებლები, პრემიუმის მიცემა და გაუქმება', 'Members, granting and removing Premium'],
  'pa.all': ['ყველა', 'All'], 'pa.with': ['აქვს', 'Has it'], 'pa.without': ['არ აქვს', 'Does not'], 'pa.banned': ['დაბლოკილი', 'Blocked'],
  'pa.sForever': ['♾️ სამუდამო პრემიუმი', '♾️ Lifetime Premium'], 'pa.sUntil': ['პრემიუმი · {d}-მდე', 'Premium · until {d}'], 'pa.sNone': ['პრემიუმის გარეშე', 'No Premium'], 'pa.sBanned': ['🚫 სამუდამოდ დაბლოკილი', '🚫 Blocked for good'], 'pa.sAdmin': ['ადმინი — ყველაფერი ჩართულია', 'Admin — everything unlocked'],
  'pa.cancel': ['გაუქმება', 'Remove'], 'pa.ban': ['სამუდამოდ გაუქმება', 'Remove for good'], 'pa.restore': ['ბლოკის მოხსნა + სამუდამო', 'Unblock + lifetime'], 'pa.month': ['1 თვე', '1 month'], 'pa.year': ['1 წელი', '1 year'], 'pa.forever': ['მუდმივი', 'Permanent'],
  'pa.cCancel': ['{n}: პრემიუმი გაუქმდეს? მომავალში ისევ შეიძლება მიეცეს.', '{n}: remove Premium? It can be given again later.'], 'pa.cBan': ['{n}: პრემიუმი სამუდამოდ გაუქმდეს? ყიდვითაც ვეღარ ჩაირთვება, სანამ ✅-ით არ მოხსნი.', '{n}: remove Premium for good? Even a purchase will not turn it on until you lift it with ✅.'],
  'pa.done': ['შენახულია: {n}', 'Saved: {n}'], 'pa.you': ['შენ', 'You'], 'pa.need': ['ეს გვერდი მხოლოდ აპის მფლობელისთვისაა.', 'This page is for the app owner only.'], 'pa.signin': ['შესვლა', 'Sign in'],
  'pa.legend': ['❌ ერთჯერადი გაუქმება · 🚫 სამუდამოდ გაუქმება · ✅ ბლოკის მოხსნა და სამუდამო პრემიუმი · 1️⃣ ერთი თვე · 1️⃣2️⃣ ერთი წელი · ♾️ მუდმივი', '❌ remove once · 🚫 remove for good · ✅ unblock and lifetime Premium · 1️⃣ one month · 1️⃣2️⃣ one year · ♾️ permanent'],
  'pa.count': ['{n} ადამიანი', '{n} people'], 'pa.noOne': ['ამ სიაში არავინაა', 'Nobody in this list'],
  'ad.title': ['ადმინისტრირება', 'Administration'], 'ad.lead': ['მომხმარებლები, VIP და როლები. ცვლილებებს სერვერი ამოწმებს — მხოლოდ ადმინს შეუძლია.', 'Users, VIP and roles. The server checks every change — only admins can make them.'],
  'ad.search': ['ძიება: სახელი, ელფოსტა, ტელეფონი', 'Search: name, email, phone'], 'ad.vipMonth': ['VIP +1 თვე', 'VIP +1 month'], 'ad.vipYear': ['VIP +1 წელი', 'VIP +1 year'], 'ad.vipForever': ['VIP სამუდამოდ', 'VIP forever'], 'ad.vipOff': ['VIP-ის მოხსნა', 'Remove VIP'],
  'ad.makeAdmin': ['ადმინად დანიშვნა', 'Make admin'], 'ad.removeAdmin': ['ადმინის მოხსნა', 'Remove admin'], 'ad.none': ['ვერავინ მოიძებნა', 'Nobody found'], 'ad.saved': ['შენახულია', 'Saved'], 'ad.admin': ['ადმინი', 'Admin'], 'ad.joined': ['დარეგისტრირდა {d}', 'Joined {d}']
});

PD.levels = (() => {
  // XP needed to go from level L to L+1 grows gently; there is no last level
  const need = L => 100 + 40 * L;
  const at = L => 100 * L + 20 * L * (L - 1);
  const levelOf = xp => { let L = 0; while (at(L + 1) <= xp) L++; return L; };
  // nine titles; the five older ones keep their levels (5 · 10 · 20 · 35), so nobody's title goes down
  const TIERS = [[0, 't0'], [5, 't1'], [6, 't5'], [8, 't6'], [10, 't2'], [15, 't7'], [20, 't3'], [28, 't8'], [35, 't4']];
  const tier = L => { let k = 't0'; TIERS.forEach(([a, n]) => { if (L >= a) k = n; }); return 'lv.' + k; };
  /** level program: which part of the learning path fits this level */
  const PROGRAM = [[0, 'foundation'], [3, 'beginner'], [7, 'intermediate'], [13, 'advanced']];
  const programOf = L => { let p = 'foundation'; PROGRAM.forEach(([a, id]) => { if (L >= a) p = id; }); return p; };
  /** XP: the device's own count (a guest's, and the backup) and, signed in, the server's (records.js): shown at once, corrected by the server.
      ref names what earned it, so the server counts each thing once */
  function add(n, why, ref) {
    n = Math.max(0, Math.round(n || 0)); if (!n) return;
    PD.store.set('xp', PD.store.get('xp', 0) + n);
    if (PD.records) PD.records.bump(n);
    PD.bus.emit('xp', { n, why, xp: api.xp });
    seen();
    if (PD.records) PD.records.claim(why, ref, n);
  }
  /** a new level is celebrated once, however it arrived (here, or from the server, or another device) */
  function seen() {
    const k = 'lv.seen.' + ((PD.cloud && PD.cloud.uid) || 'g'), L = api.level, was = PD.store.get(k, null);
    if (was == null || L < was) { PD.store.set(k, L); return; }
    if (L > was) { PD.store.set(k, L); PD.bus.emit('levelup', L); celebrate(L); }
  }
  // theory counts too: a theory chapter read for the first time, a solfège level passed (each only once)
  PD.bus.on('theory', d => { const seen = PD.store.get('xp.theory', {}); Object.keys(d || {}).forEach(id => { if (!seen[id]) { seen[id] = 1; PD.store.set('xp.theory', seen); add(10, 'theory', id); } }); });
  PD.bus.on('solfege', b => { const seen = PD.store.get('xp.solfege', {}); Object.keys(b || {}).forEach(k => { if (b[k] >= .8 && !seen[k]) { seen[k] = 1; PD.store.set('xp.solfege', seen); add(20, 'solfege', k); } }); });
  // XP from real practice
  PD.bus.on('session', s => {
    if (!s || s.input === 'touch') return;   // the developer touch test never earns XP
    const correct = s.correct != null ? s.correct : Math.round((s.firstTry || 0) * (s.notes || 0));
    add(correct + Math.round((s.dur || 0) / 60 * 5), s.type === 'game' ? 'game' : 'practice', s.date + ':' + (s.id || ''));   // a game round's XP the server counts from the round itself
    const day = new Date().toDateString(), goal = PD.store.get('goalMin', 15);
    const mins = PD.lessons.progress.sessions().filter(x => new Date(x.date).toDateString() === day).reduce((a, x) => a + (x.dur || 0), 0) / 60;
    if (mins >= goal && PD.store.get('xp.goalDay', '') !== day) { PD.store.set('xp.goalDay', day); add(25, 'goal', day); if (PD.fx) setTimeout(() => { PD.fx.celebrate(); PD.ui.toast(t('fx.goalDone'), 3200); }, 900); }
  });
  PD.bus.on('stageDone', d => add(30, 'stage', d && d.id ? d.id + ':' + d.stage : null));
  PD.bus.on('mastered', id => add(100, 'mastered', id));
  function celebrate(L) {
    const h = PD.h, back = h('div', { class: 'lvup', role: 'dialog', 'aria-label': t('lv.up') });
    const burst = h('div', { class: 'lvup-burst', 'aria-hidden': 'true' }, Array.from({ length: 18 }, (_, i) => h('i', { style: '--a:' + (i * 20) + 'deg;--d:' + (i % 3) * 60 + 'ms' })));
    const P = LS().PATHS.find(p => p.id === programOf(L));
    back.append(h('div', { class: 'lvup-card' }, [burst, h('div', { class: 'lvup-n', text: String(L) }), h('h2', { 'data-t': 'lv.up' }), h('p', { text: t('lv.upD', { n: L, t: t(tier(L)) }) }),
      P ? h('p', { class: 'muted', text: t('lv.programD', { p: PD.i18n.pick(P.title) }) }) : null,
      h('div', { class: 'row', style: 'justify-content:center' }, [h('button', { class: 'btn primary', 'data-t': 'lv.great', onclick: () => back.remove() }), P ? h('button', { class: 'btn', 'data-t': 'lv.open', onclick: () => { back.remove(); if (!PD.practice.active) PD.app.go('learn', P.id); } }) : null].filter(Boolean))].filter(Boolean)));
    document.body.appendChild(back); PD.i18n.apply(back);
    if (PD.fx) PD.fx.celebrate({ y: innerHeight * .38 });
    if (PD.store.get('haptics', true) && navigator.vibrate) try { navigator.vibrate([20, 60, 30]); } catch (_) {}
    setTimeout(() => back.remove(), 9000);
  }
  const LS = () => PD.lessons;
  const api = {
    get xp() { const s = PD.records && PD.records.serverXP(); return s != null ? s : PD.store.get('xp', 0); },
    get level() { return levelOf(api.xp); },
    get progress() { const L = api.level, a = at(L); return { level: L, into: api.xp - a, need: need(L), pct: (api.xp - a) / need(L) }; },
    get program() { const f = PD.app && PD.app.theoryProgram && PD.app.theoryProgram(); return f || programOf(api.level); },   // the theory part first, while any of it is still open
    tierName: L => t(tier(L == null ? api.level : L)), need, at, levelOf, programOf, add, seen, TIERS,
    /** a small level badge: ring + number */
    badge(size) {
      const p = api.progress, r = 15, c = 2 * Math.PI * r, s = size || 44;
      return '<svg viewBox="0 0 40 40" width="' + s + '" height="' + s + '" aria-hidden="true"><circle cx="20" cy="20" r="' + r + '" fill="rgba(0,0,0,.25)" stroke="rgba(255,240,228,.18)" stroke-width="4"/><circle cx="20" cy="20" r="' + r + '" fill="none" stroke="url(#lvg)" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + (c * Math.min(1, p.pct)).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 20 20)"/><defs><linearGradient id="lvg"><stop offset="0" stop-color="#D59A68"/><stop offset="1" stop-color="#D2843A"/></linearGradient></defs><text x="20" y="25" text-anchor="middle" fill="#FFE6C4" font-size="14" font-weight="700" font-family="Noto Sans Georgian, system-ui">' + p.level + '</text></svg>';
    }
  };
  return api;
})();

PD.premium = (() => {
  const h = PD.h, C = PD.cloud;
  /** what premium unlocks (edit here) */
  const FEATURES = { 'paths.advanced': 'pm.f1', 'trainer.pro': 'pm.f2', 'coach': 'pm.f3', 'songs.more': 'pm.f5',
    'ai.trans': 'pm.f7', 'ai.export': 'pm.f9', 'ai.edit': 'pm.f10', 'ai.video': 'pm.f11', 'ai.stems': 'pm.f12', 'ai.more': 'pm.f13', 'ai.learn': 'pm.f14' };
  /** what the paywall lists, in this order (f8 comes with f7, f6 is the badge) */
  const LIST = ['pm.f1', 'pm.f2', 'pm.f3', 'pm.f5', 'pm.f7', 'pm.f8', 'pm.f9', 'pm.f10', 'pm.f11', 'pm.f12', 'pm.f13', 'pm.f14', 'pm.f6'];   // calls are free for everyone (the owner, 2026-12-07): pm.f4 is no longer sold
  const FREE_AI_HOURS = 4;   // the free studio session: one song, open for this many hours, once a day
  const PRICE = { monthly: '14.99 ₾', yearly: '119.99 ₾' };
  const FREE_SONGS = new Set(['bani-acharuli']);   // the first song stays free
  const PREMIUM_PATHS = new Set(['intermediate', 'advanced']);
  const premiumPath = p => PREMIUM_PATHS.has(p.id) || !!p.premium;
  /** the one rule for every door into a lesson (Learn, Home, Songs, Rhythms, resume…): which premium feature it needs, or null */
  function featureOf(id) {
    if (!id || FREE_SONGS.has(id)) return null;
    const LS = PD.lessons, l = LS.get(id);
    if (l && l.ai) return 'ai.learn';   // a song the learner made in the AI studio
    const rid = /^rhythm-/.test(id) ? id.slice(7) : null;
    const p = LS.PATHS.find(q => q.steps.some(s => (s.kind === 'lesson' && s.id === id) || (s.kind === 'rhythm' && s.id === rid)));
    if (p && premiumPath(p)) return 'paths.advanced';
    if (l && l.free) return null;   // a lesson the owner published as free (PANDURI CREATOR PRO → Access)
    if (l && (l.type === 'song' || l.song) && !l.user) return 'songs.more';
    return null;
  }
  const until = () => { const p = C.profile; if (!p) return null; const dates = [p.vip_until, p.store_until].filter(Boolean).map(v => new Date(v)).filter(d => Number.isFinite(+d)); return dates.length ? new Date(Math.max(...dates.map(Number))) : null; };
  const api = {
    get active() { const u = until(), p = C.profile; if (C.isOwner) return true; if (p && p.premium_banned) return false; return !!(u && u > new Date()); },
    get banned() { const p = C.profile; return !!(p && p.premium_banned && !C.isOwner); },
    get vip() { const p = C.profile; return !!(api.active && p && p.plan === 'vip'); },
    get until() { return until(); },
    allows(f) { return !FEATURES[f] || api.active; },
    songFree: id => FREE_SONGS.has(id),
    featureOf, premiumPath,
    canOpen: id => { const f = featureOf(id); return !f || api.allows(f); },
    /** run fn if allowed, otherwise show the paywall */
    require(f, fn) { if (api.allows(f)) return fn && fn(); paywall(f); },
    paywall: f => paywall(f),
    admin: () => adminPanel(),
    manage: (w) => managePage(w),
    /** one line for the profile and the paywall */
    status() { const u = until(), on = u && u > new Date(); if (on) return u.getFullYear() > 2090 ? t('pm.title') + ' · ' + t('pm.forever') : t('pm.active', { d: fmtDate(u) }); return C.isOwner ? t('pm.adminOn') : ''; },
    FEATURES, LIST, PRICE, FREE_AI_HOURS
  };
  const KA_M = ['იანვარი', 'თებერვალი', 'მარტი', 'აპრილი', 'მაისი', 'ივნისი', 'ივლისი', 'აგვისტო', 'სექტემბერი', 'ოქტომბერი', 'ნოემბერი', 'დეკემბერი'];
  function fmtDate(d) { if (!d) return ''; if (d.getFullYear() > 2090) return t('pm.forever'); return PD.i18n.lang === 'ka' ? d.getDate() + ' ' + KA_M[d.getMonth()] + ' ' + d.getFullYear() : d.toLocaleDateString((PD.i18n.locale || (PD.i18n.lang === 'ka' ? 'ka-GE' : 'en-US')), { day: 'numeric', month: 'long', year: 'numeric' }); }
  function paywall(feature) {
    PD.ui.sheet((box, close) => {
      const B = PD.billing;
      box.classList.add('pw');
      box.append(h('div', { class: 'pw-crown', html: '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-6-3 6-4.5-4z" fill="#D59A68" stroke="#24140A" stroke-width=".8" stroke-linejoin="round"/></svg>' }),
        h('h2', { 'data-t': 'pm.title' }), h('p', { class: 'fg2', 'data-t': 'pm.lead' }));
      if (feature && FEATURES[feature]) box.append(h('p', { class: 'pw-why', text: t('pm.locked') + ' · ' + t(FEATURES[feature]) }));
      if (api.active) box.append(h('p', { class: 'pw-active', text: (api.vip ? t('pm.vip') + ' · ' : '') + api.status() }));
      box.append(h('ul', { class: 'pw-list' }, LIST.map(k => h('li', { 'data-t': k }))));
      box.append(h('details', { class: 'pw-free' }, [h('summary', { 'data-t': 'pm.freeT' }), h('p', { class: 'fg2', text: t('pm.free', { n: FREE_AI_HOURS }) })]));
      let plan = 'yearly', provider = null, paymentOptions = null;
      const plans = h('div', { class: 'pw-plans' }), fxn = h('p', { class: 'muted pw-fx', hidden: true });
      const methods = h('div', { class: 'chips-row', role: 'group', 'aria-label': t('pm.buy') });
      const msg = h('p', { class: 'ag-msg info', text: t('pm.loadingPay') });
      const terms = h('p', { class: 'muted', text: t(B.native ? 'pm.renew' : 'pm.once') });
      const say = text => { msg.hidden = false; msg.textContent = text; };
      // the owner sees why a store purchase is unavailable (TestFlight has no console); everyone else the plain sentence
      const why = reason => C.isOwner && reason ? ' [' + reason + ']' : '';
      function drawPlans() {
        plans.innerHTML = '';
        const current = paymentOptions.providers.find(p => p.id === provider);
        if (!current) return;
        for (const k of ['monthly', 'yearly']) {
          const price = current.prices[k];
          if (!price) continue;
          // in the language's currency at the official rate, marked ≈; the charged price is named under the plans (fxn)
          const shown = B.shown(price), label = (shown.approx ? '≈ ' : '') + shown.text;
          // a running sale: the regular price struck out beside the sale price the server charges (never on a store price)
          // the yearly plan: twelve monthly payments, struck out (a true comparison); a running sale wins over it
          const sl = PD.billing.sale(price), fmt = x => B.shown(x).text;
          const cmp = !sl && k === 'yearly' ? PD.billing.compare(price, current.prices.monthly, 12) : null, was = sl || cmp;
          plans.append(h('button', { class: 'pw-plan', 'aria-pressed': String(plan === k), onclick: () => { plan = k; drawPlans(); } }, [
            was ? h('em', { class: 'pay-off', text: t('pay.off', { n: was.pct }) }) : null,
            h('b', { text: t('pm.' + k) }), h('span', { class: 'pw-price' }, [was ? h('s', { class: 'price-was', 'aria-label': sl ? t('pay.was') : t('pay.cmpYear', { p: fmt(cmp.regular) }), text: fmt(was.regular) }) : null, label]),
            cmp ? h('small', { class: 'pw-sub', text: t('pay.cmpYear', { p: fmt(cmp.regular) }) }) : null,
            h('small', { text: t(k === 'monthly' ? 'pm.perMonth' : 'pm.perYear') })]));
        }
        if (!current.prices[plan]) { plan = current.prices.yearly ? 'yearly' : 'monthly'; drawPlans(); return; }
        const s = current.prices[plan] && B.shown(current.prices[plan]);
        fxn.hidden = !(s && s.approx); if (s && s.approx) fxn.textContent = t('pay.fxS', { p: s.exact, d: s.date });
      }
      const buy = h('button', { class: 'btn primary big', disabled: true, 'data-t': B.native ? 'pm.buy' : 'pay.continue', onclick: async () => {
        if (!C.session) { close(); PD.auth.open(); return; }
        if (api.banned) { say(t('pm.blocked')); return; }
        // website, PWA, desktop: the method is chosen on the checkout page
        if (!B.native) { close(); PD.checkout.open(plan); return; }
        buy.disabled = true;
        try {
          const result = await B.purchase(plan, provider, paymentOptions.packages && paymentOptions.packages[plan]);
          // Closing the sheet schedules history.back(), which would cancel hosted checkout navigation.
          if (result.redirecting) return;
          if (api.active) { close(); PD.app.render(); }
          else if (result.pending) say(t('pm.checking'));
        } catch (e) { if (!e.userCancelled && String(e.code) !== '1') say(t(e.message === 'billing-not-configured' ? 'pm.noPay' : 'pm.payError') + why(e.message || e.code)); }
        finally { buy.disabled = false; }
      } });
      const restore = h('button', { class: 'btn quiet', 'data-t': 'pm.restore', onclick: async () => {
        if (!C.session) { close(); PD.auth.open(); return; }
        restore.disabled = true;
        try { const active = await B.restore(); if (active) { close(); PD.app.render(); } else say(t('pm.noneFound')); }
        catch (_) { say(t('pm.payError')); }
        finally { restore.disabled = false; }
      } });
      box.append(...[B.native ? methods : null, plans, fxn, terms, buy, msg, restore].filter(Boolean));
      // App Store 3.1.2
      if (PD.app.policy) box.append(h('div', { class: 'row pm-policies' }, [['terms', 'pm.termsLink', 'set.terms'], ['privacy', 'pm.privacyLink', 'set.privacy']]
        .map(([kind, key, title]) => h('button', { class: 'btn quiet pm-policy-' + kind, text: t(key), onclick: () => PD.app.policy(kind + '.html', title) }))));
      if (B.native) box.append(h('button', { class: 'btn quiet', 'data-t': 'pm.manageSub', onclick: () => {
        const cap = window.Capacitor, url = cap.getPlatform() === 'ios' ? 'https://apps.apple.com/account/subscriptions' : 'https://play.google.com/store/account/subscriptions';
        const browser = cap.Plugins && cap.Plugins.Browser;
        if (browser) browser.open({ url }); else location.assign(url);
      } }));
      if (!C.session) { buy.disabled = false; say(t('pm.needAccount')); }
      else B.options().then(result => {
        if (!box.isConnected) return;
        paymentOptions = result;
        const available = result.providers.filter(p => p.prices.monthly || p.prices.yearly);
        if (!available.length) { say(t('pm.noPay') + why(B.native ? 'no-monthly-or-annual-package-in-current-offering' : 'no-provider')); return; }
        provider = available[0].id;
        for (const [kind] of [['terms'], ['privacy']]) {
          const link = result.policies && result.policies[kind], btn = box.querySelector('.pm-policy-' + kind);
          if (link && /^https:\/\//.test(link) && btn) btn.replaceWith(h('a', { class: 'btn quiet pm-policy-' + kind, href: link, target: '_blank', rel: 'noopener noreferrer', text: btn.textContent }));
        }
        available.forEach(p => methods.append(h('button', { class: 'chip', 'aria-pressed': String(p.id === provider), text: t('pm.' + p.id), onclick: () => {
          provider = p.id; methods.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === t('pm.' + p.id)))); drawPlans();
        } })));
        drawPlans(); buy.disabled = api.banned; msg.hidden = true;
        B.rates().then(() => { if (box.isConnected) drawPlans(); });
      }).catch(e => { console.warn('billing:', e); if (box.isConnected) say(t('pm.noPay') + why(e && e.message === 'billing-not-configured' ? 'billing-not-configured: the server gave no store key (TERMS_URL, PRIVACY_URL, REVENUECAT_SECRET_KEY, REVENUECAT_IOS_KEY)' : e && (e.message || e.code))); });

    });
  }

  /* ---------- Premium management (Settings › Premium management, admins only) ---------- */
  function managePage(w) {
    const back = () => PD.app.back('settings');
    w.append(h('div', { class: 'row pg-head' }, [h('button', { class: 'btn small backbtn', html: PD.ic.back + '<span class="sr" data-t="back"></span>', onclick: back }), h('h1', { 'data-t': 'pa.title', style: 'margin:0' })]), h('p', { class: 'muted', 'data-t': 'pa.lead' }));
    if (!C.isOwner) { w.append(h('p', { class: 'notice', 'data-t': 'pa.need' }), h('button', { class: 'btn primary', 'data-t': 'pa.signin', onclick: () => PD.auth && PD.auth.open ? PD.auth.open() : PD.app.go('profile') })); return; }
    let rows = [], filter = 'all', term = '';
    const now = () => new Date();
    const stat = u => { if (u.premium_banned) return 'banned'; return [u.vip_until, u.store_until].some(v => v && new Date(v) > now()) ? 'with' : 'without'; };
    const q = h('input', { class: 'input', type: 'search', placeholder: t('ad.search'), 'aria-label': t('ad.search') });
    const tabs = h('div', { class: 'pa-tabs', role: 'tablist' }), list = h('div', { class: 'pa-list' }), msg = h('p', { class: 'ag-msg', hidden: true });
    w.append(q, tabs, h('p', { class: 'pa-legend', 'data-t': 'pa.legend' }), msg, list);
    let tmr = 0; q.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { term = q.value.trim(); load(); }, 300); };
    function say(text, ok) { msg.hidden = false; msg.className = 'ag-msg' + (ok ? ' info' : ''); msg.textContent = text; clearTimeout(say.t); if (ok) say.t = setTimeout(() => { msg.hidden = true; }, 2500); }
    function drawTabs() {
      const n = { all: rows.length, with: 0, without: 0, banned: 0 }; rows.forEach(u => n[stat(u)]++);
      tabs.innerHTML = '';
      [['all', 'pa.all'], ['with', 'pa.with'], ['without', 'pa.without'], ['banned', 'pa.banned']].forEach(([k, l]) => tabs.append(h('button', { role: 'tab', class: 'pa-tab ' + k, 'aria-pressed': String(filter === k), onclick: () => { filter = k; drawTabs(); drawList(); } }, [h('b', { text: String(n[k]) }), h('span', { text: t(l) })])));
    }
    const name = u => u.display_name || u.email || u.phone || u.id.slice(0, 8);
    function drawList() {
      list.innerHTML = '';
      const vis = rows.filter(u => filter === 'all' || stat(u) === filter);
      if (!vis.length) { list.append(h('p', { class: 'muted', text: t('pa.noOne') })); return; }
      vis.forEach(u => list.append(card(u)));
    }
    function card(u) {
      const s = stat(u), dates = [u.vip_until, u.store_until].filter(Boolean).map(v => new Date(v)), v = dates.length ? new Date(Math.max(...dates.map(Number))) : null, me = u.id === C.uid;
      const label = s === 'banned' ? t('pa.sBanned') : s === 'with' ? (v.getFullYear() > 2090 ? t('pa.sForever') : t('pa.sUntil', { d: fmtDate(v) })) : t('pa.sNone');
      const b = (emo, k, act, cls) => h('button', { class: 'pa-b ' + (cls || ''), title: t(k), 'aria-label': t(k), onclick: () => run(u, act) }, [h('span', { class: 'pa-e', text: emo }), h('span', { text: t(k) })]);
      const acts = s === 'banned' ? [b('✅', 'pa.restore', 'restore', 'good')] :
        [s === 'with' && u.vip_until && new Date(u.vip_until) > now() && !me ? b('❌', 'pa.cancel', 'cancel', 'bad') : null, b('1️⃣', 'pa.month', 'month'), b('1️⃣2️⃣', 'pa.year', 'year'), b('♾️', 'pa.forever', 'forever', 'gold'), !me ? b('🚫', 'pa.ban', 'ban', 'bad') : null].filter(Boolean);
      const av = u.avatar_url ? h('img', { src: u.avatar_url, alt: '' }) : h('span', { text: (name(u)[0] || '?').toUpperCase() });
      return h('div', { class: 'pa-u ' + s }, [
        h('div', { class: 'pa-top' }, [h('span', { class: 'pa-av' }, [av]), h('div', { class: 'grow' }, [h('b', { text: name(u) + (me ? ' · ' + t('pa.you') : '') }), h('small', { text: [u.email, u.phone].filter(Boolean).join(' · ') + (u.role === 'admin' ? ' · ' + t('ad.admin') : '') })]),
          h('span', { class: 'pa-st ' + s, text: label })]),
        h('div', { class: 'pa-acts' }, acts)]);
    }
    function run(u, act) {
      const go = async () => {
        try {
          const r = await C.admin.premium(u.id, act); const row = Array.isArray(r) ? r[0] : r;
          if (row && row.id) rows = rows.map(x => x.id === row.id ? Object.assign({}, x, row) : x); else await fetchRows();
          if (u.id === C.uid) C.loadProfile().catch(() => {});
          drawTabs(); drawList(); say(t('pa.done', { n: name(u) }), true);
        } catch (e) { say(e.message || String(e)); }
      };
      if (act === 'cancel') return PD.ui.confirm(t('pa.cCancel', { n: name(u) }), go);
      if (act === 'ban') return PD.ui.confirm(t('pa.cBan', { n: name(u) }), go);
      go();
    }
    async function fetchRows() { rows = (await C.admin.users(term)) || []; }
    async function load() { try { await fetchRows(); drawTabs(); drawList(); } catch (e) { say(e.message || String(e)); } }
    PD.i18n.apply(w); load();
  }
  function adminPanel() {
    PD.ui.sheet((box, close) => {
      box.classList.add('adm');
      const q = h('input', { class: 'input', type: 'search', placeholder: t('ad.search'), 'aria-label': t('ad.search') });
      const list = h('div', { class: 'adm-list' }), msg = h('p', { class: 'ag-msg', hidden: true });
      box.append(h('h2', { 'data-t': 'ad.title' }), h('p', { class: 'muted', style: 'font-size:13px', 'data-t': 'ad.lead' }), q, msg, list);
      let tmr = 0; q.oninput = () => { clearTimeout(tmr); tmr = setTimeout(load, 300); };
      const plus = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toISOString(); };
      async function act(fn) { try { await fn(); msg.hidden = false; msg.className = 'ag-msg info'; msg.textContent = t('ad.saved'); load(); } catch (e) { msg.hidden = false; msg.className = 'ag-msg'; msg.textContent = e.message || String(e); } }
      async function load() {
        try {
          const rows = await C.admin.users(q.value.trim()); list.innerHTML = '';
          if (!rows || !rows.length) { list.appendChild(h('p', { class: 'muted', 'data-t': 'ad.none' })); PD.i18n.apply(list); return; }
          rows.forEach(u => {
            const vu = u.vip_until ? new Date(u.vip_until) : null, vip = vu && vu > new Date();
            const fromNow = base => { const b = vip && vu > new Date() ? new Date(vu) : new Date(); b.setDate(b.getDate() + base); return b.toISOString(); };
            list.appendChild(h('div', { class: 'adm-u' }, [
              h('div', { class: 'adm-id' }, [h('b', { text: u.display_name || u.email || u.phone || u.id.slice(0, 8) }), h('small', { text: [u.email, u.phone].filter(Boolean).join(' · ') }),
                h('small', { text: t('lv.level', { n: u.level || 0 }) + ' · ' + t('ad.joined', { d: new Date(u.created_at).toLocaleDateString((PD.i18n.locale || (PD.i18n.lang === 'ka' ? 'ka-GE' : 'en-US'))) }) + (u.role === 'admin' ? ' · ' + t('ad.admin') : '') }),
                vip ? h('span', { class: 'vip-tag', text: 'VIP · ' + fmtDate(vu) }) : null].filter(Boolean)),
              h('div', { class: 'adm-act' }, [
                h('button', { class: 'btn small', 'data-t': 'ad.vipMonth', onclick: () => act(() => C.admin.setVip(u.id, fromNow(31), 'vip')) }),
                h('button', { class: 'btn small', 'data-t': 'ad.vipYear', onclick: () => act(() => C.admin.setVip(u.id, fromNow(365), 'vip')) }),
                h('button', { class: 'btn small', 'data-t': 'ad.vipForever', onclick: () => act(() => C.admin.setVip(u.id, '2099-12-31T00:00:00Z', 'vip')) }),
                vip ? h('button', { class: 'btn small quiet', 'data-t': 'ad.vipOff', onclick: () => act(() => C.admin.setVip(u.id, null, null)) }) : null,
                u.id !== C.uid ? h('button', { class: 'btn small quiet', 'data-t': u.role === 'admin' ? 'ad.removeAdmin' : 'ad.makeAdmin', onclick: () => act(() => C.admin.setRole(u.id, u.role === 'admin' ? 'user' : 'admin')) }) : null].filter(Boolean))]));
          });
          PD.i18n.apply(list);
        } catch (e) { msg.hidden = false; msg.className = 'ag-msg'; msg.textContent = e.message || String(e); }
      }
      PD.i18n.apply(box); load();
    });
  }
  PD.bus.on('cloud', () => { if (PD.app && PD.app.route && !PD.practice.active) { /* keep badges current */ } });
  return api;
})();
