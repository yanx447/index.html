/* =====================================================================
   Sign in with a QR code (owner's request, 2026-12-10).
   A new device (computer, tablet, TV) shows a QR code; a phone that is signed in scans it (in the app, or with its
   camera: the code is a link to the app), sees which device asks, and approves. The new device then signs in once.
   The secrets: the new device keeps a poll secret to itself; the QR carries a scan code; the server keeps only their
   hashes, lets a request live 2 minutes and hands out its sign-in once (backend migration 202612100002_qr_login.sql,
   function qr-login). An account with 2-step verification approves only after its code, and the new device asks
   for the code too.
   ===================================================================== */
PD.i18n.add({
  'qrl.signin': ['QR კოდით შესვლა', 'Sign in with a QR code'],
  'qrl.lead': ['გახსენი PANDURI ტელეფონზე, სადაც უკვე შესული ხარ: პროფილი → ორ-ეტაპიანი შესვლა → „QR კოდის დასკანერება“. ან უბრალოდ დაასკანერე ტელეფონის კამერით.', 'Open PANDURI on a phone where you are signed in: Profile → 2-Step Verification → “Scan a QR code”. Or just scan it with the phone’s camera.'],
  'qrl.waiting': ['ველოდები დადასტურებას ტელეფონზე…', 'Waiting for your phone to approve…'],
  'qrl.left': ['კოდი განახლდება {n} წამში', 'A new code in {n} s'],
  'qrl.declined': ['შესვლა ტელეფონზე უარყოფილია.', 'Sign-in was declined on the phone.'],
  'qrl.noEmail': ['QR კოდით შესვლა მუშაობს ელფოსტიან ანგარიშებზე. შედი სხვა გზით.', 'QR sign-in works for accounts with an email address. Please sign in another way.'],
  'qrl.signingIn': ['შესვლა…', 'Signing in…'],
  'qrl.new': ['ახალი კოდი', 'New code'],
  'qrl.scan': ['QR კოდის დასკანერება', 'Scan a QR code'],
  'qrl.scanShort': ['სკანირება', 'Scan'],
  'qrl.scanD': ['სხვა მოწყობილობაზე ამ ანგარიშით შესვლა: დაასკანერე იქ გამოჩენილი QR კოდი.', 'Sign in on another device with this account: scan the QR code it shows.'],
  'qrl.camera': ['კამერა ვერ ჩაირთო. მიეცი აპს კამერის ნებართვა.', 'The camera could not start. Allow camera access for the app.'],
  'qrl.point': ['მიმართე კამერა QR კოდს.', 'Point the camera at the QR code.'],
  'qrl.confirmTitle': ['შევიდე ამ მოწყობილობაზე?', 'Sign in on this device?'],
  'qrl.device': ['მოწყობილობა: {d}', 'Device: {d}'],
  'qrl.unknownDevice': ['უცნობი მოწყობილობა', 'Unknown device'],
  'qrl.warn': ['დაადასტურე მხოლოდ მაშინ, თუ ამ QR კოდს ახლა საკუთარ ეკრანზე ხედავ. არასოდეს დაასკანერო კოდი, რომელსაც ვინმე გიგზავნის: ის შენს ანგარიშში შევა.', 'Approve only if you see this QR code on your own screen right now. Never scan a code someone sends you: they would get into your account.'],
  'qrl.approve': ['დადასტურება', 'Approve'], 'qrl.decline': ['უარყოფა', 'Decline'],
  'qrl.approved': ['დადასტურდა: მოწყობილობა შედის შენს ანგარიშში.', 'Approved: the device is signing in to your account.'],
  'qrl.declinedHere': ['უარყოფილია.', 'Declined.'],
  'qrl.expired': ['ამ QR კოდს ვადა გაუვიდა. განაახლე სხვა მოწყობილობაზე.', 'That QR code expired. Refresh it on the other device.'],
  'qrl.notOurs': ['ეს PANDURI-ის შესვლის QR კოდი არ არის.', 'This is not a PANDURI sign-in QR code.'],
  'qrl.signInFirst': ['ჯერ შედი ამ ტელეფონზე, მერე დაადასტურე შესვლა.', 'Sign in on this phone first, then approve the sign-in.'],
  'qrl.unavailable': ['QR კოდით შესვლა სერვერზე ჯერ ჩართული არ არის.', 'QR sign-in is not switched on on the server yet.'],
  'qrl.offline': ['სერვერს ვერ დავუკავშირდი. შეამოწმე ინტერნეტი.', 'Could not reach the server. Check the connection.'],
  'qrl.slow': ['ძალიან ბევრი მოთხოვნა. სცადე რამდენიმე წუთში.', 'Too many requests. Try again in a few minutes.']
});

