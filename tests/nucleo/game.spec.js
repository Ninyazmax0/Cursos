const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', error => console.log('PAGEERROR', error.message));
  page.on('console', message => console.log('BROWSER', message.type(), message.text()));
  await page.goto(BASE + '/tests/nucleo/game-harness.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.game);

  const initial = await page.evaluate(() => game.getSnapshot());
  assert.equal(initial.chests.length, 0);

  await page.evaluate(() => {
    game.applyBrain({ nombre: 'Ari', color: '#7aa2f7', energia: 80, velocidad: 5 });
    game.setMovementHandler(({ estado, entrada }) => { window.movementCalls = (window.movementCalls || 0) + 1; return { x: entrada.teclas.includes('ArrowRight') ? estado.velocidad : 0, y: 0 }; });
    game.setMovementEnabled(true);
    game.start();
  });
  const beforeX = await page.evaluate(() => game.getSnapshot().guardian.x);
  await page.keyboard.down('ArrowRight');
  await page.waitForFunction(x => game.getSnapshot().guardian.x > x, beforeX, { timeout: 6000 });
  await page.keyboard.up('ArrowRight');
  const afterX = await page.evaluate(() => game.getSnapshot().guardian.x);
  assert.ok(afterX > beforeX, `debe moverse: ${beforeX} -> ${afterX}`);

  await page.evaluate(() => {
    game.openChest('verde');
    game.openChest('ambar');
    game.openChest('violeta');
    game.setInventory([{ id: 'llave', nombre: 'Llave' }]);
    game.stop();
  });
  const snapshot = await page.evaluate(() => game.getSnapshot());
  assert.deepEqual(snapshot.chests.sort(), ['ambar', 'verde', 'violeta']);
  assert.equal(snapshot.brain.nombre, 'Ari');
  assert.equal(snapshot.inventory[0].id, 'llave');

  await page.evaluate(snapshot => {
    game.openChest = undefined;
    game.restoreSnapshot({ brain: { nombre: 'Restaurado', color: 'violeta', energia: 10, velocidad: 2 }, chests: ['verde'], guardian: { x: 42, y: 84 }, inventory: [] });
  }, snapshot);
  const restored = await page.evaluate(() => game.getSnapshot());
  assert.equal(restored.brain.nombre, 'Restaurado');
  assert.deepEqual(restored.chests, ['verde']);
  assert.equal(restored.guardian.x, 55);

  console.log('OK juego: identidad, movimiento, tres cofres y snapshot.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
