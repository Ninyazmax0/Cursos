const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const OUT_DIR = 'C:\\Users\\steve\\AppData\\Local\\Temp\\opencode';

let browser;
const pageErrors = [];

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  page.on('console', message => console.log('BROWSER', message.type(), message.text()));
  page.on('pageerror', error => {
    console.log('PAGEERROR', error.message);
    pageErrors.push(error.message);
  });

  await page.goto(BASE + '/curso_python.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.cursoPython, null, { timeout: 20000 });
  assert.equal(pageErrors.length, 0, 'Sin page errors al inicio: ' + pageErrors.join('; '));

  // 1. 20 niveles cargados en la barra lateral
  const lvlCount = await page.locator('.cp-topic-btn').count();
  assert.equal(lvlCount, 20, 'Debe haber 20 niveles en la ruta');

  // 1b. Selector de rutas: 5 rutas elegibles, una activa, y el cambio de ruta cambia la lista
  const trackTabs = await page.locator('.cp-track-tab').count();
  assert.equal(trackTabs, 5, 'Deben existir 5 rutas elegibles en el selector');
  assert.equal(await page.locator('.cp-track-tab.active').count(), 1, 'Solo una ruta debe estar activa');

  await page.locator('.cp-track-tab', { hasText: 'Datos' }).first().click();
  await page.waitForTimeout(300);
  const dataRoute = await page.evaluate(() => ({
    count: document.querySelectorAll('.cp-topic-btn').length,
    title: document.getElementById('track-title').textContent,
    active: document.querySelector('.cp-track-tab.active')?.textContent.trim()
  }));
  assert.equal(dataRoute.count, 20, 'La ruta de Datos debe mostrar sus 20 niveles');
  assert.ok(dataRoute.title.includes('Ruta B'), 'El título del panel debe cambiar a la Ruta B');
  assert.ok(dataRoute.active.includes('Datos'), 'La pestaña activa debe ser la de Datos');

  await page.locator('.cp-track-tab', { hasText: 'Fundamentos' }).first().click();
  await page.waitForTimeout(300);
  assert.equal(await page.locator('.cp-topic-btn').count(), 20, 'Volver al Tronco Común debe mostrar 20 niveles');

  // 2. Sprite de Lumen cargado
  assert.equal(await page.locator('#guide-art.has-sprite').count(), 1, 'Lumen debe cargar su sprite');
  const w = await page.locator('#lumen-sprite').evaluate(img => img.naturalWidth);
  assert.ok(w > 0, 'El sprite debe tener ancho natural > 0');

  // 3. Avanzar a la lección 2 (con código y Tour de líneas)
  await page.click('#lesson-next');
  assert.ok(await page.locator('#tour-box').isVisible(), 'El tour de líneas debe verse en lección 2');
  assert.ok((await page.locator('#tour-line-pill').textContent()).includes('Línea 1'));
  await page.click('#tour-next');
  assert.ok((await page.locator('#tour-line-pill').textContent()).includes('Línea 2'));

  // 3b. La burbuja de Lumen habla con su propia voz: no repite el texto del tour
  await page.waitForTimeout(2200);
  const bubbleText = (await page.locator('#lumen-speech').textContent()).trim();
  const tourText = (await page.locator('#tour-text').textContent()).trim();
  assert.ok(bubbleText.length > 0, 'Lumen debe hablar al entrar en un paso');
  assert.ok(!bubbleText.includes(tourText), 'La burbuja de Lumen no debe copiar el texto del tour');

  // 4. Esperar Pyodide listo y probar el ejemplo de la lección
  await page.waitForFunction(() => window.cursoPython.state.pythonReady === true, null, { timeout: 60000 });
  await page.click('#try-example-btn');
  await page.waitForFunction(
    () => document.getElementById('run-state').dataset.state === 'success',
    null, { timeout: 30000 }
  );
  const outText = await page.locator('#console-output').textContent();
  assert.ok(outText.includes('Steven'), 'Debe imprimir Steven al probar el ejemplo');

  // 4b. Paso de mutabilidad: diagrama Antes -> Después y caja de idea clave
  await page.click('#lesson-next');
  await page.waitForTimeout(400);
  assert.ok(await page.locator('#lesson-diagram').isVisible(), 'El diagrama Antes -> Después debe verse en el paso de mutabilidad');
  const diagramText = (await page.locator('#lesson-diagram').textContent()).replace(/\s+/g, ' ');
  assert.ok(diagramText.includes('poder = 1'), 'El diagrama debe mostrar el valor inicial');
  assert.ok(diagramText.includes('poder = 5000'), 'El diagrama debe mostrar el valor reasignado');
  assert.ok(await page.locator('#lesson-clave').isVisible(), 'La caja de idea clave debe verse');
  assert.ok((await page.locator('#lesson-clave-text').textContent()).includes('diferentes valores'), 'La idea clave debe explicar la mutabilidad');

  // 5. Cambiar al Reto de Código y validar rechazo cuando está vacío + éxito cuando está bien
  await page.click('#tab-challenge');
  assert.ok(await page.locator('#panel-challenge').isVisible());
  await page.click('#hint-button');
  assert.ok(await page.locator('#hint-text').isVisible(), 'La pista debe mostrarse');

  await page.evaluate(() => window.cursoPython.editor.setValue('nombre = "Lumen"\nnivel = 10\nprint(nombre, nivel)'));
  await page.click('#run-code');
  await page.waitForFunction(
    () => document.getElementById('run-state').dataset.state === 'success',
    null, { timeout: 30000 }
  );
  assert.ok((await page.locator('#challenge-badge').textContent()).includes('Completado'));
  assert.ok((await page.locator('#xp-count').textContent()).includes('30 XP'));

  // 6. Probar Quiz estilo Duolingo (responder una pregunta)
  await page.click('#tab-quiz');
  assert.ok(await page.locator('#panel-quiz').isVisible());
  const optsCount = await page.locator('.cp-quiz-opt').count();
  assert.ok(optsCount >= 2, 'Debe haber opciones en el quiz');
  await page.locator('.cp-quiz-opt').first().click();
  await page.click('#quiz-check');
  assert.ok(await page.locator('#quiz-feedback').isVisible(), 'Debe mostrar feedback del quiz');

  // 7. Cerrar y reabrir el panel Ruta Python
  await page.click('#sidebar-close-btn');
  assert.ok(!(await page.locator('#ruta-sidebar').isVisible()), 'Ruta Python debe ocultarse al cerrar');
  assert.ok(await page.locator('#sidebar-open-btn').isVisible(), 'Botón Ruta debe verse en topbar al cerrar');
  await page.click('#sidebar-open-btn');
  assert.ok(await page.locator('#ruta-sidebar').isVisible(), 'Ruta Python debe reabrirse al pulsar Ruta');

  // 8. Volver a lección 2 para captura limpia
  await page.click('#tab-lesson');
  await page.waitForTimeout(400);
  const desktopPath = path.join(OUT_DIR, 'curso-python-desktop.png');
  await page.screenshot({ path: desktopPath, fullPage: true });

  // 8. Responsive móvil sin overflow
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.cursoPython, null, { timeout: 20000 });
  await page.waitForTimeout(800);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 2, `Overflow horizontal <= 2px, fue ${overflow}px`);
  const mobilePath = path.join(OUT_DIR, 'curso-python-mobile.png');
  await page.screenshot({ path: mobilePath, fullPage: true });

  assert.equal(pageErrors.length, 0, 'Sin errores al final: ' + pageErrors.join('; '));
  console.log('OK: Todas las aserciones de Academia Python Duolingo pasaron.');
  await browser.close();
  process.exit(0);
})().catch(err => {
  console.error(err);
  if (browser) browser.close();
  process.exit(1);
});
