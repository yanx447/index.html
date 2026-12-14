/* =====================================================================
   Records: leaderboards, medals, levels, streaks and friend challenges.
   The client of backend migration 202612030001_leaderboards.sql — the
   server counts XP, records, places and streaks; this module only sends
   what happened (a finished round, a passed lesson stage) and shows
   what the server answered. Nothing here is invented: every number on
   these pages comes from the database; with no connection the page says
   so, and finished rounds wait on the device until they can be sent.
   APP_ONLY (build.py): it injects its own CSS.
   ===================================================================== */
PD.i18n.add({
  'rk.title': ['რეკორდები', 'Leaderboards'], 'rk.lead': ['გააუმჯობესე შენი შედეგი და გახდი ფანდურის ოსტატი', 'Improve your results and become a fanduri master'],
  'rk.hubD': ['რეიტინგები, მედლები და შენი ადგილი', 'Rankings, medals and your place'],
  'rk.p.day': ['დღეს', 'Today'], 'rk.p.week': ['კვირა', 'Week'], 'rk.p.month': ['თვე', 'Month'], 'rk.p.all': ['ყველა დროის', 'All time'],
  'rk.s.all': ['ყველა', 'Everyone'], 'rk.s.friends': ['მეგობრები', 'Friends'],
  'rk.c.overall': ['საერთო', 'Overall'], 'rk.c.xp': ['XP', 'XP'], 'rk.c.level': ['დონე', 'Level'], 'rk.c.stages': ['ეტაპები', 'Stages'],
  'rk.c.best_streak': ['საუკეთესო სერია', 'Best streak'], 'rk.c.cur_streak': ['მიმდინარე სერია', 'Current streak'], 'rk.c.stars': ['ვარსკვლავები', 'Stars'],
  'rk.c.combo': ['კომბო', 'Combo'], 'rk.c.acc': ['სიზუსტე', 'Accuracy'], 'rk.c.games': ['თამაშები', 'Games'], 'rk.c.lessons': ['გაკვეთილები', 'Lessons'], 'rk.c.game': ['თამაშის რეკორდი', 'Game record'],
  'rk.cd.overall': ['საერთო ქულა = XP + 20 თითო გავლილ ეტაპზე + 10 თითო ვარსკვლავზე + 30 თითო მედალზე.', 'Overall score = XP + 20 per stage cleared + 10 per star + 30 per medal.'],
  'rk.cd.stages': ['თამაშის სხვადასხვა დონე, გავლილი ერთი ვარსკვლავით მაინც.', 'Different game levels cleared with at least one star.'],
  'rk.cd.acc': ['საუკეთესო სიზუსტე თამაშში, სადაც 20 ნოტი მაინც იყო.', 'The best accuracy in a round of at least 20 notes.'],
  'rk.cd.lessons': ['გაკვეთილები, რომლებშიც ერთი ეტაპი მაინც გაიარე მიკროფონით.', 'Lessons in which you passed at least one stage with the microphone.'],
  'rk.cd.games': ['დასრულებული ოფიციალური თამაშები.', 'Finished official rounds.'],
  'rk.allOnly': ['ამ რეიტინგს მხოლოდ ყველა დროის შედეგი აქვს.', 'This ranking has all-time results only.'],
  'rk.u.xp': ['{n} XP', '{n} XP'], 'rk.u.days': ['{n} დღე', '{n} days'], 'rk.u.pct': ['{n}%', '{n}%'], 'rk.u.pts': ['{n} ქულა', '{n} pts'], 'rk.u.lv': ['დონე {n}', 'Level {n}'],
  'rk.u.stars': ['{n} ★', '{n} ★'], 'rk.u.n': ['{n}', '{n}'],
  'rk.me': ['ჩემი პოზიცია', 'My ranking'], 'rk.place': ['შენი ადგილი', 'Your place'], 'rk.notRanked': ['ამ რეიტინგში ჯერ არ ხარ — ითამაშე და აქ გამოჩნდები.', 'You are not on this board yet — play and you will appear here.'],
  'rk.gap': ['{v} აკლია, რომ {n} გაასწრო', '{v} more to pass {n}'], 'rk.first': ['პირველი ადგილი შენია!', 'First place is yours!'],
  'rk.of': ['{n} მოთამაშიდან', 'of {n} players'], 'rk.change': ['დღეს: {v}', 'Today: {v}'],
  'rk.empty': ['ამ რეიტინგში ჯერ არავინაა. პირველი შენ იქნები.', 'Nobody is on this board yet. Be the first.'],
  'rk.emptyF': ['მეგობრებს შორის ჯერ შედეგი არ არის. დაამატე მეგობრები Community-ში.', 'No results among friends yet. Add friends in the Community.'],
  'rk.more': ['მეტის ჩვენება', 'Show more'], 'rk.retry': ['თავიდან ცდა', 'Try again'],
  'rk.signin': ['რეკორდები და რეიტინგები ანგარიშზე ინახება. შედი, რომ შენი შედეგები ყველა მოწყობილობაზე გამოჩნდეს.', 'Records and rankings are kept on your account. Sign in to see your results on every device.'],
  'rk.signinB': ['შესვლა', 'Sign in'], 'rk.offline': ['ინტერნეტი არ არის. რეიტინგი კავშირის აღდგენისას გამოჩნდება.', 'No connection. The rankings will appear when you are back online.'],
  'rk.noServer': ['სერვერი ჯერ არ არის განახლებული რეკორდებისთვის. შედეგები მოწყობილობაზე ინახება და მერე გაიგზავნება.', 'The server is not updated for records yet. Your results are kept on this device and will be sent later.'],
  'rk.err': ['რეიტინგი ვერ ჩაიტვირთა.', 'The ranking could not be loaded.'],
  'rk.vip': ['VIP', 'VIP'], 'rk.you': ['შენ', 'You'],
  'rk.medals': ['მედლები', 'Medals'], 'rk.medalsD': ['{a} / {b} მოპოვებული', '{a} / {b} earned'], 'rk.all': ['ყველა', 'See all'],
  'rk.challenges': ['გამოწვევები', 'Challenges'], 'rk.ch.none': ['გამოწვევები ჯერ არ გაქვს. თამაშის შემდეგ გამოიწვიე მეგობარი იმავე დავალებაზე.', 'No challenges yet. After a round, challenge a friend to the same task.'],
  'rk.ch.in': ['{n} გიწვევს', '{n} challenges you'], 'rk.ch.out': ['შენ გამოიწვიე {n}', 'You challenged {n}'], 'rk.ch.accept': ['მიღება და თამაში', 'Accept and play'], 'rk.ch.decline': ['უარი', 'Decline'],
  'rk.ch.play': ['თამაში', 'Play'], 'rk.ch.wait': ['ელოდება {n}-ს', 'Waiting for {n}'], 'rk.ch.won': ['მოიგე', 'You won'], 'rk.ch.lost': ['წააგე', 'You lost'], 'rk.ch.draw': ['ფრე', 'A draw'],
  'rk.ch.declined': ['უარი თქვა', 'Declined'], 'rk.ch.expired': ['ვადა გავიდა', 'Expired'], 'rk.ch.same': ['ორივე თამაშობთ ერთსა და იმავე დავალებას: იგივე თამაში, დონე, სირთულე და ნოტები.', 'You both play the same task: the same game, level, difficulty and notes.'],
  'rk.ch.send': ['გამოიწვიე მეგობარი', 'Challenge a friend'], 'rk.ch.pick': ['ვის გამოიწვევ ამ შედეგით?', 'Whom do you challenge with this result?'], 'rk.ch.sent': ['გამოწვევა გაიგზავნა', 'Challenge sent'],
  'rk.ch.noFriends': ['მეგობრები ჯერ არ გყავს. დაამატე Community-ში.', 'You have no friends yet. Add them in the Community.'],
  'rk.ch.score': ['შენ: {a} · {n}: {b}', 'You: {a} · {n}: {b}'],
  'rk.res.check': ['შედეგს სერვერი ამოწმებს…', 'The server is checking the result…'],
  'rk.res.pb': ['ახალი პირადი რეკორდი!', 'New personal record!'], 'rk.res.pbK': ['NEW PERSONAL RECORD', 'NEW PERSONAL RECORD'],
  'rk.res.top1': ['პირველი ადგილი!', 'First place!'], 'rk.res.rank': ['ადგილი ამ თამაშში: #{n}', 'Place in this game: #{n}'], 'rk.res.rankUp': ['#{a} → #{b}', '#{a} → #{b}'],
  'rk.res.xp': ['+{n} XP (სერვერის მიერ დადასტურებული)', '+{n} XP (confirmed by the server)'], 'rk.res.streak': ['{n} დღე ზედიზედ', '{n} days in a row'],
  'rk.res.queued': ['კავშირი არ არის — შედეგი მოწყობილობაზე ინახება და გაიგზავნება, როცა ინტერნეტი დაბრუნდება.', 'No connection — the result is kept on this device and will be sent when you are back online.'],
  'rk.res.guest': ['შედი ანგარიშზე, რომ ეს შედეგი რეკორდებში მოხვდეს.', 'Sign in so this result counts in the rankings.'],
  'rk.res.bad': ['სერვერმა ეს შედეგი არ მიიღო: ის სცდება იმას, რისი დაკვრაც ამ დროში შეიძლება.', 'The server did not accept this result: it goes beyond what can be played in that time.'],
  'rk.res.err': ['შედეგი ვერ გაიგზავნა. მოწყობილობაზე ინახება და მერე ვცდი.', 'The result could not be sent. It is kept on this device and will be tried again.'],
  'rk.res.board': ['რეიტინგის ნახვა', 'See the ranking'],
  'rk.newMedal': ['ახალი მედალი: {n}', 'New medal: {n}'],
  'rk.lvl.title': ['დონე და პროგრესი', 'Level and progress'], 'rk.lvl.into': ['{a} / {b} XP შემდეგ დონემდე', '{a} / {b} XP to the next level'], 'rk.lvl.total': ['სულ {n} XP', '{n} XP in total'],
  'rk.lvl.ranks': ['წოდებები', 'Titles'], 'rk.lvl.from': ['დონიდან {n}', 'From level {n}'], 'rk.lvl.how': ['როგორ გროვდება XP', 'How XP is earned'],
  'rk.lvl.howD': ['თამაში: სწორი ნოტები + 5 XP წუთში; პირველი ვარსკვლავი +20, ყოველი ახალი ვარსკვლავი +10, ახალი რეკორდი +15, დღის გამოწვევა +25. გაკვეთილის ეტაპი +30, ათვისებული გაკვეთილი +100, თეორიის თავი +10, სოლფეჯიოს დონე +20, დღის მიზანი +25, მედალი +10…100. VIP და Premium XP-ს არ ამატებს.', 'Games: correct notes + 5 XP a minute; the first star +20, each new star +10, a new record +15, the daily challenge +25. A lesson stage +30, a mastered lesson +100, a theory chapter +10, a solfège level +20, the daily goal +25, a medal +10…100. VIP and Premium add no XP.'],
  'rk.lvl.recent': ['ბოლო XP', 'Recent XP'], 'rk.src.game': ['თამაში', 'Game'], 'rk.src.daily': ['დღის გამოწვევა', 'Daily challenge'], 'rk.src.lesson': ['გაკვეთილის ეტაპი', 'Lesson stage'],
  'rk.src.mastered': ['ათვისებული გაკვეთილი', 'Mastered lesson'], 'rk.src.theory': ['თეორია', 'Theory'], 'rk.src.solfege': ['სოლფეჯიო', 'Solfège'], 'rk.src.goal': ['დღის მიზანი', 'Daily goal'],
  'rk.src.practice': ['ვარჯიში', 'Practice'], 'rk.src.achievement': ['მედალი', 'Medal'], 'rk.src.legacy': ['ადრე დაგროვებული', 'Earned before'],
  'rk.st.rank': ['რეიტინგი', 'Ranking'], 'rk.st.xp': ['საერთო XP', 'Total XP'], 'rk.st.level': ['დონე', 'Level'], 'rk.st.streak': ['სერია', 'Streak'], 'rk.st.best': ['საუკეთესო სერია', 'Best streak'],
  'rk.st.combo': ['კომბო', 'Combo'], 'rk.st.stars': ['ვარსკვლავი', 'Stars'], 'rk.st.games': ['თამაში', 'Games'], 'rk.st.lessons': ['გაკვეთილი', 'Lessons'], 'rk.st.medals': ['მედალი', 'Medals'],
  'rk.st.acc': ['საუკეთესო სიზუსტე', 'Best accuracy'], 'rk.st.stages': ['ეტაპი', 'Stages'], 'rk.st.records': ['პირადი რეკორდი', 'Personal records'],
  'rk.tab': ['რეკორდები', 'Records'], 'rk.pr.games': ['თამაშების საუკეთესო შედეგები', 'Best results by game'], 'rk.pr.places': ['ადგილები რეიტინგებში', 'Places in the rankings'],
  'rk.pr.week': ['ამ კვირის აქტივობა', 'This week'], 'rk.pr.last': ['ბოლო აქტიური დღე: {d}', 'Last active day: {d}'], 'rk.pr.next': ['შემდეგი მიზანი: {n} დღე', 'Next goal: {n} days'],
  'rk.pr.hidden': ['ამ მომხმარებლის რეკორდები მხოლოდ მის მეგობრებს უჩანს.', 'This member’s records are visible to their friends only.'], 'rk.pr.none': ['ჯერ არც ერთი თამაში.', 'No games yet.'],
  'rk.pr.public': ['ჩემი რეკორდები ყველას უჩანს', 'Everyone can see my records'], 'rk.pr.publicD': ['გამორთვისას საჯარო რეიტინგში აღარ ჩანხარ — მხოლოდ მეგობრებს.', 'When off, you leave the public rankings — only friends see you.'],
  'rk.pr.plays': ['{n} მცდელობა', '{n} attempts'], 'rk.pr.lastS': ['ბოლო: {n}', 'Last: {n}'], 'rk.pr.time': ['საუკეთესო დრო: {s} წმ', 'Best time: {s} s'],
  'rk.m.earned': ['მოპოვებულია {d}', 'Earned {d}'], 'rk.m.locked': ['ჯერ არ არის მოპოვებული', 'Not earned yet'], 'rk.m.owners': ['{n} მოთამაშეს აქვს', '{n} players have it'],
  'rk.m.feature': ['პროფილზე ჩვენება', 'Show on my profile'], 'rk.m.featureMax': ['პროფილზე სამამდე მედალი ჩანს.', 'Up to three medals show on your profile.'],
  'rk.m.share': ['გაზიარება', 'Share'], 'rk.m.wait': ['ელოდება მასწავლებლის რიტმის დადასტურებას — მანამდე ეს რიტმი ვარჯიშის რეჟიმშია.', 'Waits for the teacher’s timing of this rhythm — until then it is practice only.'],
  'rk.r.common': ['ჩვეულებრივი', 'Common'], 'rk.r.rare': ['იშვიათი', 'Rare'], 'rk.r.epic': ['ეპიკური', 'Epic'], 'rk.r.legendary': ['ლეგენდარული', 'Legendary'],
  'rk.a.first_game': ['პირველი თამაში', 'First game'], 'rk.ad.first_game': ['დაასრულე პირველი თამაში.', 'Finish your first round.'],
  'rk.a.first_record': ['პირველი რეკორდი', 'First record'], 'rk.ad.first_record': ['გააუმჯობესე შენი საკუთარი შედეგი.', 'Beat your own best score.'],
  'rk.a.first_lesson': ['პირველი გაკვეთილი', 'First lesson'], 'rk.ad.first_lesson': ['გაიარე გაკვეთილის ეტაპი მიკროფონით.', 'Pass a lesson stage with the microphone.'],
  'rk.a.games_10': ['10 თამაში', '10 games'], 'rk.ad.games_10': ['დაასრულე 10 თამაში.', 'Finish 10 rounds.'],
  'rk.a.games_100': ['100 თამაში', '100 games'], 'rk.ad.games_100': ['დაასრულე 100 თამაში.', 'Finish 100 rounds.'],
  'rk.a.streak_7': ['7 დღე', '7 days'], 'rk.ad.streak_7': ['ივარჯიშე 7 დღე ზედიზედ.', 'Practise 7 days in a row.'],
  'rk.a.streak_30': ['30 დღე', '30 days'], 'rk.ad.streak_30': ['ივარჯიშე 30 დღე ზედიზედ.', 'Practise 30 days in a row.'],
  'rk.a.streak_100': ['100 დღე', '100 days'], 'rk.ad.streak_100': ['ივარჯიშე 100 დღე ზედიზედ.', 'Practise 100 days in a row.'],
  'rk.a.acc_100': ['100% სიზუსტე', '100% accuracy'], 'rk.ad.acc_100': ['დაუკარი 20 ნოტიანი თამაში უშეცდომოდ.', 'Play a round of 20 notes or more without a mistake.'],
  'rk.a.combo_50': ['50 კომბო', '50 combo'], 'rk.ad.combo_50': ['დაუკარი 50 ნოტი ზედიზედ შეცდომის გარეშე.', 'Play 50 notes in a row without a miss.'],
  'rk.a.combo_100': ['100 კომბო', '100 combo'], 'rk.ad.combo_100': ['დაუკარი 100 ნოტი ზედიზედ შეცდომის გარეშე.', 'Play 100 notes in a row without a miss.'],
  'rk.a.rhythm_master': ['რიტმის ოსტატი', 'Rhythm master'], 'rk.ad.rhythm_master': ['სამი ვარსკვლავი ოთხივე რიტმში.', 'Three stars on all four rhythms.'],
  'rk.a.acharuli_master': ['აჭარულის ოსტატი', 'Acharuli master'], 'rk.ad.acharuli_master': ['სამი ვარსკვლავი რიტმულ ბრძოლაში: აჭარული.', 'Three stars in Rhythm Battle: Acharuli.'],
  'rk.a.khorumi_master': ['ხორუმის ოსტატი', 'Khorumi master'], 'rk.ad.khorumi_master': ['სამი ვარსკვლავი რიტმულ ბრძოლაში: ხორუმი.', 'Three stars in Rhythm Battle: Khorumi.'],
  'rk.a.mtiuluri_master': ['მთიულურის ოსტატი', 'Mtiuluri master'], 'rk.ad.mtiuluri_master': ['სამი ვარსკვლავი რიტმულ ბრძოლაში: მთიულური.', 'Three stars in Rhythm Battle: Mtiuluri.'],
  'rk.a.kazbeguri_master': ['ყაზბეგურის ოსტატი', 'Kazbeguri master'], 'rk.ad.kazbeguri_master': ['სამი ვარსკვლავი რიტმულ ბრძოლაში: ყაზბეგური.', 'Three stars in Rhythm Battle: Kazbeguri.'],
  'rk.a.week_champ': ['კვირის ჩემპიონი', 'Champion of the week'], 'rk.ad.week_champ': ['ყველაზე მეტი XP კვირის განმავლობაში.', 'The most XP in a week.'],
  'rk.a.month_champ': ['თვის ჩემპიონი', 'Champion of the month'], 'rk.ad.month_champ': ['ყველაზე მეტი XP თვის განმავლობაში.', 'The most XP in a month.'],
  'rk.a.top_10': ['TOP 10', 'TOP 10'], 'rk.ad.top_10': ['მოხვდი საერთო რეიტინგის ათეულში.', 'Reach the top ten of the overall ranking.'],
  'rk.a.top_1': ['პირველი ადგილი', 'Number one'], 'rk.ad.top_1': ['დაიკავე საერთო რეიტინგის პირველი ადგილი.', 'Take first place in the overall ranking.'],
  'rk.a.level_5': ['დონე 5', 'Level 5'], 'rk.ad.level_5': ['მიაღწიე მე-5 დონეს.', 'Reach level 5.'],
  'rk.a.level_10': ['დონე 10', 'Level 10'], 'rk.ad.level_10': ['მიაღწიე მე-10 დონეს.', 'Reach level 10.'],
  'rk.a.level_20': ['დონე 20', 'Level 20'], 'rk.ad.level_20': ['მიაღწიე მე-20 დონეს.', 'Reach level 20.'],
  'rk.a.stars_50': ['50 ვარსკვლავი', '50 stars'], 'rk.ad.stars_50': ['შეაგროვე 50 ვარსკვლავი თამაშებში.', 'Collect 50 stars in the games.'],
  'rk.cm.title': ['რეკორდები და მიღწევები', 'Records and medals'], 'rk.cm.week': ['კვირის საუკეთესოები', 'Best of the week'], 'rk.cm.champs': ['ჩემპიონები', 'Champions'],
  'rk.cm.best': ['საუკეთესო დამკვრელები', 'Top players'], 'rk.cm.records': ['ახალი რეკორდები', 'New records'], 'rk.cm.fmedals': ['მეგობრების მედლები', 'Friends’ medals'],
  'rk.cm.popular': ['პოპულარული გამოწვევები', 'Popular challenges'], 'rk.cm.champW': ['კვირის ჩემპიონი', 'Weekly champion'], 'rk.cm.champM': ['თვის ჩემპიონი', 'Monthly champion'],
  'rk.cm.timesN': ['{n}-ჯერ', '{n} times'],
  'rk.sh.title': ['მიღწევის გაზიარება', 'Share a medal'], 'rk.sh.save': ['ბარათის შენახვა', 'Save the card'], 'rk.sh.system': ['გაზიარება…', 'Share…'],
  'rk.sh.post': ['Community-ში გამოქვეყნება', 'Post to the Community'], 'rk.sh.posted': ['გამოქვეყნდა Community-ში', 'Posted to the Community'],
  'rk.sh.already': ['ეს უკვე გაზიარებულია', 'This is already shared'], 'rk.sh.slow': ['დღეში სამი გაზიარება შეიძლება', 'Up to three shares a day'],
  'rk.sh.game': ['თამაში', 'Game'], 'rk.sh.result': ['საუკეთესო შედეგი', 'Best result'], 'rk.sh.date': ['თარიღი', 'Date'],
  'rk.sh.record': ['ახალი რეკორდი', 'New record'], 'rk.sh.recordShare': ['რეკორდის გაზიარება', 'Share this record']
});

