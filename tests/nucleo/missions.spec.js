const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { completeGuidedMovement } = require('./test-helpers.cjs');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

const movementSource = `function decidirMovimiento(estado, entrada) {
  const t = entrada.teclas;
  return {
    x: t.includes('ArrowRight') ? estado.velocidad : t.includes('ArrowLeft') ? -estado.velocidad : 0,
    y: t.includes('ArrowDown') ? estado.velocidad : t.includes('ArrowUp') ? -estado.velocidad : 0
  };
}`;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await page.goto(BASE + '/arcadia_nucleo.html', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => new Promise(resolve => {
    const request = indexedDB.deleteDatabase('arcadia-nucleo-v1');
    request.onsuccess = request.onerror = request.onblocked = resolve;
  }));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);

  await page.locator('.file-item[title="Crear cerebro.json"]').click();
  await page.locator('#editor').fill(JSON.stringify({ nombre: 'Ari', color: '#7aa2f7', energia: 80, velocidad: 5 }, null, 2));
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.identidad?.base >= 1);
  let project = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(project.stars.identidad.base, 3);
  assert.equal(project.worldSnapshot.brain.nombre, 'Ari');

  await page.locator('#next-mission-button').click();
  await completeGuidedMovement(page, movementSource);
  project = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(project.stars.movimiento.base, 3);

  const x = project.worldSnapshot.guardian.x;
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(900);
  await page.keyboard.up('ArrowRight');
  await page.waitForTimeout(450);
  const movedX = await page.evaluate(() => window.nucleo.getProject().worldSnapshot.guardian.x);
  assert.ok(movedX > x, `movimiento real ${x} -> ${movedX}`);
  await page.locator('#editor').click();
  await page.keyboard.insertText('w');
  await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => window.nucleo.getProject().worldSnapshot.guardian.x), movedX);

  await page.locator('#next-mission-button').click();
  await page.locator('.file-item[title="Crear perfil.html"]').click();
  await page.locator('#editor').fill('<main class="perfil"><span class="perfil__insignia">A</span><section><h1 id="perfil-nombre">Ari</h1><p id="perfil-lema">Crear es mi forma de pensar.</p></section></main>');
  await page.locator('.file-item[title="Crear apariencia.css"]').click();
  await page.locator('#editor').fill('.perfil{display:flex;gap:16px;align-items:center;padding:18px;color:#fff;background:#251d4d}.perfil__insignia{padding:12px;border:1px solid #a78bfa}@media(max-width:360px){.perfil{padding:10px}}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.apariencia?.base >= 1);
  project = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(project.stars.apariencia.base, 3);
  assert.equal(project.stars.apariencia.secret, true);
  assert.equal(project.worldSnapshot.appearance.lema, 'Crear es mi forma de pensar.');
  assert.equal(await page.locator('#profile-preview-host iframe').count(), 1);

  await page.waitForTimeout(600);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);
  const restored = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(restored.files['perfil.html'].content.includes('Crear es mi forma'), true);
  assert.equal(restored.stars.apariencia.base, 3);
  assert.equal(restored.worldSnapshot.appearance.lema, 'Crear es mi forma de pensar.');
  assert.deepEqual(errors, []);

  console.log('OK misiones: identidad, movimiento, apariencia y persistencia tras recargar.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
