const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://localhost:8080/tests/neurohuerto/world-harness.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.harnessReady === true, null, { timeout: 25000 });

  const initial = await page.evaluate(() => world.snapshot());
  assert.equal(initial.plots.length, 6);
  await page.evaluate(() => world.setMoisture(0, 0.7));
  assert.equal(await page.evaluate(() => world.snapshot().plots[0].moisture), 0.7);
  await page.evaluate(() => world.setRobotDecision({ action: 'regar', plotId: 2 }));
  assert.equal(await page.evaluate(() => world.snapshot().decision.action), 'regar');

  await page.evaluate(() => {
    network.setWeights({ x1: { h1: 0.4, h2: -0.2 }, x2: { h1: 0.1, h2: 0.5 } });
    network.setLoss(0.12);
    network.setPrediction(0.8);
  });
  const graph = await page.locator('#network').evaluate(canvas => canvas.toDataURL().length);
  assert.ok(graph > 1000);
  assert.deepEqual(errors, []);

  console.log('OK mundo: parcelas, robot y grafo neuronal.');
  await browser.close();
  process.exit(0);
})().catch(error => { console.error(error); process.exit(1); });
