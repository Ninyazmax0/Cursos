const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await page.goto(BASE + '/arcadia_nucleo.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);
  await page.locator('.file-item[title="Crear cerebro.json"]').click();
  await page.locator('#editor').fill('{"nombre":"Ari","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.identidad?.base >= 1);
  await page.locator('#next-mission-button').click();

  assert.match(await page.locator('#guide-text').textContent(), /dedos/i);
  assert.equal(await page.locator('#lesson-cycle').isVisible(), true);
  assert.equal(await page.locator('#guide').getAttribute('data-expression'), 'happy');

  await page.locator('#guide-next').click();
  await page.locator('#demo-start').click();
  assert.match(await page.locator('#demo-output').textContent(), /x:\s*5/);

  const hints = [];
  for (let i = 0; i < 4; i++) {
    hints.push(await page.locator('#guide-text').textContent());
    await page.locator('#guide-hint').click();
  }
  assert.equal(new Set(hints).size, 4);
  await page.locator('#hint-now').click();
  const firstMainHint = await page.locator('#guide-text').textContent();
  await page.locator('#hint-now').click();
  assert.notEqual(await page.locator('#guide-text').textContent(), firstMainHint);

  await page.locator('.glossary-term').first().click();
  assert.ok((await page.locator('#glossary-definition').textContent()).length > 15);

  console.log('OK guía: humor, ciclo, demostración, cuatro pistas y glosario.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
