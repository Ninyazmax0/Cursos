# Arcadia: Núcleo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Construir una experiencia completa y pulida donde el jugador amplía un juego persistente escribiendo JSON, JavaScript, HTML/CSS y Python con ayuda de Lumen.

**Architecture:** Aplicación estática por módulos ES. El juego y la interfaz viven en el documento principal; los archivos se guardan en IndexedDB; el código del jugador se ejecuta solo en contextos aislados y con límites. Las misiones se evalúan mediante contratos observables.

**Tech Stack:** HTML, CSS, JavaScript ES Modules, Canvas 2D, IndexedDB, Monaco 0.33 con fallback, Pyodide bajo demanda, Playwright y `node --test`.

## Global Constraints

- No cargar Firebase, autenticación, perfiles ni credenciales en `arcadia_nucleo.html`.
- No modificar `server.js` ni añadir rutas de escritura o dependencias npm.
- No ejecutar código importado o guardado automáticamente al abrir la página.
- JavaScript del jugador: iframe `sandbox="allow-scripts"`, sin `allow-same-origin`, sin red y timeout.
- HTML/CSS del jugador: iframe aislado sin scripts; nunca insertarlo en el DOM principal.
- Python/API: local simulada, Pyodide bajo demanda, contrato `{ ok, datos, error }`.
- Proyecto local: IndexedDB `arcadia-nucleo-v1`, fallback en memoria con aviso.
- Importación: máximo 100 archivos, 1 MiB total, 200 KiB por archivo, rutas seguras y extensiones permitidas.
- No hacer commits ni otras mutaciones de Git sin petición explícita de Steven.
- Conservar intactos los juegos y cursos existentes; solo añadir la entrada desde `desafios_hub.html` y documentación.

---

### Task 1: Proyecto local, validación e importación/exportación

**Files:**
- Create: `assets/js/nucleo/vfs.js`
- Create: `assets/js/nucleo/exporter.js`
- Test: `tests/nucleo/project.test.mjs`

**Interfaces:**
- Produces: `createProject()`, `normalizeProjectPath(path)`, `validateProject(project)`, `serializeProject(project)`, `parseProjectImport(text)`, `openProjectStore()` y `exportProject(project)`.
- `createProject()` devuelve `{ schemaVersion:1, id:'default', files:{}, currentMissionId:'identidad', stars:{}, checkpoints:{}, worldSnapshot:{}, updatedAt:null }`.
- `parseProjectImport(text)` devuelve un proyecto válido o lanza `Error` con mensaje en español.

- [x] **Step 1: Escribir pruebas fallidas** para rutas `../x`, `/x`, `C:x`, extensiones prohibidas, más de 100 archivos, más de 1 MiB, archivo mayor de 200 KiB y un proyecto válido de ida y vuelta.

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeProjectPath, parseProjectImport } from '../../assets/js/nucleo/vfs.js';

