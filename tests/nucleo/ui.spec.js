const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const firebaseRequests = [];
  page.on('request', request => { if (/firebase|firestore/i.test(request.url())) firebaseRequests.push(request.url()); });
  await page.goto(BASE + '/arcadia_nucleo.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true, { timeout: 15000 });

  assert.equal(firebaseRequests.length, 0);
  for (const selector of ['#run-button', '#import-button', '#export-button', '#new-file-button', '#file-tree', '#editor', '#console-output', '#guide-text']) {
    assert.equal(await page.locator(selector).count(), 1, selector);
  }
  assert.ok((await page.locator('#guide-text').textContent()).length > 20);
  const before = await page.locator('#guide-text').textContent();
  await page.locator('#guide-next').click();
  const after = await page.locator('#guide-text').textContent();
  assert.notEqual(before, after);

  await page.locator('#new-file-button').click();
  assert.equal(await page.locator('#file-dialog').evaluate(dialog => dialog.open), true);
  assert.match(await page.locator('#file-dialog').textContent(), /local/i);
  await page.locator('#file-cancel').click();

  await page.setViewportSize({ width: 390, height: 844 });
  assert.equal(await page.locator('#mobile-tabs').isVisible(), true);
  await page.locator('[data-mobile-target="codigo"]').click();
  assert.equal(await page.locator('.dev-panel').isVisible(), true);
  await page.locator('[data-mobile-target="juego"]').click();
  assert.equal(await page.locator('.world-panel').isVisible(), true);

  console.log('OK UI: sin Firebase, controles, Lumen, diálogo local y móvil.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
