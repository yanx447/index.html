/* =====================================================================
   Notifications · შეტყობინებები — სიმა გიგზავნის
   Sima tells the learner what happened and what is waiting:
     · the server writes every notification (a friend wrote, reacted,
       posted; a request, an acceptance; a record; the daily reminder at
       the learner's own hour; a new version) and sends it to every device
       the account is signed in on: browsers and the installed PWA by Web
       Push, which arrives even when the app is closed;
     · the app reads the same notifications into its inbox, and while it is
       open it shows each new one itself — that is how the desktop app and
       devices without push receive them;
     · without a server (or before the account's first sync) the app still
       makes its own local reminders, as before.
   Nothing is invented: the settings page says which of these this device
   can do, and what it cannot.
   ===================================================================== */
PD.i18n.add({
  'nt.title': ['შეტყობინებები', 'Notifications'],
  'nt.lead': ['რას გაცნობებს აპი და როგორ.', 'What the app tells you, and how.'],
  'nt.on': ['შეტყობინებები ჩართულია', 'Notifications are on'],
  'nt.ask': ['შეტყობინებების ჩართვა', 'Turn notifications on'],
  'nt.denied': ['ბრაუზერმა/ტელეფონმა შეტყობინებები აკრძალა. ჩართე ტელეფონის პარამეტრებში ამ აპისთვის.', 'The browser or phone has blocked notifications. Turn them on for this app in the phone\'s settings.'],
  'nt.unsupported': ['ამ მოწყობილობაზე სისტემური შეტყობინება არ არის ხელმისაწვდომი — შეტყობინებები აპის შიგნით მოგივა.', 'System notifications are not available on this device — you will get them inside the app.'],
  'nt.webNote': ['ბრაუზერს დახურულ აპზე გაღვიძება არ შეუძლია: დროზე მიბმული შეხსენებები მაშინ მოვა, როცა აპი გახსნილია ან დაყენებულია მთავარ ეკრანზე. დაყენებულ (ინსტალირებულ) აპში შეხსენებები სრულად მუშაობს.', 'A browser cannot wake a closed app: timed reminders arrive while the app is open or installed on the home screen. In the installed app they work in full.'],
  'nt.kinds': ['რაზე გსურს შეტყობინება', 'What to be told about'],
  'nt.k.sima': ['სიმას დღის რჩევა', 'Sima’s tip of the day'], 'nt.k.simaD': ['დღეში ერთხელ, 10:00-ზე: რჩევა და თეორიის ერთი ფაქტი', 'Once a day, at 10:00: a tip and one piece of theory'],
  'nt.k.market': ['ბაზარი', 'Marketplace'], 'nt.k.marketD': ['განცხადების გამოქვეყნება, ვადის ამოწურვა, წერილები მყიდველებისგან', 'A listing published or about to end, messages from buyers'],
  'nt.k.practice': ['ყოველდღიური ვარჯიში', 'Daily practice'],
  'nt.k.practiceD': ['შენს დროზე: რა დაგრჩა — გამოცდა, სიმღერა, თეორიის გამეორება; სერია და კვირის შეჯამება', 'At your hour: what is left — an exam, a song, a theory review; streaks and your week'],
  'nt.k.idle': ['დაბრუნების შეხსენება', 'Come-back reminder'],
  'nt.k.idleD': ['თუ რამდენიმე დღე არ შეხვალ აპში', 'If you do not open the app for a few days'],
  'nt.k.exam': ['გამოცდა', 'Exam'],
  'nt.k.examD': ['როცა გამოცდა გელოდება ან ჩაბარებული არ არის', 'When an exam is waiting or not passed yet'],
  'nt.k.premium': ['პრემიუმი და გადახდა', 'Premium and payments'],
  'nt.k.premiumD': ['როცა პრემიუმს ვადა უახლოვდება ან გასულია', 'When Premium is about to run out, or has'],
  'nt.k.social': ['მეგობრები და მიმოწერა', 'Friends and messages'],
  'nt.k.socialD': ['მეგობრობის თხოვნა და თანხმობა, ახალი წერილი, რეაქცია ჩატში', 'Friend requests and acceptances, new messages, reactions in chats'],
  'nt.k.feed': ['მეგობრების პოსტები და რეაქციები', 'Friends’ posts and reactions'],
  'nt.k.feedD': ['მეგობრის ახალი ფოტო, ვიდეო ან მუსიკა; რეაქცია და კომენტარი შენს პოსტზე', 'A friend’s new photo, video or music; reactions and comments on your posts'],
  'nt.k.records': ['რეკორდები', 'Records'],
  'nt.k.lb_passed': ['მეგობარმა შენი რეკორდი გადაასწრო', 'A friend beat your record'], 'nt.k.lb_passedD': ['როცა მეგობარი იმავე თამაშში შენზე მეტ ქულას მიიღებს', 'When a friend scores higher than you in the same game'],
  'nt.k.lb_rank': ['ახალი ადგილი რეიტინგში', 'A new place in the ranking'], 'nt.k.lb_rankD': ['დღეში ერთხელ მაქსიმუმ, როცა საერთო რეიტინგში წინ წახვალ', 'At most once a day, when you move up in the overall ranking'],
  'nt.k.lb_level': ['ახალი დონე', 'A new level'], 'nt.k.lb_levelD': ['როცა შემდეგ დონეზე გადახვალ', 'When you reach the next level'],
  'nt.k.lb_ach': ['ახალი მედალი', 'A new medal'], 'nt.k.lb_achD': ['როცა მედალს მოიპოვებ', 'When you earn a medal'],
  'nt.k.lb_challenge': ['გამოწვევები', 'Challenges'], 'nt.k.lb_challengeD': ['მეგობრის გამოწვევა და მისი შედეგი', 'A friend’s challenge and its result'],
  'nt.k.lb_champion': ['ჩემპიონი', 'Champion'], 'nt.k.lb_championD': ['როცა კვირის ან თვის საუკეთესო მოთამაშე გახდები', 'When you become the player of the week or the month'],
  'sn.lb_level.t': ['სიმა · ახალი დონე', 'Sima · New level'], 'sn.lb_level': ['მიაღწიე {n} დონეს. ასე გააგრძელე!', 'You reached level {n}. Keep playing!'],
  'sn.lb_ach.t': ['სიმა · ახალი მედალი', 'Sima · New medal'], 'sn.lb_ach': ['ახალი მედალი მოიპოვე. ნახე შენს რეკორდებში.', 'You earned a new medal. Open your records to see it.'],
  'sn.lb_passed.t': ['სიმა · შენი რეკორდი გაუმჯობესდა', 'Sima · Your record was beaten'], 'sn.lb_passed': ['{n}-მ შენი შედეგი გადაასწრო ({s}). დაიბრუნე!', '{n} beat your score ({s}). Win it back!'],
  'sn.lb_challenge.t': ['სიმა · გამოწვევა', 'Sima · A challenge'], 'sn.lb_challenge': ['{n} თამაშში გიწვევს.', '{n} challenges you to a game.'],
  'sn.lb_challenge_done.t': ['სიმა · გამოწვევის შედეგი', 'Sima · Challenge result'], 'sn.lb_challenge_done': ['{n}-თან გამოწვევის შედეგი მზადაა.', 'The result of your challenge with {n} is ready.'],
  'sn.lb_champion.t': ['სიმა · ჩემპიონი', 'Sima · Champion'], 'sn.lb_championW': ['კვირის საუკეთესო მოთამაშე გახდი!', 'You were the best player of the week!'], 'sn.lb_championM': ['თვის საუკეთესო მოთამაშე გახდი!', 'You were the best player of the month!'],
  'sn.lb_rank.t': ['სიმა · ახალი ადგილი', 'Sima · New place'], 'sn.lb_rank': ['საერთო რეიტინგში ახლა #{n} ხარ.', 'You are #{n} in the overall ranking now.'],
  'nt.k.recordsD': ['როცა შენი პოსტი რეკორდს ხსნის ან დღის საუკეთესოა', 'When your post sets a record or is the day’s best'],
  'nt.k.call_audio': ['აუდიოზარები', 'Audio calls'], 'nt.k.call_audioD': ['შემომავალი და გამოტოვებული აუდიოზარი — დახურულ აპზეც', 'Incoming and missed audio calls — even with the app closed'],
  'nt.k.call_video': ['ვიდეოზარები', 'Video calls'], 'nt.k.call_videoD': ['შემომავალი და გამოტოვებული ვიდეოზარი — დახურულ აპზეც', 'Incoming and missed video calls — even with the app closed'],
  'nt.preview': ['ტექსტის ჩვენება შეტყობინებაში', 'Show message text'], 'nt.previewD': ['გამორთვისას დაბლოკილ ეკრანზე მხოლოდ „ახალი შეტყობინება“ გამოჩნდება, პირადი მიმოწერის ტექსტის გარეშე', 'When off, the lock screen shows only “New message”, never the text of a private chat'],
  'nt.dnd': ['არ შემაწუხო', 'Do not disturb'], 'nt.dndD': ['ამ დროს არცერთი შეტყობინება და ზარი არ მოვა', 'No notification or call arrives during this time'],
  'nt.dndOff': ['გამორთული', 'Off'], 'nt.dnd15': ['15 წუთით', 'For 15 minutes'], 'nt.dnd60': ['1 საათით', 'For 1 hour'], 'nt.dnd480': ['8 საათით', 'For 8 hours'], 'nt.dnd1440': ['24 საათით', 'For 24 hours'], 'nt.dndEver': ['სანამ არ გამოვრთავ', 'Until I turn it off'],
  'nt.dndUntil': ['არ შემაწუხო — {t}-მდე', 'Do not disturb — until {t}'],
  'nt.devIos': ['ეს iPhone/iPad: შეტყობინებები და ზარები მოვა დახურულ აპზე და დაბლოკილ ეკრანზეც.', 'This iPhone/iPad: notifications and calls arrive even when the app is closed and the phone is locked.'],
  'nt.askNow': ['ჩართე შეტყობინებები, რომ ზარები და წერილები დახურულ აპზეც მოგივიდეს.', 'Turn on notifications so calls and messages reach you even when the app is closed.'],
  'nt.c.all': ['ყველა', 'All'], 'nt.c.msg': ['შეტყობინებები', 'Messages'], 'nt.c.calls': ['ზარები', 'Calls'], 'nt.c.likes': ['მოწონებები', 'Likes'], 'nt.c.comments': ['კომენტარები', 'Comments'],
  'nt.c.friends': ['მეგობრები', 'Friends'], 'nt.c.community': ['საზოგადოება', 'Community'], 'nt.c.system': ['სისტემური', 'System'],
  'nt.del': ['წაშლა', 'Delete'], 'nt.now': ['ახლა', 'now'], 'nt.minAgo': ['{n} წთ წინ', '{n} min ago'], 'nt.noneCat': ['ამ კატეგორიაში შეტყობინება არ არის.', 'Nothing in this category.'],
  'nt.k.news': ['ახალი აპში', 'What is new in the app'],
  'nt.k.newsD': ['ახალი ვერსია და სიახლეები', 'A new version, and what is new'],
  'nt.hour': ['ვარჯიშის შეხსენების დრო', 'Time of the practice reminder'],
  'nt.quiet': ['ღამით არ შემაწუხო', 'Do not disturb at night'],
  'nt.quietD': ['23:00 – 08:00 შეტყობინება არ მოვა', 'Nothing arrives between 23:00 and 08:00'],
  'nt.test': ['სატესტო შეტყობინება', 'Send a test notification'],
  'nt.inbox': ['შეტყობინებების ისტორია', 'Notification history'],
  'nt.none': ['ჯერ არაფერია', 'Nothing yet'],
  'nt.clear': ['გასუფთავება', 'Clear'],
  'nt.readAll': ['ყველას წაკითხვა', 'Mark all read'],
  'nt.fromSima': ['შეტყობინებებს სიმა გიგზავნის — ყველა მოწყობილობაზე, სადაც შენი ანგარიშით ხარ შესული.', 'Sima sends your notifications — to every device you are signed in on.'],
  'nt.devPush': ['ეს მოწყობილობა: შეტყობინებები მოვა აპის დახურვის შემდეგაც.', 'This device: notifications arrive even when the app is closed.'],
  'nt.devOpen': ['ეს მოწყობილობა: შეტყობინებები მოვა, როცა აპი გახსნილია. დახურულ აპზე მისაღებად გახსენი აპი ბრაუზერში (Chrome, Edge, Firefox, Safari) ან დააყენე მთავარ ეკრანზე.', 'This device: notifications arrive while the app is open. To receive them with the app closed, open it in a browser (Chrome, Edge, Firefox, Safari) or install it on the home screen.'],
  'nt.devNative': ['ტელეფონის აპი: დახურულ აპზე შეტყობინებისთვის Firebase-ის დაყენებაა საჭირო (ჯერ არ არის) — მანამდე შეტყობინებები აპის გახსნისას მოვა.', 'The phone app: notifications to a closed app need Firebase to be set up (not yet) — until then they arrive when you open the app.'],
  'nt.devCount': ['{n} მოწყობილობა იღებს შეტყობინებებს', '{n} devices receive notifications'],
  'nt.sentAll': ['გაიგზავნა — მოვა ყველა შენს მოწყობილობაზე.', 'Sent — it will arrive on all your devices.'],
  /* the notifications the app makes itself */
  'nt.practiceT': ['დროა ფანდური აიღო 🪕', 'Time for the fanduri 🪕'],
  'nt.practiceB': ['{m} წუთი დღეს — და სერია გრძელდება.', '{m} minutes today — and your streak goes on.'],
  'nt.idleT': ['ფანდური გელოდება', 'Your fanduri is waiting'],
  'nt.idleB': ['{n} დღეა არ გივარჯიშია. 10 წუთიც კი საკმარისია.', 'You have not played for {n} days. Even 10 minutes is enough.'],
  'nt.streakT': ['სერიას ნუ გაწყვეტ 🔥', 'Keep your streak 🔥'],
  'nt.streakB': ['{n} დღეა ვარჯიშობ — დღეს ჯერ არ გიკრავს.', '{n} days in a row — you have not played today.'],
  'nt.examT': ['გამოცდა გელოდება', 'An exam is waiting'],
  'nt.examB': ['„{s}“ — სანამ არ ჩააბარებ, შემდეგი ბლოკი არ იხსნება.', '“{s}” — the next unit opens once you pass it.'],
  'nt.premSoonT': ['პრემიუმს ვადა გასდის', 'Premium is running out'],
  'nt.premSoonB': ['დარჩა {n} დღე. გაგრძელება {p}.', '{n} days left. Renew for {p}.'],
  'nt.premEndT': ['პრემიუმის ვადა გავიდა', 'Premium has run out'],
  'nt.premEndB': ['გაკვეთილები და AI სტუდიის შესაძლებლობები ისევ დაიბრუნე.', 'Get the lessons and the AI studio features back.'],
  'nt.frReqT': ['მეგობრობის თხოვნა', 'Friend request'],
  'nt.frReqB': ['{n} მეგობრობას გთხოვს.', '{n} wants to be your friend.'],
  'nt.frOkT': ['მეგობრობა დადასტურდა', 'Friend request accepted'],
  'nt.frOkB': ['{n} შენი მეგობარია.', '{n} is your friend now.'],
  'nt.msgT': ['ახალი წერილი', 'New message'],
  'nt.msgB': ['{n}: {s}', '{n}: {s}'],
  'nt.helpT': ['პასუხი შენს კითხვაზე', 'An answer to your question'],
  'nt.testT': ['შეტყობინებები მუშაობს ✓', 'Notifications work ✓'],
  'nt.testB': ['ასე მოგივა შეხსენება.', 'This is how a reminder will look.'],
  'nt.openApp': ['გახსნა', 'Open'],
  'set.app': ['აპლიკაცია', 'The app'],
  'set.version': ['ვერსია', 'Version'],
  'set.update': ['განახლების შემოწმება', 'Check for an update'],
  'set.updating': ['მოწმდება…', 'Checking…'],
  'set.upToDate': ['უახლესი ვერსია გაქვს.', 'You have the newest version.'],
  /* the owner: one new version, told to everyone */
  'up.available': ['გთხოვთ, განაახლოთ აპლიკაცია', 'Please update the app'],
  'up.availableBody': ['ფანდურის ახალი ვერსია {v} ხელმისაწვდომია.', 'Panduri version {v} is available.'],
  'up.download': ['განახლება', 'Update app'],
  'up.title': ['განახლების შეტყობინება ყველას', 'Tell everyone about an update'],
  'up.lead': ['სიმა ყველა მომხმარებელს გაუგზავნის „აპი განახლდა“ — ერთხელ ერთ ვერსიაზე.', 'Sima sends every member “The app has been updated” — once per version.'],
  'up.version': ['ვერსია', 'Version'], 'up.noteKa': ['რა შეიცვალა — ქართულად', 'What changed — in Georgian'], 'up.noteEn': ['რა შეიცვალა — ინგლისურად', 'What changed — in English'],
  'up.send': ['გაგზავნა ყველასთან', 'Send to everyone'], 'up.sent': ['გაიგზავნა {n} მომხმარებელთან.', 'Sent to {n} members.'], 'up.dup': ['ეს ვერსია უკვე გამოცხადებულია.', 'This version has already been announced.']
});
/* what Sima says. The server writes the same words for the lock screen (backend …_social.sql, sima_text): keep the two alike. */
PD.i18n.add({
  'sn.sima': ['სიმა', 'Sima'],
  'sn.message.t': ['სიმა · ახალი წერილი', 'Sima · New message'], 'sn.message': ['{n} გწერს: „{s}“', '{n} writes: “{s}”'],
  'sn.chat_reaction.t': ['სიმა · რეაქცია', 'Sima · Reaction'], 'sn.chat_reaction': ['{n} რეაგირებს შენს {w}: {e}', '{n} reacted {e} to your {w}'],
  'sn.post_reaction.t': ['სიმა · რეაქცია', 'Sima · Reaction'], 'sn.post_reaction': ['{n} რეაგირებს შენს {w}: {e}', '{n} reacted {e} to your {w}'],
  'sn.post_reactions': ['{n} და კიდევ {k} რეაგირებენ შენს {w} {e}', '{n} and {k} others reacted to your {w} {e}'],
  'sn.follow.t': ['სიმა · ახალი გამომწერი', 'Sima · New follower'], 'sn.repost.t': ['სიმა · რეპოსტი', 'Sima · Repost'], 'sn.mention.t': ['სიმა · მოგნიშნეს', 'Sima · You were mentioned'],
  'sn.act.comment': ['კომენტარი შენს {w}', 'Commented on your {w}'], 'sn.act.message': ['მოგწერა', 'Sent you a message'],
  'nt.card': ['ბარათი ავატარით და ბანერით', 'Card with photo and banner'], 'nt.cardD': ['როცა სხვა ფანჯარაში ხარ, ეკრანის კუთხეში ჩნდება იმ ადამიანის ავატარი და ბანერი, მოძრავიც. გამორთული — ჩვეულებრივი სისტემური შეტყობინება.', 'While you are in another window, the person\'s photo and banner appear in the corner of the screen, moving ones too. Off: an ordinary system notification.'],
  'nt.mine': ['ჩემი ბარათის ნახვა', 'See my card'], 'nt.mineSay': ['ასე ხედავენ სხვები შენს კომენტარს.', 'This is how others see your comment.'],
  'nt.noneCm': ['აქ გამოჩნდება, ვინ მოიწონა, დააკომენტარა ან გააზიარა შენი ვიდეო, ვინ გამოგიწერა და ვინ გთხოვს მეგობრობას.', 'Who liked, commented on or reposted your videos, who followed you and who wants to be friends — it all shows up here.'],
  'sn.comment.t': ['სიმა · ახალი კომენტარი', 'Sima · New comment'], 'sn.comment': ['{n} წერს შენს {w}: „{s}“', '{n} commented on your {w}: “{s}”'],
  'sn.friend_post.t': ['სიმა · მეგობრის ახალი პოსტი', 'Sima · A friend posted'], 'sn.friend_post': ['{n} ახალ {w} აზიარებს — ნახე!', '{n} shared a new {w} — take a look!'], 'sn.friend_postS': ['{n} ახალ {w} აზიარებს: „{s}“', '{n} shared a new {w}: “{s}”'],
  'sn.friend_request.t': ['სიმა · მეგობრობის თხოვნა', 'Sima · Friend request'], 'sn.friend_request': ['{n} მეგობრობას გთხოვს.', '{n} wants to be your friend.'],
  'sn.friend_accept.t': ['სიმა · ახალი მეგობარი', 'Sima · New friend'], 'sn.friend_accept': ['{n} უკვე შენი მეგობარია — მიწერე!', '{n} is your friend now — say hello!'],
  'sn.record.t': ['სიმა · ახალი რეკორდი 🏆', 'Sima · New record 🏆'], 'sn.record': ['შენმა {w} {num} {m} მიაღწია!', 'Your {w} just reached {num} {m}!'],
  'sn.record_app.t': ['სიმა · აპის რეკორდი 🏆', 'Sima · App record 🏆'], 'sn.record_app': ['შენს {w} ახლა მთელ აპში ყველაზე მეტი რეაქცია აქვს!', 'Your {w} now has the most reactions in the whole app!'],
  'sn.record_top.t': ['სიმა · დღის საუკეთესო ⭐', 'Sima · Top of the day ⭐'], 'sn.record_top': ['შენი {w} დღეს გლობალურ ფიდში ყველაზე პოპულარულია — ახალი მომხმარებლები მას პირველს ნახულობენ!', 'Your {w} is the most popular in the global feed today — new members see it first!'],
  'sn.reminder.t': ['სიმა · დღის საქმე', 'Sima · Today’s practice'], 'sn.reminder': ['დღეს ჯერ არ გივარჯიშია — {m} წუთიც საკმარისია.', 'You have not played yet today — even {m} minutes counts.'], 'sn.reminderS': ['{n} დღეა ზედიზედ ვარჯიშობ — დღეს ჯერ არ გიკრავს.', '{n} days in a row — today is still open.'],
  'sn.idle.t': ['სიმა · მომენატრე', 'Sima · I miss you'], 'sn.idle': ['{num} დღეა არ გივარჯიშია. დღეს 10 წუთიც კი საკმარისია.', 'You have not practised for {num} days. Even 10 minutes today is enough.'],
  'sn.streak.t': ['სიმა · {num} დღე ზედიზედ 🔥', 'Sima · {num} days in a row 🔥'], 'sn.streak': ['ყოჩაღ! {num} დღეა ზედიზედ ვარჯიშობ. ასე გააგრძელე!', 'Well done! {num} days of practice in a row. Keep it going!'],
  'sn.weekly.t': ['სიმა · კვირის შეჯამება', 'Sima · Your week'], 'sn.weekly': ['ამ კვირაში {m} წუთი ივარჯიშე. ხვალ ახალი კვირა იწყება.', 'This week you practised {m} minutes. A new week starts tomorrow.'], 'sn.weekly0': ['ამ კვირაში არ გივარჯიშია — ახალი კვირა ახალი დასაწყისია.', 'No practice this week — a new week is a fresh start.'],
  'sn.update.t': ['სიმა · აპი განახლდა ✨', 'Sima · The app has been updated ✨'], 'sn.update': ['ვერსია {v}: {s}', 'Version {v}: {s}'], 'sn.update0': ['ვერსია {v}: გახსენი და ნახე, რა შეიცვალა.', 'Version {v}: open it to see what is new.'],
  'sn.test.t': ['სიმა · შეტყობინებები მუშაობს ✓', 'Sima · Notifications work ✓'], 'sn.test': ['ასე მოგივა ჩემი შეტყობინებები ყველა მოწყობილობაზე, სადაც შესული ხარ.', 'This is how my notifications reach every device you are signed in on.'],
  'sn.waiting': ['გელოდება: {s}', 'Waiting for you: {s}'],
  'sn.call.t': ['{n}', '{n}'], 'sn.callA': ['დაგირეკათ აუდიოზარით.', 'Is calling you (audio).'], 'sn.callV': ['დაგირეკათ ვიდეოზარით.', 'Is calling you (video).'],
  'sn.ringA': ['გირეკავს', 'Is calling you (audio).'], 'sn.ringV': ['გირეკავს ვიდეოზარით', 'Is calling you (video).'],
  'sn.call_missed.t': ['{n}', '{n}'], 'sn.missedA': ['გამოტოვებული აუდიოზარი.', 'Missed audio call.'], 'sn.missedV': ['გამოტოვებული ვიდეოზარი.', 'Missed video call.'], 'sn.missedK': ['{k} გამოტოვებული ზარი.', '{k} missed calls.'],
  'sn.report.t': ['სიმა · ახალი საჩივარი', 'Sima · A new report'], 'sn.report': ['გაასაჩივრეს: {w} — {r}. ნახე და გადაწყვიტე.', 'Reported: {w} — {r}. Take a look and decide.'],
  'sn.todo.exam': ['გამოცდა „{s}“', 'exam “{s}”'], 'sn.todo.song': ['სიმღერა „{s}“', 'song “{s}”'], 'sn.todo.theory': ['თეორიის გამეორება: „{s}“', 'theory review: “{s}”'], 'sn.todo.chapter': ['თეორია „{s}“', 'theory “{s}”'], 'sn.todo.lesson': ['გაკვეთილი „{s}“', 'lesson “{s}”'],
  'sn.on.photo': ['ფოტოზე', 'photo'], 'sn.on.video': ['ვიდეოზე', 'video'], 'sn.on.audio': ['მუსიკაზე', 'music'], 'sn.on.audioC': ['აუდიოზე', 'audio'], 'sn.on.text': ['პოსტზე', 'post'], 'sn.on.message': ['შეტყობინებაზე', 'message'],
  'sn.dat.photo': ['ფოტოს', 'photo'], 'sn.dat.video': ['ვიდეოს', 'video'], 'sn.dat.audio': ['მუსიკას', 'music'], 'sn.dat.text': ['პოსტს', 'post'],
  'sn.erg.photo': ['ფოტომ', 'photo'], 'sn.erg.video': ['ვიდეომ', 'video'], 'sn.erg.audio': ['მუსიკამ', 'music'], 'sn.erg.text': ['პოსტმა', 'post'],
  'sn.nom.photo': ['ფოტო', 'photo'], 'sn.nom.video': ['ვიდეო', 'video'], 'sn.nom.audio': ['მუსიკა', 'music'], 'sn.nom.text': ['პოსტი', 'post'],
  'sn.m.reactions': ['რეაქციას', 'reactions'], 'sn.m.views': ['ნახვას', 'views'], 'sn.m.comments': ['კომენტარს', 'comments'], 'sn.someone': ['ვიღაც', 'Someone']
});

