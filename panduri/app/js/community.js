/* =====================================================================
   Community: learners help each other.
   The video feed (social.js) is its one screen; behind its corners:
   conversations (1:1 messages) · friends · video call (WebRTC). Everything is stored on the
   app's server (Supabase) under row-level security: only the two people
   in a conversation can read it. Video and sound of a call go directly
   between the two devices; the server only passes the connection setup.
   ===================================================================== */
PD.i18n.add({
  'cm.agoM': ['{n} წთ', '{n}m'], 'cm.agoH': ['{n} სთ', '{n}h'], 'cm.agoD': ['{n} დღე', '{n}d'],
  'cm.title': ['საზოგადოება', 'Community'],
  'cm.chats': ['მესიჯები', 'Messages'], 'cm.noServer': ['საზოგადოებას სერვერი სჭირდება — როცა სერვერი დაემატება, აქ ერთმანეთს მისწერთ.', 'The community needs the server — once it is added you can message each other here.'],
  'cm.signin': ['მიმოწერისთვის საჭიროა ანგარიში.', 'Messaging needs an account.'], 'cm.noChats': ['მესიჯები ჯერ არ გაქვს. დაამატე მეგობარი და მიწერე.', 'No messages yet. Add a friend and write to them.'], 'cm.addFriends': ['მეგობრების დამატება', 'Add friends'],
  'cm.feed': ['ფიდი', 'Feed'], 'cm.friends': ['მეგობრები', 'Friends'], 'cm.attach': ['ფოტო, ვიდეო ან აუდიო', 'Photo, video or audio'], 'cm.react': ['რეაქცია', 'React'],
  'cm.mPhoto': ['📷 ფოტო', '📷 Photo'], 'cm.mVideo': ['🎬 ვიდეო', '🎬 Video'], 'cm.mAudio': ['🎵 აუდიო', '🎵 Audio'], 'cm.mPost': ['🔗 პოსტი', '🔗 A post'],
  'cm.needServer': ['ეს ნაწილი სერვერის განახლების შემდეგ ჩაირთვება.', 'This part switches on once the server has been updated.'], 'cm.textOnly': ['სერვერი ჯერ არ არის განახლებული: ფოტო, სტიკერი და GIF გაგზავნა მისი განახლების შემდეგ შეიძლება.', 'The server has not been updated yet: photos, stickers and GIFs can be sent once it is.'],
  'cm.mSticker': ['🪕 სტიკერი', '🪕 Sticker'], 'cm.mGif': ['GIF', 'GIF'],
  'cm.audioTip': ['აუდიოსთვის WAV საუკეთესო ხარისხია (რეკომენდებული), MP3 — ნორმალური. სხვა ფორმატებიც იტვირთება. ფაილი იგზავნება ისე, როგორც არის.', 'For audio, WAV is the best quality (recommended) and MP3 is fine. Other formats upload too. The file is sent as it is.'],
  'cm.write': ['მიწერა', 'Message'], 'cm.searchChats': ['ძებნა', 'Search'], 'cm.newChat': ['ახალი მესიჯი', 'New message'], 'cm.you': ['შენ', 'You'], 'cm.unread': ['{n} წაუკითხავი შეტყობინება', '{n} unread messages'], 'cm.type': ['დაწერე…', 'Write…'], 'cm.send': ['გაგზავნა', 'Send'],
  'cm.errGen': ['ახლა ვერ მოხერხდა — სცადე ცოტა ხანში თავიდან.', 'That didn’t work just now — try again in a moment.'], 'cm.delete': ['წაშლა', 'Delete'], 'cm.err': ['ვერ მოხერხდა: {e}', 'Could not complete: {e}'], 'cm.now': ['ახლა', 'now'], 'cm.needName': ['სხვებმა რომ გიპოვონ და იცოდნენ ვინ წერს, ჩაწერე შენი სახელი.', 'So others can find you and know who is writing, add your name.'], 'cm.yourName': ['შენი სახელი', 'Your name'], 'cm.save': ['შენახვა', 'Save'],
  'cl.video': ['ვიდეო ზარი', 'Video call'], 'cl.calling': ['ირეკება…', 'Calling…'], 'cl.incoming': ['{n} გირეკავს', '{n} is calling'], 'cl.accept': ['პასუხი', 'Answer'], 'cl.decline': ['უარყოფა', 'Decline'],
  'cl.ended': ['ზარი დასრულდა', 'Call ended'], 'cl.busy': ['ხაზი დაკავებულია', 'The line is busy'], 'cl.noAnswer': ['არ უპასუხა', 'No answer'], 'cl.mute': ['მიკროფონი', 'Microphone'], 'cl.cam': ['კამერა', 'Camera'], 'cl.hang': ['დასრულება', 'Hang up'],
  'cl.failed': ['დაკავშირება ვერ მოხერხდა — ზოგ ქსელში საჭიროა TURN სერვერი (პარამეტრებში).', 'Could not connect — some networks need a TURN server (in settings).'], 'cl.connected': ['დაკავშირებულია', 'Connected'], 'cl.connecting': ['უკავშირდება…', 'Connecting…'], 'cl.unstable': ['კავშირი შეწყდა — ვცდილობთ აღდგენას…', 'Connection lost — trying to reconnect…']
});
/* report · block · rules: Apple and Google refuse an app with chat that has none of these. The server enforces them (backend/supabase/migrations/…_moderation.sql). */
PD.i18n.add({
  'cm.reports': ['საჩივრები', 'Reports'], 'md.report': ['საჩივარი', 'Report'], 'md.block': ['დაბლოკვა', 'Block'], 'md.unblock': ['განბლოკვა', 'Unblock'], 'md.more': ['მეტი', 'More'],
  'md.why': ['რატომ გინდა საჩივარი?', 'Why are you reporting this?'], 'md.abuse': ['შეურაცხყოფა ან მუქარა', 'Insults or threats'], 'md.sexual': ['უხამსი შინაარსი', 'Sexual or obscene content'], 'md.spam': ['სპამი ან თაღლითობა', 'Spam or a scam'], 'md.danger': ['საშიში ქცევა', 'Something dangerous'], 'md.other': ['სხვა', 'Something else'],
  'md.sent': ['საჩივარი გაიგზავნა. მას ადმინისტრატორი განიხილავს.', 'Report sent. An administrator will review it.'],
  'md.blockQ': ['დაიბლოკოს {n}? ვეღარ მოგწერს, ვეღარ დაგირეკავს და მის ნაწერებს ვეღარ ნახავ.', 'Block {n}? They will not be able to message or call you, and you will no longer see what they write.'], 'md.done': ['დაიბლოკა.', 'Blocked.'], 'md.blockedList': ['დაბლოკილები', 'Blocked people'], 'md.noneBlocked': ['არავინ გყავს დაბლოკილი.', 'You have not blocked anyone.'],
  'md.rulesT': ['საზოგადოების წესები', 'Community rules'], 'md.rules': ['აქ არ დაიშვება შეურაცხყოფა, მუქარა, უხამსი შინაარსი, სპამი და სხვისი პირადი მონაცემების გავრცელება. ასეთ შინაარსს ვშლით, დამრღვევს კი საზოგადოებაში წერას ვუზღუდავთ. რასაც ასეთს ნახავ, გამოგვიგზავნე საჩივრით ან დაბლოკე ავტორი. შეზღუდვის გასაჩივრება და კონტაქტი: პარამეტრები › მომსახურების პირობები.', 'Insults, threats, obscene content, spam and sharing other people\u2019s private details are not allowed here. We remove such content and stop its author from posting. If you see any, report it or block its author. To appeal a restriction or contact us: Settings › Terms of Service.'], 'md.agree': ['ვეთანხმები', 'I agree'],
  'md.filtered': ['ამ ტექსტში აკრძალული სიტყვაა. შეცვალე და ისევ სცადე.', 'This text contains a word that is not allowed. Change it and try again.'], 'md.denied': ['ეს ვერ გაიგზავნება: ან დაბლოკილია, ან საზოგადოებაში წერა შეზღუდული გაქვს. თუ ეს შეცდომაა, გაასაჩივრე: პარამეტრები › მომსახურების პირობები › გასაჩივრება.', 'This cannot be sent: someone is blocked, or posting has been restricted for you. If this is a mistake, appeal it: Settings › Terms of Service › Appeals.'],
  'md.noReports': ['ღია საჩივრები არ არის.', 'No open reports.'], 'md.remove': ['შინაარსის წაშლა', 'Remove content'], 'md.ban': ['წაშლა და წერის აკრძალვა', 'Remove and ban'], 'md.dismiss': ['უარყოფა', 'Dismiss'],
  'md.open': ['ნახვა', 'Open'], 'md.gone': ['ეს უკვე წაშლილია ან შენთვის არ ჩანს.', 'This is already gone or is not visible to you.'], 'md.ownerOnly': ['საჩივრებს მხოლოდ ადმინისტრატორი ხედავს.', 'Only the administrator sees reports.'],
  'md.k.feed': ['ვიდეო', 'Video'], 'md.k.comment': ['კომენტარი', 'Comment'], 'md.k.message': ['მესიჯი', 'Message'], 'md.k.user': ['ანგარიში', 'Account'], 'md.k.post': ['პოსტი', 'Post'], 'md.k.reply': ['პასუხი', 'Reply']
});

