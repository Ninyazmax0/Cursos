# Arquitectura

## Capas

```text
Plataforma anfitriona
        │
        ▼
NeurohuertoGame (SDK público)
        │
        ▼
GameApp ────────────── EventBus de integración
  │       │       │
  │       │       └── AudioSystem (Web Audio procedural)
  │       └────────── CodeEditor (textarea + Prism)
  │
  ├── GameEngine ─── ProgressStore
  │       │
  │       └── objetivos verificados sobre estado del mundo
  │
  ├── CanvasRenderer ─── atlas pixel-art / partículas / iluminación
  │
  └── PythonRunner ─── Dedicated module Worker ─── Pyodide / CPython WebAssembly
                                │
                                └── api.py ─── eventos JSON ─── GameEngine
```

## Límites de responsabilidad

- **SDK**: ciclo de vida, carga del catálogo y contrato de integración.
- **GameApp**: compone la interfaz y conecta eventos; no decide reglas de colisión ni valida el objetivo directamente.
- **GameEngine**: carga misiones, crea estados iniciales, sincroniza snapshots, resuelve colisiones en el estado JS y valida predicados de objetivos.
- **CanvasRenderer**: dibuja entidades según estado recibido. No contiene reglas de progresión ni interpreta Python.
- **PythonRunner**: ciclo de vida del worker, tiempo límite duro y transporte de mensajes.
- **python.worker.js**: inicializa Pyodide una vez por worker, crea un namespace aislado por ejecución, carga API Python y envía eventos.
- **api.py**: API de alto nivel de la misión, estado del mundo dentro de Python, límites de acciones y diagnóstico de errores.
- **ProgressStore**: XP, estrellas, medallas y misiones completadas; exportación/importación JSON.
- **EventBus**: desacopla motor, UI y plataforma anfitriona.

## Flujo de ejecución

1. `GameApp.execute()` reinicia la simulación a su estado de misión y entrega un snapshot inicial al runner.
2. `PythonRunner` envía código y estado al worker. El hilo principal mantiene Canvas y controles activos.
3. El worker carga el runtime si aún no está inicializado, importa `api.py` y crea un diccionario global Python nuevo para el programa del alumno.
4. `api.py` ofrece acciones como `mover`, `regar` y `activar`, y consulta sensores usando el mismo estado Python.
5. Cada acción produce un mensaje JSON con snapshot actualizado. La UI lo aplica al motor y renderiza los cambios.
6. El motor comprueba `goal.all` sobre ese estado. Si todos los predicados se cumplen, registra recompensa y emite `levelCompleted`.
7. Los errores incluyen tipo, texto, línea del usuario y explicación cuando hay diagnóstico disponible.

## Adaptadores de lenguajes

La fachada pública no expone los detalles de Pyodide. Para incorporar otro lenguaje en el futuro, define un adaptador con las operaciones `initialize`, `execute(code, initialState)`, `stop`, `onMessage` y `destroy`; conserva el contrato de mensajes `line`, `action`, `stdout`, `error` y `done`. El motor de juego y el renderer no necesitan saber cómo se ejecuta cada lenguaje.

Por ahora solo existe el adaptador Python. `setLanguage()` valida y rechaza explícitamente otros nombres en lugar de simular su funcionamiento.

## Progreso y persistencia

La versión inicial usa `localStorage` en el origen que aloja el juego. La fachada expone importación/exportación JSON y eventos para que una plataforma con backend sincronice progreso autenticado. La autoridad de XP y logros sensibles debe mantenerse en el backend anfitrión.

## Character animation

The explorer uses `src/assets/explorer-walk.png`, a transparent 4×4 sheet (128×128 per frame). Each row is a direction (`down`, `left`, `right`, `up`); columns 0–3 are the walk cycle. `CharacterAnimation.js` selects the frame from movement speed and action/victory state. Byte follows the explorer with spring interpolation and a four-beat hover/tilt/light pulse driven by the same animation clock. The sheet can be replaced by a larger animation atlas without changing the game API.