test('rechaza traversal', () => assert.throws(() => normalizeProjectPath('../x.js'), /ruta/i));
```

- [x] **Step 2: Ejecutar RED** con `node --test tests/nucleo/project.test.mjs`; debe fallar porque el módulo no existe.
- [x] **Step 3: Implementar validación pura y almacenamiento** con `openProjectStore()` que usa IndexedDB cuando existe y memoria como fallback explícito.
- [x] **Step 4: Implementar descarga y lectura** en `exporter.js` sin evaluar contenido y sin dependencias.
- [x] **Step 5: Ejecutar GREEN** con el mismo comando y revisar que no hay ejecución de contenido importado.

### Task 2: Contratos de misiones y evaluación

**Files:**
- Create: `assets/js/nucleo/missions.js`
- Create: `assets/js/nucleo/grader.js`
- Test: `tests/nucleo/grader.test.mjs`

**Interfaces:**
- Consumes: proyecto de Task 1.
- Produces: `MISSIONS`, `validateBrain(text)`, `evaluateInventory(calls)` y `summarizeStars(results)`.
- `MISSIONS` contiene ids `identidad`, `movimiento`, `apariencia`, `inventario`, archivos iniciales, diálogos, contratos y objetivos secretos.

- [x] **Step 1: Escribir pruebas fallidas** para JSON válido, JSON roto, rangos, configuración de movimiento reducido y secuencias del cofre.

```js
const valid = validateBrain(JSON.stringify({ nombre:'Ari', color:'#7aa2f7', energia:80, velocidad:4 }));
assert.equal(valid.ok, true);
assert.equal(validateBrain('{').ok, false);
```

- [x] **Step 2: Ejecutar RED** con `node --test tests/nucleo/grader.test.mjs`.
- [x] **Step 3: Implementar contratos y evaluadores puros** sin comparar el texto completo con una solución.
- [x] **Step 4: Definir diálogos y tres niveles de pista** sin incluir soluciones completas.
- [x] **Step 5: Ejecutar GREEN** y verificar que cada cofre se puede abrir por comportamiento.

### Task 3: Runtime aislado para JavaScript y previews HTML/CSS

**Files:**
- Create: `assets/js/nucleo/runtime.js`
- Test: `tests/nucleo/runtime.spec.js`

**Interfaces:**
- Produces: `runMovement(source, input, options)`, `renderProfilePreview(html, css)` y `disposeRuntimes()`.
- `runMovement()` resuelve `{ ok, result?, logs, error? }` o `{ ok:false, error:'timeout' }` tras 800 ms.

- [x] **Step 1: Escribir pruebas Playwright fallidas** para movimiento válido, `while(true){}`, intento de `parent.document`, `localStorage`, `fetch` y HTML con script.
- [x] **Step 2: Ejecutar RED** con `node tests/nucleo/runtime.spec.js`.
- [x] **Step 3: Implementar iframe aislado** con `srcdoc`, CSP `default-src 'none'; script-src 'unsafe-inline'; connect-src 'none'; img-src 'none'; style-src 'unsafe-inline'`, mensajes con nonce y destrucción por timeout.
- [x] **Step 4: Implementar preview sin scripts** y validación estricta de mensajes, tamaño y tipos serializables.
- [x] **Step 5: Ejecutar GREEN** y comprobar que el documento principal permanece inaccesible.

### Task 4: Mundo Canvas y snapshot

**Files:**
- Create: `assets/js/nucleo/game.js`
- Test: `tests/nucleo/game.spec.js`

**Interfaces:**
- Produces: `createGame(canvas, callbacks)` con métodos `applyBrain(config)`, `setMovementEnabled(bool)`, `applyAppearance(data)`, `setInventory(items)`, `openChest(id)`, `getSnapshot()`, `restoreSnapshot(data)`, `start()` y `stop()`.
- Callbacks: `onLog(entry)`, `onChestOpened(id)` y `onStateChange(snapshot)`.

- [x] **Step 1: Escribir pruebas fallidas** de identidad visible, movimiento, límites, tres cofres y restauración sin ejecutar archivos.
- [x] **Step 2: Ejecutar RED** con `node tests/nucleo/game.spec.js`.
- [x] **Step 3: Implementar el mundo** con fondo ilustrado en canvas, guardián animado, cofres, partículas limitadas, teclado y controles táctiles.
- [x] **Step 4: Implementar snapshot de primitivos** y una sola RAF que se detiene con `visibilitychange` y movimiento reducido.
- [x] **Step 5: Ejecutar GREEN** y revisar visualmente 1440×900 y 390×844.

### Task 5: Interfaz, editor y Lumen

**Files:**
- Create: `arcadia_nucleo.html`
- Create: `assets/css/arcadia-nucleo.css`
- Create: `assets/js/nucleo/guide.js`
- Create: `assets/js/nucleo/main.js`
- Test: `tests/nucleo/ui.spec.js`

**Interfaces:**
- Consumes: Tasks 1–4.
- `main.js` coordina proyecto, juego, editor, runtime, misiones y guardado.
- `createGuide(root, callbacks)` expone `show(event, data)`, `next()`, `hint(level)` y `setMission(id)`.

- [x] **Step 1: Escribir pruebas fallidas** para ausencia de Firebase, botones Ejecutar/Importar/Exportar, explorador, editor fallback, diálogo accesible y pestañas móviles.
- [x] **Step 2: Ejecutar RED** con `node tests/nucleo/ui.spec.js`.
- [x] **Step 3: Construir la interfaz completa** con estética Arcadia, foco visible, consola por niveles, estrellas, ayuda contextual y editor Monaco con textarea fallback.
- [x] **Step 4: Integrar Lumen** con retrato SVG propio, diálogos por evento, tres niveles de pista y sin código de solución.
- [x] **Step 5: Ejecutar GREEN** y revisar accesibilidad de teclado, contraste y responsive.

### Task 6: Flujo jugable de las cuatro misiones

**Files:**
- Modify: `assets/js/nucleo/main.js`
- Modify: `assets/js/nucleo/runtime.js`
- Test: `tests/nucleo/missions.spec.js`

**Interfaces:**
- Consumes: todas las interfaces anteriores.
- Produce: `runCurrentMission()` que valida archivos, aplica cambios al juego, evalúa estrellas, guarda checkpoint y muestra siguiente objetivo.

- [x] **Step 1: Escribir pruebas fallidas** que completen identidad, movimiento y apariencia mediante la interfaz con soluciones distintas de los ejemplos.
- [x] **Step 2: Ejecutar RED** con `node tests/nucleo/missions.spec.js`.
- [x] **Step 3: Conectar archivos → runtime → pruebas → juego → estrellas → persistencia** sin soluciones hardcodeadas en la interfaz.
- [x] **Step 4: Añadir objetivos secretos verificables** y desbloqueo de la siguiente misión con una estrella.
- [x] **Step 5: Ejecutar GREEN** y repetir recarga para comprobar que los cambios permanecen.

### Task 7: Python local y desafío de los tres cofres

**Files:**
- Modify: `assets/js/nucleo/runtime.js`
- Modify: `assets/js/nucleo/main.js`
- Test: `tests/nucleo/inventory.spec.js`

**Interfaces:**
- Produces: `runInventory(source, calls, options)` que ejecuta llamadas locales y devuelve `{ ok, responses, chests, logs, error? }`.
- Cofres: `verde`, `ambar`, `violeta`.

- [x] **Step 1: Escribir pruebas fallidas** para dos implementaciones Python válidas, errores estructurados, duplicados, retirada y fallo de descarga de Pyodide.
- [x] **Step 2: Ejecutar RED** con `node tests/nucleo/inventory.spec.js`.
- [x] **Step 3: Implementar carga bajo demanda y adaptador JSON** con aislamiento, timeout y mensajes de error en español.
- [x] **Step 4: Conectar los tres cofres** con resultados observables y diálogo abierto de Lumen.
- [x] **Step 5: Ejecutar GREEN** y comprobar que un fallo de red deja jugables las misiones anteriores.

### Task 8: Integración, documentación y revisión final

**Files:**
- Modify: `desafios_hub.html`
- Modify: `README.md`
- Test: `tests/nucleo/final.spec.js`

**Interfaces:**
- Consumes: experiencia completa.

- [x] **Step 1: Escribir prueba fallida** para la entrada desde Arcadia y la navegación completa de ida y vuelta.
- [x] **Step 2: Añadir la entrada y documentación** sin alterar las mecánicas existentes.
- [x] **Step 3: Ejecutar todas las suites** con `node --test tests/nucleo/*.test.mjs` y cada archivo Playwright `tests/nucleo/*.spec.js`.
- [x] **Step 4: Ejecutar auditoría final** de consola, seguridad, importación maliciosa, persistencia, móvil, rendimiento y capturas.
- [x] **Step 5: Revisar diff completo** y dejar informe de archivos, pruebas, limitaciones reales y pendientes; no commitear.
