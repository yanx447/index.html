/* =====================================================================
   Calls · ზარები
   The server keeps every call (backend migration 202612070001_calls.sql):
   one row per call, made from the signals the call itself sends, so both
   people see the same call, each from their own side, on every device and
   after a reinstall. Here they are shown: as cards in the chat they belong
   to, and on a page of their own (community:calls) with filters, search,
   call back, details and removal from one's own history.
   ===================================================================== */
PD.i18n.add({
  'zr.title': ['ზარები', 'Calls'],
  'zr.all': ['ყველა', 'All'], 'zr.missed': ['გამოტოვებული', 'Missed'], 'zr.in': ['შემომავალი', 'Incoming'], 'zr.out': ['გამავალი', 'Outgoing'],
  'zr.audio': ['აუდიო', 'Audio'], 'zr.video': ['ვიდეო', 'Video'],
  'zr.search': ['სახელით ძიება', 'Search by name'], 'zr.before': ['თარიღამდე', 'Up to date'],
  'zr.none': ['ზარები ჯერ არ არის. აქ გამოჩნდება ყველა აუდიო და ვიდეოზარი.', 'No calls yet. Every audio and video call will show up here.'],
  'zr.noneF': ['ამ ფილტრით ზარი არ მოიძებნა.', 'No calls match this filter.'],
  'zr.inA': ['შემომავალი ზარი', 'Incoming call'], 'zr.inV': ['შემომავალი ვიდეოზარი', 'Incoming video call'],
  'zr.outA': ['გამავალი ზარი', 'Outgoing call'], 'zr.outV': ['გამავალი ვიდეოზარი', 'Outgoing video call'],
  'zr.missedA': ['გამოტოვებული ზარი', 'Missed call'], 'zr.missedV': ['გამოტოვებული ვიდეოზარი', 'Missed video call'],
  'zr.noAnswer': ['უპასუხო ზარი', 'No answer'], 'zr.cancelled': ['გაუქმებული ზარი', 'Cancelled call'],
  'zr.declinedOut': ['ზარი უარყო', 'Call declined'], 'zr.declinedIn': ['ზარი უარყავი', 'You declined the call'],
  'zr.busy': ['დაკავებული იყო', 'Busy'], 'zr.failed': ['კავშირი გაწყდა', 'Connection lost'], 'zr.ringing': ['რეკავს…', 'Ringing…'], 'zr.live': ['საუბარი მიმდინარეობს', 'Call in progress'],
  'zr.callBack': ['გადარეკვა', 'Call back'], 'zr.again': ['ხელახლა დარეკვა', 'Call again'],
  'zr.details': ['ზარის დეტალები', 'Call details'], 'zr.profile': ['პროფილის ნახვა', 'View profile'], 'zr.chat': ['ჩათის გახსნა', 'Open chat'],
  'zr.delete': ['ჩემი ისტორიიდან წაშლა', 'Delete from my history'], 'zr.deleted': ['წაიშალა შენი ისტორიიდან. მეორე მხარეს ჩანაწერი რჩება.', 'Removed from your history. The other person keeps theirs.'],
  'zr.started': ['დაწყება', 'Started'], 'zr.connected': ['დაკავშირება', 'Connected'], 'zr.ended': ['დასრულება', 'Ended'], 'zr.duration': ['ხანგრძლივობა', 'Duration'],
  'zr.who': ['ვინ დარეკა', 'Called by'], 'zr.you': ['შენ', 'You'], 'zr.type': ['ტიპი', 'Type'], 'zr.result': ['შედეგი', 'Result'],
  'zr.more': ['მეტის ჩვენება', 'Show more'], 'zr.today': ['დღეს', 'Today'], 'zr.yesterday': ['გუშინ', 'Yesterday'],
  'zr.h1': ['{n} საათი', '{n} hour'], 'zr.h': ['{n} საათი', '{n} hours'], 'zr.m1': ['{n} წუთი', '{n} minute'], 'zr.m': ['{n} წუთი', '{n} minutes'],
  'zr.s1': ['{n} წამი', '{n} second'], 'zr.s': ['{n} წამი', '{n} seconds'],
  'zr.and2': ['{a} და {b}', '{a} and {b}'], 'zr.and3': ['{a}, {b} და {c}', '{a}, {b} and {c}'],
  'zr.unavailable': ['ზარების ისტორია სერვერზე ჯერ არ არის ჩართული.', 'Call history is not switched on on the server yet.']
});

