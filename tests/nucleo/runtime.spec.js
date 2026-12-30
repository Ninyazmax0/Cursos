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
  await page.goto(BASE + '/tests/nucleo/runtime-harness.html', { waitUntil: 'domcontentloaded' });

  const valid = await page.evaluate(() => runMovement(
    'function decidirMovimiento(estado, entrada) { return { x: entrada.teclas.includes("ArrowRight") ? estado.velocidad : 0, y: 0 }; }',
    { teclas: ['ArrowRight'] },
    { velocidad: 5 }
  ));
  assert.equal(valid.ok, true, valid.error || 'ejecución válida');
  assert.deepEqual(valid.result, { x: 5, y: 0 });

  const timeoutStart = Date.now();
  const timeout = await page.evaluate(() => runMovement('function decidirMovimiento(){ while(true){} }', { teclas: [] }));
  assert.equal(timeout.ok, false);
  assert.equal(timeout.error, 'timeout');
  assert.ok(Date.now() - timeoutStart < 2500, 'el timeout debe detener el bucle rápidamente');

  const attacks = await page.evaluate(async () => Promise.all([
    runMovement('function decidirMovimiento(){ parent.document.body.innerHTML="x"; return {x:1,y:0}; }', { teclas: [] }),
    runMovement('function decidirMovimiento(){ localStorage.setItem("x","y"); return {x:1,y:0}; }', { teclas: [] }),
    runMovement('function decidirMovimiento(){ fetch("http://localhost:8080/"); return {x:1,y:0}; }', { teclas: [] })
  ]));
  for (const result of attacks) assert.equal(result.ok, false);

  const preview = await page.evaluate(() => {
    const result = renderProfilePreview('<main><h1 id="perfil-nombre">Ari</h1><p id="perfil-lema">Crear</p><script>parent.hacked=true<\/script></main>', 'h1{color:red}');
    document.body.appendChild(result.iframe);
    return result.data;
  });
  assert.deepEqual(preview, { nombre: 'Ari', lema: 'Crear' });
  assert.equal(await page.evaluate(() => window.hacked === true), false);

  const childNavigations = [];
  page.on('framenavigated', frame => { if (frame !== page.mainFrame()) childNavigations.push(frame.url()); });
  await page.evaluate(() => {
    const result = renderProfilePreview('<main><h1 id="perfil-nombre">Seguro</h1></main>', '</style><meta http-equiv="refresh" content="0;url=http://localhost:8080/404.html">');
    document.body.appendChild(result.iframe);
  });
  await page.waitForTimeout(600);
  assert.equal(childNavigations.some(url => url.includes('404.html')), false);

  const sanitizedLinks = await page.evaluate(() => {
    const result = renderProfilePreview('<map name="m"><area href="http://localhost:8080/404.html"></map><img usemap="#m" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"><svg><a xlink:href="http://localhost:8080/404.html"><text>x</text></a></svg>', '');
    document.body.appendChild(result.iframe);
    return result.iframe.srcdoc;
  });
  assert.equal(sanitizedLinks.includes('<area'), false);
  assert.equal(sanitizedLinks.includes('xlink:href'), false);
  assert.equal(sanitizedLinks.includes('href='), false);
  await page.waitForTimeout(300);
  assert.equal(childNavigations.some(url => url.includes('404.html')), false);

  console.log('OK runtime: ejecución válida, timeout, aislamiento y preview sin scripts.');
  browser.close();
  process.exit(0);
})().catch(async error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
