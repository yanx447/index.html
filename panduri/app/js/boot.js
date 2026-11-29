/* boot: shell, first-launch onboarding, PWA (where the host allows it) */
(function () {
  try {
    document.documentElement.lang = PD.i18n.lang;
    const sp = document.getElementById('pd-splash'), spT = document.getElementById('pd-splash-t');
    if (spT) spT.textContent = PD.i18n.pick({ ka: 'მზადდება…', en: 'Preparing…' });
    PD.cloud.boot();
    PD.tv && PD.tv.init();
    PD.app.shell();
    document.documentElement.dataset.emoji = document.getElementById('pd-css') ? 'system' : PD.store.get('emojiAppearance', 'system');
    setTimeout(() => PD.samiSimi.prepare(), 1200);
    PD.app.go('home', null, true);
    // back from the bank's or PayPal's page: the checkout screen says what the server has (or has not yet) confirmed
    if (PD.billing.returned && !PD.billing.native) PD.app.go('checkout', 'return');
    if (PD.market && PD.market.returned) PD.app.go('market', 'return');
    // Welcome opens directly; language is available there and in Settings.
    // Then sign in, followed by the account onboarding.
    const afterAuth = () => PD.onboard.maybe();
    // the app is used with an account: without a session the sign-in screen stays until you sign in or register
    PD.store.del('auth.skip');   // the old "continue without an account" choice no longer exists
    // signing in or registering ends on the loading screen, which waits for the profile and the progress to arrive
    const enter = () => {
      if (!PD.cloud.session && PD.auth.guest) afterAuth();   // iOS: chose to learn without an account (Profile still offers sign-in)
      else if (!PD.cloud.session) PD.auth.gate(ok => ok ? PD.auth.arrive(afterAuth) : afterAuth());
      else if (PD.cloud.arriving) PD.auth.arrive(afterAuth);   // back from Google / Facebook: the session came with the page
      else afterAuth();
    };
    enter();
    if (PD.cloud.takeRecovery()) setTimeout(() => PD.auth.newPassword(), 300);   // came from the password-reset e-mail
    window.addEventListener('keydown', e => { if (e.key === '?' && !PD.practice.active) PD.ui.toast(t('kbd.list'), 6000); });
    PD.bus.on('lessons', () => PD.pwa.persist());
    setTimeout(() => { try { PD.notify.catchUp(); PD.notify.subscribePush(); PD.notify.watch(); } catch (_) {} }, 2500);   // what the learner should be told, and the push subscription
    PD.bus.on('notify.new', () => { if (PD.app.route === 'home') PD.app.render(); });
    if (sp) requestAnimationFrame(() => { sp.style.opacity = '0'; setTimeout(() => sp.remove(), 300); });
  } catch (e) {
    console.error(e);
    // calm, useful failure state (details stay in the console, not on screen)
    const ka = (navigator.language || '').startsWith('ka') || (PD.store && PD.store.get('lang', 'ka') === 'ka');
    const s0 = document.getElementById('pd-splash'); s0 && s0.remove();
    document.body.innerHTML = '<div style="min-height:100%;display:flex;align-items:center;justify-content:center;padding:24px;background:#0B0B0A;color:#F1ECE5;font:15px/1.5 system-ui"><div style="max-width:360px;display:flex;flex-direction:column;gap:12px"><b style="font-weight:600">' + (ka ? 'აპის გაშვება ვერ მოხერხდა' : 'The app could not start') + '</b><span style="color:#8B847B">' + (ka ? 'სცადე თავიდან ჩატვირთვა. შენი პროგრესი ამ მოწყობილობაზე შენახული რჩება.' : 'Try reloading. Your progress stays saved on this device.') + '</span><button onclick="location.reload()" style="align-self:flex-start;min-height:40px;padding:0 16px;border-radius:8px;border:0;background:#D2A15E;color:#18110A;font:600 14px system-ui;cursor:pointer">' + (ka ? 'თავიდან ჩატვირთვა' : 'Reload') + '</button></div></div>';
  }
  PD.pwa.register();
})();
