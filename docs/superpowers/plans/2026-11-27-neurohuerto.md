# Neurohuerto Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adaptar Cropbots en un juego de seis misiones donde el jugador construye y entrena una red neuronal en Python para automatizar un huerto.

**Architecture:** Kaplay y los módulos MIT de Cropbots para mapa/navegación; Python aislado para lógica y entrenamiento; grafo propio para pesos y pérdida; IndexedDB para progreso. Todo local y con contenido pedagógico explícito.

**Tech Stack:** Kaplay, JavaScript ES Modules, Python/Pyodide, Canvas, IndexedDB, Playwright y `node --test`.

## Global Constraints

- Conservar licencia MIT y copyright de Cropbots; no copiar gráficos con origen incierto.
- No Firebase, red externa, numpy, IA generativa ni dependencias npm.
- Red neuronal en Python puro con sigmoide estable y semilla determinista.
- Explicaciones técnicas atómicas; Lumen no escribe por el jugador.
- No hacer commits ni mutaciones de Git.

---

### Task 1: Motor neuronal y contratos de misiones

**Files:**
- Create: `assets/js/neurohuerto/missions.js`
- Create: `assets/js/neurohuerto/grader.js`
- Test: `tests/neurohuerto/grader.test.mjs`

**Interfaces:**
- `MISSIONS`, `validateNeuron`, `evaluateTraining`, `evaluateXor`, `evaluateHidden`, `validateModel`.
- Validación de propagación, pérdida descendente, XOR simple fallido, red oculta exitosa y modelo JSON.

- [ ] Escribir pruebas fallidas de propagación, entrenamiento, XOR y modelo.
- [ ] Ejecutar RED con `node --test tests/neurohuerto/grader.test.mjs`.
- [ ] Implementar contratos y evaluadores puros.
- [ ] Ejecutar GREEN.

### Task 2: Runtime Python y entrenamiento real

**Files:**
- Create: `assets/js/neurohuerto/python.js`
- Create: `assets/js/neurohuerto/python-worker.js`
- Test: `tests/neurohuerto/python.spec.js`

**Interfaces:**
- `runPython(source, input)` → `{ ok, result, logs, error }`, timeout y límites.
- Entrada/salida JSON; Worker terminable.

- [ ] Probar RED: sigmoide, entrenamiento, XOR, timeout y falta de red.
- [ ] Implementar Pyodide en Worker con aislamiento.
- [ ] Ejecutar GREEN con dos implementaciones válidas.

### Task 3: Mundo Cropbots y grafo neuronal

**Files:**
- Create: `assets/js/vendor/cropbots/map.js`
- Create: `assets/js/vendor/cropbots/ai.js`
- Create: `assets/js/vendor/cropbots/draw.js`
- Create: `assets/js/neurohuerto/world.js`
- Create: `assets/js/neurohuerto/network-view.js`
- Create: `assets/img/neurohuerto/`
- Test: `tests/neurohuerto/world.spec.js`

**Interfaces:**
- `createWorld()` con `setTile`, `setMoisture`, `setRobotDecision`, `snapshot`.
- `createNetworkView()` con `setWeights`, `setLoss`, `setPrediction`.

- [ ] Probar mapa, robot, grafo y actualizaciones sin sprites externos.
- [ ] Generar tiles propios y conectar módulos MIT.
- [ ] Ejecutar GREEN visual y funcional.

### Task 4: Guía, editor y seis misiones

**Files:**
- Create: `neurohuerto.html`
- Create: `assets/css/neurohuerto.css`
- Create: `assets/js/neurohuerto/main.js`
- Create: `assets/js/neurohuerto/guide.js`
- Create: `assets/js/neurohuerto/store.js`
- Create: `assets/js/neurohuerto/lessons.js`
- Test: `tests/neurohuerto/missions.spec.js`

**Interfaces:**
- Seis misiones persistentes con edición y ejecución real.
- Explicación atómica, cuatro pistas, modelo exportado.

- [ ] Escribir recorrido fallido que complete las seis misiones.
- [ ] Implementar interfaz, contenido, persistencia y evaluación.
- [ ] Ejecutar GREEN en escritorio y móvil.

### Task 5: Legal, regresiones y acabado

**Files:**
- Create: `NOTICE`
- Create: `LICENSE-CROPBOTS`
- Modify: `README.md`
- Modify: `desafios_hub.html`

- [ ] Añadir entrada y créditos MIT.
- [ ] Ejecutar todas las suites y revisar ausencia de red, persistencia y consola.
- [ ] Capturar, revisar y no commitear.
