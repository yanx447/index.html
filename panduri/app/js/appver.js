/* Which app version each member runs (owner's request, 2026-12-15).
   Every signed-in app reports this device's platform, version and build once a day and on every version change
   (app_install_report: the caller's own row only). The owner sees everyone in Settings (admin_app_versions: is_owner()). */
PD.i18n.add({
  'avr.title': ['ვერსიები მომხმარებლებთან', 'Members\' app versions'],
  'avr.row': ['ვის რომელი ვერსია უყენია, რომელ მოწყობილობაზე', 'Who runs which version, on which device'],
  'avr.lead': ['ყოველი შესული აპი 1.1.24-დან დღეში ერთხელ და ვერსიის შეცვლისას აგზავნის: პლატფორმას, ვერსიას და build-ს. „უცნობი" — 1.1.23 ან უფრო ძველი, ან ამის შემდეგ აპი არ გაუხსნია.', 'From 1.1.24 every signed-in app reports its platform, version and build once a day and whenever the version changes. “Unknown” means 1.1.23 or older, or the app has not been opened since.'],
  'avr.loading': ['იტვირთება…', 'Loading…'],
  'avr.noServer': ['სერვერზე ვერსიების ფუნქცია ჯერ არ არის: SQL Editor-ში გაუშვი migration 202612150001_app_versions.sql.', 'The server does not have the versions function yet: run migration 202612150001_app_versions.sql in the SQL Editor.'],
  'avr.err': ['სია ვერ ჩაიტვირთა. შეამოწმე კავშირი.', 'Could not load the list. Check your connection.'],
  'avr.retry': ['თავიდან ცდა', 'Retry'],
  'avr.all': ['ყველა', 'All'], 'avr.old': ['მოძველებული', 'Outdated'], 'avr.unknown': ['უცნობი', 'Unknown'],
  'avr.latest': ['უახლესი', 'Latest'],
  'avr.search': ['სახელით ძებნა', 'Search by name'],
  'avr.accounts': ['{n} ანგარიში', '{n} accounts'], 'avr.devices': ['{n} მოწყობილობა', '{n} devices'],
  'avr.account1': ['1 ანგარიში', '1 account'], 'avr.device1': ['1 მოწყობილობა', '1 device'],
  'avr.seen': ['ბოლოს: {t}', 'Last seen: {t}'],
  'avr.never': ['ვერსია არ გამოუგზავნია', 'No version reported'],
  'avr.none': ['ამ ფილტრით არავინ არის.', 'Nobody matches this filter.'],
  'avr.mine': ['ეს მოწყობილობა', 'This device'],
  'avr.p.ios': ['iPhone / iPad', 'iPhone / iPad'], 'avr.p.android': ['Android', 'Android'], 'avr.p.mac': ['Mac', 'Mac'],
  'avr.p.windows': ['Windows', 'Windows'], 'avr.p.linux': ['Linux', 'Linux'], 'avr.p.pwa': ['ვებ-აპი (PWA)', 'Web app (PWA)'], 'avr.p.web': ['ბრაუზერი', 'Browser']
});
PD.appver = (() => {
  const h = PD.h, t = PD.i18n.t, C = () => PD.cloud;
  const VER = /^\d{1,5}\.\d{1,5}\.\d{1,5}$/;
  const parts = v => VER.test(v || '') ? v.split('.').map(Number) : null;
  const cmp = (a, b) => { const x = parts(a), y = parts(b); if (!x || !y) return x ? 1 : y ? -1 : 0; return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; };

  /** a random id kept on this device only; it says nothing about the device itself */
  function deviceId() {
    const k = 'panduri.installId';
    let id = null;
    try { id = localStorage.getItem(k); } catch (_) {}
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(id || '')) {
      const b = new Uint8Array(12); crypto.getRandomValues(b);
      id = Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
      try { localStorage.setItem(k, id); } catch (_) {}
    }
    return id;
  }
  function platform() {
    const cap = window.Capacitor && window.Capacitor.getPlatform && window.Capacitor.getPlatform();
    if (cap === 'ios' || cap === 'android') return cap;
    const ua = navigator.userAgent || '', pf = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '';
    if (cap === 'electron') return /Win/i.test(pf + ua) ? 'windows' : /Mac/i.test(pf + ua) ? 'mac' : 'linux';
    let pwa = false;
    try { pwa = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: window-controls-overlay)').matches || navigator.standalone === true; } catch (_) {}
    return pwa ? 'pwa' : 'web';
  }
  const build = () => /^[A-Za-z0-9._-]{1,40}$/.test(PD.BUILD || '') ? PD.BUILD : null;

  /** once a day per account, device and version; a failure (no server function yet, no 2-step) is retried next launch */
  let sending = false;
  async function report() {
    const c = C();
    if (sending || !c || !c.session || !c.uid || !c.db) return;
    const v = VER.test(PD.APP_VERSION || '') ? PD.APP_VERSION : null;
    const sig = [c.uid, deviceId(), platform(), v, build(), new Date().toISOString().slice(0, 10)].join('|');
    try { if (localStorage.getItem('panduri.installSent') === sig) return; } catch (_) {}
    sending = true;
    try {
      await c.db.rpc('app_install_report', { p_device: deviceId(), p_platform: platform(), p_version: v, p_build: build() });
      try { localStorage.setItem('panduri.installSent', sig); } catch (_) {}
    } catch (_) {} finally { sending = false; }
  }
  PD.bus.on('cloud', e => { if (e && e.session) setTimeout(report, 4000); });
  setTimeout(report, 6000);

  /* ---------------- the owner's list ---------------- */
  const CSS = `
.avr-sum{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.avr-chip{display:inline-flex;align-items:baseline;gap:6px;padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:var(--surface);font-size:calc(var(--fs)*.85)}
.avr-chip b{font-variant-numeric:tabular-nums}
.avr-chip.new{border-color:rgba(76,160,110,.6);background:rgba(76,160,110,.12)}
.avr-chip.old{border-color:rgba(214,150,60,.6);background:rgba(214,150,60,.12)}
.avr-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 10px}
.avr-tools .input{flex:1 1 180px;min-width:0}
.avr-list{display:flex;flex-direction:column;gap:8px;max-height:min(62vh,640px);overflow:auto;padding-right:2px}
.avr-user{border:1px solid var(--line);border-radius:14px;padding:10px 12px;background:var(--surface)}
.avr-head{display:flex;align-items:center;gap:10px;min-width:0}
.avr-av{flex:none;width:32px;height:32px;border-radius:50%;object-fit:cover;display:grid;place-items:center;background:rgba(199,139,94,.2);font-weight:700}
.avr-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.avr-dev{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;margin:6px 0 0 42px;font-size:calc(var(--fs)*.88)}
.avr-v{font-weight:700;font-variant-numeric:tabular-nums;padding:1px 8px;border-radius:8px;background:rgba(76,160,110,.14)}
.avr-v.old{background:rgba(214,150,60,.18)}
.avr-v.unk{background:var(--line);font-weight:500}
.avr-dev small{color:var(--muted)}`;
  const css = () => { if (!document.getElementById('avr-css')) document.head.appendChild(h('style', { id: 'avr-css', text: CSS })); };
  const when = d => d ? new Date(d).toLocaleString(PD.i18n.locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—';

  function open() {
    css();
    PD.ui.sheet((box) => {
      const body = h('div', {}, [h('p', { class: 'muted', text: t('avr.loading') })]);
      box.append(h('h2', { text: t('avr.title') }), h('p', { class: 'muted small-note', text: t('avr.lead') }), body);
      let users = [], latest = null, filter = 'all', term = '';
      const paint = () => {
        const list = h('div', { class: 'avr-list' });
        const q = term.trim().toLowerCase();
        const shown = users.filter(u => {
          if (q && !((u.name || '') + ' ' + (u.nick || '')).toLowerCase().includes(q)) return false;
          if (filter === 'unknown') return !u.devices.length;
          if (filter === 'old') return u.devices.some(d => cmp(d.app_version, latest) < 0);
          return true;
        });
        shown.forEach(u => {
          const av = u.avatar ? h('img', { class: 'avr-av', src: u.avatar, alt: '', loading: 'lazy', referrerpolicy: 'no-referrer' }) : h('span', { class: 'avr-av', 'aria-hidden': 'true', text: (u.name || '?').trim().charAt(0).toUpperCase() || '?' });
          const card = h('div', { class: 'avr-user' }, [h('div', { class: 'avr-head' }, [av, h('div', { class: 'grow avr-name' }, [
            h('b', { text: u.name || t('avr.unknown') }), u.nick ? h('small', { class: 'muted', text: ' @' + u.nick }) : null])])]);
          if (!u.devices.length) card.append(h('div', { class: 'avr-dev' }, [h('span', { class: 'avr-v unk', text: t('avr.unknown') }), h('small', { text: t('avr.never') }),
            u.seen ? h('small', { text: t('avr.seen', { t: when(u.seen) }) }) : null]));
          u.devices.forEach(d => {
            const old = cmp(d.app_version, latest) < 0;
            card.append(h('div', { class: 'avr-dev' }, [
              h('span', { class: 'avr-v' + (!d.app_version ? ' unk' : old ? ' old' : ''), text: d.app_version || '?' }),
              h('span', { text: t('avr.p.' + d.platform) }),
              d.device === deviceId() && u.id === C().uid ? h('small', { text: '· ' + t('avr.mine') }) : null,
              d.build ? h('small', { text: 'build ' + d.build }) : null,
              h('small', { text: t('avr.seen', { t: when(d.last_seen) }) })]));
          });
          list.append(card);
        });
        if (!shown.length) list.append(h('p', { class: 'muted', text: t('avr.none') }));
        // the summary: devices per version, newest first, and the accounts never heard from
        const per = new Map();
        users.forEach(u => u.devices.forEach(d => per.set(d.app_version || '?', (per.get(d.app_version || '?') || 0) + 1)));
        const unknown = users.filter(u => !u.devices.length).length;
        const sum = h('div', { class: 'avr-sum' }, [...per.keys()].sort((a, b) => cmp(b, a)).map(v => h('span', { class: 'avr-chip' + (v === latest ? ' new' : ' old') }, [
          h('b', { text: v }), h('span', { text: (v === latest ? t('avr.latest') + ' · ' : '') + (per.get(v) === 1 ? t('avr.device1') : t('avr.devices', { n: per.get(v) })) })])));
        if (unknown) sum.append(h('span', { class: 'avr-chip' }, [h('b', { text: t('avr.unknown') }), h('span', { text: (unknown === 1 ? t('avr.account1') : t('avr.accounts', { n: unknown })) })]));
        const seg = h('div', { class: 'seg', role: 'group' }, [['all', 'avr.all'], ['old', 'avr.old'], ['unknown', 'avr.unknown']].map(([k, label]) =>
          h('button', { type: 'button', 'aria-pressed': String(filter === k), text: t(label), onclick: () => { filter = k; paint(); } })));
        const search = h('input', { class: 'input', type: 'search', value: term, placeholder: t('avr.search'), 'aria-label': t('avr.search'),
          oninput: e => { term = e.target.value; const pos = e.target.selectionStart; paint(); const s = body.querySelector('input[type=search]'); if (s) { s.focus(); try { s.setSelectionRange(pos, pos); } catch (_) {} } } });
        body.replaceChildren(sum, h('div', { class: 'avr-tools' }, [search, seg]), list);
      };
      const load = async () => {
        body.replaceChildren(h('p', { class: 'muted', text: t('avr.loading') }));
        try {
          const rows = await C().db.rpc('admin_app_versions');
          const by = new Map();
          (rows || []).forEach(r => {
            let u = by.get(r.user_id);
            if (!u) by.set(r.user_id, u = { id: r.user_id, name: r.display_name, nick: r.nickname, avatar: /^https:\/\//.test(r.avatar_url || '') ? r.avatar_url : null, seen: r.profile_seen, devices: [] });
            if (r.device) u.devices.push(r);
          });
          users = [...by.values()];
          latest = [PD.APP_VERSION, ...users.flatMap(u => u.devices.map(d => d.app_version))].filter(v => parts(v)).sort((a, b) => cmp(b, a))[0] || null;
          if (box.isConnected) paint();
        } catch (e) {
          if (!box.isConnected) return;
          const missing = /admin_app_versions|PGRST202|404|Could not find/i.test(String((e && (e.message + ' ' + e.code)) || e));
          body.replaceChildren(h('p', { class: 'notice', text: t(missing ? 'avr.noServer' : 'avr.err') }), h('button', { class: 'btn small', text: t('avr.retry'), onclick: load }));
        }
      };
      load();
    });
  }
  /** the Settings entry, the owner only (the server checks again) */
  function section(sect) {
    css();
    return sect('avr.title', [h('button', { class: 'li pa-entry', type: 'button', onclick: open }, [h('span', { class: 'pa-entry-ic', text: '🔢' }),
      h('div', { class: 'grow' }, [h('span', { 'data-t': 'avr.title' }), h('small', { 'data-t': 'avr.row' })]), h('span', { class: 'chev', text: '›' })])]);
  }
  return { report, section, open, platform, deviceId };
})();
