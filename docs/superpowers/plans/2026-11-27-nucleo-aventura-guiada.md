# Arcadia: Núcleo — aventura guiada Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Convertir el nivel 2 en una aventura guiada donde un principiante aprende funciones, variables, tipos y condiciones escribiendo código con Lumen.

**Architecture:** Una máquina de estados pedagógica separada del runtime. El contenido declara pasos y pistas; el motor valida acciones reales; la interfaz presenta una acción cada vez sin alterar la seguridad existente.

**Tech Stack:** JavaScript ES Modules, CSS, IndexedDB, Playwright y `node --test`.

## Global Constraints

- Conservar workers, IndexedDB, CSP, estrellas y contratos existentes.
- No añadir Firebase, IA generativa, dependencias npm ni respuestas tipo quiz.
- Lumen explica comandos pero nunca escribe en el editor.
- Mantener la broma de que Lumen no tiene dedos.
- Una acción principal por paso; cuatro niveles de pista 0–3.
- No hacer commits ni mutaciones de Git.

---

### Task 1: Contenido y motor pedagógico

**Files:**
- Create: `assets/js/nucleo/lessons.js`
- Create: `assets/js/nucleo/lesson-engine.js`
- Test: `tests/nucleo/lesson-engine.test.mjs`

**Interfaces:**
- `createLessonEngine(missionId)` con `getStep()`, `getHint(level)`, `complete(action)` y `getProgress()`.
- Pasos `explain`, `demo`, `edit`, `predict`, `challenge`; pistas 0–3.

- [x] Escribir pruebas fallidas de orden, cuatro pistas distintas, acciones requeridas y humor de no tener dedos.
- [x] Ejecutar RED con `node --test tests/nucleo/lesson-engine.test.mjs`.
- [x] Implementar contenido y transiciones sin permitir avance por clics ciegos.
- [x] Ejecutar GREEN y comprobar que el ejemplo no es la solución completa.

### Task 2: Lumen expresivo y ciclo visible

**Files:**
- Modify: `assets/js/nucleo/guide.js`
- Modify: `arcadia_nucleo.html`
- Modify: `assets/css/arcadia-nucleo.css`
- Test: `tests/nucleo/guide.spec.js`

**Interfaces:**
- `setLesson(engine)`, `showStep(step)`, `setExpression(name)`, `showHint(level)`.
- Ciclo `Entiendo → Planeo → Escribo → Pruebo` y una acción principal por paso.

- [x] Escribir prueba fallida de expresiones, pistas 0–3, glosario y accesibilidad.
- [x] Implementar avatar expresivo, foco de acción, ciclo y demostración entrada/salida.
- [x] Ejecutar GREEN en escritorio y móvil con movimiento reducido.

### Task 3: Integración con editor y juego

**Files:**
- Modify: `assets/js/nucleo/main.js`
- Modify: `assets/js/nucleo/missions.js`
- Test: `tests/nucleo/guided-mission.spec.js`

**Interfaces:**
- `getLessonStep(missionId, stepId)` y `advanceLesson()` coordinados con edición y ejecución.
- El archivo inicial contiene estructura incompleta y comentarios sencillos.

- [x] Escribir recorrido fallido que complete identidad y nivel 2 usando solo las acciones visibles.
- [x] Conectar pasos `demo/edit/predict/challenge` con archivos, ejecución y estrellas.
- [x] Ejecutar GREEN verificando que Lumen no escribe y que el movimiento funciona.

### Task 4: Regresiones y acabado

**Files:**
- Modify: `README.md`
- Test: suites existentes en `tests/nucleo/`

**Interfaces:**
- Conservar importación, cofres, seguridad y persistencia.

- [x] Ejecutar 19+ pruebas unitarias y todas las integraciones anteriores.
- [x] Capturar nivel 2 en escritorio y móvil; corregir solapamientos.
- [x] Revisar consola, accesibilidad, rendimiento y diff sin commitear.
