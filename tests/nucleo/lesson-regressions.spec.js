const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { completeGuidedMovement } = require('./test-helpers.cjs');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ALL = `function decidirMovimiento(estado, entrada) {
  const t = entrada.teclas;
  return { x: t.includes('ArrowRight') ? estado.velocidad : t.includes('ArrowLeft') ? -estado.velocidad : 0,
    y: t.includes('ArrowDown') ? estado.velocidad : t.includes('ArrowUp') ? -estado.velocidad : 0 };
}`;
let browser;

async function startMission(page) {
  await page.goto(BASE + '/arcadia_nucleo.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);
  await page.locator('.file-item[title="Crear cerebro.json"]').click();
  await page.locator('#editor').fill('{"nombre":"Ari","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.identidad?.base >= 1);
  await page.locator('#next-mission-button').click();
}

async function startToFirstEdit(page) {
  await startMission(page);
  await page.locator('#guide-next').click();
  await page.locator('#demo-start').click();
  assert.equal(await page.locator('#function-demo').isVisible(), true);
  await page.locator('#guide-next').click();
  assert.equal(await page.locator('#function-demo').isVisible(), true);
}

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });

  const conditionPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await conditionPage.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await startToFirstEdit(conditionPage);
  await conditionPage.locator('.file-item[title="Crear movimiento.js"]').click();
  await conditionPage.locator('#editor').fill('function decidirMovimiento(estado, entrada) { return { x: 5, y: 0 }; }');
  await conditionPage.locator('#run-button').click();
  await conditionPage.waitForFunction(() => window.nucleo.getLessonProgress().index === 4);
  await conditionPage.locator('#guide-next').click();
  await conditionPage.locator('#run-button').click();
  await conditionPage.waitForTimeout(400);
  assert.equal(await conditionPage.evaluate(() => window.nucleo.getLessonProgress().index), 5);
  await conditionPage.close();

  const challengePage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await challengePage.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await startMission(challengePage);
  await completeGuidedMovement(challengePage, ALL);
  await challengePage.locator('#run-button').click();
  await challengePage.waitForTimeout(500);
  assert.equal(await challengePage.evaluate(() => window.nucleo.getLessonProgress().done), false);
  await challengePage.close();

  const persistencePage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await persistencePage.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await startToFirstEdit(persistencePage);
  await persistencePage.locator('.file-item[title="Crear movimiento.js"]').click();
  await persistencePage.locator('#editor').fill('function decidirMovimiento(estado, entrada) { return { x: 5, y: 0 }; }');
  await persistencePage.locator('#run-button').click();
  await persistencePage.waitForFunction(() => window.nucleo.getLessonProgress().index === 4);
  await persistencePage.reload({ waitUntil: 'domcontentloaded' });
  await persistencePage.waitForFunction(() => window.nucleoReady === true);
  assert.equal(await persistencePage.evaluate(() => window.nucleo.getLessonProgress().index), 4);
  assert.match(await persistencePage.locator('#guide-text').textContent(), /if significa/i);
  await persistencePage.close();

  console.log('OK regresiones de lección: demo visible, condición obligatoria, reto real y progreso persistente.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
