const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const { completeGuidedMovement } = require('./test-helpers.cjs');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

const FULL = `def manejar_inventario(peticion, inventario):
    accion = peticion.get("accion") if isinstance(peticion, dict) else None
    if accion == "listar":
        return {"ok": True, "datos": {"inventario": inventario}, "error": None}
    if accion == "agregar":
        obj = peticion.get("objeto")
        if not isinstance(obj, dict) or not obj.get("id"):
            return {"ok": False, "datos": None, "error": {"code": "OBJETO_INVALIDO", "message": "Objeto inválido"}}
        if not any(item.get("id") == obj.get("id") for item in inventario):
            inventario.append(obj)
        return {"ok": True, "datos": {"inventario": inventario}, "error": None}
    if accion == "retirar":
        ident = peticion.get("id")
        if not any(item.get("id") == ident for item in inventario):
            return {"ok": False, "datos": None, "error": {"code": "NO_EXISTE", "message": "No existe"}}
        inventario[:] = [item for item in inventario if item.get("id") != ident]
        return {"ok": True, "datos": {"inventario": inventario}, "error": None}
    return {"ok": False, "datos": None, "error": {"code": "ACCION_INVALIDA", "message": "Acción desconocida"}}`;

const ALTERNATIVE = `def manejar_inventario(peticion, inventario):
    if not isinstance(peticion, dict):
        return {"ok": False, "datos": None, "error": {"code": "PETICION_INVALIDA", "message": "Petición inválida"}}
    accion = peticion.get("accion")
    if accion == "listar":
        return {"ok": True, "datos": inventario, "error": None}
    if accion == "agregar":
        objeto = peticion.get("objeto", {})
        ident = objeto.get("id") if isinstance(objeto, dict) else None
        if not ident:
            return {"ok": False, "datos": None, "error": {"code": "FALTA_ID", "message": "Falta id"}}
        for item in inventario:
            if item.get("id") == ident:
                return {"ok": True, "datos": inventario, "error": None}
        inventario.append(objeto)
        return {"ok": True, "datos": inventario, "error": None}
    return {"ok": False, "datos": None, "error": {"code": "NO_SOPORTADO", "message": "Acción no soportada"}}`;

const MOVEMENT = `function decidirMovimiento(estado, entrada) {
  const t = entrada.teclas;
  return { x: t.includes('ArrowRight') ? estado.velocidad : t.includes('ArrowLeft') ? -estado.velocidad : 0,
    y: t.includes('ArrowDown') ? estado.velocidad : t.includes('ArrowUp') ? -estado.velocidad : 0 };
}`;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await page.goto(BASE + '/arcadia_nucleo.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);

  await page.locator('.file-item[title="Crear cerebro.json"]').click();
  await page.locator('#editor').fill('{"nombre":"Ari","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.identidad?.base >= 1);
  await page.locator('#next-mission-button').click();

  await completeGuidedMovement(page, MOVEMENT);
  await page.locator('#next-mission-button').click();

  await page.locator('.file-item[title="Crear perfil.html"]').click();
  await page.locator('#editor').fill('<main class="perfil"><h1 id="perfil-nombre">Ari</h1><p id="perfil-lema">Crear</p></main>');
  await page.locator('.file-item[title="Crear apariencia.css"]').click();
  await page.locator('#editor').fill('.perfil{display:flex;gap:12px;padding:14px;color:white}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.apariencia?.base >= 1);
  await page.locator('#next-mission-button').click();

  await page.locator('.file-item[title="Crear api/inventario.py"]').click();
  await page.locator('#editor').fill(ALTERNATIVE);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.inventario?.base >= 1, null, { timeout: 45000 });
  let project = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(project.stars.inventario.base, 3);
  assert.equal(project.stars.inventario.secret, false);
  assert.deepEqual(project.worldSnapshot.chests.sort(), ['ambar', 'verde', 'violeta']);

  await page.locator('#editor').fill(FULL);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.inventario?.secret === true, null, { timeout: 15000 });
  project = await page.evaluate(() => window.nucleo.getProject());
  assert.equal(project.stars.inventario.base, 3);
  assert.equal(project.stars.inventario.secret, true);

  console.log('OK cofres: recorrido completo, dos soluciones y secreto al mejorar.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