PD.community = (() => {
  const h = PD.h, C = PD.cloud, ic = PD.ic;
  const FLAG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h13l-3 4 3 4H5"/></svg>';
  const CHEV = '<svg class="cm-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const MORE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
  const ago = iso => { const d = (Date.now() - new Date(iso).getTime()) / 60000; return d < 1 ? t('cm.now') : d < 60 ? t('cm.agoM', { n: Math.round(d) }) : d < 1440 ? t('cm.agoH', { n: Math.round(d / 60) }) : d < 10080 ? t('cm.agoD', { n: Math.round(d / 1440) }) : new Date(iso).toLocaleDateString(PD.i18n.locale); };
  // Georgian has no capitals in running text: toUpperCase() would turn „ნ“ into Mtavruli „Ნ“
  const initial = n => { const c = [...((n || '?').trim())][0] || '?'; return PD.esc(/[\u10A0-\u10FF\u1C90-\u1CBF]/.test(c) ? c : c.toUpperCase()); };
  // what the learner reads: no connection, no server, or a plain „try again" — never the server's own SQL text (that goes to the console)
  const err = e => {
    const c = e && e.code;
    if (c === 'offline') return t('au.offline');
    if (c === 'no-backend') return t('au.noBackend');
    if (e && /objectionable-content/.test(e.message)) return t('md.filtered');
    if (c === '42501') return t('md.denied');
    if (['PGRST202', 'PGRST205', '42703', '42P01', 'NOT_FOUND'].includes(c) || /Bucket not found|Requested function was not found/i.test((e && e.message) || '')) return t('cm.needServer');
    console.warn('community:', e);
    return t('cm.errGen');
  };
  /** the people this account has blocked; an empty set before the server has the moderation tables */
  async function blockedIds() { try { return new Set(((await C.moderation.blocks()) || []).map(b => b.id)); } catch (_) { return new Set(); } }
  function reportSheet(kind, id) {
    PD.ui.sheet((b, close) => {
      b.append(h('h2', { 'data-t': 'md.why' }), h('div', { class: 'cm-list' }, ['abuse', 'sexual', 'spam', 'danger', 'other'].map(r => h('button', { class: 'btn', 'data-t': 'md.' + r, onclick: async () => { try { await C.moderation.report(kind, id, r); close(); PD.ui.toast(t('md.sent'), 4000); } catch (e) { PD.ui.toast(err(e)); } } }))));
    });
  }
  function confirmBlock(id, name, done) { PD.ui.confirm(t('md.blockQ', { n: name || '—' }), async () => { try { await C.moderation.block(id); PD.ui.toast(t('md.done')); done && done(); } catch (e) { PD.ui.toast(err(e)); } }); }
  function userActions(id, name, done) {
    PD.ui.sheet((b, close) => {
      b.append(h('h2', { text: name || '—' }), h('div', { class: 'cm-list' }, [
        h('button', { class: 'btn', 'data-t': 'md.report', onclick: () => { close(); reportSheet('user', id); } }),
        h('button', { class: 'btn', 'data-t': 'md.block', onclick: () => { close(); confirmBlock(id, name, done); } })]));
    });
  }
  function blockedSheet(done) {
    PD.ui.sheet(b => {
      const list = h('div', { class: 'cm-list' });
      b.append(h('h2', { 'data-t': 'md.blockedList' }), list);
      async function load() {
        try {
          const rows = await C.moderation.blocks(); list.innerHTML = '';
          if (!rows || !rows.length) { list.appendChild(h('p', { class: 'muted', 'data-t': 'md.noneBlocked' })); PD.i18n.apply(list); return; }
          rows.forEach(r => list.appendChild(h('div', { class: 'cm-row' }, [h('b', { class: 'grow', text: r.name || '—' }), h('button', { class: 'btn small', 'data-t': 'md.unblock', onclick: async () => { try { await C.moderation.unblock(r.id); load(); done && done(); } catch (e) { PD.ui.toast(err(e)); } } })])));
          PD.i18n.apply(list);
        } catch (e) { list.textContent = err(e); }
      }
      load();
    });
  }
  // a video's excerpt on the server ends with its storage path: the owner reads only the caption
  const quote = r => { const s = String(r.excerpt || ''); return (r.kind === 'feed' ? s.replace(/^\[\w+\]\s?|\n[0-9a-f-]{36}\/\S+$/g, '') : s).trim(); };
  /** the reported thing itself: the video, the video's comments, the account */
  async function openReported(r) {
    if (r.kind === 'feed') return PD.app.go('community', 'p:' + r.item_id);
    if (r.kind === 'user') return PD.app.go('community', 'u:' + r.item_id);
    const row = r.kind === 'comment' ? ((await C.db.select('feed_comments', { id: 'eq.' + r.item_id, select: 'post_id' }).catch(() => null)) || [])[0] : null;
    if (row) return PD.app.go('community', 'p:' + row.post_id + ':comments');
    PD.ui.toast(t('md.gone'));
  }
  /** the open reports, only the owner's (the server checks: admin_open_reports / admin_resolve_report) */
  async function reports(box) {
    try {
      const rows = await C.moderation.reports(); box.innerHTML = '';
      if (!rows || !rows.length) { box.appendChild(h('p', { class: 'muted', 'data-t': 'md.noReports' })); PD.i18n.apply(box); return; }
      rows.forEach(r => {
        const act = decision => async () => { try { await C.moderation.resolve(r.id, decision); reports(box); } catch (e) { PD.ui.toast(err(e)); } };
        const what = ['feed', 'comment', 'message', 'user', 'post', 'reply'].includes(r.kind) ? 'md.k.' + r.kind : 'md.k.post', q = quote(r);
        box.appendChild(h('div', { class: 'cm-reply' }, [h('small', { text: t(what) + ' · ' + t('md.' + r.reason) + ' · ' + (r.reporter_name || '—') + ' → ' + (r.target_name || '—') + ' · ' + ago(r.created_at) }), q ? h('p', { text: q }) : null,
          h('div', { class: 'row' }, [['feed', 'comment', 'user'].includes(r.kind) ? h('button', { class: 'btn small primary', 'data-t': 'md.open', onclick: () => openReported(r) }) : null,
            h('button', { class: 'btn small', 'data-t': 'md.remove', onclick: act('remove') }), h('button', { class: 'btn small', 'data-t': 'md.ban', onclick: act('ban') }), h('button', { class: 'btn small quiet', 'data-t': 'md.dismiss', onclick: act('dismiss') })].filter(Boolean))].filter(Boolean)));
      });
      PD.i18n.apply(box);
    } catch (e) { box.textContent = err(e); }
  }
  /** the head of a screen behind the feed: back, and its name */
  const subHead = (key, more) => h('div', { class: 'cm-head cm-sub' }, [h('button', { class: 'pz-ic', 'aria-label': t('back'), html: ic.back, onclick: () => PD.app.back('community') }), h('b', { class: 'grow', 'data-t': key })].concat(more || []));
  /** The community is one screen: the video feed. Messages, friends and the saved videos open from its corners.
      param: null (the feed) · 'chats' · 'friends' · 'saved' · 'ff' (friends' videos) · 'c:<conversation>:<name>' · 'p:<post id>' · 'reports' (the owner's) */
  function page(w, param) {
    const own = PD.pageScope();
    const pg = document.getElementById('page'); if (pg) pg.classList.remove('fd-mode');
    const gate = (...kids) => w.append(h('div', { class: 'row' }, [h('button', { class: 'btn small backbtn', html: ic.back + '<span class="sr" data-t="back"></span>', onclick: () => PD.app.back('home') }), h('h1', { 'data-t': 'cm.title', style: 'margin:0' })]), ...kids);
    if (!C.configured) return gate(h('div', { class: 'cm-empty' }, [h('span', { class: 'cm-big', html: ic.chat }), h('p', { 'data-t': 'cm.noServer' })]));
    if (!C.session) return gate(h('div', { class: 'cm-empty' }, [h('span', { class: 'cm-big', html: ic.chat }), h('p', { 'data-t': 'cm.signin' }), h('button', { class: 'btn primary', 'data-t': 'pf.signin', onclick: () => PD.auth.open() })]));
    if (!PD.store.get('md.rules.' + C.uid, false)) return gate(h('div', { class: 'cm-name' }, [h('h2', { 'data-t': 'md.rulesT' }), h('p', { 'data-t': 'md.rules' }), h('button', { class: 'btn primary', 'data-t': 'md.agree', onclick: () => { PD.store.set('md.rules.' + C.uid, true); PD.app.render(); } })]));
    param = param == null ? '' : String(param);
    if (param.indexOf('c:') === 0) { const [, id, ...nm] = param.split(':'); return chatView(w, id, nm.join(':'), own); }
    if (param === 'calls') return PD.calls.page(w);
    if (!(C.profile && C.profile.display_name)) {
      const nm = h('input', { class: 'input', autocomplete: 'name', placeholder: t('cm.yourName'), 'aria-label': t('cm.yourName'), value: PD.account.profile.name || '' });
      return gate(h('div', { class: 'cm-name' }, [h('p', { 'data-t': 'cm.needName' }), h('div', { class: 'row' }, [nm, h('button', { class: 'btn primary', 'data-t': 'cm.save', onclick: async () => { const v = nm.value.trim(); if (!v) return nm.focus(); try { await C.db.update('profiles', { id: 'eq.' + C.uid }, { display_name: v }); await C.loadProfile(); PD.app.render(); } catch (e) { PD.ui.toast(PD.staff.reserved(e) ? t('adm.reserved') : err(e)); } } })])]));
    }
    if (param === 'reports') {   // the owner's open reports; a „new report" notification opens here
      const box = h('div', { class: 'cm-body' });
      w.append(h('div', { class: 'cm-top' }, [h('button', { class: 'pz-ic', 'aria-label': t('back'), html: ic.back, onclick: () => PD.app.back('community') }), h('h1', { class: 'cm-h1', 'data-t': 'cm.reports' }), h('span', { class: 'cm-spacer', 'aria-hidden': 'true' })]), box);
      if (C.isOwner) reports(box); else box.append(h('p', { class: 'muted', 'data-t': 'md.ownerOnly' }));
      PD.i18n.apply(w); return;
    }
    if (param === 'friends') {
      w.classList.add('cm-pg');
      const body = h('div', { class: 'cm-body fr' });
      w.append(h('div', { class: 'cm-top' }, [h('span', { class: 'cm-spacer', 'aria-hidden': 'true' }), h('h1', { class: 'cm-h1', 'data-t': 'cm.friends' }), h('button', { class: 'pz-ic', 'aria-label': t('cn.search'), html: ic.search, onclick: () => PD.app.go('community', 's') })]), body);
      PD.social.friends(body);
      const rk = PD.records && PD.records.communityBlock(); if (rk) body.after(rk);   // the week's best, champions, new records, friends' medals
      // the owner's reports first, with how many are open
      const rep = C.isOwner ? h('button', { class: 'cm-link', html: FLAG + '<span data-t="cm.reports"></span>' + CHEV, onclick: () => PD.app.go('community', 'reports') }) : null;
      if (rep) C.moderation.reports().then(rows => { const n = (rows || []).length; if (n) rep.insertBefore(h('i', { class: 'cm-dot', text: n > 99 ? '99+' : String(n) }), rep.lastElementChild); }).catch(() => {});
      w.append(h('div', { class: 'cm-links' }, [rep,
        PD.records ? h('button', { class: 'cm-link', html: PD.records.ICON.trophy + '<span data-t="rk.title"></span>' + CHEV, onclick: () => PD.records.go('board') }) : null,
        h('button', { class: 'cm-link', html: ic.video + '<span data-t="fd.friendsV"></span>' + CHEV, onclick: () => PD.app.go('community', 'ff') }),
        h('button', { class: 'cm-link', html: PD.social.IC.save + '<span data-t="fd.saved"></span>' + CHEV, onclick: () => PD.app.go('community', 'saved') }),
        PD.market ? h('button', { class: 'cm-link', html: PD.market.IC.tag + '<span data-t="mk.title"></span>' + CHEV, onclick: () => PD.app.go('market') }) : null,
        h('button', { class: 'cm-link', html: PD.social.IC.flag + '<span data-t="md.blockedList"></span>' + CHEV, onclick: () => blockedSheet() })].filter(Boolean)));
      return;
    }
    if (!C.profile.nickname) return gate(PD.social.nickCard(true));
    if (param === 'chats') return inbox(w);
    // the community's own places (cmprofile.js): profiles, search, a hashtag, the activity
    if (param === 'me' || param.indexOf('u:') === 0 || param[0] === '@') return PD.cmp.profile(w, param, own);
    if (param === 's' || param.indexOf('s:') === 0) return PD.cmp.search(w, param.slice(2), own);
    if (param.indexOf('t:') === 0) return PD.cmp.tagPage(w, param.slice(2), own);
    if (param === 'activity') return PD.cmp.activity(w);
    if (param.indexOf('l:') === 0) {   // a profile's or a search's list as a feed: l:<tab>:<target or ->:<first>:<term>
      const [, tab, target, first, ...term] = param.split(':');
      w.innerHTML = ''; if (pg) pg.classList.add('fd-mode');
      const box = h('div', { class: 'fd' }); w.append(box);
      return PD.social.feed(box, own, { list: { tab, target: target && target !== '-' ? target : null, off: Math.max(0, +first || 0), term: term.join(':') || null } });
    }
    // everything else is the feed, edge to edge
    w.innerHTML = ''; if (pg) pg.classList.add('fd-mode');
    const box = h('div', { class: 'fd' }); w.append(box);
    const post = /^p:(\d+)(:comments)?$/.exec(param);
    PD.social.feed(box, own, post ? { one: +post[1], comments: !!post[2] } : param === 'saved' ? { saved: true } : param === 'ff' ? { friends: true } : null);
  }
  /** someone seen in the last five minutes counts as here now (the server's own last_seen, nothing guessed) */
  const online = iso => !!iso && Date.now() - new Date(iso).getTime() < 5 * 60000;
  const face = (url, name, on, cls) => h('span', { class: 'cm-face' + (cls ? ' ' + cls : '') + (on ? ' cm-on' : '') }, [h('span', { class: 'avatar', html: url ? '<img alt="" src="' + PD.esc(url) + '">' : initial(name) })]);
  const openChat = async (uid, name) => { try { const c = await C.chat.open(uid); PD.app.go('community', 'c:' + c + ':' + (name || '')); } catch (e) { PD.ui.toast(err(e)); } };
  const skRows = n => Array.from({ length: n }, () => h('div', { class: 'cm-crow sk', 'aria-hidden': 'true' }, [h('i', { class: 'sk-dot big' }), h('span', { class: 'grow' }, [h('i', { class: 'sk-line w40' }), h('i', { class: 'sk-line w70' })])]));
  /** messages, as in a messaging app: the title, a search, friends to start a chat with, the conversations */
  function inbox(w) {
    const q = h('input', { class: 'input cm-search', type: 'search', placeholder: t('cm.searchChats'), 'aria-label': t('cm.searchChats'), autocomplete: 'off' });
    const strip = h('div', { class: 'cm-strip', role: 'list' }), list = h('div', { class: 'cm-clist', role: 'list' }, skRows(4));
    const newB = h('button', { class: 'pz-ic', 'aria-label': t('cm.newChat'), title: t('cm.newChat'), html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>', onclick: () => pickFriend() });
    const callsB = h('button', { class: 'pz-ic cm-calls-b', 'aria-label': t('zr.title'), title: t('zr.title'), html: PD.calls.ICONS.phone, onclick: () => PD.app.go('community', 'calls') });
    w.append(h('div', { class: 'cm-top' }, [callsB, h('h1', { class: 'cm-h1', 'data-t': 'cn.inbox' }), newB]));
    PD.cmp.inboxSeg(w, 'chats');
    w.classList.add('cm-inbox', 'cm-pg');
    w.append(h('label', { class: 'cm-sbox' }, [h('span', { html: ic.search }), q]), strip);
    let rows = [], friends = [], restricted = new Set(), showRestricted = false;
    const restrictedButton = h('button', { class:'btn small quiet ms-inbox-filter', hidden:true, text:t('ms.restricted'), onclick:()=>{showRestricted=!showRestricted;restrictedButton.textContent=t(showRestricted?'cm.chats':'ms.restricted');paint();} });
    w.append(h('div', { class: 'cm-chat-list-head' }, [h('h3', { class: 'cm-lab', 'data-t': 'cm.chats' }), restrictedButton]), list);
    function paint() {
      const f = q.value.trim().toLowerCase(), hit = r => !f || [(r.other_name || ''), (r.other_nick || '')].join(' ').toLowerCase().includes(f);
      list.innerHTML = '';
      const shown = rows.filter(r => hit(r) && restricted.has(r.id) === showRestricted);
      if (!rows.length) { list.appendChild(h('div', { class: 'cm-empty' }, [h('span', { class: 'cm-big', html: ic.chat }), h('p', { 'data-t': 'cm.noChats' }), h('button', { class: 'btn primary', 'data-t': friends.length ? 'cm.newChat' : 'cm.addFriends', onclick: () => friends.length ? pickFriend() : PD.app.go('community', 'friends') })])); PD.i18n.apply(list); return; }
      if (!shown.length) { list.appendChild(h('p', { class: 'muted cm-none', 'data-t': 'fr.notFound' })); PD.i18n.apply(list); return; }
      const seen = new Map(friends.map(x => [x.id, x.last_seen]));
      shown.forEach(r => {
        const what = r.last_body || (r.last_kind ? t({ file:'ms.file', photo: 'cm.mPhoto', video: 'cm.mVideo', audio: 'cm.mAudio', post: 'cm.mPost', sticker: 'cm.mSticker', gif: 'cm.mGif' }[r.last_kind] || 'cm.mPost') : '');
        list.appendChild(h('button', { class: 'cm-crow' + (r.unread ? ' new' : ''), role: 'listitem', onclick: () => PD.app.go('community', 'c:' + r.id + ':' + (r.other_name || r.other_nick || '')) }, [
          r.other ? h('span', { class: 'cm-toprof', title: t('ms.viewProfile'), onclick: e => { e.stopPropagation(); PD.app.go('community', 'u:' + r.other); } }, [face(r.other_avatar, r.other_name || r.other_nick, online(seen.get(r.other)))]) : face(r.other_avatar, r.other_name || r.other_nick, online(seen.get(r.other))),   // the photo opens the profile, the row the chat
          h('span', { class: 'grow' }, [h('b', {}, [r.other_name || (r.other_nick ? '@' + r.other_nick : '—'), PD.staff.tag(r.other)]), h('small', {}, [h('span', { class: 'cm-last', text: (r.last_sender === C.uid ? t('cm.you') + ': ' : '') + what.replace(/:(panduri|doli|salamuri):/g, (_, name) => t('ck.' + name)) }), h('span', { class: 'cm-ago', text: ' · ' + ago(r.last_at) })])]),
          r.unread ? h('i', { class: 'cm-udot', 'aria-label': t('cm.unread', { n: r.unread }) }) : h('span', { class: 'cm-cam', 'aria-hidden': 'true', html: ic.chevron })]));
        holdToPeek(list.lastChild, () => peekRow(r));
      });
      PD.i18n.apply(list); PD.motion && PD.motion.reveal(list, 0);
    }
    function paintStrip() {
      strip.innerHTML = '';
      const fr = friends.filter(x => x.relation === 'friend');
      strip.hidden = !fr.length; if (!fr.length) return;
      fr.slice().sort((a, b) => (online(b.last_seen) - online(a.last_seen))).slice(0, 20).forEach(x => {
        const nm = x.display_name || '@' + x.nickname;
        strip.appendChild(h('button', { class: 'cm-pal', role: 'listitem', onclick: () => openChat(x.id, nm) }, [face(x.avatar_url, nm, online(x.last_seen), 'cm-ringed'), h('small', { text: (x.display_name || x.nickname || '').split(' ')[0] })]));
        holdToPeek(strip.lastChild, async () => { try { const c = await C.chat.open(x.id), r = rows.find(y => y.id === c); PD.messenger.peek(c, { name: nm, avatar: x.avatar_url, other: x.id, unread: r && r.unread, group: false }, reload); } catch (e) { PD.ui.toast(err(e)); } });
      });
      PD.motion && PD.motion.reveal(strip, 0);
    }
    function pickFriend() {
      const fr = friends.filter(x => x.relation === 'friend');
      PD.ui.sheet((b, close) => {
        b.append(h('h2', { 'data-t': 'cm.newChat' }), h('button', {class:'btn small',text:t('ms.group'),onclick:()=>{close();PD.messenger.createGroup();}}));
        if (!fr.length) { b.append(h('p', { class: 'muted', 'data-t': 'fd.noFriendsYet' }), h('button', { class: 'btn primary', 'data-t': 'cm.addFriends', onclick: () => { close(); PD.app.go('community', 'friends'); } })); return; }
        b.append(h('div', { class: 'cm-clist' }, fr.map(x => { const nm = x.display_name || '@' + x.nickname; return h('button', { class: 'cm-crow', onclick: () => { close(); openChat(x.id, nm); } }, [face(x.avatar_url, nm, online(x.last_seen)), h('span', { class: 'grow' }, [h('b', {}, [nm, PD.staff.tag(x.id)]), h('small', { text: '@' + (x.nickname || '') })])]); })));
      });
    }
    q.addEventListener('input', paint);
    /** a held chat (or a right click): the mini chat over the list; a plain tap still opens the chat */
    function holdToPeek(el, peek) {
      let tm = 0, at = null, fired = false;
      const stop = () => { clearTimeout(tm); el.classList.remove('cm-pressing'); };
      el.addEventListener('pointerdown', e => { if (e.button) return; fired = false; at = { x: e.clientX, y: e.clientY }; stop(); el.classList.add('cm-pressing');
        tm = setTimeout(() => { fired = true; el.classList.remove('cm-pressing'); peek(); }, 500); });
      el.addEventListener('pointermove', e => { if (at && Math.hypot(e.clientX - at.x, e.clientY - at.y) > 10) stop(); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => el.addEventListener(k, stop));
      el.addEventListener('click', e => { if (fired) { fired = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
      el.addEventListener('contextmenu', e => { e.preventDefault(); stop(); fired = false; peek(); });
    }
    const peekRow = r => PD.messenger.peek(r.id, { name: r.other_name || (r.other_nick ? '@' + r.other_nick : '—'), avatar: r.other_avatar, other: r.other || null, unread: r.unread, group: !r.other }, reload);
    async function reload() { try { const all = await C.chat.list(); const hidden = await blockedIds(); rows = (all || []).filter(r => !hidden.has(r.other)); PD.store.set('cm.unread', rows.reduce((a, r) => a + (r.unread || 0), 0)); paint(); } catch (_) {} }
    (async () => {
      try {
        const [all, hidden, fr, settings] = await Promise.all([C.chat.list(), blockedIds(), C.social.friends().catch(() => []), C.chat.preferences().catch(() => [])]);
        restricted = new Set(settings.filter(p => p.restricted).map(p => p.conversation_id));
        restrictedButton.hidden = !restricted.size;
        rows = (all || []).filter(r => !hidden.has(r.other)); friends = fr || [];
        PD.store.set('cm.unread', rows.reduce((a, r) => a + (r.unread || 0), 0));
        paintStrip(); paint();
      } catch (e) { list.innerHTML = ''; list.appendChild(h('p', { class: 'muted', text: err(e) })); }
    })();
  }
  function chatView(w, id, name, own) {
    return PD.messenger.view(w, id, name, own);
  }

  return { page, util: { err, ago, initial, reportSheet, confirmBlock, userActions, blockedSheet, skRows } };
})();

/* 1:1 audio/video calling. Media stays peer-to-peer; call IDs isolate signalling. */
PD.call = (() => {
  const h=PD.h,C=PD.cloud,ic=PD.ic;
  let cur=null,starting=false,ringPoll=0,ringMark=null,incoming=null,checkingRing=false;
  const ice=()=>{const servers=[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}];if(PD.CONFIG?.turn?.urls)servers.push(PD.CONFIG.turn);return servers;};
  const label=(b,key,on)=>{b.setAttribute('aria-label',t(key));b.title=t(key);if(on!=null)b.setAttribute('aria-pressed',String(on));};
  function tone(){let ctx=null,timer=0;try{ctx=new(window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});const pulse=()=>{if(ctx.state!=='running')return;for(let i=0;i<2;i++){const at=ctx.currentTime+i*.48,o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=i?620:480;g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.025,at+.03);g.gain.exponentialRampToValueAtTime(.0001,at+.3);o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+.34);o.onended=()=>{o.disconnect();g.disconnect();};}};pulse();timer=setInterval(pulse,3000);}catch(_){}return()=>{clearInterval(timer);if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{});};}
  function session(conv,name,role,after,video,callId){
    const root=h('div',{class:'call',role:'dialog','aria-modal':'true','aria-label':t(video?'cl.video':'cl.audio')});
    const remote=h('video',{class:'call-r',autoplay:true,playsinline:true}),local=h('video',{class:'call-l',autoplay:true,playsinline:true,muted:true});local.muted=true;
    const avatar=h('span',{class:'call-avatar',text:[...(name||'?')][0]});C.chat.state(conv).then(s=>{const o=s?.members?.find(m=>m.id===s.other);if(o?.avatar)avatar.replaceChildren(h('img',{src:o.avatar,alt:''}));}).catch(()=>{});const status=h('small',{text:t(role==='caller'?'cl.calling':'cl.connecting')}),clock=h('time',{class:'call-clock'});
    const play=h('button',{class:'btn call-play',text:t('cl.play'),hidden:true});
    const bMic=h('button',{class:'call-b',html:ic.mic}),bCam=h('button',{class:'call-b',html:ic.video}),bFlip=h('button',{class:'call-b',html:PD.messenger.icons.flip}),bFull=h('button',{class:'call-b',html:PD.messenger.icons.full}),bEnd=h('button',{class:'call-b end',html:ic.hangup});
    const bShare=h('button',{class:'call-b',html:PD.messenger.icons.full}),bDevices=h('button',{class:'call-b',html:PD.messenger.icons.more}),bPip=h('button',{class:'call-b',html:PD.messenger.icons.video||ic.video});
    label(bShare,'cl.shareScreen',false);label(bDevices,'cl.devices');label(bPip,'cl.pip');bShare.hidden=typeof navigator.mediaDevices.getDisplayMedia!=='function';bPip.hidden=!document.pictureInPictureEnabled;bPip.disabled=true;
    const quality=h('span',{class:'call-quality',text:''}),peerNotice=h('small',{class:'call-peer-note'});
    label(bMic,'cl.muteAction',false);label(bCam,video?'cl.camOff':'cl.camOn',!video);label(bFlip,'cl.flip');label(bFull,'cl.fullscreen');label(bEnd,'cl.hang');
    root.append(remote,avatar,local,play,h('div',{class:'call-st'},[h('b',{text:name||'—'}),status,clock,quality,peerNotice]),h('div',{class:'call-bar'},[bMic,bCam,bFlip,bShare,bPip,bFull,bDevices,bEnd]));document.body.append(root);
    const pc=new RTCPeerConnection({iceServers:ice()}),stream=new MediaStream(),remoteStream=new MediaStream();remote.srcObject=remoteStream;local.srcObject=stream;
    const self={conv,pc,stream,ended:false,last:after||0,ready:false,outIce:[],inIce:[],video,callId,timer:0,noAnswer:0,drop:0,clockTimer:0,started:0,facing:'user',switching:false,role,sharing:null,peerVideo:null,restarts:0,restarting:false,statsTimer:0,lowData:false,deviceSheet:null};cur=self;
    const trans=role==='caller'?{audio:pc.addTransceiver('audio',{direction:'sendrecv'}),video:pc.addTransceiver('video',{direction:'sendrecv'})}:{};
    function state(key){if(!self.ended)status.textContent=t(key);}
    let channel=null;
    function mediaState(){return {kind:'media',mic:stream.getAudioTracks().some(t=>t.enabled),video:!!self.sharing||stream.getVideoTracks().some(t=>t.enabled),share:!!self.sharing};}
    function sendMedia(){if(channel?.readyState==='open')channel.send(JSON.stringify(mediaState()));}
    function bindChannel(dc){channel=dc;dc.onopen=sendMedia;dc.onmessage=e=>{try{if(typeof e.data!=='string'||e.data.length>300)return;const data=JSON.parse(e.data);if(data.kind!=='media'||typeof data.mic!=='boolean'||typeof data.video!=='boolean')return;self.peerVideo=data.video;peerNotice.textContent=!data.mic?t('cl.peerMuted'):data.share?t('cl.sharing'):!data.video?t('cl.peerCameraOff'):'';paintRemote();}catch(_){}};}
    pc.ondatachannel=e=>bindChannel(e.channel);if(role==='caller')bindChannel(pc.createDataChannel('controls'));
    const send=(kind,payload={})=>C.signal.send(conv,kind,{...payload,call:callId});
    async function flushRemote(){if(!pc.remoteDescription)return;for(const c of self.inIce.splice(0))try{await pc.addIceCandidate(c);}catch(_){} }
    self.flush=()=>{self.ready=true;self.outIce.splice(0).forEach(c=>send('ice',c).catch(()=>{}));};
    pc.onicecandidate=e=>{if(self.ended||!e.candidate)return;const c=e.candidate.toJSON();if(self.ready)send('ice',c).catch(()=>{});else self.outIce.push(c);};
    function paintRemote(){const visible=self.peerVideo!==false&&remoteStream.getVideoTracks().some(t=>!t.muted&&t.readyState==='live');root.classList.toggle('has-remote-video',visible);bPip.disabled=!visible;}
    pc.ontrack=e=>{if(!remoteStream.getTracks().includes(e.track))remoteStream.addTrack(e.track);e.track.onunmute=e.track.onmute=e.track.onended=paintRemote;paintRemote();remote.play().then(()=>play.hidden=true).catch(()=>{if(!self.ended)play.hidden=false;});};
    play.onclick=()=>remote.play().then(()=>play.hidden=true).catch(()=>{});
    pc.onconnectionstatechange=()=>{clearTimeout(self.drop);if(self.ended)return;
      if(pc.connectionState==='connected'){clearTimeout(self.noAnswer);self.restarting=false;self.restarts=0;state('cl.connected');if(!self.reported){self.reported=true;C.db.rpc('call_connected',{call_ref:callId}).catch(()=>{});self.alive=setInterval(()=>{if(!self.ended)C.db.rpc('call_alive',{call_ref:callId}).catch(()=>{});},30000);}self.silence?.();self.silence=null;sendMedia();if(!self.statsTimer)self.statsTimer=setInterval(networkStats,4000);if(!self.started){self.started=Date.now();self.clockTimer=setInterval(()=>{const s=Math.floor((Date.now()-self.started)/1000);clock.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');},1000);}}
      else if(pc.connectionState==='connecting')state('cl.connecting');
      else if(pc.connectionState==='disconnected'){state('cl.unstable');self.drop=setTimeout(()=>{if(!self.ended&&pc.connectionState!=='connected')finish('cl.failed',true,'failed');},12000);if(role==='caller')restart();}
      else if(pc.connectionState==='failed'){state('cl.reconnecting');if(role==='caller'&&self.restarts<2){restart();self.drop=setTimeout(()=>{if(!self.ended&&pc.connectionState!=='connected')finish('cl.failed',true,'failed');},16000);}else if(role==='callee'){self.drop=setTimeout(()=>{if(!self.ended&&pc.connectionState!=='connected')finish('cl.failed',true,'failed');},16000);}else finish('cl.failed',true,'failed');}
      else if(pc.connectionState==='closed')end(false);
    };
    async function networkStats(){try{const stats=await pc.getStats();if(self.ended)return;let rtt=null,lost=0,received=0;stats.forEach(row=>{if(row.type==='candidate-pair'&&row.state==='succeeded'&&row.currentRoundTripTime!=null)rtt=row.currentRoundTripTime;if(row.type==='inbound-rtp'){lost+=Math.max(0,row.packetsLost||0);received+=row.packetsReceived||0;}});if(rtt==null&&!received)return;const weak=rtt>.35||lost/Math.max(1,lost+received)>.06;quality.textContent=t(weak?'cl.weak':'cl.good')+(rtt==null?'':' · '+Math.round(rtt*1000)+' ms');quality.classList.toggle('weak',weak);}catch(_){}}
    async function restart(){if(self.ended||self.restarting||pc.signalingState!=='stable')return;self.restarting=true;self.restarts++;state('cl.reconnecting');try{const offer=await pc.createOffer({iceRestart:true});if(self.ended)return;await pc.setLocalDescription(offer);await send('offer',{type:offer.type,sdp:offer.sdp});}catch(_){self.restarting=false;}}
    async function attach(media){if(self.ended){media.getTracks().forEach(t=>t.stop());return false;}for(const track of media.getTracks()){if(trans[track.kind])await trans[track.kind].sender.replaceTrack(track);if(self.ended){media.getTracks().forEach(t=>t.stop());return false;}stream.addTrack(track);}return true;}
    self.open=async()=>{const iceRequest=C.signal.ice?C.signal.ice(conv).then(config=>{if(!self.ended&&Array.isArray(config?.iceServers)&&config.iceServers.length)pc.setConfiguration({iceServers:[...ice(),...config.iceServers]});}).catch(()=>{}):Promise.resolve();const media=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:video?{facingMode:'user',width:{ideal:1280},height:{ideal:720}}:false});try{if(!await attach(media))return false;await iceRequest;if(self.ended)return false;}catch(e){media.getTracks().forEach(t=>t.stop());throw e;}paintCamera();sendMedia();return true;};
    function paintCamera(){const on=stream.getVideoTracks().some(t=>t.enabled&&t.readyState==='live');local.hidden=!on&&!self.sharing;bCam.classList.toggle('off',!on);label(bCam,on?'cl.camOff':'cl.camOn',!on);bFlip.disabled=!on||!!self.sharing;root.classList.toggle('has-local-video',on||!!self.sharing);sendMedia();}
    bMic.onclick=()=>{const track=stream.getAudioTracks()[0];if(!track)return;track.enabled=!track.enabled;bMic.classList.toggle('off',!track.enabled);label(bMic,track.enabled?'cl.muteAction':'cl.unmute',!track.enabled);sendMedia();};
    bCam.onclick=async()=>{if(self.switching)return;const track=stream.getVideoTracks()[0];if(track){track.enabled=!track.enabled;paintCamera();return;}self.switching=true;bCam.disabled=true;try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'},audio:false});try{await attach(s);}catch(e){s.getTracks().forEach(t=>t.stop());throw e;}paintCamera();}catch(e){if(!self.ended)PD.ui.toast(t('cl.permission'));}finally{self.switching=false;bCam.disabled=false;}};
    bFlip.onclick=async()=>{if(self.switching||self.ended)return;self.switching=true;bFlip.disabled=true;const facing=self.facing==='user'?'environment':'user';let replacement=null;try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{exact:facing}},audio:false});replacement=s.getVideoTracks()[0];if(self.ended){replacement.stop();return;}await trans.video.sender.replaceTrack(replacement);const old=stream.getVideoTracks();old.forEach(t=>{stream.removeTrack(t);t.stop();});stream.addTrack(replacement);self.facing=facing;local.style.transform=facing==='user'?'scaleX(-1)':'none';}catch(e){replacement?.stop();if(!self.ended)PD.ui.toast(t('ms.cameraError'));}finally{self.switching=false;paintCamera();}};
    async function stopShare(){const shared=self.sharing;if(!shared)return;self.sharing=null;shared.getTracks().forEach(t=>t.stop());if(!self.ended){await trans.video?.sender.replaceTrack(stream.getVideoTracks()[0]||null);local.srcObject=stream;local.style.transform=self.facing==='user'?'scaleX(-1)':'none';label(bShare,'cl.shareScreen',false);bShare.classList.remove('on');paintCamera();}}
    bShare.onclick=async()=>{if(self.sharing){await stopShare();return;}if(self.switching||self.ended)return;self.switching=true;bShare.disabled=true;let display=null;try{display=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:15,max:30}},audio:false});if(self.ended){display.getTracks().forEach(t=>t.stop());return;}await trans.video.sender.replaceTrack(display.getVideoTracks()[0]);if(self.ended){display.getTracks().forEach(t=>t.stop());return;}self.sharing=display;display.getVideoTracks()[0].onended=()=>stopShare().catch(()=>{});local.srcObject=display;local.hidden=false;local.style.transform='none';label(bShare,'cl.stopShare',true);bShare.classList.add('on');paintCamera();}catch(e){display?.getTracks().forEach(t=>t.stop());if(!self.ended&&e.name!=='NotAllowedError'&&e.name!=='AbortError')PD.ui.toast(t('cl.screenError'));}finally{self.switching=false;bShare.disabled=false;}};
    bPip.onclick=async()=>{try{if(document.pictureInPictureElement===remote)await document.exitPictureInPicture();else await remote.requestPictureInPicture();}catch(_){}};
    bDevices.onclick=()=>{self.deviceSheet?.();self.deviceSheet=PD.chatUI.sheet((box,close)=>{box.classList.add('ms-sheet','call-device-sheet');let disposed=false;box.append(h('div',{class:'ms-sheet-head'},[h('h2',{text:t('cl.devices')}),h('button',{class:'ms-icon','aria-label':t('ck.close'),html:ic.close,onclick:close})]));const list=h('div',{class:'call-device-list'});box.append(list);navigator.mediaDevices.enumerateDevices().then(devices=>{if(disposed)return;for(const[kind,key]of [['audioinput','cl.microphone'],['videoinput','cl.camera'],...(remote.setSinkId?[['audiooutput','cl.output']]:[])]){const choices=devices.filter(d=>d.kind===kind);if(!choices.length)continue;const select=h('select',{class:'input','aria-label':t(key)},choices.map((d,i)=>h('option',{value:d.deviceId,text:d.label||t('cl.device',{n:i+1})})));const active=kind==='audioinput'?stream.getAudioTracks()[0]:stream.getVideoTracks()[0];select.value=kind==='audiooutput'?remote.sinkId||'default':active?.getSettings().deviceId||choices[0].deviceId;select.disabled=kind==='videoinput'&&!!self.sharing;select.onchange=async()=>{select.disabled=true;let media=null;try{if(kind==='audiooutput')await remote.setSinkId(select.value);else{const type=kind==='audioinput'?'audio':'video',old=stream.getTracks().filter(t=>t.kind===type);media=await navigator.mediaDevices.getUserMedia({[type]:{deviceId:{exact:select.value}},[type==='audio'?'video':'audio']:false});if(self.ended||disposed){media.getTracks().forEach(t=>t.stop());return;}const track=media.getTracks()[0];track.enabled=old[0]?.enabled??true;await trans[type].sender.replaceTrack(track);if(self.ended){track.stop();return;}old.forEach(t=>{stream.removeTrack(t);t.stop();});stream.addTrack(track);local.srcObject=stream;paintCamera();}}catch(_){media?.getTracks().forEach(t=>t.stop());if(!disposed)PD.ui.toast(t('cl.mediaError'));}finally{if(!disposed)select.disabled=false;}};list.append(h('label',{class:'call-device-row'},[h('span',{text:t(key)}),select]));}}).catch(()=>{if(!disposed)list.append(h('p',{text:t('cl.mediaError')}));});
      const low=h('input',{type:'checkbox',role:'switch','aria-label':t('cl.lowData')});low.checked=self.lowData;low.onchange=async()=>{low.disabled=true;try{const sender=trans.video?.sender;if(sender){const params=sender.getParameters();if(!params.encodings?.length)params.encodings=[{}];params.encodings[0].maxBitrate=low.checked?250000:1500000;params.encodings[0].maxFramerate=low.checked?15:30;await sender.setParameters(params);}self.lowData=low.checked;}catch(_){low.checked=self.lowData;PD.ui.toast(t('cl.mediaError'));}finally{low.disabled=false;}};box.append(h('label',{class:'ms-setting ms-switch'},[h('span',{text:t('cl.lowData')}),low]));return()=>{disposed=true;self.deviceSheet=null;};});};
    bFull.hidden=!root.requestFullscreen;bFull.onclick=async()=>{try{if(document.fullscreenElement===root)await document.exitFullscreen();else await root.requestFullscreen();}catch(_){} };
    bEnd.onclick=()=>end(true);const pagehide=()=>end(true);window.addEventListener('pagehide',pagehide);self.layer=PD.layers.push(()=>end(true));
    function finish(key,notify,reason){if(self.ended)return;status.textContent=t(key);end(notify,true,reason);}
    // reason (the server keeps it with the call): failed, timeout; none for an ordinary hang-up
    function end(notify,linger=false,reason){if(self.ended)return;self.ended=true;clearInterval(self.alive);clearTimeout(self.timer);clearTimeout(self.noAnswer);clearTimeout(self.drop);clearInterval(self.clockTimer);clearInterval(self.statsTimer);self.silence?.();self.deviceSheet?.();self.sharing?.getTracks().forEach(t=>t.stop());if(document.pictureInPictureElement===remote)document.exitPictureInPicture().catch(()=>{});window.removeEventListener('pagehide',pagehide);PD.layers.done(self.layer);if(notify)send('end',reason?{reason}:{}).catch(()=>{});PD.bus.emit('call.end',{conv,call:callId});PD.nativeCall?.ended(callId);pc.close();stream.getTracks().forEach(t=>t.stop());remoteStream.getTracks().forEach(t=>t.stop());local.srcObject=remote.srcObject=null;if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});if(cur===self)cur=null;setTimeout(()=>root.remove(),linger?1200:0);}
    async function poll(){if(self.ended)return;try{const rows=await C.signal.since(conv,self.last);for(const r of rows||[]){if(self.ended)return;if(r.sender===C.uid||r.payload?.call&&r.payload.call!==callId){self.last=Math.max(self.last,r.id);continue;}
      if(r.kind==='offer'){await pc.setRemoteDescription({type:r.payload.type,sdp:r.payload.sdp});
        // The callee binds tracks to the offered transceivers. Creating a second
        // set before the offer would leave its senders outside the negotiated SDP.
        for(const tr of pc.getTransceivers()){const kind=tr.receiver.track.kind;trans[kind]=tr;tr.direction='sendrecv';await tr.sender.replaceTrack(kind==='video'&&self.sharing?self.sharing.getVideoTracks()[0]:stream.getTracks().find(t=>t.kind===kind)||null);}
        await flushRemote();const answer=await pc.createAnswer();await pc.setLocalDescription(answer);await send('answer',{type:answer.type,sdp:answer.sdp});self.flush();}
      else if(r.kind==='answer'&&pc.signalingState==='have-local-offer'){await pc.setRemoteDescription({type:r.payload.type,sdp:r.payload.sdp});await flushRemote();}
      else if(r.kind==='ice'){const candidate={...r.payload};delete candidate.call;if(pc.remoteDescription)try{await pc.addIceCandidate(candidate);}catch(_){}else self.inIce.push(candidate);}
      else if(r.kind==='end'||r.kind==='busy'){finish(r.kind==='busy'?'cl.busy':'cl.ended',false);return;}
      self.last=Math.max(self.last,r.id);
    }}catch(e){if(!self.ended&&pc.connectionState!=='connected')state('cl.connecting');}if(!self.ended)self.timer=setTimeout(poll,800);}
    self.end=end;self.poll=poll;self.send=send;self.ring=()=>{if(!self.ended)self.silence=tone();};self.fail=reason=>finish(reason==='timeout'?'cl.noAnswer':'cl.failed',true,reason||'failed');paintCamera();return self;
  }
  async function start(conv,name,video=true){if(cur||starting)return;if(!window.RTCPeerConnection||!navigator.mediaDevices?.getUserMedia){PD.ui.toast(t('cl.unavailable'));return;}starting=true;let s;try{if(PD.practice.active)PD.practice.close(true);const rows=await C.signal.since(conv,0);const call=crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);s=session(conv,name,'caller',rows.at(-1)?.id||0,video,call);if(!await s.open())return;await s.send('ring',{name:PD.account.profile.name||'',video});if(s.ended)return;s.ring();const offer=await s.pc.createOffer();await s.pc.setLocalDescription(offer);await s.send('offer',{type:offer.type,sdp:offer.sdp});s.flush();s.noAnswer=setTimeout(()=>{if(!s.ended&&!s.pc.currentRemoteDescription){s.fail('timeout');PD.ui.toast(t('cl.noAnswer'));}},45000);s.poll();}catch(e){if(!s?.ended)PD.ui.toast(e.name==='NotAllowedError'?t('cl.permission'):PD.community.util.err(e));s?.end(true);}finally{starting=false;}}
  async function accept(conv,name,ringId,video=true,callId){if(cur||starting)return;if(!window.RTCPeerConnection||!navigator.mediaDevices?.getUserMedia){PD.ui.toast(t('cl.unavailable'));return;}starting=true;let s;try{if(PD.practice.active)PD.practice.close(true);s=session(conv,name,'callee',ringId-1,video,callId);if(!await s.open())return;s.noAnswer=setTimeout(()=>{if(!s.ended&&s.pc.connectionState!=='connected')s.fail();},45000);s.poll();}catch(e){if(!s?.ended)PD.ui.toast(e.name==='NotAllowedError'?t('cl.permission'):PD.community.util.err(e));s?.end(true);}finally{starting=false;}}
  function dismissRing(){if(!incoming)return;clearTimeout(incoming.timer);incoming.silence?.();incoming.box.remove();incoming=null;}
  const sameViewer = uid => !!C.session && C.uid === uid;
  // An answer from this account can come from any of its devices. An unrelated call must not dismiss this ring.
  function ringSettled(r, rows, uid) {
    const id = r.payload?.call;
    return rows.some(s => {
      const signalId = s.payload?.call;
      if (signalId && signalId !== id) return false;
      return s.kind === 'end' || s.kind === 'busy' ||
        (s.kind === 'answer' && s.sender === uid && (!id || signalId === id));
    });
  }
  async function checkRing(){if(!C.configured||!C.session||document.hidden||checkingRing)return;checkingRing=true;const checkingUid=C.uid;try{
    const current = incoming;
    if(current){
      const rows = await C.signal.since(current.r.conversation_id,current.r.id);
      if(!sameViewer(checkingUid))return;
      if(incoming === current && ringSettled(current.r,rows,checkingUid))dismissRing();
    }
    const q={kind:'eq.ring',sender:'neq.'+checkingUid,select:'id,conversation_id,sender,payload,created_at',order:'id.desc',limit:'1'};if(ringMark!=null)q.id='gt.'+ringMark;
    const rows=await C.db.select('call_signals',q),r=rows?.[0];if(!sameViewer(checkingUid))return;if(ringMark==null)ringMark=0;if(!r)return;
    if(Date.now()-new Date(r.created_at).getTime()>45000){ringMark=r.id;return;}
    const id = r.payload?.call;
    if(incoming?.r.id === r.id || (id && cur?.callId === id)){ringMark=r.id;return;}
    const pref=cur||starting||incoming?null:await C.chat.state(r.conversation_id).catch(()=>null);
    if(!sameViewer(checkingUid)||document.hidden)return;
    const signals=await C.signal.since(r.conversation_id,r.id);
    if(!sameViewer(checkingUid)||document.hidden)return;
    ringMark=r.id;
    if(ringSettled(r,signals,checkingUid))return;
    if(cur||starting||incoming){C.signal.send(r.conversation_id,'busy',{call:id,reason:'busy'}).catch(()=>{});return;}
    const name=r.payload?.name||'—',video=r.payload?.video!==false;
    const box=h('div',{class:'ring',role:'dialog','aria-label':t('cl.incoming',{n:name})},[h('span',{class:'ring-ic',html:video?ic.video:PD.messenger.icons.phone}),h('b',{text:t('cl.incoming',{n:name})}),h('div',{class:'row'},[
      h('button',{class:'btn primary',text:t('cl.accept'),onclick:()=>{dismissRing();accept(r.conversation_id,name,r.id,video,r.payload?.call);}}),
      h('button',{class:'btn quiet',text:t('cl.decline'),onclick:()=>{dismissRing();C.signal.send(r.conversation_id,'busy',{call:r.payload?.call,reason:'decline'}).catch(()=>{});}})])]);document.body.append(box);PD.notify?.ringing(box,r.sender||'',name,video);incoming={r,box,silence:pref?.preferences?.muted||pref?.preferences?.notifications===false?()=>{}:tone(),timer:setTimeout(dismissRing,40000)};
  }catch(_){}finally{checkingRing=false;} }
  /** the phone's own call screen answered or declined: find the ring and go on as if it was answered here */
  async function fromNative(callId,action){if(!C.session||!/^[A-Za-z0-9-]{8,64}$/.test(callId||''))return;
    if(action==='end'){if(cur&&cur.callId===callId)cur.end(true);return;}   // hung up on the phone's own call screen
    const viewer = C.uid;
    try{
    const r=(await C.db.select('call_signals',{kind:'eq.ring','payload->>call':'eq.'+callId,select:'id,conversation_id,sender,payload,created_at',limit:'1'}))?.[0];if(!sameViewer(viewer)||!r||r.sender===viewer)return;
    if(action==='show'){PD.app.go('community','c:'+r.conversation_id+':'+(r.payload?.name||''));if(incoming?.r.id!==r.id)ringMark=null;checkRing();return;}   // Android's full-screen notification opens the in-app answer controls
    if(incoming?.r?.payload?.call===callId)dismissRing();
    if(action==='decline'){C.signal.send(r.conversation_id,'busy',{call:callId,reason:'decline'}).catch(()=>{});return;}
    const st=await C.db.rpc('call_status',{call_ref:callId}).catch(()=>'ringing');
    if(!sameViewer(viewer)||(cur&&cur.callId===callId))return;
    if(st&&st!=='ringing'){PD.nativeCall?.ended(callId);PD.ui.toast(t('cl.ended'));return;}
    PD.app.go('community','c:'+r.conversation_id+':'+(r.payload?.name||''));accept(r.conversation_id,r.payload?.name||'—',r.id,r.payload?.video!==false,callId);
  }catch(_){}}
  function watch(){clearInterval(ringPoll);dismissRing();ringMark=null;if(!C.session){cur?.end(false);return;}ringPoll=setInterval(checkRing,2500);checkRing();}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkRing();});
  PD.bus.on('cloud',watch);if(C.session)watch();
  return {start,accept,fromNative,get active(){return !!cur;}};
})();
