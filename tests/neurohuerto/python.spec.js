const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage();
  page.on('console', message => console.log('BROWSER', message.type(), message.text()));
  page.on('pageerror', error => console.log('PAGEERROR', error.message));
  await page.goto(BASE + '/tests/neurohuerto/python-harness.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.runPython, null, { timeout: 10000 });

  const neuron = await page.evaluate(() => runPython('import math\ndef activar(x1, x2, w1, w2, sesgo):\n    z = x1*w1 + x2*w2 + sesgo\n    return {"z": z, "output": 1/(1+math.exp(-z))}', { x1: 1, x2: 0, w1: 0.5, w2: 0.5, sesgo: 0 }, 'activar'));
  assert.equal(neuron.ok, true, neuron.error);
  assert.equal(neuron.result.z, 0.5);
  assert.ok(Math.abs(neuron.result.output - 0.6224593312) < 0.0001);

  const missing = await page.evaluate(() => runPython('x = 1', {}, 'no_existe'));
  assert.equal(missing.ok, false);

  const timeout = await page.evaluate(() => runPython('while True:\n    pass', {}, 'main', { timeout: 500 }));
  assert.equal(timeout.ok, false);
  assert.equal(timeout.error, 'timeout');

  console.log('OK runtime Neurohuerto: función, aislamiento, error y timeout.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
