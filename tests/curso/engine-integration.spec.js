const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

let browser;
const pageErrors = [];

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', e => pageErrors.push(e.message));

  await page.goto(BASE + '/curso_python.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.cursoPython?.state?.pythonReady === true, null, { timeout: 60000 });

  // 1. Verificar Nivel 3 (if/elif/else): hacer trampa con valor fijo debe fallar
  await page.evaluate(() => {
    window.cursoPython.loadLevel(2);
    window.cursoPython.setMode('challenge');
    window.cursoPython.editor.setValue('energia = 80\nestado = "Fuerte"');
  });
  await page.click('#run-code');
  await page.waitForFunction(() => document.getElementById('run-state').dataset.state === 'error', null, { timeout: 30000 });

  // 2. Solución real de Nivel 3 debe pasar los 4 checks
  await page.evaluate(() => {
    window.cursoPython.editor.setValue(
      'energia = 80\nif energia >= 70:\n    estado = "Fuerte"\nelif energia >= 30:\n    estado = "Medio"\nelse:\n    estado = "Bajo"'
    );
  });
  await page.click('#run-code');
  await page.waitForFunction(() => document.getElementById('run-state').dataset.state === 'success', null, { timeout: 30000 });

  // 3. Verificar Nivel 18 (archivos reales open() en Pyodide MemFS)
  await page.evaluate(() => {
    window.cursoPython.loadLevel(17);
    window.cursoPython.setMode('challenge');
    window.cursoPython.editor.setValue(
      'with open("bitacora.txt", "w") as f:\n    f.write("Mision cumplida")\nwith open("bitacora.txt", "r") as f:\n    contenido = f.read()'
    );
  });
  await page.click('#run-code');
  await page.waitForFunction(() => document.getElementById('run-state').dataset.state === 'success', null, { timeout: 30000 });

  // 4. Error de sintaxis muestra línea y estado error sin colgar
  await page.evaluate(() => {
    window.cursoPython.editor.setValue('if True\n    print(1)');
  });
  await page.click('#run-code');
  await page.waitForFunction(() => document.getElementById('run-state').dataset.state === 'error', null, { timeout: 30000 });
  const errConsole = await page.locator('#console-output').textContent();
  assert.ok(errConsole.includes('SyntaxError'), 'Debe reportar SyntaxError');

  assert.equal(pageErrors.length, 0, 'Cero page errors: ' + pageErrors.join('; '));
  console.log('OK: Integración Pyodide (retos reales + anti-trampa + MemFS + errores) pasó.');
  await browser.close();
  process.exit(0);
})().catch(err => {
  console.error(err);
  if (browser) browser.close();
  process.exit(1);
});
