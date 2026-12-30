import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createProject,
  normalizeProjectPath,
  validateProject,
  serializeProject,
  parseProjectImport,
  openProjectStore
} from '../../assets/js/nucleo/vfs.js';

function validProject() {
  const project = createProject();
  project.files['cerebro.json'] = { content: '{"nombre":"Lumen"}', updatedAt: '2026-11-26T00:00:00.000Z' };
  project.worldSnapshot = { brain: { nombre: 'Lumen', color: 'violeta', energia: 50, velocidad: 3 }, chests: ['verde'] };
  return project;
}

test('normaliza rutas relativas y separadores', () => {
  assert.equal(normalizeProjectPath('api\\inventario.py'), 'api/inventario.py');
  assert.equal(normalizeProjectPath('./api/inventario.py'), 'api/inventario.py');
});

test('rechaza traversal, rutas absolutas, unidades y extensiones prohibidas', () => {
  for (const path of ['../x.js', '/x.js', 'C:x.js', 'api/../x.js', 'x.exe', 'x']) {
    assert.throws(() => normalizeProjectPath(path), /ruta|extensión/i, path);
  }
});

test('rechaza nombres con marcado para impedir XSS en el explorador', () => {
  assert.throws(() => normalizeProjectPath('<img src=x onerror=alert(1)>.js'), /ruta|caracteres/i);
  assert.throws(() => normalizeProjectPath('archivo con espacios.js'), /ruta|caracteres/i);
});

test('canoniza el id importado para que el proyecto persista como default', () => {
  const raw = validProject();
  raw.id = 'otro';
  const imported = parseProjectImport(JSON.stringify(raw));
  assert.equal(imported.id, 'default');
});

test('un proyecto válido sobrevive a exportar e importar', () => {
  const original = validProject();
  const imported = parseProjectImport(serializeProject(original));
  assert.equal(imported.schemaVersion, 1);
  assert.equal(imported.files['cerebro.json'].content, '{"nombre":"Lumen"}');
  assert.deepEqual(imported.worldSnapshot.chests, ['verde']);
});

test('rechaza JSON y esquema inválidos', () => {
  assert.throws(() => parseProjectImport('{'), /JSON/i);
  assert.throws(() => parseProjectImport('{"schemaVersion":99,"files":{}}'), /versión/i);
});

test('rechaza demasiados archivos', () => {
  const project = createProject();
  for (let i = 0; i < 101; i++) project.files[`f${i}.txt`] = { content: '' };
  assert.throws(() => validateProject(project), /100/);
});

test('rechaza un archivo de más de 200 KiB', () => {
  const project = createProject();
  project.files['grande.txt'] = { content: 'x'.repeat(200 * 1024 + 1) };
  assert.throws(() => validateProject(project), /200 KiB/);
});

test('rechaza más de 1 MiB total', () => {
  const project = createProject();
  for (let i = 0; i < 6; i++) project.files[`f${i}.txt`] = { content: 'x'.repeat(190 * 1024) };
  assert.throws(() => validateProject(project), /1 MiB/);
});

test('rechaza un snapshot con valores peligrosos para el motor', () => {
  const project = validProject();
  project.worldSnapshot.brain.color = 'url(javascript:alert(1))';
  assert.throws(() => parseProjectImport(JSON.stringify(project)), /snapshot|color/i);
});

test('rechaza estrellas y checkpoints con esquema inválido', () => {
  const stars = validProject();
  stars.stars.identidad = { base: 99, secret: false };
  assert.throws(() => validateProject(stars), /estrellas/i);
  const checkpoint = validProject();
  checkpoint.checkpoints.identidad = {};
  assert.throws(() => validateProject(checkpoint), /checkpoint/i);
});

test('rechaza un proyecto serializado de más de 2 MiB incluyendo checkpoints', () => {
  const project = createProject();
  for (let i = 0; i < 11; i++) {
    project.checkpoints[`m${i}`] = { files: { 'f.txt': { content: 'x'.repeat(200 * 1024), updatedAt: null } }, createdAt: null };
  }
  assert.throws(() => validateProject(project), /2 MiB/);
});

test('el almacenamiento de memoria funciona y declara que no es persistente', async () => {
  const store = await openProjectStore({ forceMemory: true });
  assert.equal(store.persistent, false);
  await store.save(validProject());
  const loaded = await store.load();
  assert.equal(loaded.files['cerebro.json'].content, '{"nombre":"Lumen"}');
  await store.clear();
  assert.equal(await store.load(), null);
});