PD.notify = (() => {
  const h = PD.h, t = PD.i18n.t, ic = PD.ic;
  const KINDS = ['sima', 'practice', 'idle', 'exam', 'premium', 'social', 'feed', 'records', 'news', 'market', 'lb_passed', 'lb_rank', 'lb_level', 'lb_ach', 'lb_challenge', 'lb_champion', 'call_audio', 'call_video'];
  const K = 'notify', LOG = 'notify.log';
  const prefs = () => Object.assign({ on: false, hour: 19, quiet: true, kinds: {} }, PD.store.get(K, {}));
  const save = p => { PD.store.set(K, p); PD.bus.emit('notify', p); };
  const wants = kind => { const p = prefs(); return p.on && p.kinds[kind] !== false; };
  const native = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const electron = () => !!(window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'electron');
  const LN = () => { const P = window.Capacitor && window.Capacitor.Plugins; return P && P.LocalNotifications ? P.LocalNotifications : null; };
  const PN = () => { const P = window.Capacitor && window.Capacitor.Plugins; return P && P.PushNotifications ? P.PushNotifications : null; };
  const canSystem = () => !!LN() || ('Notification' in window && 'serviceWorker' in navigator);
  const perm = () => { try { return LN() ? 'native' : (window.Notification ? Notification.permission : 'unsupported'); } catch (_) { return 'unsupported'; } };
  const quietNow = () => { const p = prefs(); if ((+p.kinds.dnd_until || 0) > Date.now()) return true; if (!p.quiet) return false; const hh = new Date().getHours(); return hh >= 23 || hh < 8; };
  const C = () => PD.cloud;
  const uid = () => C() && C().uid;

  /* ---------------- the app's own inbox (local reminders + Sima's notifications from the server) ---------------- */
  const raw = () => PD.store.get(LOG, []);
  // Legacy fallback messages had no owner metadata, so they cannot be assigned to an account.
  const belongs = (row, me) => row.uid ? row.uid === me : !String(row.key || '').startsWith('msg:');
  const log = () => { const me = uid(); return raw().filter(row => belongs(row, me)); };   // another account's notifications on this device stay hidden
  const unread = only => log().filter(x => !x.read && (!only || only(x))).length;
  /** what the community's own activity shows: people and your videos — likes, comments, follows, reposts, friends,
     your videos' records. Not chats (they have their own tab), not Sima's practice reminders or the app's news. */
  const CM = new Set(['post_reaction', 'comment', 'follow', 'repost', 'mention', 'friend_request', 'friend_accept', 'friend_post', 'record', 'record_app', 'record_top']);
  const isCommunity = x => !!x && CM.has(x.sk);
  function note(kind, title, body, go, key, owner) {
    const all = raw();
    if (key && all.some(x => x.key === key && (x.uid || null) === (owner || null))) return null;           // the same reminder is not repeated
    const row = { id: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), kind, title, body: body || '', go: go || null, at: Date.now(), read: false, key: key || null, uid: owner || null };
    PD.store.set(LOG, [row].concat(all).slice(0, 150));
    PD.bus.emit('notify.new', row);
    return row;
  }
  const serverIds = rows => rows.filter(x => x.srv).map(x => x.srv);
  /** only: read just the rows it accepts (the community's activity), on the server too */
  function markRead(id, only) {
    const all = raw(), me = uid(), hit = [];
    all.forEach(x => { if ((!id || x.id === id) && !x.read && belongs(x, me) && (!only || only(x))) { x.read = true; hit.push(x); } });
    PD.store.set(LOG, all); PD.bus.emit('notify.read', id || null);
    const ids = serverIds(hit); if (ids.length && C() && C().session) C().notes.read(id || only ? ids : null).catch(() => {});
  }
  /** a chat that was opened: its notifications are read (the server marks them too) */
  function readTag(tags) {
    const all = raw(), me = uid(); let n = 0;
    all.forEach(x => { if (!x.read && x.uid === me && tags.includes(x.tag)) { x.read = true; n++; } });
    if (n) { PD.store.set(LOG, all); PD.bus.emit('notify.read', null); }
  }
  function clear(only) {
    const me = uid();
    if (only) {   // just these rows: gone here, read on the server (they are not fetched again — only newer ones are)
      const all = raw(), gone = all.filter(x => belongs(x, me) && only(x)), ids = serverIds(gone.filter(x => !x.read));
      PD.store.set(LOG, all.filter(x => !gone.includes(x))); PD.bus.emit('notify.read', null);
      if (ids.length && C() && C().session) C().notes.read(ids).catch(() => {});
      return;
    }
    PD.store.set(LOG, raw().filter(x => x.uid && x.uid !== me)); PD.bus.emit('notify.read', null);
    if (C() && C().session && srv.ok) C().notes.clear().catch(() => {});
  }

  /* ---------------- showing one now ---------------- */
  async function system(kind, title, body, go, tag, extra) {
    const data = Object.assign({ go: go || null, kind }, extra || {});
    try {
      const ln = LN();
      if (ln) { await ln.schedule({ notifications: [{ id: Math.floor(Math.random() * 1e6), title, body: body || '', extra: data }] }); return true; }
      if ('serviceWorker' in navigator && window.Notification && Notification.permission === 'granted') {
        const reg = await navigator.serviceWorker.ready;
        await reg.showNotification(title, { body: body || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: tag || kind, data, lang: PD.i18n.lang });
        return true;
      }
    } catch (_) {}
    return false;
  }
  async function show(kind, title, body, go, key, owner) {
    if (owner && uid() !== owner) return null;
    const row = note(kind, title, body, go, key, owner);
    if (!row || !wants(kind) || quietNow()) return row;
    if (!(await system(kind, title, body, go, key || kind)) && document.visibilityState === 'visible' && PD.ui && PD.ui.toast) PD.ui.toast(title, 4000);
    return row;
  }
  /* a person's profile for their card, kept five minutes: a photo or banner changed since then is asked again */
  const cards = new Map();
  async function profileOf(id) {
    const had = cards.get(id); if (had && had.until > Date.now()) return had.card;
    const card = await C().social.card(id); if (cards.size > 60) cards.clear();
    cards.set(id, { card, until: Date.now() + 300000 }); return card;
  }
  /** everything one person's card shows, as plain data (the desktop app draws the same card in its own window) */
  async function person(x) {
    const p = await profileOf(x.actor).catch(() => null) || {};
    const private_ = prefs().kinds.preview === false && !looking();
    return { id: x.id, name: p.display_name || (p.nickname ? '@' + p.nickname : '') || x.name || t('sn.someone'), nick: p.nickname || '', avatar: p.avatar_url || '', banner: p.banner_url || '',
      level: p.level ? t('cp.lv', { n: p.level }) : '', vip: !!p.vip, admin: !!(PD.staff && PD.staff.is(x.actor)), act: x.act || noSima(x.title), said: private_ ? '' : x.said || '', close: t('close'), still: !moves() };
  }
  const moves = () => !PD.motion || PD.motion.ok();
  const media = (url, still) => {
    if (!/\.(mp4|webm)$/i.test(url)) return h('img', { alt: '', src: url, decoding: 'async' });
    const v = h('video', { muted: true, loop: true, playsinline: true, preload: 'auto', 'aria-hidden': 'true', disablepictureinpicture: true });
    v.muted = true; v.defaultMuted = true; v.autoplay = !still; v.src = url; return v;
  };
  const drop = box => { if (!box.isConnected || box.classList.contains('out')) return; box.classList.add('out'); setTimeout(() => box.remove(), 300); };
  const clearPops = () => document.querySelectorAll('.sn-pop, .sn-card').forEach(e => e.remove());
  /** the person's card over the app: banner, photo, name and marks, what they did, what they wrote */
  function showCard(p, uid0, open) {
    clearPops();
    const box = h('div', { class: 'sn-card' + (p.banner ? ' has-bn' : ''), role: 'status', 'aria-live': 'polite' });
    const bn = p.banner ? h('span', { class: 'sn-card-bn' }, [media(p.banner, p.still)]) : null;
    const face = h('span', {}, p.avatar ? [media(p.avatar, p.still)] : [[...p.name.replace(/^@/, '')][0] || '?']);
    // a file that is gone leaves the card whole: no broken picture
    if (bn) bn.firstChild.onerror = () => { bn.remove(); box.classList.remove('has-bn'); };
    if (p.avatar) face.firstChild.onerror = () => { face.textContent = [...p.name.replace(/^@/, '')][0] || '?'; };
    box.append(h('button', { class: 'sn-card-main', type: 'button', onclick: () => { box.remove(); open(); } }, [bn, h('span', { class: 'sn-card-row' }, [
      h('span', { class: 'sn-card-av', 'aria-hidden': 'true' }, [face]),
      h('span', { class: 'sn-card-tx' }, [
        h('span', { class: 'sn-card-nm' }, [h('b', { text: p.name }), p.admin && PD.staff ? PD.staff.tag(uid0) : null, p.level ? h('span', { class: 'sn-card-chip', text: '🪕 ' + p.level }) : null, p.vip ? h('span', { class: 'sn-card-chip vip', text: 'VIP' }) : null].filter(Boolean)),
        p.nick && p.name !== '@' + p.nick ? h('span', { class: 'sn-card-nick', text: '@' + p.nick }) : null,
        p.act ? h('span', { class: 'sn-card-act', text: p.act }) : null, p.said ? h('span', { class: 'sn-card-said', text: p.said }) : null].filter(Boolean))])].filter(Boolean)),
      h('button', { class: 'sn-card-x', type: 'button', 'aria-label': p.close, html: ic.close, onclick: () => drop(box) }));
    document.body.appendChild(box);
    // stays while the pointer rests on it; a flick up puts it away
    let left = setTimeout(() => drop(box), 8000), y0 = null;
    box.onpointerenter = e => { if (e.pointerType === 'mouse') clearTimeout(left); };
    box.onpointerleave = e => { if (e.pointerType === 'mouse') { clearTimeout(left); left = setTimeout(() => drop(box), 3000); } };
    box.onpointerdown = e => { y0 = e.clientY; };
    box.onpointermove = e => { if (y0 != null && y0 - e.clientY > 28) { y0 = null; drop(box); } };
    return box;
  }
  /** an incoming call, in the app: the caller's banner and photo on the ring; on a computer whose window is behind
      others, their card in the corner until the ring is over */
  function ringing(box, id, name, video) {
    if (!id) return;
    const act = t(video ? 'sn.ringV' : 'sn.ringA');
    person({ id: '', actor: id, name, title: '', act }).then(p => {
      if (!box.isConnected) return;
      const face = h('span', { class: 'sn-card-av' }, [h('span', {}, p.avatar ? [media(p.avatar, p.still)] : [[...p.name.replace(/^@/, '')][0] || '?'])]);
      if (p.avatar) face.querySelector('img,video').onerror = () => { face.firstChild.textContent = [...p.name.replace(/^@/, '')][0] || '?'; };
      const top = h('span', { class: 'ring-who' + (p.banner ? ' has-bn' : ''), 'aria-hidden': 'true' }, [p.banner ? h('span', { class: 'sn-card-bn' }, [media(p.banner, p.still)]) : null, face].filter(Boolean));
      const bn = top.querySelector('.sn-card-bn'); if (bn) bn.firstChild.onerror = () => { bn.remove(); top.classList.remove('has-bn'); };
      box.prepend(top); box.classList.add('has-who');
      const d = desk(); if (!d || !d.card || d.front() || prefs().card === false || !wants(video ? 'call_video' : 'call_audio') || (+prefs().kinds.dnd_until || 0) > Date.now()) return;
      d.card({ ...p, ring: true }).catch(() => {});
      const gone = new MutationObserver(() => { if (!box.isConnected) { gone.disconnect(); d.card(null).catch(() => {}); } });
      gone.observe(document.body, { childList: true });
    }).catch(() => {});   // the ring itself never waits for a picture
  }
  /** one that has just arrived, over the open app: a person's card, or Sima's small one */
  function pop(x) {
    if (x.actor) { person(x).then(p => { if (uid() === x.uid) showCard(p, x.actor, () => { markRead(x.id); openFrom(x.go); }); }).catch(() => {}); return; }
    clearPops();
    const box = h('button', { class: 'sn-pop', role: 'status', 'aria-live': 'polite', onclick: () => { box.remove(); markRead(x.id); openFrom(x.go); } }, [
      h('span', { class: 'sn-av', 'aria-hidden': 'true', text: t('sn.sima')[0] }),
      h('span', { class: 'grow' }, [h('b', { text: x.title }), x.body ? h('small', { text: x.body }) : null].filter(Boolean))]);
    document.body.appendChild(box);
    setTimeout(() => drop(box), 6000);
  }

  /* ---------------- permission ---------------- */
  async function ask() {
    const p = prefs();
    try {
      const ln = LN(), pn = native() && !electron() ? PN() : null;
      if (pn) { const r = await pn.requestPermissions(); p.on = !!r && r.receive === 'granted'; }
      else if (ln) { const r = await ln.requestPermissions(); p.on = r && /granted/i.test(r.display || r.receive || ''); }
      else if (window.Notification) { const r = await Notification.requestPermission(); p.on = r === 'granted'; }
      else p.on = false;
    } catch (_) { p.on = false; }
    if (p.on) { KINDS.forEach(k => { if (p.kinds[k] == null) p.kinds[k] = true; }); }
    save(p);
    if (p.on) { schedule(); subscribePush(); syncServer(true); }
    return p.on;
  }

  /* ---------------- Sima's notifications from the server ---------------- */
  // which switch each server kind belongs to (the push function uses the same map)
  const CAT = { message: 'social', chat_reaction: 'social', friend_request: 'social', friend_accept: 'social', friend_post: 'feed', post_reaction: 'feed', comment: 'feed',
    follow: 'feed', repost: 'feed', mention: 'feed', record: 'records', record_app: 'records', record_top: 'records', reminder: 'practice', streak: 'practice', weekly: 'practice', idle: 'idle', update: 'news', test: 'news',
    lb_passed: 'lb_passed', lb_rank: 'lb_rank', lb_level: 'lb_level', lb_ach: 'lb_ach', lb_challenge: 'lb_challenge', lb_challenge_done: 'lb_challenge', lb_champion: 'lb_champion',
    market_active: 'market', market_extended: 'market', market_expiring: 'market', market_expired: 'market', market_pending: 'market', market_rejected: 'market', market_removed: 'market', market_message: 'market' };
  const catOf = r => r.kind === 'call' || r.kind === 'call_missed' ? (r.params && r.params.video ? 'call_video' : 'call_audio') : CAT[r.kind] || 'news';
  const srv = { ok: false, push: false, tried: false };
  const pulls = new Set();
  let readyRes; const ready = new Promise(r => { readyRes = r; }); setTimeout(() => readyRes(), 9000);
  const lastKey = me => 'notify.srv.' + me;
  /** a comment's sticker and GIF marks, in words */
  const plain = s => String(s || '').replace(/:sticker:[a-z0-9_-]{1,32}:/gi, ' ' + t('cm.mSticker') + ' ').replace(/:gif:[a-z0-9_-]{1,64}:/gi, ' GIF ').replace(/\s+/g, ' ').trim();
  /** a person's notification without repeating the name: act — what they did; said — their own words */
  function deed(r, body) {
    const p = r.params || {}, w = ['photo', 'video', 'audio'].includes(p.what) ? p.what : 'text';
    if (r.kind === 'comment') return { act: t('sn.act.comment', { w: t('sn.on.' + w) }), said: plain(p.s) };
    if (r.kind === 'message' && p.s) return { act: t('sn.act.message'), said: plain(p.s) };
    if (p.name && body.startsWith(p.name + ' ')) body = body.slice(p.name.length + 1).replace(/^[a-z]/, c => c.toUpperCase());
    return { act: body, said: '' };
  }
  /** Sima's words in the app's language (the server's own copy is Georgian or English only) */
  function words(r) {
    const p = r.params || {}, k = r.kind, w = p.what || 'message';
    const n = p.name || t('sn.someone'), e = p.e ? PD.social.glyphText(p.e) : '';
    const on = t(k === 'chat_reaction' && w === 'audio' ? 'sn.on.audioC' : 'sn.on.' + (['photo', 'video', 'audio', 'text'].includes(w) ? w : 'message'));
    const fw = form => t('sn.' + form + '.' + (['photo', 'video', 'audio'].includes(w) ? w : 'text'));
    const todo = Array.isArray(p.todo) && p.todo.length ? ' ' + t('sn.waiting', { s: p.todo.slice(0, 3).map(x => t('sn.todo.' + (['exam', 'song', 'theory', 'chapter'].includes(x.k) ? x.k : 'lesson'), { s: x.s || '' })).join(' · ') }) : '';
    let body;
    switch (k) {
      case 'message': body = t('sn.message', { n, s: p.s || t({ photo: 'cm.mPhoto', video: 'cm.mVideo', audio: 'cm.mAudio', post: 'cm.mPost', sticker: 'cm.mSticker', gif: 'cm.mGif' }[w] || 'cm.mPost') }); break;
      case 'chat_reaction': body = t('sn.chat_reaction', { n, w: on, e }); break;
      case 'post_reaction': body = p.more ? t('sn.post_reactions', { n, k: p.more, w: on, e }) : t('sn.post_reaction', { n, w: on, e }); break;
      case 'comment': body = t('sn.comment', { n, w: on, s: plain(p.s) }); break;
      case 'friend_post': body = t(p.s ? 'sn.friend_postS' : 'sn.friend_post', { n, w: fw('dat'), s: p.s || '' }); break;
      case 'friend_request': body = t('sn.friend_request', { n: n + (p.nick ? ' (@' + p.nick + ')' : '') }); break;
      case 'friend_accept': body = t('sn.friend_accept', { n }); break;
      case 'record': body = t('sn.record', { w: fw('erg'), num: p.n, m: t('sn.m.' + (p.metric === 'views' ? 'views' : p.metric === 'comments' ? 'comments' : 'reactions')) }); break;
      case 'record_app': body = t('sn.record_app', { w: fw('dat') }); break;
      case 'record_top': body = t('sn.record_top', { w: fw('nom') }); break;
      case 'reminder': body = ((+p.streak || 0) >= 3 ? t('sn.reminderS', { n: p.streak }) : t('sn.reminder', { m: p.m || 10 })) + todo; break;
      case 'idle': body = t('sn.idle', { num: p.n }) + todo; break;
      case 'streak': body = t('sn.streak', { num: p.n }); break;
      case 'weekly': body = +p.m ? t('sn.weekly', { m: p.m }) : t('sn.weekly0'); break;
      case 'update': body = p.s ? t('sn.update', { v: p.v, s: p.s }) : t('sn.update0', { v: p.v }); break;
      case 'test': body = t('sn.test'); break;
      case 'report': body = t('sn.report', { w: t('md.k.' + (['feed', 'comment', 'message', 'user', 'reply'].includes(p.k) ? p.k : 'post')), r: t('md.' + (['abuse', 'sexual', 'spam', 'danger'].includes(p.r) ? p.r : 'other')) }); break;   // to the owner only
      case 'follow': case 'repost': case 'mention': body = p.s || r.body || ''; break;
      case 'lb_level': case 'lb_rank': body = t('sn.' + k, { n: p.n }); break;
      case 'lb_ach': body = t('sn.lb_ach'); break;
      case 'lb_passed': body = t('sn.lb_passed', { n, s: p.s }); break;
      case 'lb_challenge': case 'lb_challenge_done': body = t('sn.' + k, { n }); break;
      case 'lb_champion': body = t(p.k === 'month' ? 'sn.lb_championM' : 'sn.lb_championW'); break;
      case 'call': return { title: n, body: t(p.video ? 'sn.callV' : 'sn.callA') };
      case 'call_missed': return { title: n, body: +p.more ? t('sn.missedK', { k: +p.more + 1 }) : t(p.video ? 'sn.missedV' : 'sn.missedA') };
      default: return { title: r.title, body: r.body };
    }
    return { title: t('sn.' + k + '.t', { num: p.n }), body };
  }
  /** the server's new notifications into the inbox; each new one shown once, the way this device can */
  async function pull() {
    const c = C();
    if (!c || !c.session || !c.configured) { readyRes(); return; }
    const me = c.uid;
    if (!me || pulls.has(me)) return;
    pulls.add(me);
    try {
      const last = PD.store.get(lastKey(me), 0);
      let rows;
      try {
        rows = (await c.notes.since(last)) || [];
        if (uid() !== me) return;
        srv.ok = true;
      } catch (e) {
        if (uid() === me && !srv.tried) srv.ok = false;
        return;
      } finally {
        if (uid() === me) { srv.tried = true; readyRes(); }
      }
      // read on another device: read here too
      const open = log().filter(x => x.srv && !x.read).map(x => x.srv).slice(0, 80);
      if (open.length) { try { const done = new Set(((await c.notes.status(open)) || []).map(r => r.id)); if (uid() === me && done.size) { const all = raw(); all.forEach(x => { if (x.uid === me && x.srv && done.has(x.srv)) x.read = true; }); PD.store.set(LOG, all); PD.bus.emit('notify.read', null); } } catch (_) {} }
      if (uid() !== me || !rows.length) return;
      rows.sort((a, b) => a.id - b.id);
      const first = !last, all = raw(), have = new Set(all.filter(x => x.uid === me && x.srv).map(x => x.srv)), add = [];
      // a ring is not kept in the inbox: the call screen shows it, and a missed call follows if nobody answered
      rows.forEach(r => { if (have.has(r.id) || r.kind === 'call') return; const w = words(r);
        add.push({ id: 'n' + r.id, srv: r.id, uid: me, kind: catOf(r), sk: r.kind, title: w.title, body: w.body, go: r.go, tag: r.tag, actor: r.actor || null, ...(r.actor ? { name: (r.params && r.params.name) || '', ...deed(r, w.body || '') } : {}), at: Date.parse(r.created_at) || Date.now(), read: !!r.read_at }); });
      // a newer one with the same tag replaces the older unread one, as on the server (one row per chat, per post)
      const tags = new Set(); const next = add.slice().reverse().concat(all).filter(x => { if (!x.srv || !x.tag || x.read) return true; const key = x.uid + '|' + x.tag; if (tags.has(key)) return false; tags.add(key); return true; });
      PD.store.set(LOG, next.slice(0, 150));
      PD.store.set(lastKey(me), Math.max(last, rows[rows.length - 1].id));
      if (!first) add.filter(x => !x.read).forEach(arrive);
      if (add.length) PD.bus.emit('notify.new', add[add.length - 1]);
    } finally { pulls.delete(me); }
  }
  function here(go) { if (!go || !PD.app) return false; const [r, ...rest] = String(go).split(':'); const p = rest.join(':'); return PD.app.route === r && (!p || String(PD.app.param || '').split(':').slice(0, 2).join(':') === p.split(':').slice(0, 2).join(':')); }
  // the desktop app's page counts as visible even when its window is minimised or behind others: the window itself is asked
  const desk = () => electron() && window.panduriDesktop || null;
  const looking = () => { const d = desk(); return d && d.front ? d.front() : document.visibilityState === 'visible'; };
  function arrive(x) {
    if (here(x.go) && looking()) { markRead(x.id); return; }   // already looking at it
    if (looking()) { pop(x); return; }
    // the app is in the background: this device shows it itself unless push already did
    if (srv.push || !wants(x.kind) || quietNow()) return;
    const plainly = () => system(x.kind, x.title, x.body, x.go, x.tag, { id: x.srv });
    if (x.actor && desk() && desk().card && prefs().card !== false) person(x).then(p => desk().card(p)).then(ok => { if (!ok) plainly(); }, plainly);
    else plainly();
  }

  /* ---------------- this device on the account's list (Web Push; FCM in the native app once Firebase is set up) ---------------- */
  const b64 = s => { const pad = '='.repeat((4 - s.length % 4) % 4), r = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map(c => c.charCodeAt(0))); };
  const toB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const deviceLabel = () => { const ua = navigator.userAgent; const os = (ua.match(/(iPhone|iPad|Android|Windows|Mac OS X|Linux|CrOS)/) || ['?'])[0].replace('Mac OS X', 'macOS');
    const br = electron() ? 'Desktop app' : native() ? 'App' : /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
    return br + ' · ' + os + (matchMedia('(display-mode: standalone)').matches ? ' · PWA' : ''); };
  let nativeHooked = false;
  async function subscribePush() {
    const c = C(); srv.push = false;
    if (!c || !c.session || !c.configured || !prefs().on) return null;
    try {
      if (native()) {
        const pn = PN(); if (!pn || electron()) return null;   // no prompt here: ask() asks
        const perm = await pn.checkPermissions().catch(() => null);
        if (!perm || perm.receive !== 'granted') return null;
        const kind = window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'ios' ? 'apns' : 'fcm';
        if (!nativeHooked) {
          nativeHooked = true;
          await pn.addListener('registration', tk => { const s = C(); if (!s || !s.session) return; s.notes.register(kind, tk.value, null, null, PD.i18n.lang, deviceLabel()).then(() => { PD.store.set('push.endpoint', tk.value); srv.push = true; }).catch(() => {}); });
          await pn.addListener('registrationError', () => { srv.push = false; });
          await pn.addListener('pushNotificationReceived', () => pull());   // it came while the app is open: its card shows at once
          await pn.addListener('pushNotificationActionPerformed', a => { const d = a && a.notification && a.notification.data; if (d && d.go) openFrom(d.go); });
        }
        await pn.register(); return 'native';
      }
      if (!('serviceWorker' in navigator) || !('PushManager' in window) || !window.Notification || Notification.permission !== 'granted') return null;
      let key = PD.store.get('push.vapid', null);
      if (!key) { const j = await c.notes.vapid(); key = j && j.key; if (!key) return null; PD.store.set('push.vapid', key); }
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      const made = sub && sub.options && sub.options.applicationServerKey ? toB64(sub.options.applicationServerKey) : null;
      if (sub && made && made !== key) { await sub.unsubscribe().catch(() => {}); sub = null; }   // made with an older key: it cannot be used
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(key) });
      const j = sub.toJSON();
      await c.notes.register('web', j.endpoint, j.keys.p256dh, j.keys.auth, PD.i18n.lang, deviceLabel());
      PD.store.set('push.endpoint', j.endpoint);
      srv.push = true;
      return 'web';
    } catch (e) { console.warn('push:', e && e.message || e); return null; }
  }

  /* ---------------- the phone's own call screen (CallKit on iOS, the call notification on Android) ----------------
     The native plugin PanduriCalls (scripts/push/ios, scripts/push/android) registers for VoIP pushes, shows the ring
     on the lock screen and tells the app when it was answered or declined — also when the app was not running. */
  const nativeCall = (() => {
    const P = () => { const x = window.Capacitor && window.Capacitor.Plugins; return x && x.PanduriCalls ? x.PanduriCalls : null; };
    let hooked = false;
    const keep = token => { const c = C(); if (!c || !c.session || !token) return; c.notes.register('voip', token, null, null, PD.i18n.lang, deviceLabel() + ' · VoIP').then(() => PD.store.set('push.voip', token)).catch(() => {}); };
    async function init() {
      const p = P(); if (!p || !native() || electron()) return;
      if (hooked) { keep(PD.store.get('push.voip.token', null)); return; }   // another account on this phone: the token moves to it
      hooked = true;
      try {
        await p.addListener('voipToken', e => { if (!e || !e.token) return; PD.store.set('push.voip.token', e.token); keep(e.token); });
        await p.addListener('callAction', e => { if (e && e.call && PD.call) PD.call.fromNative(e.call, e.action); });
        const pend = await p.pending().catch(() => null);
        if (pend && pend.call) setTimeout(() => PD.call && PD.call.fromNative(pend.call, pend.action), 900);   // answered before the app was running
        await p.register();
      } catch (e) { console.warn('calls:', e && e.message || e); }
    }
    return { init, ended: id => { const p = P(); if (p && id) p.end({ call: String(id) }).catch(() => {}); } };
  })();
  PD.nativeCall = nativeCall;
  /** once on each device after signing in: offer to turn notifications on (without them a closed app cannot ring) */
  function offerOnce() {
    const c = C(); if (!c || !c.session) return;
    const key = 'nt.offered.' + c.uid;
    setTimeout(async () => {
      if (!C() || C().uid !== c.uid) return;
      const p = prefs();
      if (native() && !electron()) {
        const pn = PN(); const st = pn ? await pn.checkPermissions().catch(() => null) : null;
        if (st && st.receive === 'granted') { if (!p.on) { p.on = true; KINDS.forEach(k => { if (p.kinds[k] == null) p.kinds[k] = true; }); save(p); syncServer(true); } subscribePush(); return; }
        if (!st || st.receive === 'denied' || PD.store.get(key, false)) return;
      } else if (p.on || !window.Notification || Notification.permission !== 'default' || PD.store.get(key, false)) return;
      PD.store.set(key, true);
      PD.ui.confirm(t('nt.askNow'), async () => { const ok = await ask(); if (!ok) PD.ui.toast(t(canSystem() ? 'nt.denied' : 'nt.unsupported'), 5000); });
    }, 6000);
  }

  /* ---------------- what the server needs for the reminder at my hour ---------------- */
  function facts() {
    const ss = (PD.lessons && PD.lessons.progress.sessions()) || [];
    const lastAt = ss.reduce((a, s) => Math.max(a, s.date || 0), 0);
    const days = {}; ss.forEach(s => { days[new Date(s.date).toDateString()] = 1; });
    let streak = 0; for (let i = days[new Date().toDateString()] ? 0 : 1; i <= 400; i++) { if (days[new Date(Date.now() - i * 864e5).toDateString()]) streak++; else break; }
    const week = Math.round(ss.filter(s => s.date > Date.now() - 7 * 864e5).reduce((a, s) => a + (s.dur || 0), 0) / 60);
    const todo = [];
    try {
      const ex = PD.exam && PD.exam.waiting && PD.exam.waiting(), e = ex && PD.exam.get(ex);
      if (e && prefs().kinds.exam !== false) todo.push({ k: 'exam', s: t(e.name) });
      const steps = [].concat(...((PD.lessons && PD.lessons.PATHS) || []).map(p => p.steps));
      const song = steps.find(s => s.kind === 'lesson' && !PD.app.stepDone(s));
      if (song) todo.push({ k: 'song', s: PD.app.stepTitle(song) });
      const done = PD.store.get('theory.done', {}), old = Object.keys(done).filter(id => done[id] < Date.now() - 7 * 864e5).sort((a, b) => done[a] - done[b])[0];
      const ch = old && PD.theoryBook.CHAPTERS.find(x => x.id === old);
      if (ch) todo.push({ k: 'theory', s: PD.i18n.pick({ ka: ch.t[0], en: ch.t[1] }) });
      else { const next = steps.find(s => s.kind === 'chapter' && !PD.app.stepDone(s)); if (next) todo.push({ k: 'chapter', s: PD.app.stepTitle(next) }); }
    } catch (_) {}
    let tz = 'Asia/Tbilisi'; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (_) {}
    return { lang: PD.i18n.lang, tz, goal_min: PD.store.get('goalMin', 15), last_practice: lastAt ? new Date(lastAt).toISOString() : null, streak, week_min: Math.min(20000, week), todo: todo.slice(0, 3).map(x => ({ k: x.k, s: String(x.s || '').slice(0, 60) })) };
  }
  let syncT = 0;
  /** explicit: the learner changed a setting here, so this device's choices go to the account */
  function syncServer(explicit) {
    clearTimeout(syncT);
    syncT = setTimeout(() => {
      const c = C(); if (!c || !c.session || !c.configured) return;
      const p = prefs(), s = facts();
      if (p.on || explicit) Object.assign(s, { enabled: !!p.on, kinds: p.kinds, quiet: p.quiet !== false, hour: p.hour || 19 });
      c.notes.settings(s).catch(() => {});
    }, explicit ? 300 : 3000);
  }
  /** the server sends the reminders for this account: local ones would come twice */
  const serverReminders = () => srv.ok && C() && C().session;

  /* ---------------- local reminders (no server, or before it answered) ----------------
     On the installed app these are real alarms, set by the system.
     In a browser the schedule is written where the service worker can
     read it, and what is due is also shown the next time the app opens. */
  function plan() {
    const out = [], p = prefs(), now = Date.now();
    const at = (d, hh, mm) => { const x = new Date(d); x.setHours(hh, mm || 0, 0, 0); return x.getTime(); };
    const goal = PD.store.get('goalMin', 15), byServer = serverReminders();
    if (wants('practice') && !byServer) {
      for (let i = 0; i < 7; i++) {
        const when = at(now + i * 864e5, p.hour || 19);
        if (when > now + 60000) out.push({ id: 1000 + i, kind: 'practice', at: when, title: t('nt.practiceT'), body: t('nt.practiceB', { m: goal }), go: 'daily' });
      }
    }
    // Sima's tip of the day at 10:00 (the app writes it into her conversation itself when it is opened; today's is skipped once it has)
    if (wants('sima') && PD.store.get('sima.on', true) && PD.store.get('sima.daily', true) && PD.sima && PD.sima.dayTip) {
      const today = new Date(), done = PD.store.get('sima.day', '') === today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
      for (let i = done ? 1 : 0; i < 7; i++) {
        const when = at(now + i * 864e5, 10), tip = PD.sima.dayTip(new Date(when));
        if (tip && when > now + 60000) out.push({ id: 1400 + i, kind: 'sima', at: when, title: tip.title, body: tip.body.slice(0, 180), go: 'sima' });
      }
    }
    if (wants('idle') && !byServer) out.push({ id: 1100, kind: 'idle', at: now + 3 * 864e5, title: t('nt.idleT'), body: t('nt.idleB', { n: 3 }), go: 'home' });
    if (wants('exam') && !byServer) { const ex = PD.exam && (PD.exam.active() || (PD.exam.dueExam && PD.exam.dueExam()));
      const id = ex && ex.id ? ex.id : ex;
      if (id && PD.exam.get(id)) out.push({ id: 1200, kind: 'exam', at: now + 864e5, title: t('nt.examT'), body: t('nt.examB', { s: t(PD.exam.get(id).name) }), go: 'home' }); }
    if (wants('premium')) { const u = PD.premium && PD.premium.until;
      if (u) { const end = u.getTime(), price = (PD.premium.PRICE && PD.premium.PRICE.monthly) || '';
        if (end - 3 * 864e5 > now) out.push({ id: 1300, kind: 'premium', at: end - 3 * 864e5, title: t('nt.premSoonT'), body: t('nt.premSoonB', { n: 3, p: price }), go: 'profile' });
        if (end > now && end < now + 400 * 864e5) out.push({ id: 1301, kind: 'premium', at: end + 3600e3, title: t('nt.premEndT'), body: t('nt.premEndB'), go: 'profile' }); } }
    return out;
  }
  async function schedule() {
    const list = plan();
    try {
      const ln = LN();
      if (ln) {
        const cur = await ln.getPending(); const ids = ((cur && cur.notifications) || []).map(x => x.id).filter(x => x >= 1000 && x < 2000);
        if (ids.length) await ln.cancel({ notifications: ids.map(id => ({ id })) });
        if (list.length) await ln.schedule({ notifications: list.map(x => ({ id: x.id, title: x.title, body: x.body, schedule: { at: new Date(x.at) }, extra: { go: x.go, kind: x.kind } })) });
        return 'native';
      }
    } catch (_) {}
    // the browser: leave the plan where the service worker can find it, and ask for periodic checks if the browser allows them
    try {
      if (window.caches) { const c = await caches.open('pd-notify'); await c.put('/__plan', new Response(JSON.stringify({ at: Date.now(), quiet: prefs().quiet, list }), { headers: { 'content-type': 'application/json' } })); }
      const reg = await navigator.serviceWorker.ready;
      if (reg.periodicSync && navigator.permissions) {
        const st = await navigator.permissions.query({ name: 'periodic-background-sync' }).catch(() => null);
        if (st && st.state === 'granted') await reg.periodicSync.register('pd-check', { minInterval: 12 * 3600e3 }).catch(() => {});
      }
    } catch (_) {}
    return 'web';
  }

  /* ---------------- what is due, checked when the app opens ---------------- */
  async function catchUp() {
    await ready;
    const p = prefs(), today = new Date().toDateString(), byServer = serverReminders();
    const last = PD.store.get('notify.lastOpen', 0), days = last ? Math.floor((Date.now() - last) / 864e5) : 0;
    PD.store.set('notify.lastOpen', Date.now());
    const LS = PD.lessons, ss = LS ? LS.progress.sessions() : [];
    const minsToday = ss.filter(s => new Date(s.date).toDateString() === today).reduce((a, s) => a + (s.dur || 0), 0) / 60;
    if (!byServer) {   // with the server, Sima sends these at the learner's hour to every device
      if (days >= 3 && wants('idle')) show('idle', t('nt.idleT'), t('nt.idleB', { n: days }), 'home', 'idle:' + today);
      if (wants('practice') && !minsToday && new Date().getHours() >= (p.hour || 19)) {
        const days2 = {}; ss.forEach(s => { days2[new Date(s.date).toDateString()] = 1; });
        let n = 0; for (let i = 1; i <= 60; i++) { if (days2[new Date(Date.now() - i * 864e5).toDateString()]) n++; else break; }
        if (n >= 3) show('practice', t('nt.streakT'), t('nt.streakB', { n }), 'daily', 'streak:' + today);
        else show('practice', t('nt.practiceT'), t('nt.practiceB', { m: PD.store.get('goalMin', 15) }), 'daily', 'practice:' + today);
      }
      if (wants('exam') && PD.exam) { const a = PD.exam.active(); const id = a ? a.id : (PD.exam.dueExam ? PD.exam.dueExam() : null); const e = id && PD.exam.get(id);
        if (e) show('exam', t('nt.examT'), t('nt.examB', { s: t(e.name) }), 'home', 'exam:' + e.id + ':' + today); }
    }
    // premium that is ending or over (the app knows this itself)
    if (wants('premium') && PD.premium) { const u = PD.premium.until;
      if (u) { const left = Math.ceil((u.getTime() - Date.now()) / 864e5);
        if (left <= 3 && left > 0) show('premium', t('nt.premSoonT'), t('nt.premSoonB', { n: left, p: (PD.premium.PRICE && PD.premium.PRICE.monthly) || '' }), 'profile', 'prem:' + u.toDateString());
        if (left <= 0) show('premium', t('nt.premEndT'), t('nt.premEndB'), 'profile', 'premEnd:' + u.toDateString()); } }
    schedule();
    syncServer();
  }

  /* ---------------- new messages on a server without Sima's notifications (older backend) ---------------- */
  async function pollSocial() {
    const c = C();
    if (srv.ok || !wants('social') || !c || !c.session || !c.configured) return;
    try {
      const me = c.uid, key = 'notify.chat.' + me;
      const rows = await c.chat.list(); if (!rows || uid() !== me) return;
      const seen = PD.store.get(key, {}), next = {};
      let first = !Object.keys(seen).length;
      rows.forEach(r => { const at = r.last_at ? new Date(r.last_at).getTime() : 0; next[r.id] = at;
        if (!first && at && at > (seen[r.id] || 0) && r.last_sender && r.last_sender !== me)
          show('social', t('nt.msgT'), t('nt.msgB', { n: r.other_name || '', s: (r.last_body || '').slice(0, 80) }), 'community:c:' + r.id + ':' + (r.other_name || ''), 'msg:' + r.id + ':' + at, me);
      });
      PD.store.set(key, next);
    } catch (_) {}
  }
  let pollT = 0, account = null;
  function tick() { if (document.visibilityState === 'visible' || !srv.push) { pull(); pollSocial(); } if (!document.hidden) checkRelease(); }
  function watch(on) {
    clearInterval(pollT); if (on === false) return;
    pollT = setInterval(tick, document.visibilityState === 'visible' ? 20000 : 60000);
    tick();
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { pull(); watch(); } else watch(); });
  // another account on this device, or a sign-in: its notifications, its device registration
  PD.bus.on('cloud', e => { const id = e && e.session && e.session.user && e.session.user.id; if (id === account) return; account = id || null; srv.ok = srv.push = srv.tried = false;
    clearPops(); cards.clear();
    PD.bus.emit('notify.read', null);
    if (!id) return; pull(); subscribePush(); syncServer(); nativeCall.init(); offerOnce(); });
  PD.bus.on('session', () => syncServer());
  PD.bus.on('lang', () => syncServer());

  const downloadsURL = 'https://studioplus.ge/apps/panduri';
  const releasesURL = 'https://api.github.com/repos/yanx447/index.html/releases?per_page=10';
  const versionParts = value => /^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(value || '') ? value.split('.').map(Number) : null;
  function compareVersions(a, b) {
    const x = versionParts(a), y = versionParts(b);
    if (!x || !y) return 0;
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
  }
  function latestRelease(rows) {
    if (!Array.isArray(rows)) return null;
    const root = 'https://github.com/yanx447/index.html/releases/download/';
    const suffixes = ['Android.apk', 'Windows-Setup.exe', 'macOS-arm64.dmg', 'macOS-x64.dmg'];
    return rows.reduce((latest, row) => {
      const version = row?.tag_name?.match?.(/^panduri-v(\d{1,5}\.\d{1,5}\.\d{1,5})$/)?.[1];
      if (!version || row.draft !== false || row.prerelease !== false || !row.published_at || !Array.isArray(row.assets)) return latest;
      const complete = suffixes.every(suffix => {
        const name = 'Panduri-' + version + '-' + suffix;
        return row.assets.some(file => file?.name === name && file.state === 'uploaded' && Number.isSafeInteger(file.size) && file.size > 0 &&
          file.browser_download_url === root + row.tag_name + '/' + name);
      });
      return complete && (!latest || compareVersions(version, latest) > 0) ? version : latest;
    }, null);
  }
  let updateCheck = null;
  const updateKey = 'panduri.publicVersion';
  function availableVersion() {
    // Native iOS updates have a separate publication lifecycle.
    if (native() && window.Capacitor.getPlatform?.() === 'ios') return null;
    const version = PD.store.get(updateKey, null);
    return compareVersions(version, PD.APP_VERSION) > 0 ? version : null;
  }
  async function checkRelease() {
    if (!versionParts(PD.APP_VERSION) || (native() && window.Capacitor.getPlatform?.() === 'ios')) return;
    if (updateCheck) return updateCheck;
    const last = PD.store.get('panduri.checkedReleaseAt', 0);
    if (Date.now() - last < 15 * 60000) {
      const cached = availableVersion();
      if (cached) PD.sima?.releaseNotice?.(cached);
      return;
    }
    PD.store.set('panduri.checkedReleaseAt', Date.now());
    updateCheck = (async () => {
      let release;
      try {
        const response = await fetch(releasesURL, { signal: AbortSignal.timeout(7000) });
        if (!response.ok) return;
        release = latestRelease(await response.json());
      } catch (_) { return; }
      if (!release) return;
      PD.store.set(updateKey, release);
      PD.bus.emit('panduri.release', availableVersion());
      if (availableVersion()) PD.sima?.releaseNotice?.(release);
      if (!availableVersion() || compareVersions(release, PD.store.get('panduri.notifiedRelease', '0.0.0')) <= 0) return;
      PD.store.set('panduri.notifiedRelease', release);
      await show('news', t('sn.update.t'), t('up.availableBody', { v: release }), 'home', 'panduri-release:' + release);
    })().finally(() => { updateCheck = null; });
    return updateCheck;
  }
  function updateBanner() {
    const box = h('section', { class: 'notice hm-update', hidden: true, 'aria-live': 'polite' });
    const paint = () => {
      if (!box.isConnected) return;
      const version = availableVersion();
      box.hidden = !version;
      box.replaceChildren();
      if (version) box.append(
        h('div', {}, [h('b', { text: t('up.available') }), h('p', { text: t('up.availableBody', { v: version }) })]),
        native()
          ? h('a', { class: 'btn primary', href: downloadsURL, target: '_blank', rel: 'noopener noreferrer', text: t('up.download') })
          : h('button', { class: 'btn primary', type: 'button', text: t('up.download'), onclick: async e => {
            const button = e.currentTarget;
            button.disabled = true;
            if (!(await PD.pwa.update())) location.assign(downloadsURL);
            button.disabled = false;
          } })
      );
    };
    requestAnimationFrame(paint);
    checkRelease().then(paint);
    return box;
  }

  /* ---------------- a notification that was tapped ---------------- */
  function openFrom(go) {
    if (!go || !PD.app) return;
    if (go === 'sima') { if (PD.sima) setTimeout(() => PD.sima.open(''), 300); return; }   // her message: the conversation itself
    const [r, ...rest] = String(go).split(':'), p = rest.join(':');
    try { PD.app.go(r, p || null); } catch (_) {}
  }
  try {
    if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
      const d = e.data || {};
      if (d.type === 'notification' && d.call && PD.call) { setTimeout(() => PD.call.fromNative(d.call, 'answer'), 300); return; }   // Accept on a browser's ring
      if (d.type === 'notification') { if (d.id) { const x = raw().find(y => y.srv === d.id); if (x) markRead(x.id); else if (C() && C().session) C().notes.read([d.id]).catch(() => {}); } if (d.go) openFrom(d.go); }
      if (d.type === 'push') pull();   // a push arrived while the app is open: the inbox catches up at once
    });
    const q = new URLSearchParams(location.search), go = q.get('go'), nid = +q.get('nid'), ring = q.get('call');
    if (go) setTimeout(() => { openFrom(go); if (nid && C() && C().session) C().notes.read([nid]).catch(() => {}); }, 600);
    // opened from a ring: answer it once the account is there (cold start)
    if (ring) { const go2 = () => { if (C() && C().session && PD.call) PD.call.fromNative(ring, 'answer'); else setTimeout(go2, 700); }; setTimeout(go2, 900); }
  } catch (_) {}

  // the desktop card was clicked: the same as a tap on the notification
  if (window.panduriDesktop && window.panduriDesktop.onCard) window.panduriDesktop.onCard(id => { const x = raw().find(y => y.id === id); if (x) { markRead(x.id); openFrom(x.go); } });

  /** Do Not Disturb, kept with the switches so the server holds back pushes too */
  const dndLeft = () => { const u = +prefs().kinds.dnd_until || 0; return u > Date.now() ? u : 0; };
  const dndText = () => { const u = dndLeft(); return u > 1e12 * 4 ? t('nt.dndEver') : new Date(u).toLocaleString(PD.i18n.locale, { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }); };
  /* ---------------- the settings section ---------------- */
  function settingsSection(mk) {
    const { sect, row } = mk, p = prefs();
    const rows = [];
    rows.push(h('p', { class: 'muted small-note sn-from' }, [h('span', { class: 'sn-av', 'aria-hidden': 'true', text: t('sn.sima')[0] }), h('span', { 'data-t': 'nt.fromSima' })]));
    if (!p.on) rows.push(h('div', { class: 'li' }, [h('div', { class: 'grow' }, [h('span', { 'data-t': 'nt.title' }), h('small', { 'data-t': 'nt.lead' })]),
      h('button', { class: 'btn small primary', 'data-t': 'nt.ask', onclick: async () => { const ok = await ask(); if (!ok) PD.ui.toast(t(canSystem() ? 'nt.denied' : 'nt.unsupported'), 5000); PD.app.render(); } })]));
    else {
      rows.push(row('nt.on', null, (() => { const c = h('input', { type: 'checkbox', 'aria-label': t('nt.on') }); c.checked = true; c.onchange = () => { const q2 = prefs(); q2.on = false; save(q2); syncServer(true); schedule(); PD.app.render(); }; return c; })()));
      KINDS.forEach(k => rows.push(row('nt.k.' + k, t('nt.k.' + k + 'D'), (() => {
        const c = h('input', { type: 'checkbox', 'aria-label': t('nt.k.' + k) }); c.checked = p.kinds[k] !== false;
        c.onchange = () => { const q2 = prefs(); q2.kinds[k] = c.checked; save(q2); schedule(); syncServer(true); }; return c; })())));
      const hour = h('input', { type: 'time', class: 'input', value: String(p.hour || 19).padStart(2, '0') + ':00', style: 'max-width:120px' });
      hour.onchange = () => { const q2 = prefs(); q2.hour = Math.max(0, Math.min(23, parseInt(hour.value, 10) || 19)); save(q2); schedule(); syncServer(true); };
      rows.push(row('nt.hour', null, hour));
      rows.push(row('nt.preview', t('nt.previewD'), (() => { const c = h('input', { type: 'checkbox', 'aria-label': t('nt.preview') }); c.checked = p.kinds.preview !== false; c.onchange = () => { const q2 = prefs(); q2.kinds.preview = c.checked; save(q2); syncServer(true); }; return c; })()));
      rows.push(row('nt.dnd', dndLeft() ? t('nt.dndUntil', { t: dndText() }) : t('nt.dndD'), (() => {
        const sel = h('select', { class: 'input', 'aria-label': t('nt.dnd'), style: 'max-width:180px' }, [['0', 'nt.dndOff'], ['15', 'nt.dnd15'], ['60', 'nt.dnd60'], ['480', 'nt.dnd480'], ['1440', 'nt.dnd1440'], ['ever', 'nt.dndEver']].map(([v, k]) => h('option', { value: v, text: t(k) })));
        const left = dndLeft(); if (left && left < 4e12) sel.append(h('option', { value: '__', text: dndText() }));
        sel.value = !left ? '0' : left >= 4e12 ? 'ever' : '__';
        sel.onchange = () => { const q2 = prefs(), v = sel.value; if (v === '__') return; q2.kinds.dnd_until = v === '0' ? 0 : v === 'ever' ? 4102444800000 : Date.now() + (+v) * 60000; save(q2); syncServer(true); PD.app.render(); }; return sel; })()));
      rows.push(row('nt.quiet', t('nt.quietD'), (() => { const c = h('input', { type: 'checkbox', 'aria-label': t('nt.quiet') }); c.checked = p.quiet !== false; c.onchange = () => { const q2 = prefs(); q2.quiet = c.checked; save(q2); syncServer(true); }; return c; })()));
      if (desk() && desk().card) rows.push(row('nt.card', t('nt.cardD'), (() => { const c = h('input', { type: 'checkbox', 'aria-label': t('nt.card') }); c.checked = p.card !== false; c.onchange = () => { const q2 = prefs(); q2.card = c.checked; save(q2); }; return c; })()));
      const ios = native() && window.Capacitor.getPlatform && window.Capacitor.getPlatform() === 'ios';
      const status = h('small', { class: 'muted', 'data-t': srv.push ? (ios ? 'nt.devIos' : 'nt.devPush') : native() && !electron() && !ios ? 'nt.devNative' : 'nt.devOpen' });
      rows.push(h('div', { class: 'li' }, [h('div', { class: 'grow' }, [status]),
        h('span', { class: 'row', style: 'gap:6px;flex-wrap:wrap' }, [h('button', { class: 'btn small', 'data-t': 'nt.test', onclick: async () => {
          if (srv.ok) { try { await C().notes.test(); PD.ui.toast(t('nt.sentAll'), 4000); setTimeout(pull, 1500); return; } catch (e) { if (/slow-down/.test(e && e.message)) return; } }
          show('news', t('nt.testT'), t('nt.testB'), 'home'); } }),
          C() && C().session ? h('button', { class: 'btn small', 'data-t': 'nt.mine', onclick: () => { const me = uid(); cards.delete(me);
            person({ id: '', actor: me, title: '', act: t('sn.act.comment', { w: t('sn.on.video') }), said: t('nt.mineSay') }).then(p => showCard(p, me, () => {})); } }) : null,
          h('button', { class: 'btn small', 'data-t': 'nt.inbox', onclick: () => PD.app.go('inbox') })].filter(Boolean))]));
      if (!native() && !srv.push) rows.push(h('p', { class: 'notice', 'data-t': 'nt.webNote' }));
    }
    const out = document.createDocumentFragment(); out.appendChild(sect('nt.title', rows));
    if (C() && C().isOwner) out.appendChild(announceSection(sect));
    return out;
  }
  /** the owner: tell every member about a new version, once */
  function announceSection(sect) {
    const v = h('input', { class: 'input', maxlength: '40', value: PD.APP_VERSION || '', 'aria-label': t('up.version'), placeholder: t('up.version') });
    const ka = h('textarea', { class: 'input', rows: '2', maxlength: '240', placeholder: t('up.noteKa'), 'aria-label': t('up.noteKa'), style: 'min-height:56px;padding:8px 12px' });
    const en = h('textarea', { class: 'input', rows: '2', maxlength: '240', placeholder: t('up.noteEn'), 'aria-label': t('up.noteEn'), style: 'min-height:56px;padding:8px 12px' });
    const go = h('button', { class: 'btn primary', 'data-t': 'up.send' });
    go.onclick = () => { if (!v.value.trim()) return v.focus(); PD.ui.confirm(t('up.lead'), async () => {
      go.disabled = true;
      try { const n = await C().notes.announce(v.value.trim(), ka.value.trim(), en.value.trim()); PD.ui.toast(t('up.sent', { n }), 5000); setTimeout(pull, 1500); }
      catch (e) { PD.ui.toast(/duplicate|23505|unique/i.test((e && (e.message + e.code)) || '') ? t('up.dup') : PD.community.util.err(e), 5000); }
      finally { go.disabled = false; } }); };
    return sect('up.title', [h('div', { class: 'li', style: 'flex-direction:column;align-items:stretch;gap:8px' }, [h('small', { class: 'muted', 'data-t': 'up.lead' }), v, ka, en, go])]);
  }

  /* ---------------- the inbox page ---------------- */
  const CMI = {   // the activity's icons, one per kind
    post_reaction: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    comment: '<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/>',
    follow: '<circle cx="10" cy="8" r="3.5"/><path d="M3.5 19a6.5 6.5 0 0 1 13 0M19 8v6M16 11h6"/>',
    repost: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    friend: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/>',
    record: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/>' };
  /** the activity speaks for people, not for Sima: her name comes off the heading */
  const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const noSima = v => String(v || '').replace(new RegExp('^(?:' + ['სიმა', 'Sima', t('sn.sima')].map(esc).join('|') + ')\\s*[·:—-]\\s*'), '');
  const cmIcon = sk => CMI[sk] || CMI[{ friend_request: 'friend', friend_accept: 'friend', friend_post: 'video', record_app: 'record', record_top: 'record' }[sk]] || CMI.video;
  /** the inbox's groups, as the owner listed them */
  const GROUPS = { all: 1, msg: 1, calls: 1, likes: 1, comments: 1, friends: 1, community: 1, system: 1 };
  function groupOf(x) { const k = x.sk || '';
    if (k === 'message' || k === 'chat_reaction') return 'msg'; if (k === 'call' || k === 'call_missed') return 'calls'; if (k === 'post_reaction') return 'likes';
    if (k === 'comment') return 'comments'; if (k === 'friend_request' || k === 'friend_accept' || k === 'follow') return 'friends';
    if (k === 'friend_post' || k === 'repost' || k === 'share' || k === 'mention' || /^record/.test(k) || /^lb_/.test(k)) return 'community'; return 'system'; }
  /** one row gone: here and on the server */
  function remove(x) { const all = raw().filter(y => y.id !== x.id); PD.store.set(LOG, all); PD.bus.emit('notify.read', null);
    if (x.srv && C() && C().session) C().db.rpc('notifications_delete', { ids: [x.srv] }).catch(() => C().notes.read([x.srv]).catch(() => {})); }
  /** now · 5 min ago · 21:45 · 3 Dec */
  function when(at) { const s = (Date.now() - at) / 1000; if (s < 60) return t('nt.now'); if (s < 3600) return t('nt.minAgo', { n: Math.floor(s / 60) });
    const d = new Date(at); return d.toDateString() === new Date().toDateString() ? d.toLocaleTimeString(PD.i18n.locale, { hour: '2-digit', minute: '2-digit' }) : d.toLocaleDateString(PD.i18n.locale, { day: 'numeric', month: 'short' }); }
  /** the inbox. opt.only: show just the rows it accepts (the community's activity: no Sima, each row its own icon) */
  function page(w, opt) {
    opt = opt || {};
    const only = opt.only || null, cm = !!only;
    if (!cm) w.append(h('div', { class: 'row pg-head' }, [h('button', { class: 'btn small backbtn', html: ic.back + '<span class="sr" data-t="back"></span>', onclick: () => PD.app.back('profile') }), h('h1', { 'data-t': 'nt.title', style: 'margin:0' })]));
    pull();
    const every = log().filter(x => !only || only(x));
    if (!every.length) { w.append(h('p', { class: 'muted' + (cm ? ' nt-empty' : ''), 'data-t': cm ? 'nt.noneCm' : 'nt.none' })); PD.i18n.apply(w); return; }
    w.append(h('div', { class: 'row', style: 'gap:8px' }, [h('button', { class: 'btn small', 'data-t': 'nt.readAll', onclick: () => { markRead(null, only); PD.app.render(); } }),
      h('button', { class: 'btn small ghost', 'data-t': 'nt.clear', onclick: () => PD.ui.confirm(t('nt.clear') + '?', () => { clear(only); PD.app.render(); }) })]));
    // the full inbox: one chip per kind of activity, each with its unread count
    const cat = cm ? 'all' : (PD.store.get('nt.cat', 'all') || 'all');
    if (!cm) w.append(h('div', { class: 'nt-cats', role: 'tablist' }, Object.keys(GROUPS).map(k => { const n = k === 'all' ? every.filter(x => !x.read).length : every.filter(x => !x.read && groupOf(x) === k).length;
      return h('button', { role: 'tab', type: 'button', class: 'nt-cat' + (k === cat ? ' on' : ''), 'aria-selected': String(k === cat), onclick: () => { PD.store.set('nt.cat', k); PD.app.render(); } }, [h('span', { 'data-t': 'nt.c.' + k }), n ? h('i', { text: String(n > 99 ? '99+' : n) }) : null].filter(Boolean)); })));
    const all = every.filter(x => cat === 'all' || groupOf(x) === cat);
    if (!all.length) w.append(h('p', { class: 'muted', 'data-t': 'nt.noneCat' }));
    const list = h('div', { class: 'nt-list' }), faces = [];
    // who did it: their current photo over the kind's icon; the photo opens their profile
    const who = x => { if (!x.srv || x.actor === null || (x.actor && x.actor === C().uid) || (!cm && !x.actor)) return null;
      const el = h('span', { class: 'nt-who', title: t('ms.viewProfile'), onclick: e => { if (!el.dataset.u) return; e.stopPropagation(); PD.app.go('community', 'u:' + el.dataset.u); } });
      faces.push([x, el]); return el; };
    const del = x => h('button', { class: 'nt-del', type: 'button', 'aria-label': t('nt.del'), title: t('nt.del'), html: ic.close, onclick: e => { e.stopPropagation(); remove(x); e.currentTarget.closest('.nt-item')?.remove(); } });
    all.forEach(x => list.append(h('div', { class: 'nt-item' }, [h('button', { class: 'nt-row' + (x.read ? '' : ' new') + (cm ? ' cm k-' + (x.sk || '') : ' k-' + (x.sk || '')), onclick: () => { markRead(x.id); if (x.go) openFrom(x.go); else PD.app.render(); } }, [
      who(x), cm ? h('span', { class: 'nt-ic', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + cmIcon(x.sk) + '</svg>' })
        : x.srv ? h('span', { class: 'sn-av', 'aria-hidden': 'true', text: t('sn.sima')[0] }) : h('span', { class: 'nt-dot', 'aria-hidden': 'true' }),
      h('span', { class: 'grow' }, [h('b', { text: cm || x.actor ? noSima(x.title) : x.title }), x.body ? h('small', { text: x.body }) : null, h('small', { class: 'muted', text: when(x.at) })].filter(Boolean))]), del(x)])));
    w.append(list);
    if (faces.length && PD.social && PD.social.faces) (async () => {
      const need = faces.filter(([x]) => x.actor === undefined).map(([x]) => x.srv);   // kept from before actors were saved: asked once
      if (need.length) try {
        const rows = (await C().db.select('notifications', { id: 'in.(' + need.join(',') + ')', select: 'id,actor' })) || [], by = new Map(rows.map(r => [r.id, r.actor || null]));
        const logged = raw(); logged.forEach(x => { if (x.srv && need.includes(x.srv)) x.actor = by.get(x.srv) || null; }); PD.store.set(LOG, logged);
        faces.forEach(([x]) => { if (x.actor === undefined) x.actor = by.get(x.srv) || null; });
      } catch (_) { return; }
      const live = faces.filter(([x]) => x.actor && x.actor !== C().uid), got = await PD.social.faces(live.map(([x]) => x.actor)).catch(() => new Map());
      faces.forEach(([x, el]) => { if (!x.actor || x.actor === C().uid) { el.remove(); return; } const f = got.get(x.actor), nm = (f && (f.name || f.nick)) || '?';
        el.dataset.u = x.actor; el.classList.add('on'); const ic = el.nextElementSibling;
        el.append(h('span', { class: 'nt-whopic' }, [f && f.avatar ? h('img', { alt: '', src: f.avatar }) : document.createTextNode([...nm][0] || '?')]));
        if (ic && ic.classList.contains('nt-ic')) el.append(ic); else if (ic && ic.classList.contains('sn-av')) ic.remove(); });
    })();
    markRead(null, only);   // seen: the badge goes, on every device
    PD.i18n.apply(w);
  }

  return { ask, show, note, ringing, log, unread, isCommunity, markRead, readTag, clear, schedule, catchUp, updateBanner, checkRelease, plan, prefs, save, wants, settingsSection, page, subscribePush, pollSocial, pull, watch, openFrom, syncServer, words, KINDS, canSystem, perm, native, get server() { return { ok: srv.ok, push: srv.push }; } };
})();
