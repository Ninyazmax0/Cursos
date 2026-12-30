# API pública

La fachada se importa desde `src/sdk/NeurohuertoGame.js` y no depende de clases, rutas ni estilos de la plataforma anfitriona.

## Crear una instancia

```js
import { NeurohuertoGame } from './src/sdk/NeurohuertoGame.js';

const game = await NeurohuertoGame.create({
  container: document.querySelector('#game-host'),
  language: 'python',
  initialLevel: 'sprout_01',
  executionTimeoutMs: 12000,
  actionDelay: 0.18
});
```

| Opción | Tipo | Descripción |
|---|---|---|
| `container` | `HTMLElement` | Obligatorio. Elemento donde se monta toda la experiencia. |
| `language` | `string` | `python`. Otros valores generan un error explícito. |
| `initialLevel` | `string` | ID de una misión desbloqueada; por defecto `sprout_01`. |
| `worlds` | `Array` | Catálogo opcional; si se omite, se carga `src/data/levels.json`. |
| `levelsUrl` | `string/URL` | Ruta alternativa al catálogo JSON. |
| `atlasUrl` | `string/URL` | Ruta alternativa al atlas de sprites. |
| `runtimeBaseUrl` | `string` | URL base opcional; por defecto usa el runtime y la biblioteca estándar incluidos en `vendor/pyodide/`. |
| `executionTimeoutMs` | `number` | Límite duro del worker, por defecto 12 000 ms. |
| `actionDelay` | `number` | Pausa visual entre acciones, por defecto 0.18 s. |

## Métodos

| Método | Resultado | Comportamiento |
|---|---|---|
| `loadLevel(id)` | estado | Carga una misión si está desbloqueada. |
| `setLanguage(language)` | `python` | Valida el adaptador activo; por ahora solo Python. |
| `setCode(code)` | instancia | Sustituye el contenido del editor. |
| `getCode()` | `string` | Lee el código actual. |
| `execute({stepByStep})` | `Promise` | Ejecuta Python en el worker; `stepByStep: true` pone los eventos en cola para revisarlos. |
| `stop()` | `boolean` | Termina el worker actual y prepara uno nuevo. |
| `reset()` | estado | Reinicia el escenario y sus entidades a los valores iniciales de la misión. |
| `getState()` | objeto | Devuelve una copia del estado actual del mundo. |
| `getMission()` | objeto | Devuelve la configuración de la misión activa. |
| `getStats()` | objeto | XP, misiones completadas, estrellas, medallas y progreso por mundo. |
| `getProgress()` / `exportProgress()` | `string` | Exporta el progreso como JSON. |
| `importProgress(data)` | instancia | Importa JSON compatible y filtra IDs desconocidos. |
| `getExecutionState()` | objeto | Estado del worker, disponibilidad de Python y pasos pendientes. |
| `on(event, callback)` | `unsubscribe` | Registra un listener y devuelve la función para retirarlo. |
| `destroy()` | `void` | Destruye worker, Canvas, audio, editor y listeners. |

## Eventos

```js
game.on('action', ({ action, payload, state }) => {});
game.on('levelCompleted', ({ missionId, reward, actionCount, state, nextLevelId }) => {});
game.on('executionError', ({ name, message, line, explanation, raw }) => {});
game.on('runtimeReady', ({ pythonVersion }) => {});
game.on('runtimeError', ({ message }) => {});
game.on('progress', stats => {});
game.on('levelLoaded', ({ levelId, mission, state }) => {});
game.on('executionStarted', ({ levelId, code }) => {});
game.on('executionFinished', ({ ok, state, completed }) => {});
game.on('codeChange', ({ levelId, code }) => {});
game.on('progressImported', stats => {});
```

Los eventos se emiten localmente en la instancia. La plataforma anfitriona puede conectarlos a su propio sistema de progreso/API.

## Estado del mundo

El estado contiene `player`, `plants`, `doors`, `switches`, `items`, `inventory`, `sensors`, `detected`, `energy`, `map`, `actionCount` y `lastAction`. `getState()` devuelve una copia; modificar esa copia no cambia el estado interno del motor.

## API Python para las misiones

```python
mover("derecha")
saltar("derecha")
recoger("cristal_azul")
regar("brote_01", 40)
abrir("compuerta_01")
activar("panel_luz")
esperar(1)

humedad = leer_sensor("humedad")
energia = obtener_energia()
enemigo = detectar("enemigo")
libre = hay_camino("derecha")
plantas  # lista de identificadores disponibles
obtener_inventario()
```

`mover`, `saltar`, `abrir`, `activar` y `recoger` verifican posiciones/estado. `saltar()` avanza dos casillas en la dirección indicada o hacia donde mira el explorador, siempre que haya una casilla de aterrizaje libre. `regar` suma humedad, consume una unidad de energía y limita la humedad a 100. Los identificadores desconocidos generan `NameError` con orientación. `esperar` admite como máximo dos segundos. `print()` escribe en la consola visual; no se expone `input()` interactivo en esta versión, porque el worker síncrono no espera una respuesta de la UI. Usa `leer_sensor()` y `detectar()` como entradas del entorno.

Los objetivos son predicados sobre el estado final (`plantWet`, `allPlantsWet`, `doorOpen`, `switchOn`, `itemCollected`, `inventoryHas`, `playerAt`, `energyAtLeast`). El validador no compara el texto del código.
