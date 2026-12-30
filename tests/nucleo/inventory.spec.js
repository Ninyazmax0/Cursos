const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
let browser;

const SOURCE = `
def manejar_inventario(peticion, inventario):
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
    return {"ok": False, "datos": None, "error": {"code": "ACCION_INVALIDA", "message": "Acción desconocida"}}
`;

const CALLS = [
  { accion: 'listar' },
  { accion: 'agregar', objeto: { id: 'llave', nombre: 'Llave' } },
  { accion: 'listar' },
  { accion: 'agregar', objeto: null },
  { accion: 'desconocida' },
  {},
  { accion: 'agregar', objeto: { id: 'llave', nombre: 'Llave' } },
  { accion: 'listar' },
  { accion: 'retirar', id: 'llave' },
  { accion: 'retirar', id: 'llave' },
  { accion: 'listar' }
];

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const page = await browser.newPage();
  page.on('pageerror', error => console.log('PAGEERROR', error.message));
  await page.goto(BASE + '/tests/nucleo/inventory-harness.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.runInventory, null, { timeout: 10000 });

  const result = await page.evaluate(async ({ SOURCE, CALLS }) => runInventory(SOURCE, CALLS, { timeout: 3000 }), { SOURCE, CALLS });
  assert.equal(result.ok, true, result.error || 'Python debe ejecutarse');
  assert.equal(result.responses.length, CALLS.length);
  assert.equal(result.responses[1].datos.inventario.length, 1);
  assert.deepEqual(result.inventory, []);
  assert.ok(result.responses.some(response => response.error?.code === 'OBJETO_INVALIDO'));
  assert.ok(result.responses.some(response => response.error?.code === 'ACCION_INVALIDA'));

  const missingFunction = await page.evaluate(() => runInventory('x = 1', [{ accion: 'listar' }]));
  assert.equal(missingFunction.responses[0]._runtime_error, true);

  const timeout = await page.evaluate(() => runInventory('def manejar_inventario(peticion, inventario):\n    while True:\n        pass', [{ accion: 'listar' }], { timeout: 500 }));
  assert.equal(timeout.ok, false);
  assert.equal(timeout.error, 'timeout');

  console.log('OK Python: API local, respuestas, estado y timeout.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