PD.qrLogin = (() => {
  const h = PD.h, C = PD.cloud;
  // the app's public address: this page when it is the hosted app, else the public PWA (native and desktop apps)
  const APP_URL = /^https:/.test(location.protocol) && /\/panduri\/app\//.test(location.pathname) ? location.origin + location.pathname.replace(/[^/]*$/, '') : 'https://yanx447.github.io/index.html/panduri/app/';
  const QR_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/></svg>';
  const fn = body => C.authHttp('/functions/v1/qr-login', { method: 'POST', auth: false, body, timeout: 12000 });
  /** what this device calls itself on the phone's confirmation screen */
  function deviceLabel() {
    const ua = navigator.userAgent || '';
    const os = /Windows/.test(ua) ? 'Windows' : /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad' : /Mac OS X|Macintosh/.test(ua) ? 'Mac' : /Android/.test(ua) ? 'Android' : /CrOS/.test(ua) ? 'ChromeOS' : /Linux/.test(ua) ? 'Linux' : '';
    const app = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? 'PANDURI app' : /Electron/.test(ua) ? 'PANDURI desktop' : /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
    return [app, os].filter(Boolean).join(' · ');
  }
  /** the payload of a sign-in QR code: the app's link with #qrl=<id>.<scan> */
  function parse(text) { const m = /[#&?]qrl=([0-9a-f-]{36})\.([A-Za-z0-9_-]{16,64})/i.exec(String(text || '')); return m ? { id: m[1], scan: m[2] } : null; }
  const svgOf = text => { const q = PD.qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 6, margin: 3, scalable: true }); };

  /* ---------- the new device: show the code, wait for the phone ---------- */
  /** fills `box` (the sign-in dialog) and runs until signed in or stopped; returns stop() */
  function show(box, onError) {
    let stopped = false, timer = 0, tick = 0, rounds = 0, req = null;
    const qr = h('div', { class: 'qrl-code', role: 'img', 'aria-label': t('qrl.signin') }), state = h('p', { class: 'qrl-state', 'aria-live': 'polite', text: t('qrl.waiting') }), left = h('small', { class: 'muted' });
    const again = h('button', { class: 'btn', hidden: true, text: t('qrl.new'), onclick: () => { rounds = 0; again.hidden = true; fresh(); } });
    box.append(h('p', { class: 'ag-sub', text: t('qrl.lead') }), qr, state, left, again);
    const stop = () => { stopped = true; clearTimeout(timer); clearInterval(tick); };
    const fail = key => { stop(); qr.classList.add('off'); state.textContent = t(key); again.hidden = false; stopped = false; };
    async function fresh() {
      clearTimeout(timer); clearInterval(tick);
      if (stopped) return;
      if (++rounds > 5) { qr.classList.add('off'); left.textContent = ''; again.hidden = false; return; }   // nobody is scanning: stop asking the server
      try { req = await fn({ action: 'start', device: deviceLabel() }); }
      catch (e) { return fail(/slow-down|429/.test((e.code || '') + e.message) ? 'qrl.slow' : /404|not.?found|NOT_FOUND/i.test((e.code || '') + e.message) ? 'qrl.unavailable' : 'qrl.offline'); }
      if (stopped) return;
      qr.classList.remove('off'); qr.innerHTML = svgOf(APP_URL + '#qrl=' + req.id + '.' + req.scan); state.textContent = t('qrl.waiting');
      const until = Date.parse(req.expires_at) || Date.now() + 120000;
      const paintLeft = () => { const n = Math.max(0, Math.round((until - Date.now()) / 1000)); left.textContent = t('qrl.left', { n }); if (n <= 0) fresh(); };
      paintLeft(); tick = setInterval(paintLeft, 1000);
      poll();
    }
    async function poll() {
      if (stopped || !req) return;
      let r; try { r = await fn({ action: 'poll', id: req.id, poll: req.poll }); } catch (_) { r = null; }
      if (stopped) return;
      if (r && r.status === 'approved' && r.token_hash) {
        stop(); state.textContent = t('qrl.signingIn');
        try {
          const s = await C.authHttp('/auth/v1/verify', { method: 'POST', auth: false, body: { type: r.type || 'magiclink', token_hash: r.token_hash } });
          await C.signInWith(s);   // the sign-in dialog closes itself; 2-step verification asks for its code if the account has it
        } catch (e) { onError && onError(e); fail('qrl.expired'); }
        return;
      }
      if (r && r.status === 'declined') return fail('qrl.declined');
      if (r && r.status === 'no-email') return fail('qrl.noEmail');
      if (r && (r.status === 'expired' || r.status === 'taken' || r.status === 'unknown')) { fresh(); return; }
      timer = setTimeout(poll, 2000);
    }
    fresh();
    return stop;
  }

  /* ---------- the phone: scan, look, approve ---------- */
  let jsqr = null;
  function loadJsQR() {
    if (PD.jsQR) return Promise.resolve(PD.jsQR);
    if (jsqr) return jsqr;
    return (jsqr = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/qrscan.js'; s.onload = () => PD.jsQR ? ok(PD.jsQR) : no(new Error('qrscan')); s.onerror = () => { jsqr = null; no(new Error('qrscan')); }; document.head.appendChild(s); }));
  }
  function scan() {
    if (!C.session) { PD.ui.toast(t('qrl.signInFirst'), 4000); return; }
    let stream = null, raf = 0, done = false;
    PD.ui.sheet((box, close) => {
      const video = h('video', { class: 'qrl-video', playsinline: true, muted: true, autoplay: true }), msg = h('p', { class: 'qrl-state', text: t('qrl.point') });
      box.append(h('h2', { text: t('qrl.scan') }), h('div', { class: 'qrl-frame' }, [video, h('i', { class: 'qrl-aim', 'aria-hidden': 'true' })]), msg, h('small', { class: 'muted', text: t('qrl.warn') }));
      const end = () => { done = true; cancelAnimationFrame(raf); if (stream) stream.getTracks().forEach(x => x.stop()); stream = null; };
      const found = text => { if (done) return; const p = parse(text); if (!p) { msg.textContent = t('qrl.notOurs'); return; } end(); close(); confirm(p.id, p.scan); };
      (async () => {
        try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }); }
        catch (_) { msg.textContent = t('qrl.camera'); return; }
        if (done) return end();
        video.srcObject = stream; await video.play().catch(() => {});
        let detector = null;
        try { if ('BarcodeDetector' in window && (await window.BarcodeDetector.getSupportedFormats()).includes('qr_code')) detector = new window.BarcodeDetector({ formats: ['qr_code'] }); } catch (_) { detector = null; }
        const decode = detector ? null : await loadJsQR().catch(() => null);
        const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d', { willReadFrequently: true });
        let last = 0;
        const loop = async now => {
          if (done) return;
          raf = requestAnimationFrame(loop);
          if (now - last < 220 || video.readyState < 2) return; last = now;
          try {
            if (detector) { const codes = await detector.detect(video); if (codes && codes[0]) found(codes[0].rawValue); return; }
            if (!decode) return;
            const w = Math.min(640, video.videoWidth), hh = Math.round(video.videoHeight * w / video.videoWidth); if (!w || !hh) return;
            canvas.width = w; canvas.height = hh; ctx.drawImage(video, 0, 0, w, hh);
            const r = decode(ctx.getImageData(0, 0, w, hh).data, w, hh, { inversionAttempts: 'dontInvert' });
            if (r && r.data) found(r.data);
          } catch (_) {}
        };
        raf = requestAnimationFrame(loop);
      })();
      return end;
    });
  }
  /** what asks, a clear warning, then approve or decline */
  async function confirm(id, scanCode) {
    if (!C.session || !PD.security.aal2) {
      pendingLink = { id, scan: scanCode };
      if (!C.session) PD.ui.toast(t('qrl.signInFirst'), 5000);
      return;
    }
    let p;
    try { p = ((await C.db.rpc('qr_login_peek', { p_id: id, p_scan: scanCode })) || [])[0]; }
    catch (e) { PD.ui.toast(/could not find|PGRST202|404/i.test(e.message || '') ? t('qrl.unavailable') : (e.message || String(e)), 5000); return; }
    if (!p) { PD.ui.toast(t('qrl.notOurs'), 4000); return; }
    if (p.status !== 'pending') { PD.ui.toast(t('qrl.expired'), 4000); return; }
    PD.ui.sheet((box, close) => {
      const msg = h('p', { class: 'qrl-state', 'aria-live': 'polite' });
      const decide = async (yes, b) => {
        b.disabled = true;
        try { await C.db.rpc('qr_login_decide', { p_id: id, p_scan: scanCode, p_approve: yes }); close(); PD.ui.toast(t(yes ? 'qrl.approved' : 'qrl.declinedHere'), 4000); }
        catch (e) { b.disabled = false; msg.textContent = /qr-expired/.test(e.message || '') ? t('qrl.expired') : (e.message || String(e)); }
      };
      box.append(h('div', { class: 'qrl-confirm' }, [h('span', { class: 'qrl-ic', html: QR_IC }), h('h2', { text: t('qrl.confirmTitle') }),
        h('p', { class: 'qrl-dev', text: t('qrl.device', { d: p.device || t('qrl.unknownDevice') }) }),
        h('p', { class: 'qrl-warn', text: t('qrl.warn') }), msg,
        h('div', { class: 'row', style: 'gap:10px;justify-content:center;flex-wrap:wrap' }, [
          h('button', { class: 'btn', text: t('qrl.decline'), onclick: e => decide(false, e.currentTarget) }),
          h('button', { class: 'btn primary', text: t('qrl.approve'), onclick: e => decide(true, e.currentTarget) })])]));
    });
  }
  // the phone's camera opened the app's link: ask once signed in
  let pendingLink = null;
  function fromUrl() {
    const p = parse(location.hash); if (!p) return;
    history.replaceState(history.state, '', location.pathname + location.search);   // the code never stays in the address bar or the history
    setTimeout(() => confirm(p.id, p.scan), 800);
  }
  C.on(() => { if (pendingLink && C.session && PD.security.aal2 && C.profile) { const p = pendingLink; pendingLink = null; setTimeout(() => confirm(p.id, p.scan), 600); } });
  window.addEventListener('hashchange', fromUrl);
  setTimeout(fromUrl, 0);
  const P = window.Capacitor && window.Capacitor.Plugins;
  if (P && P.App && P.App.addListener) P.App.addListener('appUrlOpen', ev => { const p = parse(ev && ev.url); if (p) setTimeout(() => confirm(p.id, p.scan), 300); });

  // styles of these few screens
  const st = document.createElement('style');
  st.textContent = `.qrl-box{display:grid;gap:12px;justify-items:center;text-align:center}.qrl-box .ag-sub{margin:0}.qrl-code{justify-self:center;width:min(240px,70vw);aspect-ratio:1;padding:10px;border-radius:16px;background:#fff;transition:opacity .2s}.qrl-code svg{width:100%;height:100%;display:block}.qrl-code.off{opacity:.15}
.qrl-state{margin:0;text-align:center;font-weight:600}.qrl-frame{position:relative;border-radius:18px;overflow:hidden;background:#000;aspect-ratio:1;max-height:60vh}
.qrl-video{width:100%;height:100%;object-fit:cover}.qrl-aim{position:absolute;inset:18%;border:3px solid rgba(242,196,109,.9);border-radius:18px;box-shadow:0 0 0 999px rgba(0,0,0,.35)}
.qrl-confirm{display:grid;gap:12px;text-align:center}.qrl-ic{justify-self:center;width:48px;height:48px;color:var(--brass2,#e0a96d)}.qrl-ic svg{width:100%;height:100%}
.qrl-dev{font-weight:700;font-size:17px;margin:0}.qrl-warn{margin:0;padding:12px 14px;border-radius:12px;background:rgba(255,143,122,.12);color:#ffb3a3;font-size:14px;line-height:1.45}`;
  document.head.appendChild(st);

  return {
    show, scan, confirm, parse, deviceLabel, icon: QR_IC,
    /** a row for the 2-step verification page: scan a code shown on another device */
    settingsRow: closeSheet => h('div', { class: 'li' }, [h('div', { class: 'grow' }, [h('span', { text: t('qrl.scan') }), h('small', { text: t('qrl.scanD') })]),
      h('button', { class: 'btn small', html: QR_IC.replace('<svg ', '<svg width="16" height="16" ') + '<span>' + PD.esc(t('qrl.scanShort')) + '</span>', onclick: () => { closeSheet && closeSheet(); setTimeout(scan, 250); } })])
  };
})();
