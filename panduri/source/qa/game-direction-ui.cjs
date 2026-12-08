// UI contract for the opt-in direction probe. DSP validation lives in its own tests.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
if (!process.env.PANDURI_QA_APP || !process.env.PANDURI_QA_OUT) throw new Error('Use an isolated build and QA output directory.');
const { mount } = require('./messenger.cjs');

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await mount(page);
    await page.evaluate(() => {
      window.probeInputs = [];
      window.deliverStroke = null;
      Object.defineProperty(PD.detector, 'active', { configurable: true, get: () => true });
      PD.detector.setStrokeProbe = freqs => { probeInputs.push(freqs); return true; };
      const on = PD.detector.on;
      PD.detector.on = (key, fn) => {
        if (key !== 'strokeOrder') return on(key, fn);
        window.deliverStroke = fn;
        return () => { window.deliverStroke = null; };
      };
      PD.store.set('gm.intro', 1);
      PD.app.go('games', 'rhythm');
    });
    await page.getByRole('button', { name: 'Check downstrokes and upstrokes' }).click();
    const sheet = page.getByRole('dialog', { name: 'Check downstrokes and upstrokes' });
    await sheet.getByRole('button', { name: 'Start microphone check' }).click();
    const input = await page.evaluate(() => ({ actual: probeInputs[0], expected: [1,2,3].map(s => PD.theory.freq(PD.theory.open(s))) }));
    assert.deepEqual(input.actual, input.expected, 'passes open-string frequencies only, not an answer');
    const status = sheet.getByRole('status');
    for (const [direction, label] of [['down', '↓ Downstroke'], ['up', '↑ Upstroke'], [null, 'Direction unclear. Try another slow, separate stroke.']]) {
      await page.evaluate(value => deliverStroke({ direction: value }), direction);
      await status.getByText(label, { exact: true }).waitFor();
    }
    assert.equal(await page.evaluate(() => PD.games.current), null, 'test is not a scored game');
    await page.keyboard.press('Escape');
    await sheet.waitFor({ state: 'detached' });
    assert.deepEqual(await page.evaluate(() => ({ last: probeInputs.at(-1), listener: deliverStroke })), { last: null, listener: null });
    assert.deepEqual(errors, []);
    console.log('PASS: Rhythm Battle probe start, down/up/unclear display, and release without scoring');

    const audioPage = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const audioErrors = [];
    audioPage.on('pageerror', error => audioErrors.push(error.message));
    await mount(audioPage);
    await audioPage.evaluate(() => {
      PD.store.set('micExplained', true);
      PD.store.set('gm.intro', 1);
      let source;
      navigator.mediaDevices.getUserMedia = async () => {
        source = PD.audio.ctx.createMediaStreamDestination();
        return source.stream;
      };
      window.fixtureStroke = order => {
        const ctx = PD.audio.ctx, sr = ctx.sampleRate;
        const offsets = order === 'up' ? [.034, .017, 0] : order === 'down' ? [0, .017, .034] : [0, 0, 0];
        const buffer = ctx.createBuffer(1, Math.round(sr * .35), sr), channel = buffer.getChannelData(0);
        const pitches = [1, 2, 3].map(s => PD.theory.freq(PD.theory.open(s)));
        for (let i = 0; i < channel.length; i++) {
          const t = i / sr;
          for (let j = 0; j < 3; j++) {
            const d = t - offsets[j]; if (d < 0) continue;
            const x = 2 * Math.PI * pitches[j] * d;
            channel[i] += (1 - Math.exp(-d * 1300)) * Math.exp(-d * 6) * .075 *
              (Math.sin(x + j * 3) + .37 * Math.sin(x * 2 + j)) * Math.min(1, (channel.length - i) / (.035 * sr));
          }
        }
        const node = ctx.createBufferSource();
        node.buffer = buffer; node.connect(source); node.start(ctx.currentTime + .1);
      };
      PD.app.go('games', 'rhythm');
    });
    await audioPage.getByRole('button', { name: 'Check downstrokes and upstrokes' }).click();
    await audioPage.getByRole('button', { name: 'Start microphone check' }).click();
    const audioStatus = audioPage.locator('.gm-stroke-result');
    await audioStatus.getByText('Listening. Strum all three open strings.').waitFor();
    await audioPage.waitForTimeout(300);
    for (const [direction, label] of [['down', '↓ Downstroke'], ['up', '↑ Upstroke'], [null, 'Direction unclear. Try another slow, separate stroke.']]) {
      await audioPage.evaluate(value => fixtureStroke(value), direction);
      await audioStatus.getByText(label, { exact: true }).waitFor({ timeout: 5000 });
      await audioPage.waitForTimeout(480);
    }
    await audioPage.keyboard.press('Escape');
    await audioPage.waitForFunction(() => !PD.detector.active);
    assert.deepEqual(audioErrors, []);
    console.log('PASS: generated microphone PCM through browser detector to visible down/up/unclear feedback');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
