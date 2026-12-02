# რეგისტრაციის წერილები: `email rate limit exceeded` და Custom SMTP

## რა მოხდა (გაზომილია 2026-12-02, Supabase Auth logs)

- ელფოსტით რეგისტრაციისას Supabase დამადასტურებელ წერილს **ჩაშენებული (built-in) სერვისით** აგზავნის.
  ეს სერვისი მთელ პროექტზე საათში მხოლოდ რამდენიმე წერილს უშვებს. Supabase-ის დოკუმენტაციით ის production-ისთვის არ არის.
- ბოლო 24 საათში გაიგზავნა **4 წერილი**. 18:40–19:52 UTC შუალედში **6 ადამიანის 16 მცდელობა** დაიბლოკა:
  `429 over_email_send_rate_limit` · „email rate limit exceeded“.
- Google-ით რეგისტრაციას წერილი არ სჭირდება და ის ჩვეულებრივ მუშაობს. იმავე საათებში ათეულობით ადამიანი შემოვიდა Google-ით.

## რა გაკეთდა app-ში

- ნედლი ინგლისური შეცდომის ნაცვლად app ახლა ასე წერს: „ახლა დამადასტურებელი წერილის გაგზავნა ვერ ხერხდება —
  წერილების ლიმიტი ამოიწურა. სცადე ცოტა ხანში, ან გააგრძელე Google-ით.“ (`au.mailLimit`).
  თუ იმავე მისამართზე წერილი ახლახან მოითხოვეს, წერს, რამდენ წამში შეიძლება ხელახლა (`au.mailWait`).
- ელფოსტის დადასტურება ჩართული რჩება ყველასთვის. უსაფრთხოების წესები არ შეცვლილა.

## Custom SMTP — რა უნდა გააკეთოს მფლობელმა საჯარო გამოშვებამდე

1. **აირჩიე წერილების სერვისი.** Supabase-თან მუშაობს Resend, Amazon SES, Postmark, SendGrid, ZeptoMail და Brevo.
   შეამოწმე, რამდენ წერილს უშვებს გეგმა დღეში და თვეში.
2. **გამგზავნი დომენი — შენი საკუთარი.** სასურველია ცალკე subdomain, მაგალითად `auth.<შენი დომენი>`,
   გამგზავნი კი `no-reply@auth.<შენი დომენი>`. პირადი Gmail გამგზავნად არ გამოიყენო: მომხმარებლები შენს პირად
   მისამართს დაინახავენ. script ასეთ მისამართს არ მიიღებს.
3. **DNS:** დაამატე სერვისის მოცემული **SPF** და **DKIM** ჩანაწერები, ასევე **DMARC** (დასაწყისისთვის `v=DMARC1; p=none`).
   ამის გარეშე წერილები spam-ში მოხვდება.
4. **სერვისში გამორთე link tracking.** სხვა შემთხვევაში დადასტურების ბმულები შეიცვლება და აღარ იმუშავებს.
5. **ჩართე Supabase-ში** — ორიდან ერთი გზით:
   - Dashboard → Authentication → Emails → **SMTP Settings**: Host, Port (587), Username, Password,
     Sender email, Sender name „PANDURI“;
   - ან script-ით. Access token შექმენი აქ: https://supabase.com/dashboard/account/tokens. Token და პაროლი
     ფაილში არ ჩაწერო, მხოლოდ ბრძანებას გადაეცი:
     ```bash
     SUPABASE_ACCESS_TOKEN=… bash panduri/scripts/supabase-smtp.sh --check      # რა არის ახლა
     SUPABASE_ACCESS_TOKEN=… SMTP_HOST=… SMTP_PORT=587 SMTP_USER=… SMTP_PASS=… \
     SMTP_ADMIN_EMAIL=no-reply@auth.<დომენი> EMAIL_PER_HOUR=60 \
       bash panduri/scripts/supabase-smtp.sh --apply
     ```
     script მხოლოდ SMTP-ის ველებს და (თუ `EMAIL_PER_HOUR` მიუთითე) საათობრივ ლიმიტს ცვლის.
     „Confirm email“ და დანარჩენი პარამეტრები ხელშეუხებელი რჩება. `--check` ამას ბოლოს აჩვენებს.
6. **ლიმიტი:** Custom SMTP-ის ჩართვის შემდეგ Supabase თავიდან საათში 30 წერილს უშვებს.
   გაზარდე Authentication → Rate Limits-ში ან `EMAIL_PER_HOUR`-ით — ოღონდ არა იმაზე მეტად, რასაც სერვისის გეგმა დღეში უშვებს.
7. **შემოწმება:** app-ში დარეგისტრირდი ახალი მისამართით, ნახე inbox და spam. Auth logs-ში უნდა გამოჩნდეს `mail.send`.
8. მომავლისთვის: ბოტების რეგისტრაციის წინააღმდეგ Supabase გვირჩევს CAPTCHA-ს. ის app-ის ცვლილებასაც საჭიროებს
   და ჯერ გაკეთებული არ არის.

## Apple-ის შემმოწმებლების სატესტო ანგარიში

- იქმნება Dashboard-ში: Authentication → Users → **Add user → Create new user**. ჩაწერე Email და Password
  და მონიშნე **Auto Confirm User** (ეს Admin API-ის `email_confirm: true`-ია). ასე წერილი არ იგზავნება და ლიმიტი არ ეხება.
- ანგარიში ჩვეულებრივი მომხმარებელია: `role = 'user'`, premium-ის და admin-ის უფლების გარეშე.
- პაროლი ინახება მხოლოდ App Store Connect-ში (App Review Information → Sign-in required). ამ რეპოზიტორიაში არ იწერება.
- თუ შემმოწმებელი ანგარიშს წაშლის (app-ში ანგარიშის წაშლა შეიძლება), თავიდან შექმენი იმავე გზით და იმავე მონაცემებით.