PD.records = (() => {
  const h = PD.h, t = (k, o) => PD.i18n.t(k, o), ST = PD.store, pick = PD.i18n.pick;
  const C = () => PD.cloud;
  const signed = () => { const c = C(); return !!(c && c.configured && c.session && c.uid); };
  const uid = () => (C() && C().uid) || null;
  const motionOK = () => !document.documentElement.classList.contains('rm') && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const nf = n => (n == null ? '—' : Number(n).toLocaleString(PD.i18n.locale, { maximumFractionDigits: 1 }));
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let srv = 'unknown';   // 'ok' · 'missing' (the server has not learned these functions yet)
  const isNet = e => !e || e.code === 'offline' || e.code === 'no-session' || e.code === 'no-backend' || /^http-5/.test(e.code || '') || e.code === 'refresh';
  const isMissing = e => !!e && (e.code === 'PGRST202' || e.code === '42883' || /Could not find the function/i.test(e.message || ''));
  async function rpc(fn, args) {
    if (!signed()) { const e = new Error('no-session'); e.code = 'no-session'; throw e; }
    try { const r = await C().db.rpc(fn, args || {}); srv = 'ok'; return r; }
    catch (e) { if (isMissing(e)) srv = 'missing'; throw e; }
  }

  /* ---------- what waits on this device: finished rounds and XP claims, sent in order ---------- */
  const QK = () => 'rk.q.' + (uid() || 'guest');
  function queue(it) { const k = QK(), q = ST.get(k, []); q.push(it); ST.set(k, q.slice(-300)); }
  let flushing = false;
  async function flush() {
    if (flushing || !signed() || srv === 'missing') return;
    flushing = true;
    try {
      // a guest's rounds join the first account signed in on this device, as the rest of the progress does
      const g = ST.get('rk.q.guest', []); if (g.length) { ST.set(QK(), ST.get(QK(), []).concat(g).slice(-300)); ST.del('rk.q.guest'); }
      for (let guard = 0; guard < 400; guard++) {
        const q = ST.get(QK(), []); if (!q.length) break;
        const it = q[0];
        try {
          const res = it.k === 'g' ? await rpc('game_finish', { p_id: it.id, r: it.r }) : await rpc('xp_claim', { p_source: it.s, p_ref: it.ref, p_amount: it.n });
          totals(res);
        } catch (e) {
          if (isNet(e) || isMissing(e)) break;
          if (/slow-down/.test(e.message || '')) { await wait(11000); continue; }
          // anything else is the server's refusal (a round too old, a claim not allowed): it is dropped, not retried forever
        }
        const q2 = ST.get(QK(), []); if (q2.length && q2[0] === it || (q2[0] && JSON.stringify(q2[0]) === JSON.stringify(it))) { q2.shift(); ST.set(QK(), q2); }
      }
    } finally { flushing = false; }
  }
  const pending = () => ST.get(QK(), []).length;

  /* ---------- the server's XP total for this account (PD.levels reads it) ---------- */
  const XK = () => 'rk.xp.' + uid();
  function serverXP() { if (!signed()) return null; const v = ST.get(XK(), null); return v == null ? null : +v; }
  function totals(res) {
    if (!res || res.xpTotal == null || !signed()) return;
    ST.set(XK(), +res.xpTotal);
    PD.bus.emit('xp', { n: 0, why: 'server', xp: +res.xpTotal });
    if (PD.levels && PD.levels.seen) PD.levels.seen();
    (res.ach || []).forEach((id, i) => setTimeout(() => medalToast(id), 600 + i * 1600));
  }
  /** the optimistic copy: XP shows at once and the server's answer corrects it */
  function bump(n) { const v = serverXP(); if (v != null) ST.set(XK(), v + n); }
  let meCache = null, meAt = 0;
  async function refreshMe(force) {
    if (!signed()) return null;
    if (!force && meCache && Date.now() - meAt < 20000 && meCache.uid === uid()) return meCache.p;
    const p = await rpc('lb_profile', { target: null });
    meCache = { uid: uid(), p }; meAt = Date.now();
    if (p && p.xp != null) { ST.set(XK(), +p.xp); PD.bus.emit('xp', { n: 0, why: 'server', xp: +p.xp }); if (PD.levels && PD.levels.seen) PD.levels.seen(); }
    return p;
  }
  // the server's day follows the member's own time zone (it changes it at most once a day)
  async function syncTz() {
    try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; if (tz && ST.get('rk.tz.' + uid(), '') !== tz) { await rpc('lb_set_prefs', { p: { tz } }); ST.set('rk.tz.' + uid(), tz); } } catch (_) {}
  }
  PD.bus.on('cloud', () => { if (signed()) setTimeout(() => { flush(); syncTz(); refreshMe().catch(() => {}); }, 1500); });
  window.addEventListener('online', () => flush());
  setTimeout(() => { if (signed()) { flush(); syncTz(); refreshMe().catch(() => {}); } }, 3000);

  /* ---------- XP outside the games ---------- */
  const SRC = { practice: 'practice', stage: 'lesson', mastered: 'mastered', theory: 'theory', solfege: 'solfege', goal: 'goal' };
  function claim(why, ref, n) {
    const s = SRC[why]; if (!s || ref == null || ref === '') return;   // game XP is counted by game_finish itself
    queue({ k: 'c', s, ref: String(ref).slice(0, 120), n: Math.max(0, Math.round(n || 0)) });
    flush();
  }

  /* ---------- a game round: opened on the server when it starts, closed when it ends ---------- */
  const CHALLENGEABLE = { rush: 1, rhythm: 1, memory: 1, hunt: 1 };
  function start(S) {
    S.rk = null;
    if (!S || S.dev || !S.mode || S.mode.practice || (S.opts && S.opts.listen)) return;
    const seed = S.mode.seed != null ? S.mode.seed : S.opts && S.opts.seed != null ? S.opts.seed : null;
    const o = { g: S.g, l: String(S.l), d: String(S.d), seed: seed == null ? null : seed >>> 0, ch: (S.o && S.o.rkChallenge) || null };
    S.rk = o;
    if (signed() && srv !== 'missing') o.p = rpc('game_start', { p_game: o.g, p_level: o.l, p_diff: o.d, p_seed: o.seed, p_challenge: o.ch }).then(id => { o.id = id; }).catch(e => { o.err = e; });
  }
  /** the slot on the result screen that fills with the server's answer */
  function slot() { return h('div', { class: 'rk rk-res', 'aria-live': 'polite' }); }
  async function finish(S, r, sv, el) {
    if (!el) return;
    if (!S.rk || !sv) { el.remove(); return; }
    style();
    const o = S.rk, dur = Math.max(1, Math.round(S.playMs / 1000));
    const pay = { g: o.g, l: o.l, d: o.d, seed: o.seed, score: Math.round(r.score || 0), acc: r.acc == null ? null : +(+r.acc).toFixed(4), stars: r.stars || 0, maxCombo: r.maxCombo || 0,
      hits: r.hits || 0, total: r.total || 0, mistakes: r.miss || 0, dur, lowHeard: !!r.lowHeard, daily: !!sv.daily, avgFind: r.save && r.save.avgFind ? +r.save.avgFind.toFixed(2) : null };
    if (!signed()) { queue({ k: 'g', id: uuid(), r: Object.assign(pay, { played_at: Date.now() }) }); paint(el, 'guest'); return; }
    if (srv === 'missing') { el.remove(); return; }
    paint(el, 'wait');
    if (o.p) await Promise.race([o.p, wait(6000)]);
    const id = o.id || uuid(); if (!o.id) pay.played_at = Date.now();
    try {
      const res = await rpc('game_finish', { p_id: id, r: pay });
      totals(res); meAt = 0;
      paint(el, res && res.ok ? 'done' : 'bad', res, o, id, S);
    } catch (e) {
      if (isMissing(e)) { el.remove(); return; }
      queue({ k: 'g', id, r: Object.assign(pay, { played_at: pay.played_at || Date.now() }) });
      paint(el, isNet(e) ? 'queued' : 'err');
    }
  }
  function paint(el, state, res, o, id, S) {
    el.innerHTML = '';
    if (state === 'wait') { el.append(h('div', { class: 'rk-sk rk-skl' }), h('small', { class: 'rk-mut', text: t('rk.res.check') })); return; }
    if (state === 'guest') { el.append(h('p', { text: t('rk.res.guest') }), h('button', { class: 'btn small', type: 'button', text: t('rk.signinB'), onclick: () => PD.auth && PD.auth.open() })); return; }
    if (state === 'queued' || state === 'err') { el.append(h('p', { class: 'rk-mut', text: t(state === 'queued' ? 'rk.res.queued' : 'rk.res.err') })); return; }
    if (state === 'bad') { el.append(h('p', { class: 'rk-mut', text: t('rk.res.bad') })); return; }
    const kids = [];
    if (res.top1) kids.push(h('div', { class: 'rk-pb rk-top1' }, [h('span', { class: 'rk-crown', html: ICON.crown }), h('b', { text: t('rk.res.top1') })]));
    else if (res.improved) kids.push(h('div', { class: 'rk-pb' }, [h('small', { text: t('rk.res.pbK') }), h('b', { text: t('rk.res.pb') })]));
    const chips = [];
    if (res.rank) chips.push(h('span', { class: 'rk-chip', html: ICON.trophy + '<span>' + PD.esc(res.rankBefore && res.rankBefore > res.rank ? t('rk.res.rankUp', { a: res.rankBefore, b: res.rank }) : t('rk.res.rank', { n: res.rank })) + '</span>' }));
    if (res.xp) chips.push(h('span', { class: 'rk-chip', html: ICON.bolt + '<span>' + PD.esc(t('rk.res.xp', { n: res.xp })) + '</span>' }));
    if (res.streak) chips.push(h('span', { class: 'rk-chip', html: ICON.flame + '<span>' + PD.esc(t('rk.res.streak', { n: res.streak })) + '</span>' }));
    (res.ach || []).forEach(a => chips.push(h('span', { class: 'rk-chip rk-chipm', html: medal(a, rarityOf(a), true, 22) + '<span>' + PD.esc(t('rk.a.' + a)) + '</span>' })));
    if (chips.length) kids.push(h('div', { class: 'rk-chips' }, chips));
    const btns = [h('button', { class: 'btn small quiet', type: 'button', text: t('rk.res.board'), onclick: () => { if (PD.games && PD.games.current) PD.games.current.exit({ norender: true }); go('board', { cat: 'game', g: o.g, l: o.l, d: o.d }); } })];
    if (CHALLENGEABLE[o.g] && o.seed != null && !o.ch) btns.push(h('button', { class: 'btn small quiet', type: 'button', text: t('rk.ch.send'), onclick: () => challengeSheet(id) }));
    if (res.improved || res.top1) btns.push(h('button', { class: 'btn small quiet', type: 'button', text: t('rk.sh.recordShare'), onclick: () => shareSheet({ kind: 'record', g: o.g, l: o.l, d: o.d, best: res.best, at: Date.now() }) }));
    kids.push(h('div', { class: 'rk-btns' }, btns));
    el.append(...kids);
    if ((res.improved || res.top1) && motionOK()) el.querySelector('.rk-pb')?.animate([{ transform: 'scale(.82)', opacity: 0 }, { transform: 'scale(1.04)', opacity: 1, offset: .7 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)' });
    if (res.top1 && PD.fx) setTimeout(() => PD.fx.celebrate({ n: 90, quiet: true }), 350);
  }

  /* ---------- the medals ---------- */
  const RARITY = { first_game: 'common', first_record: 'common', first_lesson: 'common', games_10: 'common', games_100: 'rare', streak_7: 'rare', streak_30: 'epic', streak_100: 'legendary',
    acc_100: 'epic', combo_50: 'rare', combo_100: 'epic', rhythm_master: 'legendary', acharuli_master: 'epic', khorumi_master: 'epic', mtiuluri_master: 'epic', kazbeguri_master: 'epic',
    week_champ: 'epic', month_champ: 'legendary', top_10: 'epic', top_1: 'legendary', level_5: 'common', level_10: 'rare', level_20: 'epic', stars_50: 'rare' };
  const rarityOf = id => RARITY[id] || 'common';
  const G_ = (d, extra) => '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  const ICON = {
    crown: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + G_('M3.5 8l4.2 3.6L12 5l4.3 6.6L20.5 8l-1.8 10H5.3z') + G_('M5.5 21h13') + '</svg>',
    trophy: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8.5 20.5h7') + '</svg>',
    bolt: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M13 2.5 5 13.5h6l-1 8 8-11h-6z') + '</svg>',
    flame: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4-3-6-4-9.5-1.6 1.5-2.4 3-2.4 5-1.4-.8-2.1-2-2.3-3.3C7.6 9.3 5.5 12 5.5 15A6.5 6.5 0 0 0 12 21.5z') + '</svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z') + '</svg>',
    pad: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M7 8.5h10a4 4 0 0 1 3.9 4.9l-.8 3.4a2.2 2.2 0 0 1-3.8.9L14.8 16H9.2l-1.5 1.7a2.2 2.2 0 0 1-3.8-.9l-.8-3.4A4 4 0 0 1 7 8.5zM8 11.5v3M6.5 13h3') + '</svg>',
    pulse: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M2.5 12h4l2-5 3.5 10 2.5-7 1.5 2h5.5') + '</svg>',
    book: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20') + '</svg>',
    lock: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' + G_('M6.5 11h11v9h-11zM8.5 11V8a3.5 3.5 0 0 1 7 0v3') + '</svg>',
    back: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">' + G_('M15 5l-7 7 7 7') + '</svg>',
    up: '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M6 2.5 10 8H2z" fill="currentColor"/></svg>',
    down: '<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M6 9.5 2 4h8z" fill="currentColor"/></svg>',
    swords: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">' + G_('M4 4l9 9M4 4v3.5M4 4h3.5M20 4l-9 9M20 4v3.5M20 4h-3.5M7 14l3 3M17 14l-3 3M5.5 18.5l2-2M18.5 18.5l-2-2') + '</svg>'
  };
  /* each medal: its glyph inside the hexagon (drawn in a 48 box) and a short mark (a number, a letter) where it helps */
  const GLYPH = {
    first_game: ['M15 21h18a7 7 0 0 1 6.9 8.4l-1.3 6a3.8 3.8 0 0 1-6.6 1.6L29.4 34h-10.8L16 37a3.8 3.8 0 0 1-6.6-1.6l-1.3-6A7 7 0 0 1 15 21zM17 26v6M14 29h6'],
    first_record: ['M16 13h16v9a8 8 0 0 1-16 0zM16 16h-4v2a5 5 0 0 0 5 5M32 16h4v2a5 5 0 0 1-5 5M24 30v5M18 37h12'],
    first_lesson: ['M20 33V15l14-3v18M20 33a3.5 3.5 0 1 1-3.5-3.5H20M34 30a3.5 3.5 0 1 1-3.5-3.5H34'],
    games_10: ['M24 12l3.5 7.2 7.9 1.1-5.7 5.5 1.4 7.8L24 29.9l-7.1 3.7 1.4-7.8-5.7-5.5 7.9-1.1z'], games_100: ['M24 12l3.5 7.2 7.9 1.1-5.7 5.5 1.4 7.8L24 29.9l-7.1 3.7 1.4-7.8-5.7-5.5 7.9-1.1z'],
    streak_7: ['M24 37a9 9 0 0 0 9-9c0-5.5-4.2-8.3-5.5-13-2.2 2-3.3 4.2-3.3 6.9-1.9-1.1-2.9-2.7-3.2-4.5C17.9 20.5 15 24.3 15 28a9 9 0 0 0 9 9z'],
    acc_100: ['M24 11a13 13 0 1 0 0 26 13 13 0 1 0 0-26zM24 17a7 7 0 1 0 0 14 7 7 0 1 0 0-14zM24 23a1 1 0 1 0 0 2 1 1 0 1 0 0-2z'],
    combo_50: ['M26 10 15 25h8l-2 13 12-16h-8z'],
    rhythm_master: ['M9 24h6l3-8 5 16 4-11 2 3h10'], acharuli_master: ['M10 27h6l3-7 4 12 3-8 2 3h10'],
    week_champ: ['M14 15h20v20H14zM14 21h20M19 12v5M29 12v5M21 28l2 2 5-5'], month_champ: ['M13 30l3-13 8 7 8-7 3 13zM13 34h22'],
    top_10: ['M12 36V26h8v10M20 36V18h8v18M28 36V30h8v6'], top_1: ['M13 30l3-13 8 7 8-7 3 13zM13 34h22'],
    level_5: ['M16 30l8-6 8 6M16 23l8-6 8 6'], stars_50: ['M24 12l3.5 7.2 7.9 1.1-5.7 5.5 1.4 7.8L24 29.9l-7.1 3.7 1.4-7.8-5.7-5.5 7.9-1.1z']
  };
  const MARK = { games_10: '10', games_100: '100', streak_7: '7', streak_30: '30', streak_100: '100', combo_50: '50', combo_100: '100', acc_100: '100%',
    acharuli_master: 'ა', khorumi_master: 'ხ', mtiuluri_master: 'მ', kazbeguri_master: 'ყ', top_10: '10', level_5: '5', level_10: '10', level_20: '20', stars_50: '50', week_champ: '7', month_champ: '30' };
  const glyphOf = id => GLYPH[id] || GLYPH[{ streak_30: 'streak_7', streak_100: 'streak_7', combo_100: 'combo_50', khorumi_master: 'acharuli_master', mtiuluri_master: 'acharuli_master',
    kazbeguri_master: 'acharuli_master', level_10: 'level_5', level_20: 'level_5' }[id]] || GLYPH.first_record;
  const PAL = { common: ['#7A4A2A', '#E3A673', '#C47F4E', '#2A1A10'], rare: ['#5D6570', '#EEF1F5', '#AEB6C1', '#1B1E23'], epic: ['#8A6224', '#F7DA8B', '#D4A548', '#2A1F0C'], legendary: ['#6B2A1E', '#FFE7A3', '#E9B95A', '#1D0E0A'] };
  let mid = 0;
  /** a medal: a hexagon with a double rim in the rarity's metal, the medal's own glyph, and a small mark. Locked: dark, with a lock */
  function medal(id, rarity, earned, size) {
    const p = PAL[rarity] || PAL.common, k = 'rkm' + (++mid), s = size || 64, mark = MARK[id];
    const hex = r => { const pts = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i - Math.PI / 2; pts.push((24 + r * Math.cos(a)).toFixed(2) + ',' + (25 + r * Math.sin(a)).toFixed(2)); } return pts.join(' '); };
    if (!earned) return '<svg viewBox="0 0 48 50" width="' + s + '" height="' + Math.round(s * 50 / 48) + '" class="rk-medal off" aria-hidden="true"><polygon points="' + hex(22) + '" fill="#18181B" stroke="#3F3F46" stroke-width="1.6"/><polygon points="' + hex(17.5) + '" fill="none" stroke="#2E2E33" stroke-width="1"/>'
      + glyphOf(id).map(d => '<path d="' + d + '" transform="translate(4.8 5.6) scale(.8)" fill="none" stroke="#3F3F46" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>').join('')
      + '<g transform="translate(31 33)"><circle cx="6" cy="6" r="7" fill="#18181B" stroke="#52525B" stroke-width="1"/><path d="M3.4 5.6h5.2v4.2H3.4zM4.5 5.6V4.4a1.5 1.5 0 0 1 3 0v1.2" fill="none" stroke="#A1A1AA" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
    const leg = rarity === 'legendary';
    return '<svg viewBox="0 0 48 50" width="' + s + '" height="' + Math.round(s * 50 / 48) + '" class="rk-medal ' + rarity + '" aria-hidden="true"><defs>'
      + '<linearGradient id="' + k + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[1] + '"/><stop offset=".5" stop-color="' + p[2] + '"/><stop offset="1" stop-color="' + p[0] + '"/></linearGradient>'
      + '<radialGradient id="' + k + 'b" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="' + (leg ? '#4A1C14' : '#2B2621') + '"/><stop offset="1" stop-color="' + p[3] + '"/></radialGradient></defs>'
      + '<polygon points="' + hex(22.5) + '" fill="url(#' + k + 'a)"/><polygon points="' + hex(19.6) + '" fill="url(#' + k + 'b)"/><polygon points="' + hex(17.2) + '" fill="none" stroke="url(#' + k + 'a)" stroke-width=".9" opacity=".75"/>'
      + (leg ? '<polygon points="' + hex(24) + '" fill="none" stroke="' + p[1] + '" stroke-width=".5" opacity=".55"/>' : '')
      + glyphOf(id).map(d => '<path d="' + d + '" transform="translate(4.8 5.6) scale(.8)" fill="none" stroke="url(#' + k + 'a)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>').join('')
      + (mark ? '<g><rect x="' + (24 - (mark.length * 3.1 + 4)) + '" y="37.2" width="' + (mark.length * 6.2 + 8) + '" height="9" rx="4.5" fill="' + p[3] + '" stroke="url(#' + k + 'a)" stroke-width=".9"/><text x="24" y="44.1" text-anchor="middle" font-size="7" font-weight="800" fill="' + p[1] + '" font-family="Inter, Noto Sans Georgian, system-ui">' + PD.esc(mark) + '</text></g>' : '')
      + '</svg>';
  }
  function medalToast(id) {
    style();
    const el = h('div', { class: 'rk rk-toast', role: 'status' }, [h('span', { html: medal(id, rarityOf(id), true, 40) }), h('span', {}, [h('small', { text: t('rk.r.' + rarityOf(id)) }), h('b', { text: t('rk.newMedal', { n: t('rk.a.' + id) }) })])]);
    el.onclick = () => { el.remove(); go('medals'); };
    document.body.append(el);
    if (motionOK()) el.animate([{ transform: 'translate(-50%, -24px)', opacity: 0 }, { transform: 'translate(-50%, 0)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
    setTimeout(() => { if (motionOK()) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260 }).onfinish = () => el.remove(); else el.remove(); }, 4200);
  }

  /* ---------- names of games, levels, difficulties (games.js's own words) ---------- */
  const GN = g => t('gm.g.' + g);
  const LN = (g, l) => (PD.games && PD.games.lvName ? PD.games.lvName(g, isNaN(+l) ? l : +l) : String(l));
  const DN = (g, d) => (PD.games && PD.games.dName ? PD.games.dName(g, d) : String(d));
  const taskName = (g, l, d) => GN(g) + ' · ' + LN(g, l) + ' · ' + DN(g, d);

  /* ---------- the board page ---------- */
  const CATS = ['overall', 'xp', 'level', 'stages', 'best_streak', 'cur_streak', 'stars', 'combo', 'acc', 'games', 'lessons', 'game'];
  const ALL_ONLY = { level: 1, best_streak: 1, cur_streak: 1, stars: 1 };
  const PERIODS = ['day', 'week', 'month', 'all'];
  function unit(cat, v) {
    if (v == null) return '—';
    if (cat === 'xp') return t('rk.u.xp', { n: nf(v) });
    if (cat === 'best_streak' || cat === 'cur_streak') return t('rk.u.days', { n: nf(v) });
    if (cat === 'acc') return t('rk.u.pct', { n: nf(v) });
    if (cat === 'overall' || cat === 'game') return t('rk.u.pts', { n: nf(v) });
    if (cat === 'level') return t('rk.u.lv', { n: nf(v) });
    if (cat === 'stars') return t('rk.u.stars', { n: nf(v) });
    return nf(v);
  }
  const view = () => Object.assign({ cat: 'overall', period: 'all', scope: 'all', g: 'rush', l: '1', d: 'normal' }, ST.get('rk.view', {}));
  function go(where, opts) {
    if (opts) ST.set('rk.view', Object.assign(view(), opts));
    PD.app.go('records', where === 'board' ? null : where);
  }
  function face(url, name, cls) {
    const el = h('span', { class: 'rk-face ' + (cls || '') });
    if (url) { const i = h('img', { alt: '', src: url, loading: 'lazy', decoding: 'async' }); i.onerror = () => { i.remove(); el.textContent = initial(name); }; el.append(i); }
    else el.textContent = initial(name);
    return el;
  }
  const initial = n => (String(n || '?').trim()[0] || '?').toUpperCase();
  const nameOf = r => r.display_name || (r.nickname ? '@' + r.nickname : '—');
  const openProfile = id => { if (id) PD.app.go('community', 'u:' + id); };

  function top(w, titleKey, extra) {
    w.append(h('div', { class: 'rk-top' }, [h('button', { class: 'rk-ib', type: 'button', 'aria-label': t('back'), html: ICON.back, onclick: () => PD.app.back('games') }), h('h1', { text: t(titleKey) }), h('span', { class: 'grow' }), extra || null].filter(Boolean)));
  }
  function gate(w) {
    if (!(C() && C().configured)) { w.append(h('p', { class: 'rk-note', text: t('rk.noServer') })); return true; }
    if (!signed()) { w.append(h('div', { class: 'rk-card rk-gate' }, [h('span', { class: 'rk-big', html: medal('top_1', 'legendary', true, 72) }), h('p', { text: t('rk.signin') }), h('button', { class: 'btn primary', type: 'button', text: t('rk.signinB'), onclick: () => PD.auth && PD.auth.open() })])); return true; }
    return false;
  }
  function failNote(box, e, again) {
    box.innerHTML = '';
    box.append(h('div', { class: 'rk-card rk-gate' }, [h('p', { text: isMissing(e) ? t('rk.noServer') : isNet(e) ? t('rk.offline') : t('rk.err') }),
      isMissing(e) ? null : h('button', { class: 'btn small', type: 'button', text: t('rk.retry'), onclick: again })].filter(Boolean)));
  }

  function board(w) {
    w.classList.add('rk', 'rk-page');
    top(w, 'rk.title', h('div', { class: 'rk-tacts' }, [
      h('button', { class: 'rk-ib', type: 'button', 'aria-label': t('rk.challenges'), title: t('rk.challenges'), html: ICON.swords, onclick: () => go('challenges') }),
      h('button', { class: 'rk-ib', type: 'button', 'aria-label': t('rk.medals'), title: t('rk.medals'), html: ICON.trophy.replace(/16/g, '20'), onclick: () => go('medals') })]));
    w.append(h('p', { class: 'rk-lead', text: t('rk.lead') }));
    if (gate(w)) return;
    let V = view();
    const periods = h('div', { class: 'rk-seg', role: 'tablist' }), scopes = h('div', { class: 'rk-seg rk-seg2', role: 'tablist' }), cats = h('div', { class: 'rk-cats', role: 'tablist' });
    const gameRow = h('div', { class: 'rk-game' }), note = h('p', { class: 'rk-note' }), body = h('div', { class: 'rk-body' });
    w.append(h('div', { class: 'rk-filters' }, [h('div', { class: 'rk-frow' }, [periods, scopes]), cats, gameRow, note]), body);
    function paintFilters() {
      periods.innerHTML = ''; scopes.innerHTML = ''; cats.innerHTML = '';
      const allOnly = !!ALL_ONLY[V.cat];
      PERIODS.forEach(p => periods.append(h('button', { type: 'button', role: 'tab', class: (allOnly ? p === 'all' : V.period === p) ? 'on' : '', disabled: allOnly && p !== 'all', 'aria-selected': String(V.period === p), text: t('rk.p.' + p), onclick: () => set({ period: p }) })));
      ['all', 'friends'].forEach(s => scopes.append(h('button', { type: 'button', role: 'tab', class: V.scope === s ? 'on' : '', 'aria-selected': String(V.scope === s), text: t('rk.s.' + s), onclick: () => set({ scope: s }) })));
      CATS.forEach(c => cats.append(h('button', { type: 'button', role: 'tab', class: V.cat === c ? 'on' : '', 'aria-selected': String(V.cat === c), text: t('rk.c.' + c), onclick: () => set({ cat: c }) })));
      const on = cats.querySelector('.on'); if (on) requestAnimationFrame(() => { try { on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' }); } catch (_) {} });
      note.textContent = allOnly ? t('rk.allOnly') : t('rk.cd.' + V.cat) === 'rk.cd.' + V.cat ? '' : t('rk.cd.' + V.cat);
      note.hidden = !note.textContent;
      gameRow.innerHTML = ''; gameRow.hidden = V.cat !== 'game';
      if (V.cat === 'game') gameRow.append(...gamePicker(V, o => set(o)));
    }
    function set(o) { V = Object.assign(V, o); ST.set('rk.view', V); paintFilters(); load(); }
    let seq = 0;
    async function load() {
      const my = ++seq;
      body.innerHTML = ''; body.append(skeleton());
      const args = { p_cat: V.cat, p_period: ALL_ONLY[V.cat] ? 'all' : V.period, p_scope: V.scope, p_game: V.cat === 'game' ? V.g : null, p_level: V.cat === 'game' ? String(V.l) : null, p_diff: V.cat === 'game' ? V.d : null };
      try {
        const [rows, me, stats] = await Promise.all([rpc('leaderboard', Object.assign({ p_lim: 50, p_off: 0 }, args)), rpc('leaderboard_me', args), refreshMe().catch(() => null)]);
        if (my !== seq) return;
        body.innerHTML = '';
        paintBoard(body, rows || [], me, stats, args, V);
      } catch (e) { if (my === seq) failNote(body, e, load); }
    }
    paintFilters(); load();
  }
  function gamePicker(V, on) {
    const G = PD.gameCore; if (!G) return [];
    const games = ['rush', 'rhythm', 'memory', 'hunt', 'chord'];
    const def = G.GAMES.find(x => x.id === V.g) || G.GAMES[0];
    const levels = V.g === 'rhythm' ? (PD.curriculum && PD.curriculum.rhythms ? PD.curriculum.rhythms().map(r => r.id) : ['kazbeguri', 'mtiuluri', 'khorumi', 'acharuli']) : Array.from({ length: def.levels || 1 }, (_, i) => String(i + 1));
    const sel = (opts, cur, f, label) => { const s = h('select', { class: 'rk-sel', 'aria-label': label }); opts.forEach(([v, n]) => s.append(h('option', { value: v, text: n, selected: String(v) === String(cur) }))); s.onchange = () => f(s.value); return s; };
    return [sel(games.map(g => [g, GN(g)]), V.g, g => { const d2 = G.GAMES.find(x => x.id === g); on({ g, l: g === 'rhythm' ? levels[0] && g === V.g ? V.l : 'kazbeguri' : '1', d: d2.diffs[g === 'rush' ? 1 : 0] }); }, t('rk.sh.game')),
      sel(levels.map(l => [l, LN(V.g, l)]), V.l, l => on({ l }), t('gm.levels')),
      sel(def.diffs.map(d => [d, DN(V.g, d)]), V.d, d => on({ d }), t('gm.diff'))];
  }
  function skeleton() {
    return h('div', { class: 'rk-skw', 'aria-hidden': 'true' }, [h('div', { class: 'rk-podium' }, [2, 1, 3].map(n => h('div', { class: 'rk-pcol p' + n }, [h('i', { class: 'rk-sk rk-skc' }), h('i', { class: 'rk-sk rk-skl' }), h('div', { class: 'rk-ped rk-sk' })]))),
      ...Array.from({ length: 5 }, () => h('div', { class: 'rk-row' }, [h('i', { class: 'rk-sk rk-skn' }), h('i', { class: 'rk-sk rk-skc s' }), h('span', { class: 'grow' }, [h('i', { class: 'rk-sk rk-skl' })])]))]);
  }
  function changeEl(c) {
    if (c == null || c === 0) return null;
    return h('span', { class: 'rk-chg ' + (c > 0 ? 'up' : 'dn'), title: t('rk.change', { v: (c > 0 ? '+' : '') + c }), html: (c > 0 ? ICON.up : ICON.down) + '<span>' + Math.abs(c) + '</span>' });
  }
  function paintBoard(body, rows, me, stats, args, V) {
    const cat = args.p_cat;
    if (!rows.length) { body.append(myCard(me, stats, cat, rows), h('div', { class: 'rk-card rk-gate' }, [h('p', { text: t(args.p_scope === 'friends' ? 'rk.emptyF' : 'rk.empty') })])); return; }
    const podium = h('div', { class: 'rk-podium', role: 'list' });
    [rows[1], rows[0], rows[2]].forEach((r, i) => {
      const n = [2, 1, 3][i];
      if (!r) { podium.append(h('div', { class: 'rk-pcol p' + n + ' empty' }, [h('div', { class: 'rk-ped' }, [h('b', { text: String(n) })])])); return; }
      podium.append(h('button', { class: 'rk-pcol p' + n + (r.me ? ' me' : ''), type: 'button', role: 'listitem', onclick: () => openProfile(r.user_id), 'aria-label': '#' + r.rank + ' ' + nameOf(r) + ' · ' + unit(cat, r.value) }, [
        r.rank === 1 ? h('span', { class: 'rk-crown', html: ICON.crown.replace(/20/g, '30') }) : null,
        h('span', { class: 'rk-pav' }, [face(r.avatar_url, nameOf(r), 'big'), r.medal ? h('span', { class: 'rk-pmed', html: medal(r.medal, rarityOf(r.medal), true, 22) }) : null].filter(Boolean)),
        h('b', { class: 'rk-pname' }, [nameOf(r), PD.staff.tag(r.user_id)]),
        h('small', { class: 'rk-pmeta', text: [r.nickname ? '@' + r.nickname : '', t('rk.u.lv', { n: r.level || 0 })].filter(Boolean).join(' · ') }),
        h('span', { class: 'rk-pval', text: unit(cat, r.value) }),
        h('div', { class: 'rk-ped' }, [h('b', { text: String(r.rank) })])].filter(Boolean)));
    });
    body.append(podium, myCard(me, stats, cat, rows));   // my place right under the podium: also when I am far below the first page
    if (motionOK()) podium.querySelectorAll('.rk-ped').forEach((p, i) => p.animate([{ transform: 'scaleY(.2)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: [120, 0, 220][i], easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
    const list = h('div', { class: 'rk-list', role: 'list' });
    const addRows = rs => rs.forEach(r => list.append(row(r, cat)));
    addRows(rows.slice(3));
    body.append(list);
    let off = rows.length;
    if (rows.length >= 50) {
      const more = h('button', { class: 'btn quiet wide rk-more', type: 'button', text: t('rk.more') });
      more.onclick = async () => {
        more.disabled = true;
        try { const next = await rpc('leaderboard', Object.assign({ p_lim: 50, p_off: off }, args)); addRows(next || []); off += (next || []).length; if (!next || next.length < 50) more.remove(); else more.disabled = false; }
        catch (_) { more.disabled = false; PD.ui.toast(t('rk.err')); }
      };
      body.append(more);
    }
  }
  function row(r, cat) {
    return h('button', { class: 'rk-row' + (r.me ? ' me' : ''), type: 'button', role: 'listitem', onclick: () => openProfile(r.user_id) }, [
      h('span', { class: 'rk-rank', text: String(r.rank) }),
      face(r.avatar_url, nameOf(r)),
      h('span', { class: 'rk-who' }, [h('span', { class: 'rk-nm' }, [h('b', { text: nameOf(r) }), PD.staff.tag(r.user_id), r.vip ? h('i', { class: 'rk-vip', text: t('rk.vip') }) : null, r.medal ? h('span', { class: 'rk-mm', title: t('rk.a.' + r.medal), html: medal(r.medal, rarityOf(r.medal), true, 18) }) : null].filter(Boolean)),
        h('small', { text: [r.nickname ? '@' + r.nickname : '', t('rk.u.lv', { n: r.level || 0 })].filter(Boolean).join(' · ') })]),
      changeEl(r.change),
      h('span', { class: 'rk-val', text: unit(cat, r.value) })].filter(Boolean));
  }
  function myCard(me, st, cat, rows) {
    const card = h('section', { class: 'rk-card rk-me', 'aria-label': t('rk.me') });
    const prof = C().profile || {};
    const head = h('div', { class: 'rk-mehead' }, [face(prof.avatar_url, prof.display_name), h('div', { class: 'grow' }, [h('small', { class: 'rk-k', text: t('rk.me') }),
      me && me.rank ? h('b', { class: 'rk-meplace', html: '<span>#' + me.rank + '</span><small>' + PD.esc(t('rk.of', { n: nf(me.players) })) + '</small>' }) : h('p', { class: 'rk-mut', text: t('rk.notRanked') })]),
      me && me.rank ? h('span', { class: 'rk-meval', text: unit(cat, me.value) }) : null, me && me.change ? changeEl(me.change) : null].filter(Boolean));
    card.append(head);
    if (me && me.rank) card.append(h('p', { class: 'rk-gap' + (me.rank === 1 ? ' first' : ''), text: me.rank === 1 ? t('rk.first') : me.gap != null ? t('rk.gap', { v: unit(cat, me.gap), n: me.nextName || '—' }) : '' }));
    if (st && st.visible !== false && !st.empty) {
      card.append(h('div', { class: 'rk-mestats' }, [['rk.st.level', st.level], ['rk.st.xp', nf(st.xp)], ['rk.st.streak', t('rk.u.days', { n: st.streak || 0 })], ['rk.st.best', t('rk.u.days', { n: st.bestStreak || 0 })],
        ['rk.st.combo', st.combo], ['rk.st.stars', st.stars]].map(([k, v]) => h('div', {}, [h('b', { text: String(v == null ? '—' : v) }), h('small', { text: t(k) })]))));
    }
    const q = pending(); if (q) card.append(h('p', { class: 'rk-mut', text: t('rk.res.queued') }));
    return card;
  }

  /* ---------- the medals page ---------- */
  async function medalsPage(w) {
    w.classList.add('rk', 'rk-page');
    top(w, 'rk.medals');
    if (gate(w)) return;
    const box = h('div', { class: 'rk-mgrid' }, Array.from({ length: 12 }, () => h('div', { class: 'rk-mcell' }, [h('i', { class: 'rk-sk rk-skhex' }), h('i', { class: 'rk-sk rk-skl' })])));
    const sum = h('p', { class: 'rk-lead' });
    w.append(sum, box);
    const load = async () => {
      try {
        const [list, me] = await Promise.all([rpc('lb_medals'), refreshMe(true)]);
        box.innerHTML = '';
        const got = list.filter(m => m.at).length;
        sum.textContent = t('rk.medalsD', { a: got, b: list.length });
        const feat = new Set((me && me.featured) || []);
        ['common', 'rare', 'epic', 'legendary'].forEach(rr => {
          const ms = list.filter(m => m.rarity === rr); if (!ms.length) return;
          box.append(h('h2', { class: 'rk-mh ' + rr, text: t('rk.r.' + rr) }));
          ms.forEach(m => box.append(medalCell(m, feat, () => load())));
        });
      } catch (e) { failNote(box, e, load); }
    };
    load();
  }
  function medalCell(m, feat, after) {
    const pct = m.at ? 1 : Math.max(0, Math.min(1, m.metric === 'top' ? 0 : (m.value || 0) / (m.goal || 1)));
    const el = h('button', { class: 'rk-mcell' + (m.at ? ' on' : '') + (feat.has(m.id) ? ' feat' : ''), type: 'button', onclick: () => medalSheet(m, feat, after) }, [
      h('span', { class: 'rk-mi', html: medal(m.id, m.rarity, !!m.at, 64) }), h('b', { text: t('rk.a.' + m.id) }),
      m.at ? h('small', { text: new Date(m.at).toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'short', year: 'numeric' }) })
        : m.metric === 'top' || m.metric.endsWith('_champ') ? h('small', { text: t('rk.m.locked') }) : h('span', { class: 'rk-mbar', role: 'img', 'aria-label': (m.value || 0) + ' / ' + m.goal }, [h('i', { style: 'width:' + Math.round(pct * 100) + '%' })])]);
    return el;
  }
  function rhythmWaits(id) {
    const m = /^(\w+)_master$/.exec(id); if (!m || !PD.gameCore || !PD.curriculum || !PD.curriculum.anyRhythm) return false;
    try { const r = PD.curriculum.anyRhythm(m[1]); return !!r && !PD.gameCore.rhythmTiming(r).official; } catch (_) { return false; }
  }
  function medalSheet(m, feat, after) {
    PD.ui.sheet((box, close) => {
      style(); box.classList.add('rk', 'rk-msheet');
      const kids = [h('div', { class: 'rk-mbig', html: medal(m.id, m.rarity, !!m.at, 132) }), h('span', { class: 'rk-rar ' + m.rarity, text: t('rk.r.' + m.rarity) }), h('h2', { text: t('rk.a.' + m.id) }), h('p', { text: t('rk.ad.' + m.id) })];
      if (m.at) kids.push(h('p', { class: 'rk-mut', text: t('rk.m.earned', { d: new Date(m.at).toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'long', year: 'numeric' }) }) }));
      else if (m.metric !== 'top' && !m.metric.endsWith('_champ')) kids.push(h('div', { class: 'rk-mprog' }, [h('span', { class: 'rk-mbar' }, [h('i', { style: 'width:' + Math.round(Math.min(1, (m.value || 0) / m.goal) * 100) + '%' })]), h('small', { text: Math.min(m.value || 0, m.goal) + ' / ' + m.goal })]));
      if (!m.at && m.id !== 'rhythm_master' && rhythmWaits(m.id)) kids.push(h('p', { class: 'rk-note', text: t('rk.m.wait') }));
      kids.push(h('p', { class: 'rk-mut', text: t('rk.m.owners', { n: m.owners || 0 }) }));
      if (m.at) {
        const cb = h('input', { type: 'checkbox', checked: feat.has(m.id), 'aria-label': t('rk.m.feature') });
        cb.onchange = async () => {
          const next = new Set(feat); if (cb.checked) next.add(m.id); else next.delete(m.id);
          if (next.size > 3) { cb.checked = false; PD.ui.toast(t('rk.m.featureMax')); return; }
          try { await rpc('lb_set_prefs', { p: { featured: [...next] } }); feat.clear(); next.forEach(x => feat.add(x)); meAt = 0; after && after(); } catch (e) { cb.checked = !cb.checked; PD.ui.toast(t('rk.err')); }
        };
        kids.push(h('label', { class: 'rk-switch' }, [h('span', { text: t('rk.m.feature') }), cb]),
          h('button', { class: 'btn primary wide', type: 'button', text: t('rk.m.share'), onclick: () => { close(); shareSheet({ kind: 'medal', id: m.id, at: m.at }); } }));
      }
      box.append(...kids);
    });
  }

  /* ---------- the level, its progress and the titles ---------- */
  function levelSheet() {
    PD.ui.sheet((box) => {
      style(); box.classList.add('rk', 'rk-lsheet');
      const L = PD.levels, p = L.progress;
      requestAnimationFrame(() => { box.scrollTop = 0; });
      box.append(h('div', { class: 'rk-lhead' }, [h('span', { html: L.badge(88) }), h('div', {}, [h('h2', { text: t('rk.u.lv', { n: p.level }) + ' · ' + L.tierName(p.level) }),
        h('div', { class: 'rk-lbar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(p.pct * 100)) }, [h('i', { style: 'width:' + Math.round(Math.min(1, p.pct) * 100) + '%' })]),
        h('small', { text: t('rk.lvl.into', { a: nf(p.into), b: nf(p.need) }) + ' · ' + t('rk.lvl.total', { n: nf(L.xp) }) })])]));
      const ranks = h('ol', { class: 'rk-ranks' }, (L.TIERS || []).map(([from, k], i, a) => { const on = p.level >= from && (i === a.length - 1 || p.level < a[i + 1][0]); return h('li', { class: (p.level >= from ? 'got' : '') + (on ? ' cur' : '') }, [h('b', { text: t('lv.' + k) }), h('small', { text: t('rk.lvl.from', { n: from }) })]); }));
      box.append(h('h3', { text: t('rk.lvl.ranks') }), ranks, h('h3', { text: t('rk.lvl.how') }), h('p', { class: 'rk-mut', text: t('rk.lvl.howD') }));
      const recent = h('div', { class: 'rk-xlist' });
      box.append(h('h3', { text: t('rk.lvl.recent') }), recent, h('div', { class: 'rk-btns' }, [h('button', { class: 'btn', type: 'button', text: t('rk.medals'), onclick: () => { PD.layers && PD.layers.closeAll ? PD.layers.closeAll() : null; go('medals'); } }), h('button', { class: 'btn', type: 'button', text: t('rk.title'), onclick: () => go('board') })]));
      if (signed()) C().db.select('xp_events', { user_id: 'eq.' + uid(), select: 'amount,source,created_at', order: 'id.desc', limit: '8' }).then(rows => {
        (rows || []).filter(r => r.amount > 0).forEach(r => recent.append(h('div', {}, [h('span', { text: t('rk.src.' + r.source) }), h('small', { text: PD.ui.daysAgo(Date.parse(r.created_at)) }), h('b', { text: '+' + nf(r.amount) })])));
        if (!recent.children.length) recent.remove();
      }).catch(() => recent.remove());
    });
  }

  /* ---------- challenges ---------- */
  async function challengesPage(w) {
    w.classList.add('rk', 'rk-page');
    top(w, 'rk.challenges');
    if (gate(w)) return;
    w.append(h('p', { class: 'rk-lead', text: t('rk.ch.same') }));
    const box = h('div', { class: 'rk-list' }, Array.from({ length: 3 }, () => h('div', { class: 'rk-row' }, [h('i', { class: 'rk-sk rk-skc s' }), h('span', { class: 'grow' }, [h('i', { class: 'rk-sk rk-skl' })])])));
    w.append(box);
    const load = async () => {
      try {
        const list = (await rpc('my_challenges')) || [];
        box.innerHTML = '';
        if (!list.length) { box.append(h('div', { class: 'rk-card rk-gate' }, [h('p', { text: t('rk.ch.none') })])); return; }
        list.forEach(c => box.append(challengeRow(c, load)));
      } catch (e) { failNote(box, e, load); }
    };
    load();
  }
  function challengeRow(c, reload) {
    const status = c.status === 'done' ? (c.won == null ? t('rk.ch.draw') : c.won ? t('rk.ch.won') : t('rk.ch.lost')) : c.status === 'declined' ? t('rk.ch.declined') : c.status === 'expired' ? t('rk.ch.expired') : '';
    const acts = [];
    const playIt = () => {
      if (!PD.games) return;
      PD.app.go('games', c.g + ':' + c.l + ':' + c.d);
      setTimeout(() => PD.games.play(c.g, { l: isNaN(+c.l) ? c.l : +c.l, d: c.d, opts: { seed: +c.seed }, rkChallenge: c.id }), 60);
    };
    if (!c.mine && c.status === 'pending') {
      acts.push(h('button', { class: 'btn small primary', type: 'button', text: t('rk.ch.accept'), onclick: async () => { try { await rpc('challenge_respond', { p_id: c.id, p_accept: true }); playIt(); } catch (e) { PD.ui.toast(t('rk.err')); } } }),
        h('button', { class: 'btn small quiet', type: 'button', text: t('rk.ch.decline'), onclick: async () => { try { await rpc('challenge_respond', { p_id: c.id, p_accept: false }); reload(); } catch (e) { PD.ui.toast(t('rk.err')); } } }));
    } else if (!c.mine && c.status === 'accepted' && c.myScore == null) acts.push(h('button', { class: 'btn small primary', type: 'button', text: t('rk.ch.play'), onclick: playIt }));
    else if (c.mine && (c.status === 'pending' || c.status === 'accepted')) acts.push(h('small', { class: 'rk-mut', text: t('rk.ch.wait', { n: c.name || '—' }) }));
    return h('div', { class: 'rk-card rk-ch' + (c.status === 'done' ? (c.won ? ' won' : c.won === false ? ' lost' : '') : '') }, [
      h('div', { class: 'rk-chhead' }, [face(c.avatar, c.name), h('div', { class: 'grow' }, [h('b', { text: t(c.mine ? 'rk.ch.out' : 'rk.ch.in', { n: c.name || '—' }) }), h('small', { text: taskName(c.g, c.l, c.d) })]), status ? h('span', { class: 'rk-chst', text: status }) : null].filter(Boolean)),
      c.myScore != null || c.theirScore != null ? h('p', { class: 'rk-chsc', text: t('rk.ch.score', { a: c.myScore == null ? '—' : nf(c.myScore), b: c.theirScore == null ? '—' : nf(c.theirScore), n: c.name || '—' }) }) : null,
      acts.length ? h('div', { class: 'rk-btns' }, acts) : null].filter(Boolean));
  }
  function challengeSheet(sessionId) {
    PD.ui.sheet(async (box, close) => {
      style(); box.classList.add('rk', 'rk-csheet');
      box.append(h('h2', { text: t('rk.ch.pick') }), h('p', { class: 'rk-mut', text: t('rk.ch.same') }));
      const list = h('div', { class: 'rk-list' }, [h('div', { class: 'rk-row' }, [h('i', { class: 'rk-sk rk-skl' })])]);
      box.append(list);
      try {
        const fr = ((await C().social.friends()) || []).filter(f => f.relation === 'friend' || f.relation === 'accepted');
        list.innerHTML = '';
        if (!fr.length) { list.append(h('p', { text: t('rk.ch.noFriends') })); return; }
        fr.forEach(f => list.append(h('button', { class: 'rk-row', type: 'button', onclick: async e => {
          e.currentTarget.disabled = true;
          try { await rpc('challenge_send', { p_to: f.id, p_session: sessionId }); PD.ui.toast(t('rk.ch.sent')); close(); }
          catch (er) { e.currentTarget.disabled = false; PD.ui.toast(/already-sent/.test(er.message || '') ? t('rk.sh.already') : /slow-down/.test(er.message || '') ? t('rk.sh.slow') : t('rk.err')); }
        } }, [face(f.avatar_url, f.display_name), h('span', { class: 'rk-who' }, [h('b', {}, [f.display_name || '@' + f.nickname, PD.staff.tag(f.id)]), h('small', { text: (f.nickname ? '@' + f.nickname + ' · ' : '') + t('rk.u.lv', { n: f.level || 0 }) })])])));
      } catch (e) { list.innerHTML = ''; list.append(h('p', { text: t('rk.err') })); }
    });
  }

  /* ---------- the profile: a compact block under the header, and the Records tab ---------- */
  function statTiles(p, rank) {
    const tile = (icon, v, k) => h('div', { class: 'rk-tile' }, [h('span', { class: 'rk-ti', html: icon }), h('b', { text: v }), h('small', { text: t(k) })]);
    return h('div', { class: 'rk-tiles' }, [tile(ICON.bolt, nf(p.xp), 'rk.st.xp'), tile(ICON.trophy, rank ? '#' + rank : '—', 'rk.st.rank'), tile(ICON.flame, t('rk.u.days', { n: p.streak || 0 }), 'rk.st.streak'),
      tile(ICON.pulse, nf(p.combo), 'rk.st.combo'), tile(ICON.star, nf(p.stars), 'rk.st.stars'), tile(ICON.pad, nf(p.games), 'rk.st.games')]);
  }
  function medalRow(p, self) {
    const ids = [...new Set([...(p.featured || []), ...(p.medals || []).map(m => m.id)])].slice(0, 4);
    const row = h('div', { class: 'rk-mrow' }, ids.map(id => h('button', { class: 'rk-mcell on', type: 'button', onclick: () => self ? go('medals') : null }, [h('span', { html: medal(id, rarityOf(id), true, 54) }), h('small', { text: t('rk.a.' + id) })])));
    return h('section', { class: 'rk-msec' }, [h('div', { class: 'rk-sh' }, [h('h3', { text: t('rk.medals') + ' · ' + (p.medals || []).length }), self ? h('button', { class: 'rk-link', type: 'button', text: t('rk.all') + ' ›', onclick: () => go('medals') }) : null].filter(Boolean)), ids.length ? row : null].filter(Boolean));
  }
  function profileBlock(card, self) {
    style();
    const box = h('div', { class: 'rk rk-pblock' }, [h('div', { class: 'rk-tiles' }, Array.from({ length: 6 }, () => h('div', { class: 'rk-tile rk-sk' })))]);
    if (!signed()) { box.remove(); return null; }
    rpc('lb_profile', { target: card.id || null }).then(p => {
      box.innerHTML = '';
      if (!p || p.visible === false) { box.append(h('p', { class: 'rk-note', text: t('rk.pr.hidden') })); return; }
      if (p.empty) { box.remove(); return; }
      box.append(statTiles(p, p.ranks && p.ranks.overall), medalRow(p, self));
    }).catch(() => box.remove());
    return box;
  }
  function profileTab(body, card, self) {
    style();
    const box = h('div', { class: 'rk rk-ptab' }, [h('div', { class: 'rk-sk rk-skl' }), h('div', { class: 'rk-sk rk-skl' })]);
    body.append(box);
    if (!signed()) { box.innerHTML = ''; box.append(h('p', { class: 'rk-note', text: t('rk.signin') })); return; }
    rpc('lb_profile', { target: card.id || null }).then(p => {
      box.innerHTML = '';
      if (!p || p.visible === false) { box.append(h('p', { class: 'rk-note', text: t('rk.pr.hidden') })); return; }
      if (p.empty) { box.append(h('p', { class: 'rk-note', text: t('rk.pr.none') })); return; }
      const stat = (k, v) => h('div', {}, [h('small', { text: t(k) }), h('b', { text: v })]);
      box.append(h('div', { class: 'rk-statl' }, [stat('rk.st.rank', p.ranks && p.ranks.overall ? '#' + p.ranks.overall : '—'), stat('rk.st.xp', nf(p.xp)), stat('rk.st.level', String(p.level)),
        stat('rk.st.streak', t('rk.u.days', { n: p.streak || 0 })), stat('rk.st.best', t('rk.u.days', { n: p.bestStreak || 0 })), stat('rk.st.combo', nf(p.combo)), stat('rk.st.stars', nf(p.stars)),
        stat('rk.st.games', nf(p.games)), stat('rk.st.stages', nf(p.stages)), stat('rk.st.lessons', nf(p.lessons)), stat('rk.st.acc', p.acc ? Math.round(p.acc * 1000) / 10 + '%' : '—'),
        stat('rk.st.records', nf(p.records)), stat('rk.st.medals', nf((p.medals || []).length))]));
      if (self && p.days) box.append(weekStrip(p));
      // places
      const places = [['overall', p.ranks.overall], ['xp', p.ranks.xp], ['stars', p.ranks.stars], ['combo', p.ranks.combo], ['best_streak', p.ranks.best_streak]].filter(x => x[1]);
      if (places.length) box.append(h('h3', { text: t('rk.pr.places') }), h('div', { class: 'rk-places' }, places.map(([c, r]) => h('button', { type: 'button', onclick: () => go('board', { cat: c, period: 'all', scope: 'all' }) }, [h('b', { text: '#' + r }), h('small', { text: t('rk.c.' + c) })]))));
      // per game
      box.append(h('h3', { text: t('rk.pr.games') }));
      const gl = h('div', { class: 'rk-list' });
      if (!(p.games_list || []).length) gl.append(h('p', { class: 'rk-mut', text: t('rk.pr.none') }));
      (p.games_list || []).forEach(g => gl.append(h('button', { class: 'rk-row rk-grow', type: 'button', onclick: () => go('board', { cat: 'game', g: g.g, l: g.l, d: g.d, period: 'all' }) }, [
        h('span', { class: 'rk-rank', text: '#' + g.rank }),
        h('span', { class: 'rk-who' }, [h('b', { text: GN(g.g) }), h('small', { text: [LN(g.g, g.l) + ' · ' + DN(g.g, g.d), t('rk.pr.plays', { n: g.plays }), g.last != null ? t('rk.pr.lastS', { n: nf(g.last) }) : '', g.time ? t('rk.pr.time', { s: nf(g.time) }) : '', g.at ? new Date(g.at).toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'short' }) : ''].filter(Boolean).join(' · ') })]),
        h('span', { class: 'rk-val' }, [h('span', { text: nf(g.best) }), h('small', { text: '★'.repeat(g.stars || 0) + (g.acc ? ' · ' + Math.round(g.acc * 100) + '%' : '') })])])));
      box.append(gl);
      // medals
      const ms = p.medals || [];
      if (ms.length) box.append(h('h3', { text: t('rk.medals') + ' · ' + ms.length }), h('div', { class: 'rk-mgrid small' }, ms.map(m => h('div', { class: 'rk-mcell on' }, [h('span', { html: medal(m.id, rarityOf(m.id), true, 52) }), h('b', { text: t('rk.a.' + m.id) }), h('small', { text: new Date(m.at).toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'short', year: 'numeric' }) })]))));
      if (self) {
        const cb = h('input', { type: 'checkbox', checked: p.public !== false, 'aria-label': t('rk.pr.public') });
        cb.onchange = async () => { try { await rpc('lb_set_prefs', { p: { public: cb.checked } }); } catch (_) { cb.checked = !cb.checked; PD.ui.toast(t('rk.err')); } };
        box.append(h('label', { class: 'rk-switch' }, [h('span', {}, [h('b', { text: t('rk.pr.public') }), h('small', { text: t('rk.pr.publicD') })]), cb]));
      }
    }).catch(e => failNote(box, e, () => { box.remove(); profileTab(body, card, self); }));
  }
  function weekStrip(p) {
    const today = p.today ? new Date(p.today + 'T12:00:00') : new Date(), days = new Set(p.days || []);
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const cells = Array.from({ length: 7 }, (_, i) => { const d = new Date(today); d.setDate(d.getDate() - 6 + i); const on = days.has(iso(d)); return h('div', { class: 'rk-day' + (on ? ' on' : '') + (i === 6 ? ' today' : '') }, [h('small', { text: d.toLocaleDateString(PD.i18n.locale, { weekday: 'narrow' }) }), h('i', { html: on ? ICON.flame : '' })]); });
    const next = [7, 30, 100, 200, 365].find(n => n > (p.streak || 0));
    return h('section', { class: 'rk-week' }, [h('div', { class: 'rk-sh' }, [h('h3', { text: t('rk.pr.week') }), h('small', { class: 'rk-mut', text: t('rk.res.streak', { n: p.streak || 0 }) })]), h('div', { class: 'rk-days' }, cells),
      h('small', { class: 'rk-mut', text: [p.lastDay ? t('rk.pr.last', { d: new Date(p.lastDay + 'T12:00:00').toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'long' }) }) : '', next ? t('rk.pr.next', { n: next }) : ''].filter(Boolean).join(' · ') })]);
  }

  /* ---------- the community: compact blocks on the Friends page ---------- */
  function communityBlock() {
    style();
    const box = h('section', { class: 'rk rk-cm' }, [h('div', { class: 'rk-sh' }, [h('h2', { text: t('rk.cm.title') }), h('button', { class: 'rk-link', type: 'button', text: t('rk.title') + ' ›', onclick: () => go('board') })]), h('div', { class: 'rk-sk rk-skl' })]);
    if (!signed()) return null;
    rpc('lb_community').then(d => {
      box.lastChild.remove();
      const person = (r, sub) => h('button', { class: 'rk-cp', type: 'button', onclick: () => openProfile(r.user_id) }, [face(r.avatar_url || r.avatar, r.display_name || r.name), h('b', {}, [r.display_name || r.name || (r.nickname || r.nick ? '@' + (r.nickname || r.nick) : '—'), PD.staff.tag(r.user_id)]), h('small', { text: sub })]);
      const strip = (key, items) => { if (!items.length) return; box.append(h('h3', { text: t(key) }), h('div', { class: 'rk-strip' }, items)); };
      strip('rk.cm.week', (d.week || []).map(r => person(r, '#' + r.rank + ' · ' + unit('xp', r.value))));
      strip('rk.cm.champs', (d.champions || []).map(r => person(r, t(r.kind === 'month' ? 'rk.cm.champM' : 'rk.cm.champW'))));
      strip('rk.cm.best', (d.best || []).map(r => person(r, '#' + r.rank + ' · ' + t('rk.u.lv', { n: r.level || 0 }))));
      strip('rk.cm.records', (d.records || []).map(r => person(r, GN(r.g) + ' · ' + nf(r.best))));
      strip('rk.cm.fmedals', (d.friendMedals || []).map(r => h('button', { class: 'rk-cp', type: 'button', onclick: () => openProfile(r.user_id) }, [h('span', { html: medal(r.id, rarityOf(r.id), true, 44) }), h('b', { text: r.name || '@' + r.nick }), h('small', { text: t('rk.a.' + r.id) })])));
      strip('rk.cm.popular', (d.popular || []).map(r => h('button', { class: 'rk-cp', type: 'button', onclick: () => PD.app.go('games', r.g + ':' + r.l + ':' + r.d) }, [h('span', { class: 'rk-ti', html: ICON.swords }), h('b', { text: GN(r.g) }), h('small', { text: LN(r.g, r.l) + ' · ' + t('rk.cm.timesN', { n: r.n }) })])));
      if (box.children.length === 1) box.remove();
    }).catch(() => box.remove());
    return box;
  }

  /* ---------- sharing a medal or a record: a card with the official logo ---------- */
  function loadImg(src) { return new Promise(res => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }
  async function cardBlob(o) {
    const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const x = cv.getContext('2d'), prof = (C() && C().profile) || {}, F = '"Noto Sans Georgian", Inter, system-ui, sans-serif';
    x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
    const gl = x.createRadialGradient(W / 2, 420, 40, W / 2, 420, 700); gl.addColorStop(0, 'rgba(213,154,104,.22)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gl; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(241,182,116,.35)'; x.lineWidth = 3; x.beginPath(); x.roundRect ? x.roundRect(40, 40, W - 80, H - 80, 48) : x.rect(40, 40, W - 80, H - 80); x.stroke();
    const logo = await loadImg('icons/icon-512.png');   // the official logo, as the platforms ship it (never redrawn)
    if (logo) x.drawImage(logo, W / 2 - 60, 90, 120, 120);
    const rarity = o.kind === 'medal' ? rarityOf(o.id) : 'epic';
    const svg = medal(o.kind === 'medal' ? o.id : 'first_record', rarity, true, 400).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    const mi = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
    if (mi) x.drawImage(mi, W / 2 - 200, 260, 400, 417);
    x.textAlign = 'center'; x.fillStyle = '#F1B674'; x.font = '700 30px ' + F;
    x.fillText((o.kind === 'medal' ? t('rk.r.' + rarity) : t('rk.sh.record')).toUpperCase(), W / 2, 740);
    x.fillStyle = '#F8F5F1'; x.font = '800 64px ' + F;
    x.fillText(o.kind === 'medal' ? t('rk.a.' + o.id) : GN(o.g), W / 2, 820, W - 160);
    x.fillStyle = '#B6AAA0'; x.font = '400 34px ' + F;
    x.fillText(o.kind === 'medal' ? t('rk.ad.' + o.id) : LN(o.g, o.l) + ' · ' + DN(o.g, o.d), W / 2, 880, W - 160);
    if (o.kind === 'record') { x.fillStyle = '#F8F5F1'; x.font = '800 96px ' + F; x.fillText(nf(o.best), W / 2, 1000); x.fillStyle = '#B6AAA0'; x.font = '400 28px ' + F; x.fillText(t('rk.sh.result'), W / 2, 1044); }
    // the member
    const av = prof.avatar_url ? await loadImg(prof.avatar_url) : null, ay = 1140;
    x.save(); x.beginPath(); x.arc(W / 2 - 220, ay, 52, 0, Math.PI * 2); x.closePath(); x.fillStyle = '#201A15'; x.fill(); x.clip();
    if (av) x.drawImage(av, W / 2 - 272, ay - 52, 104, 104); else { x.fillStyle = '#F1B674'; x.font = '700 48px ' + F; x.fillText(initial(prof.display_name), W / 2 - 220, ay + 17); }
    x.restore();
    x.textAlign = 'left'; x.fillStyle = '#F8F5F1'; x.font = '700 40px ' + F; x.fillText(prof.display_name || (prof.nickname ? '@' + prof.nickname : ''), W / 2 - 145, ay - 6, 560);
    x.fillStyle = '#B6AAA0'; x.font = '400 30px ' + F;
    x.fillText([prof.nickname ? '@' + prof.nickname : '', new Date(o.at || Date.now()).toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(' · '), W / 2 - 145, ay + 40, 560);
    try { return await new Promise(res => cv.toBlob(b => res(b), 'image/png')); } catch (_) { return null; }   // a photo from another site without CORS would taint the canvas
  }
  function shareSheet(o) {
    PD.ui.sheet(async (box, close) => {
      style(); box.classList.add('rk', 'rk-shsheet');
      box.append(h('h2', { text: o.kind === 'medal' ? t('rk.sh.title') : t('rk.sh.recordShare') }));
      const prev = h('div', { class: 'rk-shprev rk-sk' }); box.append(prev);
      const blob = await cardBlob(o);
      prev.classList.remove('rk-sk');
      if (blob) { const u = URL.createObjectURL(blob); prev.append(h('img', { alt: '', src: u })); }
      const file = blob ? new File([blob], 'panduri-' + (o.id || o.g) + '.png', { type: 'image/png' }) : null;
      const btns = [];
      if (file && navigator.canShare && navigator.canShare({ files: [file] })) btns.push(h('button', { class: 'btn', type: 'button', text: t('rk.sh.system'), onclick: () => navigator.share({ files: [file], title: 'PANDURI' }).catch(() => {}) }));
      if (blob) btns.push(h('button', { class: 'btn', type: 'button', text: t('rk.sh.save'), onclick: () => PD.ui.download(file.name, blob, 'image/png') }));
      btns.push(h('button', { class: 'btn primary', type: 'button', text: t('rk.sh.post'), onclick: async e => {
        e.currentTarget.disabled = true;
        try {
          const id = await rpc('share_achievement', { p_kind: o.kind, p_ref: o.kind === 'medal' ? o.id : o.g + ':' + o.l + ':' + o.d, p_caption: o.kind === 'medal' ? t('rk.newMedal', { n: t('rk.a.' + o.id) }) : t('rk.sh.record') + ' · ' + taskName(o.g, o.l, o.d) + ' · ' + nf(o.best) });
          PD.ui.toast(t('rk.sh.posted')); close(); if (id) PD.app.go('community', 'p:' + id);
        } catch (er) { e.currentTarget.disabled = false; PD.ui.toast(/already/.test(er.message || '') ? t('rk.sh.already') : /slow-down/.test(er.message || '') ? t('rk.sh.slow') : isMissing(er) ? t('rk.noServer') : t('rk.err')); }
      } }));
      box.append(h('div', { class: 'rk-btns' }, btns));
    });
  }
  /** a shared medal or record in the feed (kind 'achievement'): drawn from what the server wrote into media_meta */
  function feedCard(p) {
    style();
    const m = p.media_meta || {}, isMedal = m.ach != null, r = isMedal ? rarityOf(m.ach) : 'epic';
    return h('div', { class: 'rk rk-feedcard ' + r }, [
      h('span', { class: 'rk-fmed', html: medal(isMedal ? m.ach : 'first_record', r, true, 168) }),
      h('small', { class: 'rk-k', text: isMedal ? t('rk.r.' + r) : t('rk.sh.record') }),
      h('b', { text: isMedal ? t('rk.a.' + m.ach) : GN(m.g) }),
      h('p', { text: isMedal ? t('rk.ad.' + m.ach) : LN(m.g, m.l) + ' · ' + DN(m.g, m.d) }),
      !isMedal && m.best != null ? h('div', { class: 'rk-fbest' }, [h('b', { text: nf(m.best) }), h('small', { text: t('rk.sh.result') })]) : null,
      m.at ? h('small', { class: 'rk-mut', text: new Date(m.at).toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'long', year: 'numeric' }) }) : null].filter(Boolean));
  }

  /* ---------- the route: 'records' · 'records:medals' · 'records:challenges' ---------- */
  function route(r, w, param) {
    if (r !== 'records') return false;
    style(); document.documentElement.dataset.col = 'wide';
    const p = String(param == null ? '' : param);
    if (p === 'medals') medalsPage(w); else if (p === 'challenges') challengesPage(w); else board(w);
    PD.i18n.apply(w);
    return true;
  }
  /** the games hub's door to the boards */
  function hubCard() {
    style();
    return h('button', { class: 'rk rk-hub', type: 'button', onclick: () => go('board') }, [h('span', { class: 'rk-hubm', html: medal('top_1', 'legendary', true, 52) }),
      h('span', { class: 'grow' }, [h('b', { text: t('rk.title') }), h('small', { text: t('rk.hubD') })]), h('span', { class: 'rk-chev', text: '›' })]);
  }

  /* ---------- styles (this module is APP_ONLY: they never reach the single file) ---------- */
  function style() {
    if (document.getElementById('rk-css')) return;
    document.head.appendChild(h('style', { id: 'rk-css', text: CSS }));
  }
  const CSS = `
.rk{--rk-cu:#C58A52;--rk-cu2:#F1B674;--rk-gold:#E9C46A;--rk-silver:#C9CED6;--rk-bronze:#C08154;--rk-tx:#F8F5F1;--rk-tx2:#B6AAA0;--rk-line:rgba(241,182,116,.14);--rk-card:rgba(22,20,18,.72)}
.rk-page{display:grid;gap:var(--s4);min-width:0;max-width:880px;margin:0 auto;padding-bottom:calc(var(--s8) + env(safe-area-inset-bottom))}
.rk .grow{flex:1;min-width:0}.rk b,.rk small,.rk p{overflow-wrap:anywhere}
.rk-top{display:flex;align-items:center;gap:var(--s2)}.rk-top h1{margin:0;font:800 var(--t-display)/1.05 var(--f-display);letter-spacing:-.02em}
.rk-tacts{display:flex;gap:6px}
.rk-ib{width:42px;height:42px;border-radius:21px;display:grid;place-items:center;background:none;border:0;color:var(--rk-cu2);cursor:pointer}.rk-ib:hover{background:rgba(241,182,116,.08)}
.rk-ib svg{width:22px;height:22px}.rk-top .rk-ib:first-child{color:var(--fg);margin-left:-8px}
.rk-lead{margin:-6px 0 0;color:var(--rk-tx2);font-size:var(--t-callout)}
.rk-filters{display:grid;gap:var(--s3);min-width:0}
.rk-frow{display:flex;gap:var(--s2);flex-wrap:wrap;justify-content:space-between}
.rk-seg{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid var(--line)}
.rk-seg button{border:0;background:none;color:var(--rk-tx2);font:600 var(--t-foot)/1 var(--f-ui);padding:9px 14px;border-radius:999px;cursor:pointer;transition:background var(--d-micro),color var(--d-micro)}
.rk-seg button.on{background:#26221E;color:var(--rk-tx);box-shadow:inset 0 0 0 1px rgba(241,182,116,.18)}.rk-seg button:disabled{opacity:.35;cursor:default}
.rk-cats{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1 * var(--gutter));padding:0 var(--gutter);scroll-snap-type:x proximity}.rk-cats::-webkit-scrollbar{display:none}
.rk-cats button{flex:none;scroll-snap-align:center;border:1px solid transparent;background:none;color:var(--rk-tx2);font:600 var(--t-callout)/1 var(--f-ui);padding:10px 14px;border-radius:12px;cursor:pointer;white-space:nowrap}
.rk-cats button.on{background:#1E1B18;border-color:rgba(241,182,116,.22);color:var(--rk-tx)}
.rk-game{display:flex;gap:6px;flex-wrap:wrap}.rk-game[hidden]{display:none}
.rk-sel{flex:1 1 140px;min-width:0;background:#141210;color:var(--rk-tx);border:1px solid var(--rk-line);border-radius:12px;padding:10px 12px;font:500 var(--t-foot) var(--f-ui)}
.rk-note{margin:0;color:var(--rk-tx2);font-size:var(--t-foot)}.rk-note[hidden]{display:none}.rk-mut{color:var(--rk-tx2);margin:0;font-size:var(--t-foot)}
.rk-body{display:grid;gap:var(--s4);min-width:0}
.rk-card{background:var(--rk-card);border:1px solid var(--rk-line);border-radius:20px;padding:var(--s4);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.rk-gate{display:grid;justify-items:center;text-align:center;gap:var(--s3);padding:var(--s6) var(--s4)}.rk-gate p{margin:0;color:var(--rk-tx2);max-width:44ch}
.rk-k{display:block;color:var(--rk-cu2);font:700 var(--t-over)/1.2 var(--f-ui);letter-spacing:.08em;text-transform:uppercase}
/* my place */
.rk-me{display:grid;gap:var(--s3);background:linear-gradient(135deg,rgba(197,138,82,.16),rgba(20,18,16,.8) 60%)}
.rk-mehead{display:flex;align-items:center;gap:var(--s3);flex-wrap:wrap}.rk-mehead>.grow{min-width:150px}
.rk-meplace{display:flex;align-items:baseline;gap:8px;white-space:nowrap;font:800 28px/1.1 var(--f-display)}.rk-meplace small{font:500 var(--t-foot) var(--f-ui);color:var(--rk-tx2)}
.rk-meval{font:700 var(--t-headline) var(--f-ui);color:var(--rk-cu2);font-variant-numeric:tabular-nums;white-space:nowrap}
.rk-gap{margin:0;font-size:var(--t-callout);color:var(--rk-tx)}.rk-gap.first{color:var(--rk-gold);font-weight:700}
.rk-mestats{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.rk-mestats div{display:grid;gap:2px;padding:8px 6px;border-radius:12px;background:rgba(0,0,0,.28);text-align:center}
.rk-mestats b{font:700 var(--t-headline) var(--f-ui);font-variant-numeric:tabular-nums}.rk-mestats small{font-size:var(--t-over);color:var(--rk-tx2);line-height:1.2}
@media (max-width:560px){.rk-mestats{grid-template-columns:repeat(3,minmax(0,1fr))}}
/* the podium */
.rk-podium{display:grid;grid-template-columns:1fr 1.12fr 1fr;align-items:end;gap:10px;padding-top:var(--s4)}
.rk-pcol{display:grid;justify-items:center;gap:4px;background:none;border:0;color:inherit;cursor:pointer;padding:0;min-width:0;font:inherit}
.rk-pcol.empty{cursor:default;opacity:.35}
.rk-pav{position:relative;display:block}
.rk-face{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:#201A15;color:var(--rk-cu2);font:700 18px/1 var(--f-ui)}
.rk-face img{width:100%;height:100%;object-fit:cover}.rk-face.big{width:72px;height:72px;font-size:30px}
.rk-pcol .rk-face.big{box-shadow:0 0 0 3px var(--ring),0 0 0 6px rgba(0,0,0,.9)}
.rk-pcol.p1{--ring:var(--rk-gold)}.rk-pcol.p2{--ring:var(--rk-silver)}.rk-pcol.p3{--ring:var(--rk-bronze)}
.rk-pcol.p1 .rk-face.big{width:88px;height:88px;font-size:36px}
.rk-pmed{position:absolute;right:-6px;bottom:-6px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.7))}
.rk-crown{color:var(--rk-gold);display:block;margin-bottom:-2px}
.rk-pcol.p1 .rk-crown{animation:rk-crown 3.2s ease-in-out infinite}
@keyframes rk-crown{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
.rk-pname{font:700 var(--t-callout)/1.2 var(--f-ui);margin-top:8px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rk-pmeta{color:var(--rk-tx2);font-size:var(--t-over);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rk-pval{font:600 var(--t-foot) var(--f-ui);color:var(--rk-tx2);font-variant-numeric:tabular-nums}
.rk-ped{width:100%;display:grid;place-items:center;border-radius:16px 16px 6px 6px;margin-top:8px;transform-origin:bottom}
.rk-ped b{font:800 44px/1 var(--f-display);font-variant-numeric:tabular-nums}
.rk-pcol.p1 .rk-ped{height:132px;background:linear-gradient(180deg,#3A2E1A,#1D170F);box-shadow:inset 0 1px 0 rgba(233,196,106,.35)}.rk-pcol.p1 .rk-ped b{color:var(--rk-gold)}
.rk-pcol.p2 .rk-ped{height:100px;background:linear-gradient(180deg,#2A2C31,#16171A);box-shadow:inset 0 1px 0 rgba(201,206,214,.28)}.rk-pcol.p2 .rk-ped b{color:var(--rk-silver)}
.rk-pcol.p3 .rk-ped{height:78px;background:linear-gradient(180deg,#33241A,#1A120D);box-shadow:inset 0 1px 0 rgba(192,129,84,.3)}.rk-pcol.p3 .rk-ped b{color:var(--rk-bronze)}
.rk-pcol.me .rk-pname{color:var(--rk-cu2)}
/* the list */
.rk-list{display:grid;min-width:0}
.rk-row{display:flex;align-items:center;gap:var(--s3);padding:12px 4px;border:0;border-bottom:1px solid var(--line);background:none;color:inherit;text-align:left;cursor:pointer;font:inherit;width:100%;min-width:0}
.rk-row:hover{background:rgba(255,255,255,.02)}.rk-row.me{background:linear-gradient(90deg,rgba(197,138,82,.14),transparent);border-radius:12px}
.rk-rank{width:30px;flex:none;text-align:center;color:var(--rk-tx2);font:700 var(--t-callout) var(--f-ui);font-variant-numeric:tabular-nums}
.rk-who{flex:1;min-width:0;display:grid;gap:2px}.rk-who small{color:var(--rk-tx2);font-size:var(--t-foot);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rk-nm{display:flex;align-items:center;gap:6px;min-width:0}.rk-nm b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.rk-vip{font-style:normal;font:800 9.5px/1 var(--f-ui);letter-spacing:.06em;padding:3px 6px;border-radius:6px;color:#1A0F07;background:linear-gradient(135deg,#F7DA8B,#C9973F);flex:none}
.rk-mm{flex:none;display:inline-flex}
.rk-val{flex:none;text-align:right;color:var(--rk-cu2);font:600 var(--t-callout) var(--f-ui);font-variant-numeric:tabular-nums;display:grid;justify-items:end}.rk-val small{color:var(--rk-tx2);font-weight:400}
.rk-chg{flex:none;display:inline-flex;align-items:center;gap:2px;font:700 var(--t-over) var(--f-ui)}.rk-chg.up{color:#7DD3A0}.rk-chg.dn{color:#F08A7A}
.rk-more{margin-top:var(--s2)}
/* skeleton */
.rk-sk{background:linear-gradient(90deg,#141210 0%,#1F1B17 50%,#141210 100%);background-size:200% 100%;animation:rk-sh 1.3s linear infinite;border-radius:10px;display:block}
@keyframes rk-sh{to{background-position:-200% 0}}
.rk-skl{height:14px;width:60%}.rk-skc{width:72px;height:72px;border-radius:50%}.rk-skc.s{width:44px;height:44px}.rk-skn{width:22px;height:14px}.rk-skhex{width:64px;height:66px;border-radius:18px}
.rk-skw{display:grid;gap:4px}.rk-skw .rk-ped{height:90px}
/* the result screen */
.rk-res{display:grid;gap:var(--s3);justify-items:center;text-align:center;margin:var(--s2) 0;min-height:24px}
.rk-pb{display:grid;gap:2px;padding:12px 20px;border-radius:16px;background:linear-gradient(135deg,rgba(233,196,106,.22),rgba(197,138,82,.08));border:1px solid rgba(233,196,106,.4);position:relative;overflow:hidden}
.rk-pb small{font:800 var(--t-over)/1 var(--f-ui);letter-spacing:.16em;color:var(--rk-gold)}.rk-pb b{font:800 var(--t-title2) var(--f-display);color:var(--rk-tx)}
.rk-pb::after{content:'';position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,240,200,.28) 50%,transparent 70%);transform:translateX(-100%);animation:rk-shine 2.4s .5s ease-in-out 2}
@keyframes rk-shine{to{transform:translateX(100%)}}
.rk-top1{display:flex;align-items:center;gap:10px}.rk-top1 .rk-crown{margin:0}
.rk-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.rk-chip{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid var(--line);font:600 var(--t-foot) var(--f-ui);color:var(--rk-tx)}
.rk-chip svg{color:var(--rk-cu2);flex:none}.rk-chipm{padding:4px 11px 4px 4px}
.rk-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.rk-toast{width:max-content;position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 14px);transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:12px;padding:10px 18px 10px 10px;border-radius:18px;background:rgba(20,18,16,.92);border:1px solid rgba(241,182,116,.3);box-shadow:0 18px 40px -12px rgba(0,0,0,.8);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);cursor:pointer;max-width:calc(100vw - 32px)}
.rk-toast small{display:block;color:var(--rk-cu2);font:700 var(--t-over) var(--f-ui);letter-spacing:.06em;text-transform:uppercase}.rk-toast b{font:600 var(--t-callout) var(--f-ui)}
/* medals */
.rk-mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(108px,1fr));gap:var(--s3) var(--s2)}
.rk-mgrid.small{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}
.rk-mh{grid-column:1/-1;margin:var(--s3) 0 0;font:700 var(--t-callout) var(--f-ui);letter-spacing:.04em}
.rk-mh.legendary{color:#FFE7A3}.rk-mh.epic{color:var(--rk-gold)}.rk-mh.rare{color:var(--rk-silver)}.rk-mh.common{color:var(--rk-bronze)}
.rk-mcell{display:grid;justify-items:center;align-content:start;gap:6px;text-align:center;background:none;border:0;color:inherit;font:inherit;padding:8px 4px;border-radius:16px;cursor:pointer;min-width:0}
.rk-mcell:hover{background:rgba(255,255,255,.03)}.rk-mcell b{font:600 var(--t-foot)/1.25 var(--f-ui)}.rk-mcell small{color:var(--rk-tx2);font-size:var(--t-over)}
.rk-mcell:not(.on) b{color:var(--rk-tx2)}.rk-mcell.feat .rk-mi{filter:drop-shadow(0 0 10px rgba(233,196,106,.35))}
.rk-mbar{display:block;width:72%;height:4px;border-radius:2px;background:rgba(255,255,255,.08);overflow:hidden}.rk-mbar i{display:block;height:100%;background:linear-gradient(90deg,#D59A68,#F1B674);border-radius:2px}
.rk-msheet,.rk-lsheet,.rk-csheet,.rk-shsheet{display:grid;gap:var(--s3)}.rk-msheet{justify-items:center;text-align:center}
.rk-msheet h2,.rk-lsheet h2,.rk-csheet h2,.rk-shsheet h2{margin:0;font:800 var(--t-title2) var(--f-display)}.rk-msheet p{margin:0;max-width:40ch}
.rk-mbig{filter:drop-shadow(0 18px 30px rgba(0,0,0,.6))}
.rk-rar{font:800 var(--t-over) var(--f-ui);letter-spacing:.12em;text-transform:uppercase;padding:4px 10px;border-radius:999px;border:1px solid currentColor}
.rk-rar.legendary{color:#FFE7A3}.rk-rar.epic{color:var(--rk-gold)}.rk-rar.rare{color:var(--rk-silver)}.rk-rar.common{color:var(--rk-bronze)}
.rk-mprog{display:grid;justify-items:center;gap:4px;width:100%}.rk-mprog .rk-mbar{width:60%;height:6px}
.rk-switch{display:flex;align-items:center;justify-content:space-between;gap:var(--s3);width:100%;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.04);text-align:left;cursor:pointer}
.rk-switch span{display:grid;gap:2px}.rk-switch small{color:var(--rk-tx2);font-size:var(--t-foot)}.rk-switch input{width:20px;height:20px;accent-color:var(--rk-cu)}
/* the level sheet */
.rk-lhead{display:flex;align-items:center;gap:var(--s4)}.rk-lhead>div{flex:1;min-width:0;display:grid;gap:8px}.rk-lhead small{color:var(--rk-tx2)}
.rk-lbar{height:8px;border-radius:4px;background:rgba(255,255,255,.08);overflow:hidden}.rk-lbar i{display:block;height:100%;background:linear-gradient(90deg,#D59A68,#D2843A);border-radius:4px}
.rk-lsheet h3{margin:var(--s2) 0 0;font:700 var(--t-callout) var(--f-ui)}
.rk-ranks{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.rk-ranks li{display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.03);color:var(--rk-tx2)}
.rk-ranks li.got{color:var(--rk-tx)}.rk-ranks li.cur{background:linear-gradient(135deg,rgba(197,138,82,.22),rgba(197,138,82,.06));box-shadow:inset 0 0 0 1px rgba(241,182,116,.35)}
.rk-ranks small{font-size:var(--t-over);color:var(--rk-tx2)}
.rk-xlist{display:grid}.rk-xlist div{display:flex;gap:10px;align-items:baseline;padding:8px 0;border-bottom:1px solid var(--line)}.rk-xlist span{flex:1}.rk-xlist small{color:var(--rk-tx2)}.rk-xlist b{color:var(--rk-cu2);font-variant-numeric:tabular-nums}
/* challenges */
.rk-ch{display:grid;gap:var(--s2);margin-bottom:var(--s2)}.rk-ch.won{border-color:rgba(125,211,160,.35)}.rk-ch.lost{border-color:rgba(240,138,122,.25)}
.rk-chhead{display:flex;align-items:center;gap:var(--s3)}.rk-chhead>div{display:grid;gap:2px}.rk-chhead small{color:var(--rk-tx2);font-size:var(--t-foot)}
.rk-chst{font:700 var(--t-foot) var(--f-ui);color:var(--rk-cu2)}.rk-chsc{margin:0;font-variant-numeric:tabular-nums}.rk-ch .rk-btns{justify-content:flex-start}
/* the profile */
.rk-pblock{display:grid;gap:var(--s3);margin:var(--s3) 0}
.rk-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.rk-tile{display:grid;gap:2px;padding:12px 14px;border-radius:16px;background:#121110;border:1px solid rgba(255,255,255,.05);min-height:84px;align-content:start}
.rk-ti{color:var(--rk-cu2);display:block;margin-bottom:4px}.rk-ti svg{width:20px;height:20px}
.rk-tile b{font:800 var(--t-title2)/1.1 var(--f-display);font-variant-numeric:tabular-nums}.rk-tile small{color:var(--rk-tx2);font-size:var(--t-foot)}
.rk-sh{display:flex;align-items:center;justify-content:space-between;gap:var(--s2)}.rk-sh h2,.rk-sh h3{margin:0;font:700 var(--t-callout) var(--f-ui)}
.rk-link{background:none;border:0;color:var(--rk-tx2);font:500 var(--t-foot) var(--f-ui);cursor:pointer;padding:6px 0}
.rk-mrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.rk-ptab{display:grid;gap:var(--s3);padding:var(--s3) 0}.rk-ptab h3{margin:var(--s2) 0 0;font:700 var(--t-callout) var(--f-ui)}
.rk-statl{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:6px}
.rk-statl div{display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:#121110}.rk-statl small{color:var(--rk-tx2);font-size:var(--t-over)}.rk-statl b{font:700 var(--t-headline) var(--f-ui);font-variant-numeric:tabular-nums}
.rk-places{display:flex;flex-wrap:wrap;gap:6px}.rk-places button{display:grid;gap:2px;padding:10px 14px;border-radius:12px;background:#121110;border:1px solid var(--rk-line);color:inherit;font:inherit;cursor:pointer;text-align:left}
.rk-places b{color:var(--rk-cu2);font:800 var(--t-headline) var(--f-ui)}.rk-places small{color:var(--rk-tx2);font-size:var(--t-over)}
.rk-grow .rk-rank{width:auto;min-width:34px}
.rk-week{display:grid;gap:8px}.rk-days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.rk-day{display:grid;justify-items:center;gap:6px;padding:8px 0;border-radius:12px;background:#121110}.rk-day small{color:var(--rk-tx2);font-size:var(--t-over)}
.rk-day i{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.04);color:#1A0F07}
.rk-day.on i{background:linear-gradient(135deg,#F1B674,#C58A52)}.rk-day.today{box-shadow:inset 0 0 0 1px rgba(241,182,116,.35)}
/* community */
.rk-cm{display:grid;gap:var(--s2);margin:var(--s3) 0}.rk-cm h3{margin:var(--s2) 0 0;font:600 var(--t-foot) var(--f-ui);color:var(--rk-tx2);letter-spacing:.02em}
.rk-strip{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.rk-strip::-webkit-scrollbar{display:none}
.rk-cp{flex:none;width:112px;display:grid;justify-items:center;gap:4px;padding:12px 8px;border-radius:16px;background:#121110;border:1px solid rgba(255,255,255,.05);color:inherit;font:inherit;cursor:pointer;text-align:center}
.rk-cp b{font:600 var(--t-foot)/1.2 var(--f-ui);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rk-cp small{color:var(--rk-tx2);font-size:var(--t-over);line-height:1.2}
/* the hub door */
.rk-hub{display:flex;align-items:center;gap:var(--s3);width:100%;padding:12px 16px;border-radius:20px;background:linear-gradient(120deg,rgba(233,196,106,.14),rgba(20,18,16,.85) 55%);border:1px solid rgba(233,196,106,.25);color:inherit;font:inherit;text-align:left;cursor:pointer}
.rk-hub b{display:block;font:700 var(--t-headline) var(--f-ui)}.rk-hub small{color:var(--rk-tx2);font-size:var(--t-foot)}.rk-chev{color:var(--rk-cu2);font-size:24px}
/* share */
.rk-shprev{width:min(100%,320px);aspect-ratio:4/5;margin:0 auto;border-radius:16px;overflow:hidden;background:#0B0B0B}.rk-shprev img{width:100%;height:100%;object-fit:cover;display:block}
.rk-feedcard{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:10px;text-align:center;padding:24px;background:radial-gradient(circle at 50% 35%,rgba(213,154,104,.22),#000 70%)}
.rk-feedcard b{font:800 30px/1.15 var(--f-display);color:var(--rk-tx)}.rk-feedcard p{margin:0;color:var(--rk-tx2);max-width:30ch}
.rk-fbest{display:grid;gap:2px}.rk-fbest b{font:800 54px/1 var(--f-display);font-variant-numeric:tabular-nums}.rk-fbest small{color:var(--rk-tx2)}
.rk-fmed{filter:drop-shadow(0 20px 36px rgba(0,0,0,.7))}
html.rm .rk *,html.rm .rk{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){.rk *,.rk{animation:none!important;transition:none!important}}
`;

  return { route, start, finish, slot, claim, bump, serverXP, refreshMe, flush, pending, medal, rarityOf, levelSheet, profileBlock, profileTab, communityBlock, hubCard, feedCard, shareSheet, go,
    get ready() { return signed() && srv !== 'missing'; }, ICON };
})();
