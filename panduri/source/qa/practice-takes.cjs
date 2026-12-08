const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  try {
    const page = await browser.newPage({ permissions: ['microphone'], serviceWorkers: 'block' });
    await page.route('http://localhost:9891/**', route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><html><body></body></html>' }));
    const loads = [];
    page.on('pageerror', e => loads.push(e.message));
    await page.goto('http://localhost:9891/');
    await page.evaluate(() => {
      const labels = {}, listeners = new Map();
      window.mics = [];
      const getMic = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = async constraints => {
        const stream = await getMic(constraints); mics.push(...stream.getTracks()); return stream;
      };
      window.PD = {
        cloud: { session: { user: { id: 'a' } } },
        detector: { cloneInput: () => null },
        i18n: { add: x => Object.assign(labels, x), t: (k, values = {}) => (labels[k]?.[1] || k).replace(/\{(\w+)\}/g, (_, v) => values[v]) },
        ui: { confirm: (_, fn) => fn() },
        bus: {
          on(k, fn) { const subs = listeners.get(k) || new Set(); listeners.set(k, subs); subs.add(fn); return () => subs.delete(fn); },
          emit(k) { for (const fn of listeners.get(k) || []) fn(); }
        },
        fmtTime: value => '0:' + String(value).padStart(2, '0'),
        h(tag, attrs, kids) {
          const el = document.createElement(tag);
          for (const [k, v] of Object.entries(attrs || {})) {
            if (k === 'text') el.textContent = v;
            else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
            else el.setAttribute(k, v === true ? '' : v);
          }
          el.append(...kids || []); return el;
        }
      };
      window.openTakes = lesson => {
        window.panel?.destroy(); document.body.replaceChildren();
        window.panel = PD.practiceTakes.mount(lesson); document.body.append(panel.element);
      };
      window.readTakes = lesson => new Promise((resolve, reject) => {
        const req = indexedDB.open('pd-practice-takes', 1);
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const db = req.result;
          const user = PD.cloud.session?.user?.id;
          const key = JSON.stringify([user ? 'user:' + user : 'local', lesson]);
          const tx = db.transaction('performances'), row = tx.objectStore('performances').get(key);
          tx.oncomplete = () => { db.close(); resolve(row.result ? { first: row.result.first.at, latest: row.result.latest?.at, clipBytes: row.result.first.blob.size } : null); };
        };
      });
    });
    await page.addScriptTag({ path: path.join(__dirname, '../src/practice-takes.js') });
    await page.evaluate(() => openTakes('lesson-1'));
    const button = page.locator('.ptk-record'), status = page.locator('.ptk-status'), players = page.locator('audio');
    async function recordTake() {
      await button.click(); await page.getByRole('button', { name: 'Finish recording' }).waitFor();
      await page.waitForTimeout(240);
      await button.click();
      await status.getByText('Take saved.', { exact: true }).waitFor();
    }

    await recordTake();
    assert.equal(await players.count(), 1);
    assert.equal(await page.getByLabel('A · First take').count(), 1);
    const first = await page.evaluate(() => readTakes('lesson-1'));
    assert.ok(first.clipBytes > 0); assert.equal(first.latest, undefined);

    // The next two takes use a clone; stopping them doesn't stop the learner's microphone.
    await page.evaluate(async () => {
      const mine = await navigator.mediaDevices.getUserMedia({ audio: true });
      window.originalMic = mine.getAudioTracks()[0]; window.clones = [];
      PD.detector.cloneInput = () => {
        const track = originalMic.clone(); clones.push(track); return new MediaStream([track]);
      };
    });
    await recordTake();
    assert.equal(await players.count(), 2);
    assert.deepEqual(await page.evaluate(async () => {
      const [first, latest] = document.querySelectorAll('audio');
      first.loop = latest.loop = true;
      await first.play(); await latest.play();
      const state = [first.paused, latest.paused];
      latest.pause();
      return state;
    }), [true, false]);
    const second = await page.evaluate(() => readTakes('lesson-1'));
    assert.equal(second.first, first.first); assert.ok(second.latest > second.first);
    await recordTake();
    const third = await page.evaluate(() => readTakes('lesson-1'));
    assert.equal(third.first, first.first); assert.ok(third.latest > second.latest);
    assert.ok(await page.evaluate(() => mics.length === 2 && mics[0].readyState === 'ended' &&
      originalMic.readyState === 'live' && clones.every(t => t.readyState === 'ended')));

    await page.evaluate(() => openTakes('lesson-2'));
    await page.getByText('No recordings yet.', { exact: false }).waitFor();
    assert.equal(await players.count(), 0);
    // Compress the app's 30-second stop timer, while letting MediaRecorder run in real time.
    await page.evaluate(() => {
      const nativeTimeout = window.setTimeout.bind(window);
      window.setTimeout = (fn, delay, ...args) => nativeTimeout(fn, delay === 30000 ? 250 : delay, ...args);
    });
    await button.click();
    await status.getByText('Take saved.', { exact: true }).waitFor();
    assert.ok((await page.evaluate(() => readTakes('lesson-2'))).clipBytes > 0);
    await page.evaluate(() => openTakes('lesson-1'));
    await page.getByLabel('B · Latest take').waitFor();
    assert.equal(await players.count(), 2);

    await button.click(); await page.getByRole('button', { name: 'Finish recording' }).waitFor();
    await page.evaluate(() => { PD.cloud.session = { user: { id: 'b' } }; PD.bus.emit('cloud'); });
    await status.getByText('The account changed.', { exact: false }).waitFor();
    assert.equal(await players.count(), 0);
    assert.ok(await page.evaluate(() => clones.at(-1).readyState === 'ended'));
    await page.evaluate(() => openTakes('lesson-1'));
    await page.getByText('No recordings yet.', { exact: false }).waitFor();
    assert.equal(await players.count(), 0);

    await page.evaluate(() => { PD.cloud.session = { user: { id: 'a' } }; PD.bus.emit('cloud'); openTakes('lesson-1'); });
    await page.getByLabel('B · Latest take').waitFor();
    assert.deepEqual(await page.evaluate(() => readTakes('lesson-1')), third, 'leaving while recording does not overwrite the last take');
    await page.getByRole('button', { name: 'Delete recordings' }).click();
    await status.getByText('Recordings deleted.', { exact: true }).waitFor();
    assert.equal(await players.count(), 0); assert.equal(await page.evaluate(() => readTakes('lesson-1')), null);
    await page.evaluate(() => { panel.destroy(); panel.destroy(); originalMic.stop(); });
    assert.deepEqual(loads, []);
    console.log('PASS: real browser recording, first/latest IndexedDB retention, track ownership, lesson/account isolation, deletion, and disposal');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
