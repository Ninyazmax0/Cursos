const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true });
  const page = await browser.newPage({ viewport: { width: 1500, height: 950 } });
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); console.log('PAGEERROR', e.message); });
  page.on('console', message => { if (message.type() === 'error') console.log('CONSOLE', message.text()); });
  await page.goto('http://localhost:8080/arcadia_neurohuerto.html', { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-mission="activacion"]');
  assert.equal(await page.locator('#nh-mission-title').textContent(), 'Activar una neurona');

  await page.evaluate(() => {
    nhEditor.setValue(`import math

def activar(x1, x2, w1, w2, sesgo):
    z = x1 * w1 + x2 * w2 + sesgo
    return {"z": z, "output": 1 / (1 + math.exp(-z))}
`);
  });
  await page.click('#nh-run');
  await page.waitForTimeout(12000);
  console.log('STATUS', await page.locator('#nh-status').textContent());
  console.log('FEEDBACK', await page.locator('#nh-feedback').textContent());
  console.log('OUTPUT', await page.locator('#nh-console').textContent());
  await page.waitForSelector('#nh-status[data-state="ok"]', { timeout: 45000 });
  assert.match(await page.locator('#nh-feedback').textContent(), /neurona/i);
  assert.ok((await page.locator('#network').evaluate(c => c.toDataURL())).length > 1000);

  await page.click('[data-mission="conexiones"]');
  assert.equal(await page.locator('#nh-mission-title').textContent(), 'Conectar neuronas');
  assert.match(await page.locator('#nh-code').inputValue(), /def propagar/);
  assert.deepEqual(errors, []);

  console.log('OK Neurohuerto: primera misión, Python, grafo y cambio de misión.');
  await browser.close();
  process.exit(0);
})().catch(error => { console.error(error); process.exit(1); });
