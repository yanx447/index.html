const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium, devices } = require('playwright');
const localApp = require('./local-app.cjs');

const fixture = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="stylesheet" href="/app.css">
  <button id="avatar">Avatar</button><button id="banner">Banner</button>
  <textarea id="composer" style="position:fixed;bottom:40px;left:20px"></textarea>
  <script src="/js/core.js"></script><script src="/js/ui.js"></script><script src="/js/stickers.js"></script>
  <script>
    window.picked = [];
    PD.i18n.set('ka');
    const preview = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';
    PD.cloud = { gifs: {
      probe: async () => ({ on: true }),
      search: async (query, lang, use, page) => Array.from({length: page < 2 ? 18 : 0}, (_, i) => {
        const id = [use, query || 'trending', page, i].join('-');
        return { id, title: id, preview, pw: 100, ph: [80, 100, 150][i % 3] };
      })
    }};
  </script>
  <script src="/js/chatkit.js"></script>
  <script>
    for (const use of ['avatar', 'banner']) {
      document.getElementById(use).onclick = () => PD.chatkit.gifSheet(use, gif => picked.push(gif.id));
    }
  </script>`;

async function checkWidth(page, container) {
  const geometry = await page.locator(container).evaluate(async el => {
    await Promise.all(el.getAnimations().map(animation => animation.finished));
    const viewport = visualViewport;
    const rect = el.getBoundingClientRect();
    const results = el.querySelector('.ck-gresults');
    const columns = [...el.querySelectorAll('.ck-gcol')].map(col => col.getBoundingClientRect());
    const search = el.querySelector('.ck-gifq');
    const tilesFit = columns.every(col => col.left >= rect.left && col.right <= rect.right && col.width > 0);
    const fits = rect.left >= viewport.offsetLeft - 1 && rect.right <= viewport.offsetLeft + viewport.width + 1
      && rect.top >= viewport.offsetTop - 1 && rect.bottom <= viewport.offsetTop + viewport.height + 1
      && tilesFit && results.scrollWidth <= results.clientWidth + 1 && parseFloat(getComputedStyle(search).fontSize) >= 16;
    return { fits, picker: rect.toJSON(), viewport: [viewport.offsetLeft, viewport.offsetTop, viewport.width, viewport.height],
      results: [results.scrollWidth, results.clientWidth], searchFont: getComputedStyle(search).fontSize, tilesFit };
  });
  assert.ok(geometry.fits, JSON.stringify(geometry));
}

(async () => {
  const args = process.env.PD_QA_SINGLE_PROCESS ? ['--single-process', '--no-zygote', '--disable-gpu'] : [];
  const browser = await chromium.launch({ args });
  try {
    const page = await browser.newPage({ ...devices['iPhone 13'], reducedMotion: 'reduce' });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await localApp(page, path.resolve(__dirname, '../dist/app'));
    await page.route('http://panduri.test/gif-test', route => route.fulfill({ contentType: 'text/html', body: fixture }));
    await page.goto('http://panduri.test/gif-test');
    const sheet = page.locator('.ck-gsheet');
    const close = sheet.locator('.ck-gclose');
    const search = sheet.getByRole('searchbox');

    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await page.locator('#avatar').click();
      await sheet.locator('.ck-gif.in').first().waitFor();
      assert.equal(await close.getAttribute('aria-label'), 'დახურვა');
      assert.equal(await close.evaluate(el => el === document.activeElement), true);
      await checkWidth(page, '.ck-gsheet');
      await close.click();
      await sheet.waitFor({ state: 'detached' });
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#banner').click();
    await sheet.locator('.ck-gif.in').first().waitFor();
    await search.click();
    // Keep the layout viewport large as mobile browsers do when the keyboard opens.
    await page.evaluate(() => {
      Object.defineProperty(visualViewport, 'height', { configurable: true, value: 320 });
      Object.defineProperty(visualViewport, 'offsetTop', { configurable: true, value: 24 });
      visualViewport.dispatchEvent(new Event('resize'));
    });
    await checkWidth(page, '.ck-gsheet');
    assert.equal(await search.evaluate(el => el === document.activeElement), true);
    const initialY = (await search.boundingBox()).y;
    await sheet.locator('.ck-gresults').evaluate(el => { el.scrollTop = el.scrollHeight; });
    await sheet.getByRole('button', { name: 'banner-trending-1-0' }).waitFor();
    assert.equal((await search.boundingBox()).y, initialY);
    await search.fill('cat');
    await sheet.getByRole('button', { name: 'banner-cat-0-0' }).click();
    await sheet.waitFor({ state: 'detached' });
    assert.deepEqual(await page.evaluate(() => picked), ['banner-cat-0-0']);

    await page.evaluate(() => {
      delete visualViewport.height;
      delete visualViewport.offsetTop;
      PD.chatkit.panel({
        input: document.querySelector('#composer'),
        onGif: gif => picked.push(gif.id)
      }).toggle('gif');
    });
    await page.locator('.ck-floating .ck-gif.in').first().waitFor();
    await checkWidth(page, '.ck-floating');
    await page.getByRole('button', { name: 'chat-trending-0-0' }).click();
    assert.deepEqual(await page.evaluate(() => picked), ['banner-cat-0-0', 'chat-trending-0-0']);
    assert.deepEqual(errors, []);
    console.log('PASS: GIF picker fits four viewports, avoids autofocus zoom, stays above the keyboard, scrolls, paginates, searches and selects GIFs');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
