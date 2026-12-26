const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

const RIGHT = `function decidirMovimiento(estado, entrada) {
  if (entrada.teclas.includes("ArrowRight")) {
    return { x: estado.velocidad, y: 0 };
  }
  return { x: 0, y: 0 };
}`;
const NEGATIVE = RIGHT.replace('x: estado.velocidad', 'x: -estado.velocidad');
const ALL = `function decidirMovimiento(estado, entrada) {
  const t = entrada.teclas;
  return {
    x: t.includes('ArrowRight') ? estado.velocidad : t.includes('ArrowLeft') ? -estado.velocidad : 0,
    y: t.includes('ArrowDown') ? estado.velocidad : t.includes('ArrowUp') ? -estado.velocidad : 0
  };
}`;
const WASD = `function decidirMovimiento(estado, entrada) {
  const t = entrada.teclas;
  const right = t.includes('ArrowRight') || t.includes('d');
  const left = t.includes('ArrowLeft') || t.includes('a');
  const down = t.includes('ArrowDown') || t.includes('s');
  const up = t.includes('ArrowUp') || t.includes('w');
  return {
    x: right ? estado.velocidad : left ? -estado.velocidad : 0,
    y: down ? estado.velocidad : up ? -estado.velocidad : 0
  };
}`;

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
  await page.locator('#guide-next').click();
  await page.locator('#demo-start').click();
  await page.locator('#guide-next').click();

  await page.locator('.file-item[title="Crear movimiento.js"]').click();
  await page.locator('#editor').fill('function decidirMovimiento(estado, entrada) {\n  return { x: 5, y: 0 };\n}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 4);

  await page.locator('#guide-next').click();
  await page.locator('#editor').fill(RIGHT);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 6);
  const rightStart = await page.evaluate(() => window.nucleo.getProject().worldSnapshot.guardian.x);
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(900);
  await page.keyboard.up('ArrowRight');
  await page.waitForTimeout(350);
  assert.ok((await page.evaluate(() => window.nucleo.getProject().worldSnapshot.guardian.x)) > rightStart);

  await page.locator('#editor').fill(NEGATIVE);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 7);
  const leftStart = await page.evaluate(() => window.nucleo.getProject().worldSnapshot.guardian.x);
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(900);
  await page.keyboard.up('ArrowRight');
  await page.waitForTimeout(350);
  assert.ok((await page.evaluate(() => window.nucleo.getProject().worldSnapshot.guardian.x)) < leftStart);

  await page.locator('#editor').fill(ALL);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 8);

  await page.locator('#editor').fill(WASD);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().done === true);
  const project = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(project.stars.movimiento.base, 3);
  assert.equal(project.stars.movimiento.secret, true);

  console.log('OK aventura guiada: recorrido completo desde cero, movimiento y secreto.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
