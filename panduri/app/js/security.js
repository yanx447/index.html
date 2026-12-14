/* =====================================================================
   2-step verification (owner's request, 2026-12-10): a code from an authenticator app after the password.
   The server's own TOTP (Supabase Auth MFA). A session that has not passed the code is aal1; the server
   requires an aal2 session for account access (public.mfa_gate). The owner's admin rights need an
   aal2 session too (is_owner()). Recovery codes: ten one-time codes, hashed on the server; one of them removes
   the lost authenticator, and the member sets up a new one.
   ===================================================================== */
PD.i18n.add({
  'sec.title': ['ორ-ეტაპიანი შესვლა', '2-Step Verification'],
  'sec.on': ['ჩართულია', 'On'], 'sec.off': ['გამორთულია', 'Off'],
  'sec.lead': ['პაროლის შემდეგ შესვლისას აპი ტელეფონის authenticator აპის 6-ნიშნა კოდსაც მოითხოვს. პაროლს თუ ვინმე გაიგებს, კოდის გარეშე მაინც ვერ შევა.', 'After your password, signing in also asks for a 6-digit code from an authenticator app on your phone. Someone who learns your password still cannot get in without it.'],
  'sec.turnOn': ['ჩართვა', 'Turn on'],
  'sec.required': ['ორეტაპიანი შესვლა ყველა ანგარიშზე სავალდებულოა.', '2-step verification is required for every account.'],
  'sec.setUp': ['დააყენე ორეტაპიანი შესვლა', 'Set up 2-step verification'],
  'sec.setUpLead': ['ანგარიშში შესვლის დასასრულებლად დააკავშირე authenticator აპი.', 'Connect an authenticator app to finish signing in.'],
  'sec.checking': ['ვამოწმებთ ანგარიშის დაცვას…', 'Checking your account security…'],
  'sec.tryAgain': ['თავიდან ცდა', 'Try again'],
  'sec.connection': ['ანგარიშის დაცვა ვერ შემოწმდა. შეამოწმე ინტერნეტკავშირი და სცადე ხელახლა.', 'We couldn’t check your account security. Check your connection and try again.'],
  'sec.step1': ['1. დააყენე authenticator აპი: Google Authenticator, Microsoft Authenticator ან 1Password.', '1. Install an authenticator app: Google Authenticator, Microsoft Authenticator or 1Password.'],
  'sec.step2': ['2. დაასკანერე ეს QR კოდი აპით. თუ იმავე ტელეფონზე ხარ, დააჭირე „authenticator-ში გახსნას“ ან ჩაწერე გასაღები.', '2. Scan this QR code with the app. On this same phone, tap “Open in authenticator” or type the key.'],
  'sec.step3': ['3. ჩაწერე აპში გამოჩენილი 6-ნიშნა კოდი.', '3. Enter the 6-digit code the app shows.'],
  'sec.openApp': ['authenticator-ში გახსნა', 'Open in authenticator'],
  'sec.key': ['გასაღები', 'Setup key'], 'sec.copy': ['კოპირება', 'Copy'], 'sec.copied': ['დაკოპირდა', 'Copied'],
  'sec.code': ['6-ნიშნა კოდი', '6-digit code'], 'sec.verify': ['დადასტურება', 'Verify'],
  'sec.bad': ['კოდი არასწორია ან ვადა გაუვიდა. ჩაწერე ახალი კოდი აპიდან.', 'That code is wrong or expired. Enter the newest code from the app.'],
  'sec.enabled': ['ორ-ეტაპიანი შესვლა ჩართულია.', '2-step verification is on.'],
  'sec.unavailable': ['სერვერზე ორ-ეტაპიანი შესვლა ჯერ ჩართული არ არის.', '2-step verification is not switched on on the server yet.'],
  'sec.codesTitle': ['სარეზერვო კოდები', 'Recovery codes'],
  'sec.codesLead': ['თითო კოდი ერთხელ მუშაობს. თუ ტელეფონი დაიკარგება, ერთ-ერთით შეხვალ და authenticator-ს თავიდან დააყენებ. შეინახე ისინი უსაფრთხო ადგილას: არა ამ ტელეფონში.', 'Each code works once. If you lose your phone, one of them gets you in so you can set up the authenticator again. Keep them somewhere safe, not on this phone.'],
  'sec.codesSave': ['ფაილად შენახვა', 'Save as a file'], 'sec.codesDone': ['შევინახე', 'I saved them'],
  'sec.codesNew': ['ახალი სარეზერვო კოდები', 'New recovery codes'],
  'sec.codesNewQ': ['ძველი სარეზერვო კოდები აღარ იმუშავებს. გავაგრძელო?', 'Your old recovery codes will stop working. Continue?'],
  'sec.codesLeft': ['დარჩენილი სარეზერვო კოდები: {n}', 'Recovery codes left: {n}'],
  'sec.gateTitle': ['შესვლის დადასტურება', 'Confirm it’s you'],
  'sec.gateLead': ['ჩაწერე კოდი შენი authenticator აპიდან.', 'Enter the code from your authenticator app.'],
  'sec.useRecovery': ['სარეზერვო კოდით შესვლა', 'Use a recovery code'], 'sec.useApp': ['authenticator-ის კოდით შესვლა', 'Use the authenticator code'],
  'sec.recovery': ['სარეზერვო კოდი', 'Recovery code'],
  'sec.recoveryBad': ['სარეზერვო კოდი არ ემთხვევა ან უკვე გამოყენებულია.', 'That recovery code does not match or was already used.'],
  'sec.recoveryOk': ['სარეზერვო კოდი დადასტურდა. გასაგრძელებლად დააყენე ახალი authenticator.', 'Recovery code accepted. Set up a new authenticator to continue.'],
  'sec.slow': ['ძალიან ბევრი მცდელობა. სცადე ერთ საათში.', 'Too many tries. Try again in an hour.'],
  'sec.signOut': ['გამოსვლა', 'Sign out'],
  'sec.others': ['გამოსვლა სხვა მოწყობილობებიდან', 'Sign out of other devices'],
  'sec.othersD': ['ეს მოწყობილობა რჩება, ყველა სხვა გამოდის ანგარიშიდან.', 'This device stays signed in; every other one is signed out.'],
  'sec.othersDone': ['სხვა მოწყობილობებიდან გამოსვლა შესრულდა.', 'Signed out of every other device.']
});