PD.calls = (() => {
  const h = PD.h, t = PD.i18n.t, C = PD.cloud;
  const svg = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>';
  const PHONE = '<path d="m8 3 3 5-3 3c2 3 3 4 6 5l3-3 4 3c0 4-2 5-4 5C10 20 4 14 3 7c0-2 1-4 5-4Z"/>';
  const ICONS = {
    in: svg(PHONE + '<path d="M21 3l-5 5M16 4v4h4"/>'), out: svg(PHONE + '<path d="M16 8l5-5M17 3h4v4"/>'),
    missed: svg(PHONE + '<path d="M16 3l5 5M21 3l-5 5"/>'), video: svg('<rect x="2.5" y="6" width="13" height="12" rx="3"/><path d="M15.5 10.5l6-3.5v10l-6-3.5z"/>'),
    phone: svg(PHONE), search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>')
  };

  /** 12 წამი · 5 წუთი და 32 წამი · 1 საათი, 24 წუთი და 15 წამი */
  function duration(sec) {
    sec = Math.max(0, Math.round(+sec || 0));
    const hh = Math.floor(sec / 3600), mm = Math.floor(sec % 3600 / 60), ss = sec % 60, part = (k, n) => t('zr.' + k + (n === 1 ? '1' : ''), { n });
    const parts = [hh && part('h', hh), mm && part('m', mm), (ss || !(hh || mm)) && part('s', ss)].filter(Boolean);
    return parts.length === 3 ? t('zr.and3', { a: parts[0], b: parts[1], c: parts[2] }) : parts.length === 2 ? t('zr.and2', { a: parts[0], b: parts[1] }) : parts[0];
  }
  // Georgia keeps a 24-hour clock (a browser without Georgian data would fall back to AM/PM)
  const clock = at => new Date(at).toLocaleTimeString(PD.i18n.locale, { hour: '2-digit', minute: '2-digit', hourCycle: /^ka/.test(PD.i18n.locale) ? 'h23' : undefined });
  function when(at) {
    const d = new Date(at), now = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), diff = Math.round((day(now) - day(d)) / 864e5);
    return (diff === 0 ? t('zr.today') : diff === 1 ? t('zr.yesterday') : d.toLocaleDateString(PD.i18n.locale, { month: 'short', day: 'numeric', year: d.getFullYear() === now.getFullYear() ? undefined : 'numeric' })) + ', ' + clock(at);
  }
  /** what this call was for me: its words, its icon, red if I missed it */
  function describe(r, me) {
    const out = r.outgoing != null ? !!r.outgoing : r.caller === me, v = !!r.video, talked = !!r.answered_at && ['ended', 'failed', 'answered'].includes(r.status);
    if (r.status === 'ringing') return { key: 'zr.ringing', icon: v ? 'video' : out ? 'out' : 'in', out };
    if (r.status === 'answered') return { key: 'zr.live', icon: v ? 'video' : out ? 'out' : 'in', out, talked: true };
    if (talked) return { key: out ? (v ? 'zr.outV' : 'zr.outA') : (v ? 'zr.inV' : 'zr.inA'), icon: v ? 'video' : out ? 'out' : 'in', out, talked: true, lost: r.status === 'failed' };
    if (r.status === 'declined') return { key: out ? 'zr.declinedOut' : 'zr.declinedIn', icon: v ? 'video' : out ? 'out' : 'in', out };
    if (out) return { key: { missed: 'zr.noAnswer', busy: 'zr.busy', failed: 'zr.failed' }[r.status] || 'zr.cancelled', icon: v ? 'video' : 'out', out };
    return { key: v ? 'zr.missedV' : 'zr.missedA', icon: 'missed', out, missed: true };
  }
  /** the second line: when, and how long they talked */
  function subline(r, d) { return d.talked && r.status !== 'answered' ? duration(r.duration_s) + (d.lost ? ' · ' + t('zr.failed') : '') : clock(r.created_at); }
  function face(url, name) {
    const box = h('span', { class: 'zr-face', 'aria-hidden': 'true' });
    if (url && /\.mp4(\?|$)/i.test(url)) { const v = h('video', { src: url, muted: true, autoplay: true, loop: true, playsinline: true }); v.muted = true; box.append(v); }
    else if (url) box.append(h('img', { src: url, alt: '', loading: 'lazy' }));
    else box.textContent = [...(name || '?')][0] || '?';
    return box;
  }
  const again = (r, name) => { if (!PD.call || PD.call.active) return; PD.call.start(r.conversation_id, name || '', !!r.video); };

  /** one call in its chat, as the owner's sketch shows it: icon, what it was, when / how long, and Call back */
  function card(r, me, name) {
    const d = describe(r, me);
    const box = h('div', { class: 'zr-card' + (d.out ? ' out' : ' in') + (d.missed ? ' missed' : '') }, [
      h('button', { class: 'zr-card-main', type: 'button', 'aria-label': t(d.key) + ' · ' + subline(r, d), onclick: () => details(r, me, name) }, [
        h('span', { class: 'zr-card-ic', html: ICONS[d.icon] }),
        h('span', { class: 'zr-card-txt' }, [h('b', { text: t(d.key) }), h('small', { text: subline(r, d) })])]),
      ['ringing', 'answered'].includes(r.status) ? null : h('button', { class: 'zr-card-act', type: 'button', text: t(d.missed || !d.out ? 'zr.callBack' : 'zr.again'), onclick: () => again(r, name) })].filter(Boolean));
    // its time above it, as in the sketch („დღეს, 21:45“); place() hides it for a call right after another
    const el = h('div', { class: 'zr-item' + (d.out ? ' out' : ''), 'data-call': r.id }, [h('div', { class: 'zr-when', text: when(r.created_at) }), box]);
    el.dataset.at = String(Date.parse(r.created_at));
    return el;
  }

  function details(r, me, name) {
    const d = describe(r, me), other = r.other || (r.caller === me ? r.callee : r.caller);
    PD.chatUI.sheet((box, close) => {
      box.classList.add('ms-sheet', 'zr-sheet');
      const line = (k, v) => v ? h('div', { class: 'zr-dl' }, [h('span', { text: t(k) }), h('b', { text: v })]) : null;
      box.append(h('div', { class: 'ms-sheet-head' }, [h('h2', { text: t('zr.details') })]),
        h('div', { class: 'zr-sheet-who' }, [face(r.other_avatar, name), h('div', {}, [h('b', { text: name || '—' }), h('small', { class: d.missed ? 'zr-red' : '', text: t(d.key) })])]),
        h('div', { class: 'zr-dls' }, [
          line('zr.type', t(r.video ? 'zr.video' : 'zr.audio')),
          line('zr.who', d.out ? t('zr.you') : name),
          line('zr.started', when(r.created_at)),
          line('zr.connected', r.connected_at ? clock(r.connected_at) : r.answered_at ? clock(r.answered_at) : ''),
          line('zr.ended', r.ended_at ? clock(r.ended_at) : ''),
          line('zr.duration', d.talked && r.status !== 'answered' ? duration(r.duration_s) : '')].filter(Boolean)),
        h('div', { class: 'zr-sheet-acts' }, [
          h('button', { class: 'btn primary', text: t(d.out && !d.missed ? 'zr.again' : 'zr.callBack'), onclick: () => { close(); again(r, name); } }),
          h('button', { class: 'btn', text: t('zr.chat'), onclick: () => { close(); PD.app.go('community', 'c:' + r.conversation_id + ':' + (name || '')); } }),
          other ? h('button', { class: 'btn', text: t('zr.profile'), onclick: () => { close(); PD.app.go('community', 'u:' + other); } }) : null,
          h('button', { class: 'btn quiet zr-del', text: t('zr.delete'), onclick: async () => {
            try { await C.db.rpc('call_hide', { call_refs: [r.id] }); close(); document.querySelectorAll('[data-call="' + CSS.escape(r.id) + '"]').forEach(x => x.remove()); PD.ui.toast(t('zr.deleted'), 3500); }
            catch (e) { PD.ui.toast(PD.community.util.err(e)); } } })].filter(Boolean)));
    });
  }

  /* ---------------- the calls of one chat, placed among its messages by time ---------------- */
  const inChat = conv => C.db.select('calls', { conversation_id: 'eq.' + conv, select: 'id,conversation_id,caller,callee,video,status,end_reason,created_at,answered_at,connected_at,ended_at,duration_s', order: 'created_at.desc', limit: '60' });
  /** msgs: the chat's scroller; its message rows carry data-at (ms) */
  function place(msgs, rows, me, name) {
    for (const r of rows || []) {
      const old = msgs.querySelector('[data-call="' + CSS.escape(r.id) + '"]'), el = card(r, me, name);
      if (old) { old.replaceWith(el); continue; }
      const at = Date.parse(r.created_at), next = [...msgs.querySelectorAll(':scope > [data-at]')].find(x => +x.dataset.at > at);
      if (next) next.before(el); else msgs.append(el);
    }
    msgs.querySelectorAll(':scope > .zr-item').forEach(el => { const prev = el.previousElementSibling; el.classList.toggle('near', !!prev && prev.classList.contains('zr-item') && Math.abs(+el.dataset.at - +prev.dataset.at) < 15 * 60000); });
  }

  /* ---------------- the page: community:calls ---------------- */
  function page(w) {
    const me = C.uid;
    let rows = [], filter = 'all', done = false, busy = false, failed = false;
    const q = h('input', { class: 'input cm-search', type: 'search', placeholder: t('zr.search'), 'aria-label': t('zr.search'), autocomplete: 'off' });
    const date = h('input', { class: 'input zr-date', type: 'date', 'aria-label': t('zr.before'), title: t('zr.before') });
    const chips = h('div', { class: 'zr-chips', role: 'tablist' });
    const list = h('div', { class: 'zr-list', role: 'list' }, PD.community.util.skRows(4));
    const more = h('button', { class: 'btn small zr-more', text: t('zr.more'), hidden: true, onclick: () => load(false) });
    w.classList.add('zr-page');
    w.append(h('div', { class: 'cm-top' }, [h('button', { class: 'pz-ic', 'aria-label': t('back'), html: PD.ic.back, onclick: () => PD.app.back('community') }), h('h1', { class: 'cm-h1', 'data-t': 'zr.title' }), h('span', { class: 'cm-spacer', 'aria-hidden': 'true' })]),
      h('div', { class: 'zr-tools' }, [h('label', { class: 'cm-sbox' }, [h('span', { html: ICONS.search }), q]), date]), chips, list, more);
    const FILTERS = { all: () => true, missed: r => describe(r, me).missed, in: r => !r.outgoing, out: r => !!r.outgoing, audio: r => !r.video, video: r => !!r.video };
    function paintChips() { chips.replaceChildren(...Object.keys(FILTERS).map(k => h('button', { role: 'tab', type: 'button', class: 'zr-chip' + (k === filter ? ' on' : '') + (k === 'missed' ? ' red' : ''), 'aria-selected': String(k === filter), text: t('zr.' + k), onclick: () => { filter = k; paintChips(); paint(); } }))); }
    function paint() {
      if (failed) return;
      const f = q.value.trim().toLowerCase(), shown = rows.filter(r => FILTERS[filter](r) && (!f || [(r.other_name || ''), (r.other_nick || '')].join(' ').toLowerCase().includes(f)));
      list.replaceChildren();
      if (!shown.length) { list.append(h('p', { class: 'muted cm-none', text: t(rows.length ? 'zr.noneF' : 'zr.none') })); return; }
      let day = '';
      for (const r of shown) {
        const d = describe(r, me), dl = new Date(r.created_at).toLocaleDateString(PD.i18n.locale, { weekday: 'long', month: 'long', day: 'numeric' });
        if (dl !== day) { list.append(h('div', { class: 'zr-day', text: dl })); day = dl; }
        const name = r.other_name || (r.other_nick ? '@' + r.other_nick : '—');
        const row = h('div', { class: 'zr-row' + (d.missed ? ' missed' : ''), role: 'listitem', 'data-call': r.id }, [
          h('button', { class: 'zr-row-face', type: 'button', 'aria-label': t('zr.profile'), onclick: () => PD.app.go('community', 'u:' + r.other) }, [face(r.other_avatar, name)]),
          h('button', { class: 'zr-row-main', type: 'button', onclick: () => details({ ...r, caller: r.outgoing ? me : r.other, callee: r.outgoing ? r.other : me }, me, name) }, [
            h('b', {}, [name, PD.staff.tag(r.other)]),
            h('small', {}, [h('span', { class: 'zr-row-ic', html: ICONS[d.icon] }), h('span', { text: t(d.key) + ' · ' + clock(r.created_at) + (d.talked && r.status !== 'answered' ? ' · ' + duration(r.duration_s) : '') })])]),
          h('button', { class: 'zr-row-call', type: 'button', 'aria-label': t('zr.callBack'), title: t('zr.callBack'), html: r.video ? ICONS.video : ICONS.phone, onclick: () => again(r, name) })]);
        list.append(row);
      }
    }
    async function load(reset) {
      if (busy) return; busy = true; more.disabled = true;
      try {
        const lastAt = !reset && rows.length ? rows[rows.length - 1].created_at : (date.value ? new Date(date.value + 'T23:59:59').toISOString() : null);
        const got = (await C.db.rpc('my_calls', { before: lastAt, lim: 50 })) || [];
        rows = reset ? got : rows.concat(got.filter(r => !rows.some(x => x.id === r.id)));
        done = got.length < 50; failed = false;
      } catch (e) {
        failed = true; list.replaceChildren(h('p', { class: 'muted cm-none', text: /my_calls|PGRST202|404/.test(String(e && (e.message + e.code))) ? t('zr.unavailable') : PD.community.util.err(e) }));
      } finally { busy = false; more.disabled = false; more.hidden = done || failed; paint(); }
    }
    q.oninput = paint; date.onchange = () => { rows = []; load(true); };
    paintChips(); load(true);
    const off = PD.bus.on('call.end', () => setTimeout(() => { if (w.isConnected) load(true); }, 1500));
    PD.pageScope()(off);
    PD.i18n.apply(w);
  }

  return { page, card, place, inChat, duration, describe, details, ICONS };
})();
