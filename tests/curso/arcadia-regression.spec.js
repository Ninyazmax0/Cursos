const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

let browser;
const pageErrors = [];

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', error => {
    console.log('PAGEERROR', error.message);
    pageErrors.push(error.message);
  });

  await page.goto(BASE + '/arcadia_neurohuerto.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-mission="activacion"]', { timeout: 30000 });

  assert.ok(await page.locator('#nh-mission-title').isVisible(), 'El titulo de mision debe verse');
  assert.equal(await page.locator('#nh-editor-host').count(), 1, 'El editor debe existir');
  assert.ok(await page.locator('[data-mission]').count() > 0, 'Debe haber misiones en la lista');

  // El editor compartido (assets/js/nucleo/editor.js) debe seguir funcionando
  await page.waitForFunction(() => !!window.nhEditor, null, { timeout: 30000 });
  await page.evaluate(() => {
    window.nhEditor.setValue('def suma(a, b):\n    return a + b\n');
  });
  const value = await page.evaluate(() => window.nhEditor.getValue());
  assert.ok(value.includes('def suma'), 'El editor compartido debe aceptar codigo');

  // El runner de Python real del neurohuerto debe arrancar y ejecutar la mision
  await page.evaluate(() => {
    window.nhEditor.setValue(`import math

def activar(x1, x2, w1, w2, sesgo):
    z = x1 * w1 + x2 * w2 + sesgo
    return {"z": z, "output": 1 / (1 + math.exp(-z))}
`);
  });
  await page.click('#nh-run');
  await page.waitForSelector('#nh-status[data-state="ok"]', { timeout: 60000 });
  assert.match(await page.locator('#nh-feedback').textContent(), /neurona/i);

  assert.equal(pageErrors.length, 0, 'Cero page errors en arcadia_neurohuerto: ' + pageErrors.join('; '));
  console.log('OK: Sin regresiones en arcadia_neurohuerto.html.');
  await browser.close();
  process.exit(0);
})().catch(err => {
  console.error(err);
  if (browser) browser.close();
  process.exit(1);
});