PD.security = (() => {
  const h = PD.h, C = PD.cloud;
  const SHIELD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5l7.5 3v6c0 4.8-3.2 8.6-7.5 10-4.3-1.4-7.5-5.2-7.5-10v-6z"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/></svg>';
  const req = (path, opt) => C.authHttp(path, opt);
  /** the claims of this session's token (aal: 'aal1' before the code, 'aal2' after) */
  function claims(tok) { try { const p = (tok || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(p + '==='.slice((p.length + 3) % 4))))); } catch (_) { return {}; } }
  const aal2 = () => claims(C.session && C.session.access_token).aal === 'aal2';
  const verified = u => ((u && u.factors) || []).filter(f => f.status === 'verified' && f.factor_type === 'totp');
  function sessionKey() {
    const s = C.session;
    const token = claims(s?.access_token);
    return s && (token.session_id || token.sub || s.user?.id || s.access_token);
  }
  async function user() {
    const key = sessionKey();
    const u = await req('/auth/v1/user');
    if (!key || key !== sessionKey() || !u?.id) throw new Error('no-session');
    C.session.user = u;
    return u;
  }

  let style = null;
  function css() {
    if (style) return; style = document.createElement('style');
    style.textContent = `.sec-gate{position:fixed;inset:0;box-sizing:border-box;width:100%;max-width:none;height:100%;max-height:none;margin:0;border:0;padding:24px;background:rgba(8,6,5,.94);color:var(--fg,#f6f1ea);overflow:auto}
.sec-gate[open]{display:grid;place-items:safe center}.sec-gate::backdrop{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.sec-card{box-sizing:border-box;width:min(400px,100%);display:grid;gap:14px;padding:26px 22px;border-radius:22px;background:var(--surface,#16120f);color:var(--fg,#f6f1ea);box-shadow:0 20px 60px #000a;text-align:center}
.sec-card h2{margin:0;font-size:21px}.sec-card p{margin:0;color:var(--muted,#b9ada1);line-height:1.45}
.sec-ic{justify-self:center;width:54px;height:54px;color:#f2c46d}.sec-ic svg{width:100%;height:100%}
.sec-code{font:600 26px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.32em;text-align:center}
.sec-msg{min-height:1.2em;color:#ff8f7a;font-size:13.5px}.sec-msg.ok{color:#7fd69a}
.sec-link{border:0;background:none;color:var(--brass2,#e0a96d);font:inherit;font-size:14px;cursor:pointer;padding:4px}
.sec-qr{justify-self:center;width:200px;height:200px;padding:10px;border-radius:14px;background:#fff}
.sec-key{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;font:600 13px ui-monospace,Menlo,monospace;word-break:break-all}
.sec-codes{display:grid;grid-template-columns:repeat(2,1fr);gap:8px 14px;padding:14px;border-radius:14px;background:var(--surface2,#221c18);font:600 15px ui-monospace,Menlo,monospace;letter-spacing:.06em}
.sec-sheet{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.sec-card .input,.sec-sheet .input{box-sizing:border-box;width:100%;min-width:0}.sec-hr{height:1px;background:var(--line,#ffffff1a)}.sec-sheet .li{display:flex;gap:12px;align-items:center}.sec-sheet .li .grow{min-width:0;display:grid;gap:2px}.sec-sheet .li .btn{flex:none;display:inline-flex;gap:6px;align-items:center}.sec-sheet .sec-qr{margin:4px 0}.sec-status{display:flex;align-items:center;gap:10px}.sec-status .sec-ic{width:34px;height:34px;justify-self:auto}
.sec-pill{padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:700;background:#3a2d22;color:#e0a96d}.sec-pill.on{background:#1d3a28;color:#7fd69a}`;
    document.head.appendChild(style);
  }
  const codeInput = (recovery) => h('input', recovery
    ? { class: 'input sec-code', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: '13', placeholder: 'XXXXXX-XXXXXX', 'aria-label': t('sec.recovery') }
    : { class: 'input sec-code', inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9]*', maxlength: '6', placeholder: '000000', 'aria-label': t('sec.code') });
  /** challenge + verify one factor; the new aal2 session replaces this one */
  async function verify(factorId, code) {
    const key = sessionKey();
    const ch = await req('/auth/v1/factors/' + factorId + '/challenge', { method: 'POST', body: {} });
    if (key !== sessionKey()) throw new Error('no-session');
    const s = await req('/auth/v1/factors/' + factorId + '/verify', { method: 'POST', body: { challenge_id: ch.id, code } });
    if (!key || key !== sessionKey()) throw new Error('no-session');
    if (claims(s?.access_token).aal !== 'aal2') throw new Error('mfa-required');
    C.adopt(s);
  }
  const badCode = e => /invalid|expired|mfa_verification_failed|422|400/i.test(((e && (e.code + ' ' + e.message)) || ''));

  /* ---------- the second step after signing in ---------- */
  let pending = null;
  function gate(force = false) {
    if (pending) return pending;
    if (!C.session || (!force && aal2())) return Promise.resolve(true);
    pending = prompt(force).finally(() => { pending = null; });
    return pending;
  }
  function prompt(force) {
    css();
    return new Promise((resolve, reject) => {
      const key = sessionKey();
      const root = h('dialog', { class: 'sec-gate', 'aria-labelledby': 'sec-gate-title' });
      const card = h('div', { class: 'sec-card' });
      const title = h('h2', { id: 'sec-gate-title' });
      const body = h('div', { class: 'sec-sheet' });
      const msg = h('p', { class: 'sec-msg', 'aria-live': 'polite' });
      const active = () => root.isConnected && key === sessionKey();
      const finish = error => {
        off(); window.removeEventListener('storage', followTab);
        root.close(); root.remove();
        error ? reject(error) : resolve(true);
      };
      const followTab = () => { if (!force && active() && aal2() && !savingCodes) finish(); };
      let savingCodes = false;
      const off = C.on(() => { if (!active()) finish(new Error('signed-out')); });
      window.addEventListener('storage', followTab);
      const signOut = h('button', { class: 'sec-link', type: 'button', text: t('sec.signOut'), onclick: () => C.auth.signOut() });
      const button = (label, onclick) => h('button', { class: 'btn primary big', type: 'button', text: t(label), onclick });
      root.addEventListener('cancel', e => e.preventDefault());
      card.append(h('span', { class: 'sec-ic', html: SHIELD }), title, body, signOut);
      root.append(card); document.body.appendChild(root); root.showModal();

      function setup(recovered = false) {
        title.textContent = t('sec.setUp');
        const start = button('sec.turnOn', async () => {
          start.disabled = true;
          try { await enroll(body, msg, active, saveCodes); }
          catch (e) {
            if (!active()) return;
            if (e.message === 'factor-already-verified') { check(); return; }
            start.disabled = false;
            msg.textContent = /not.?enabled/i.test(e.code || '') ? t('sec.unavailable') : t('sec.connection');
          }
        });
        msg.textContent = '';
        body.replaceChildren(h('p', { text: t(recovered ? 'sec.recoveryOk' : 'sec.setUpLead') }), start, msg);
        start.focus();
      }
      async function saveCodes() {
        if (!active()) return;
        savingCodes = true;
        signOut.hidden = true;
        title.textContent = t('sec.codesTitle');
        body.replaceChildren(h('p', { role: 'status', text: t('sec.checking') }));
        try { await showCodes(body, () => finish(), active); }
        catch (_) {
          if (!active()) return;
          signOut.hidden = false;
          body.replaceChildren(h('p', { role: 'alert', text: t('sec.connection') }), button('sec.tryAgain', saveCodes));
        }
      }
      function challenge(factor, recovery = false) {
        title.textContent = t('sec.gateTitle');
        msg.textContent = '';
        const form = h('form', { class: 'sec-sheet' });
        const input = codeInput(recovery), go = h('button', { class: 'btn primary big', type: 'submit', text: t('sec.verify') });
        form.append(h('p', { text: t(recovery ? 'sec.codesLead' : 'sec.gateLead') }), input, msg, go,
          h('button', { class: 'sec-link', type: 'button', text: t(recovery ? 'sec.useApp' : 'sec.useRecovery'), onclick: () => { if (!go.disabled) challenge(factor, !recovery); } }));
        if (!recovery) input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 6); if (input.value.length === 6) form.requestSubmit(); });
        form.onsubmit = async e => {
          e.preventDefault(); if (go.disabled) return; const code = input.value.trim(); if (!code) return input.focus();
          go.disabled = true; msg.textContent = '';
          try {
            if (recovery) {
              const ok = await C.db.rpc('mfa_recovery_use', { code });
              if (!ok) throw new Error('recovery');
              if (active()) setup(true);
            } else {
              await verify(factor.id, code);
              if (active()) finish();
            }
          } catch (er) {
            if (!active()) return;
            go.disabled = false; input.select();
            msg.textContent = /slow-down/.test(er.message || '') ? t('sec.slow') : er.code === 'offline' ? t('sec.connection') : t(recovery ? 'sec.recoveryBad' : 'sec.bad');
          }
        };
        body.replaceChildren(form); input.focus();
      }
      async function check() {
        title.textContent = t('sec.gateTitle');
        body.replaceChildren(h('p', { role: 'status', text: t('sec.checking') }));
        try {
          const u = await user();
          if (!active()) return;
          const factor = verified(u)[0];
          if (factor) challenge(factor);
          else setup();
        } catch (_) {
          if (active()) body.replaceChildren(h('p', { role: 'alert', text: t('sec.connection') }), button('sec.tryAgain', check));
        }
      }
      check();
    });
  }
  /** The server can require verification again after an account change on another device. */
  function need() {
    if (pending || !C.session) return;
    gate(true).then(() => C.reload()).catch(() => {});
  }

  /* ---------- the settings page ---------- */
  async function open() {
    if (!C.session) return;
    if (!aal2()) return gate().then(() => C.reload()).catch(() => {});
    css();
    PD.ui.sheet((box, close) => {
      const body = h('div', { class: 'sec-sheet' }), msg = h('p', { class: 'sec-msg', 'aria-live': 'polite' });
      box.append(h('h2', { text: t('sec.title') }), body);
      const fail = e => { msg.className = 'sec-msg'; msg.textContent = /mfa|factor|not.?enabled|404|422/i.test((e && (e.code + ' ' + e.message)) || '') && !/invalid/i.test(e.message || '') ? t('sec.unavailable') : ((e && e.message) || String(e)); };
      async function paint() {
        body.replaceChildren(h('p', { class: 'muted', text: '…' }));
        let u; try { u = await user(); } catch (e) { body.replaceChildren(msg); fail(e); return; }
        if (!verified(u).length) { close(); need(); return; }
        const status = h('div', { class: 'sec-status' }, [h('span', { class: 'sec-ic', html: SHIELD }), h('b', { class: 'grow', text: t('sec.title') }), h('span', { class: 'sec-pill on', text: t('sec.on') })]);
        const rows = [status, h('p', { class: 'muted', text: t('sec.lead') })];
        const left = await C.db.rpc('mfa_recovery_count', {}).catch(() => null);
        if (left != null) rows.push(h('small', { class: 'muted', text: t('sec.codesLeft', { n: left }) }));
        rows.push(h('button', { class: 'btn', text: t('sec.codesNew'), onclick: () => PD.ui.confirm(t('sec.codesNewQ'), async () => { try { await showCodes(body, paint); } catch (e) { fail(e); } }) }));
        rows.push(h('small', { class: 'muted', text: t('sec.required') }));
        rows.push(h('div', { class: 'sec-hr' }), h('div', { class: 'li' }, [h('div', { class: 'grow' }, [h('span', { text: t('sec.others') }), h('small', { text: t('sec.othersD') })]),
          h('button', { class: 'btn small', text: t('sec.signOut'), onclick: async e => { const b = e.currentTarget; b.disabled = true; try { await req('/auth/v1/logout?scope=others', { method: 'POST', body: {} }); PD.ui.toast(t('sec.othersDone')); } catch (er) { fail(er); } b.disabled = false; } })]));
        if (PD.qrLogin) rows.push(PD.qrLogin.settingsRow(close));
        rows.push(msg);
        body.replaceChildren(...rows);
      }
      paint();
    });
  }
  /** turn on: a new TOTP factor, its QR code, the first code, then the recovery codes */
  async function enroll(body, msg, active, after) {
    msg.textContent = '';
    const u = await user();
    if (!active()) return;
    if (verified(u).length) throw new Error('factor-already-verified');
    for (const f of ((u && u.factors) || []).filter(f => f.status !== 'verified')) await req('/auth/v1/factors/' + f.id, { method: 'DELETE' }).catch(() => {});
    if (!active()) return;
    const e = await req('/auth/v1/factors', { method: 'POST', body: { factor_type: 'totp', friendly_name: 'PANDURI ' + new Date().toISOString().slice(0, 16).replace('T', ' '), issuer: 'PANDURI' } });
    if (!active()) return;
    const input = codeInput(false), go = h('button', { class: 'btn primary', type: 'submit', text: t('sec.verify') }), form = h('form', { class: 'sec-sheet' });
    const key = e.totp.secret;
    const qr = e.totp.qr_code;
    const qrSrc = qr.startsWith('data:image/svg+xml') ? qr : 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(qr);
    form.append(h('p', { text: t('sec.step1') }), h('p', { text: t('sec.step2') }),
      h('img', { class: 'sec-qr', src: qrSrc, alt: 'QR' }),
      h('a', { class: 'btn small', href: e.totp.uri, text: t('sec.openApp') }),
      h('div', { class: 'sec-key' }, [h('span', { text: t('sec.key') + ': ' + key.replace(/(.{4})/g, '$1 ').trim() }), h('button', { class: 'btn small', type: 'button', text: t('sec.copy'), onclick: () => { navigator.clipboard && navigator.clipboard.writeText(key).then(() => PD.ui.toast(t('sec.copied'))).catch(() => {}); } })]),
      h('p', { text: t('sec.step3') }), input, msg, go);
    input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 6); });
    form.onsubmit = async ev => {
      ev.preventDefault(); if (go.disabled || !active()) return;
      if (input.value.length !== 6) return input.focus();
      go.disabled = true; msg.textContent = '';
      try { await verify(e.id, input.value); if (active()) await after(); }
      catch (er) { if (active()) { go.disabled = false; msg.textContent = t(badCode(er) ? 'sec.bad' : 'sec.connection'); input.select(); } }
    };
    body.replaceChildren(form); input.focus();
  }
  /** ten new one-time codes, shown once */
  async function showCodes(body, after, active = () => body.isConnected) {
    const codes = await C.db.rpc('mfa_recovery_create', {});
    if (!active()) return;
    if (!Array.isArray(codes) || !codes.length) throw new Error('no-recovery-codes');
    const text = 'PANDURI — ' + t('sec.codesTitle') + '\n' + (C.profile && C.profile.nickname ? '@' + C.profile.nickname + '\n' : '') + new Date().toISOString().slice(0, 10) + '\n\n' + codes.join('\n') + '\n';
    body.replaceChildren(h('h3', { text: t('sec.codesTitle') }), h('p', { class: 'muted', text: t('sec.codesLead') }),
      h('div', { class: 'sec-codes' }, codes.map(c => h('span', { text: c }))),
      h('div', { class: 'row', style: 'gap:8px;flex-wrap:wrap' }, [
        h('button', { class: 'btn', text: t('sec.copy'), onclick: () => { navigator.clipboard && navigator.clipboard.writeText(codes.join('\n')).then(() => PD.ui.toast(t('sec.copied'))).catch(() => {}); } }),
        h('button', { class: 'btn', text: t('sec.codesSave'), onclick: () => PD.ui.download('panduri-recovery-codes.txt', text, 'text/plain') }),
        h('button', { class: 'btn primary', text: t('sec.codesDone'), onclick: () => after && after() })]));
  }

  return {
    gate, need, open, claims,
    get aal2() { return aal2(); },
    /** one line for the menu */
    summary() { const u = C.session && C.session.user; return u && Array.isArray(u.factors) ? t(verified(u).length ? 'sec.on' : 'sec.off') : ''; },
    icon: SHIELD
  };
})();
