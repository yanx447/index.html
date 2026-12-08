// End-to-end smoke for both practice additions against an isolated build.
// PANDURI_QA_APP must point at the built PWA; PANDURI_QA_OUT points at private temp space.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

if (!process.env.PANDURI_QA_APP || !process.env.PANDURI_QA_OUT) throw new Error('Use an isolated build and QA output directory.');
const { mount } = require('./messenger.cjs');

async function run() {
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream', '--autoplay-policy=no-user-gesture-required'] });
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'], serviceWorkers: 'block' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await mount(page);
    await page.evaluate(() => {
      PD.premium.canOpen = () => true;
      if (PD.exam) PD.exam.blockingLesson = () => null;
      PD.store.set('devTouch', true);
    });
    const openPractice = id => page.evaluate(lessonId => {
      PD.practice.open(PD.lessons.get(lessonId), { wait: false, mode: 'practice' }, lessonId, 'slow');
    }, id);
    const openTakes = async () => {
      await page.locator('.pz').getByRole('button', { name: 'More', exact: true }).click();
      await page.getByText('My performances', { exact: true }).click();
      const panel = page.locator('.ptk-panel');
      await panel.waitFor();
      assert.equal(await page.evaluate(() => PD.engine.S.playing), false, 'the lesson is paused while comparing takes');
      return panel;
    };
    const record = async panel => {
      const button = panel.locator('.ptk-record');
      await button.click();
      await panel.getByRole('button', { name: 'Finish recording' }).waitFor();
      await page.waitForTimeout(1150);
      await button.click();
      await panel.getByText('Take saved.', { exact: true }).waitFor();
    };
    await openPractice('rhythm-acharuli');
    let panel = await openTakes();
    await record(panel);
    assert.equal(await panel.locator('audio').count(), 1);
    await record(panel);
    assert.equal(await panel.locator('audio').count(), 2);
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'detached' });
    await page.evaluate(() => PD.practice.close(true));
    await openPractice('rhythm-acharuli');
    panel = await openTakes();
    await panel.getByLabel('A · First take').waitFor();
    await panel.getByLabel('B · Latest take').waitFor();
    assert.equal(await panel.locator('audio').count(), 2);
    await page.evaluate(() => PD.practice.close(true));
    await panel.waitFor({ state: 'detached' });

    await openPractice('rhythm-kazbeguri');
    panel = await openTakes();
    await panel.getByText('No recordings yet. Play a short passage.', { exact: true }).waitFor();
    assert.equal(await panel.locator('audio').count(), 0, 'recordings do not leak across lessons');
    await page.evaluate(() => PD.practice.close(true));
    await openPractice('rhythm-acharuli');
    await page.waitForFunction(() => PD.engine.S.playing);
    const expected = await page.evaluate(() => {
      const E = PD.engine, width = E.bpb();
      const first = E.S.steps[0];
      const a = Math.floor(first.t / width) * width;
      const pair = E.S.steps.filter(step => step.t >= a && step.t < a + width).slice(0, 2);
      if (pair.length !== 2) throw new Error('Fixture needs two strokes in a bar');
      for (const step of pair) Object.assign(E.S.res[step.i], { ok: true, first: true, attempts: 1, grade: 'late', off: .15 });
      return { a, b: Math.min(a + width, E.endBeat()), bar: a / width + 1 };
    });
    await page.locator('.pz').getByRole('button', { name: 'Pause', exact: true }).click();
    await page.locator('.pz').getByRole('button', { name: 'Result', exact: true }).click();
    const result = page.locator('.sheet-back:not(.out)').last();
    await result.getByText('Late: 2', { exact: true }).waitFor();
    await result.getByRole('button', { name: 'My performances', exact: true }).click();
    await page.locator('.ptk-panel').getByLabel('A · First take').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.ptk-panel').waitFor({ state: 'detached' });
    await result.getByRole('button', { name: 'Repeat bar ' + expected.bar, exact: true }).click();
    assert.deepEqual(await page.evaluate(() => PD.engine.S.loop), { a: expected.a, b: expected.b, on: true });
    assert.deepEqual(errors, []);
    console.log('PASS: mobile-sized Acharuli practice; measured late strokes and exact retry; results and More open private takes; real mic capture, persistence, cleanup and lesson isolation');
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
