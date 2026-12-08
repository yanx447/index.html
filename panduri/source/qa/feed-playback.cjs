const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = readFileSync(join(__dirname, '../src/social.js'), 'utf8');
const playerSource = source.slice(source.indexOf('  function players('), source.indexOf('  /* ---------------- motion for the feed'));
function fixture() {
  const cards = Array.from({ length: 3 }, (_, id) => ({
    _src: 'test-' + id,
    _bar: { style: {} },
    classList: classes(),
    _stage: { appendChild() {} }
  }));
  const document = { hidden: false };
  const media = [], viewed = [];
  function classes() {
    const list = new Set();
    return { add: (...keys) => keys.forEach(k => list.add(k)), remove: (...keys) => keys.forEach(k => list.delete(k)), contains: k => list.has(k) };
  }
  function element() {
    const handlers = {};
    const v = {
      duration: 20, currentTime: 0, paused: true, muted: false, plays: 0,
      addEventListener: (key, action) => { handlers[key] = action; },
      emit(key) { handlers[key]?.(); },
      async play() { this.plays++; this.paused = false; },
      pause() { this.paused = true; this.emit('pause'); },
      load() {}, remove() {}, removeAttribute() {},
      getAttribute(key) { return this[key]; }
    };
    media.push(v);
    return v;
  }
  const players = vm.runInNewContext(playerSource + '\nplayers', { h: element, navigator: {}, document, PD: { fmtTime: String } });
  const controller = players({ parentNode: { classList: classes() }, querySelectorAll: () => cards }, card => viewed.push(card));
  return { cards, document, media, viewed, controller };
}

test('a rejected autoplay for a previous card cannot restart after a swipe', async () => {
  const { controller, cards, media } = fixture();
  controller.show(cards[0]);
  let reject;
  media[0].pause();
  media[0].play = () => new Promise((resolve, fail) => { reject = fail; });
  controller.tap(cards[0]);
  media[0].play = () => { assert.fail('the old player must not restart'); };
  controller.show(cards[1]);
  reject({ name: 'NotAllowedError' });
  await Promise.resolve();
  assert.equal(media[0].paused, true);
  assert.equal(cards[1]._slot.v.paused, false);
  controller.stop();
});

test('unlocking sound only starts the active player and backgrounding pauses it', async () => {
  const { controller, cards, document, media } = fixture();
  controller.show(cards[0]);
  media[0].pause();
  const play = media[0].play;
  media[0].play = function () {
    return this.muted ? play.call(this) : Promise.reject({ name: 'NotAllowedError' });
  };
  controller.tap(cards[0]);
  await Promise.resolve();
  controller.tap(cards[0]);
  assert.equal(media[0].muted, false);
  assert.deepEqual(media.slice(1).map(v => v.plays), [0, 0]);
  document.hidden = true;
  controller.pauseAll();
  assert.ok(media.every(v => v.paused));
  controller.stop();
});

test('seeking, buffering without progress and hidden playback do not count as views', () => {
  const { controller, cards, document, viewed } = fixture();
  controller.show(cards[0]);
  const v = cards[0]._slot.v;
  const time = current => { v.currentTime = current; v.emit('timeupdate'); };
  time(0); time(0); time(0);
  v.emit('seeking');
  time(15);
  document.hidden = true; time(16); time(17);
  assert.equal(viewed.length, 0);
  document.hidden = false;
  for (const n of [17, 17.5, 18, 18.5]) time(n);
  assert.deepEqual(viewed, [cards[0]]);
  controller.stop();
});
