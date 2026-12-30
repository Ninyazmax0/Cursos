/**
 * Adaptador del motor de Neurohuerto al contrato del curso.
 *
 * El motor original (assets/neurohuerto) trae su propia interfaz completa
 * (topbar, editor y consola). Aquí solo usamos su núcleo: GameEngine para la
 * lógica, CanvasRenderer para el mundo y PythonRunner para ejecutar Python
 * local con Pyodide.
 *
 * @module neuro-game
 */

import { GameEngine } from '../../neurohuerto/src/core/GameEngine.js';
import { CanvasRenderer } from '../../neurohuerto/src/renderer/CanvasRenderer.js';
import { PythonRunner } from '../../neurohuerto/src/runtime/PythonRunner.js';

const LEVELS_URL = new URL('../../neurohuerto/src/data/levels.json', import.meta.url);
const ATLAS_URL = new URL('../../img/curso/game/world-atlas-piedra.png', import.meta.url);
// Hoja de la protagonista: versión recoloreada de la del motor (caperuza roja de la maqueta).
// Se genera con scripts/recolor-hood.ps1 a partir de assets/neurohuerto/src/assets/explorer-walk.png.
const EXPLORER_URL = new URL('../../img/curso/game/explorer-walk-rojo.png', import.meta.url);

// Paleta del mundo: 'verdant' | 'dusk' | 'glass' | 'ancient'.
// 'ancient' usa suelo de piedra y luz violeta, como la maqueta de referencia.
const FORCE_THEME = 'ancient';

const ACTION_LABELS = {
  mover: 'Avanzar',
  saltar: 'Saltar',
  regar: 'Regar',
  recoger: 'Recoger',
  abrir: 'Abrir',
  activar: 'Activar',
  esperar: 'Esperar'
};

/**
 * El progreso lo lleva el curso, así que el motor no bloquea ninguna misión.
 */
function createProgressShim() {
  return {
    setCurrentLevel() {},
    isUnlocked() { return true; },
    complete(mission) {
      return { xp: mission?.reward?.xp ?? 20, badge: mission?.reward?.badge ?? null };
    },
    getStats() { return { completed: 0, total: 0 }; },
    export() { return '{}'; },
    import() {}
  };
}

function formatError(error) {
  if (!error) return 'Error desconocido.';
  if (typeof error === 'string') return error;
  const name = error.name ? `${error.name}: ` : '';
  const message = error.message ?? error.raw ?? 'La ejecución falló.';
  const parts = [`${name}${message}`];
  if (error.line) parts.push(`Línea ${error.line}.`);
  if (error.explanation) parts.push(error.explanation);
  return parts.join(' ');
}

/**
 * Crea el motor del juego.
 * @param {HTMLCanvasElement} canvas
 * @param {{ onEvent?: Function }} options
 * @returns {Object} Motor con el contrato del curso.
 */
export function createGame(canvas, { onEvent } = {}) {
  const emit = (event) => {
    if (!event || typeof event.type !== 'string') return;
    try { onEvent?.(event); } catch { /* Un fallo del oyente no debe tumbar el motor. */ }
  };

  let engine = null;
  let renderer = null;
  let runner = null;
  let mission = null;
  let completed = false;
  let pendingLevel = null;
  let runNotices = [];
  let runActions = [];
  let runError = null;

  const ready = (async () => {
    const response = await fetch(LEVELS_URL);
    if (!response.ok) {
      throw new Error(`No se pudo cargar el catálogo de niveles (${response.status}).`);
    }
    const payload = await response.json();
    const worlds = Array.isArray(payload) ? payload : (payload.worlds ?? []);

    engine = new GameEngine(worlds, { progress: createProgressShim() });
    renderer = new CanvasRenderer(canvas, ATLAS_URL.href, EXPLORER_URL.href);
    renderer.setAutoCamera(true);
    runner = new PythonRunner();

    runner.on('message', message => engine.handleRuntimeMessage(message));
    runner.on('runtimeError', error => {
      emit({ type: 'log', text: error?.message ?? 'Error del runtime de Python.', level: 'error' });
    });
    runner.on('ready', () => emit({ type: 'python-ready' }));

    engine.on('levelLoaded', ({ mission: loaded, state: initialState }) => {
      mission = loaded;
      if (FORCE_THEME && loaded.map) loaded.map.theme = FORCE_THEME;
      completed = false;
      renderer.setScene(loaded, initialState ?? engine.getState());
      emit({
        type: 'level-loaded',
        level: {
          id: loaded.id,
          title: loaded.title,
          objective: loaded.objective,
          concept: loaded.concept,
          hints: loaded.hints ?? [],
          goalCount: loaded.goal?.all?.length ?? 0,
          energy: loaded.energy ?? 0
        },
        snapshot: initialState ?? engine.getState()
      });
    });

    engine.on('action', ({ action, payload, state: nextState }) => {
      renderer.setState(nextState);
      renderer.playAction(action, payload ?? {});
      runActions.push({ action, payload: payload ?? {} });
      const label = ACTION_LABELS[action] ?? action;
      const detail = payload?.id ? `: ${payload.id}` : payload?.direction ? ` (${payload.direction})` : '';
      const statusTag = payload?.blocked ? ' [bloqueado]' : '';
      emit({ type: 'log', text: `${label}${detail}${statusTag}`, level: payload?.blocked ? 'warn' : 'info' });
    });

    engine.on('stdout', ({ text }) => emit({ type: 'log', text: text ?? '' }));

    engine.on('notice', ({ text }) => {
      const msg = String(text ?? '').trim();
      if (msg) {
        runNotices.push(msg);
        emit({ type: 'log', text: msg, level: 'warn' });
        emit({ type: 'notice', text: msg });
      }
    });

    engine.on('line', ({ line }) => {
      if (Number.isFinite(line)) emit({ type: 'line', line });
    });

    engine.on('sensorRead', ({ sensor, value }) => {
      renderer?.playScan(sensor, value);
      emit({ type: 'sensor', sensor, value });
      emit({ type: 'log', text: `Sensor ${sensor} = ${value}`, level: 'info' });
    });

    engine.on('executionError', error => {
      runError = error;
      emit({ type: 'log', text: formatError(error), level: 'error' });
    });

    engine.on('goalProgress', progress => {
      emit({
        type: 'entity-changed',
        patch: {
          goalsSatisfied: progress.satisfied,
          goalsTotal: progress.total,
          complete: progress.complete,
          energy: engine.getState()?.energy ?? 0,
          snapshot: engine.getState()
        }
      });
    });

    engine.on('levelCompleted', data => {
      completed = true;
      renderer.playVictory();
      emit({ type: 'level-complete', missionId: data.missionId, title: data.title, reward: data.reward });
    });

    emit({ type: 'engine-ready' });

    if (pendingLevel) {
      const level = pendingLevel;
      pendingLevel = null;
      loadNow(level);
    }
  })().catch(error => {
    emit({ type: 'engine-error', message: error?.message ?? String(error) });
  });

  function loadNow(level) {
    const id = level?.id;
    if (!id) return false;
    try {
      engine.loadLevel(id);
      return true;
    } catch (err) {
      emit({ type: 'log', text: `No se pudo cargar la misión: ${err.message}`, level: 'error' });
      return false;
    }
  }

  return {
    loadLevel(level) {
      if (!engine) {
        pendingLevel = level;
        return true;
      }
      return loadNow(level);
    },

    start() {
      if (renderer && !renderer.frameId) {
        renderer.frameId = requestAnimationFrame(renderer.loop);
      }
      return true;
    },

    pause() {
      if (renderer?.frameId) {
        cancelAnimationFrame(renderer.frameId);
        renderer.frameId = 0;
      }
      return true;
    },

    reset() {
      if (!engine) return false;
      const snapshot = engine.reset();
      if (snapshot && renderer && mission) renderer.setScene(mission, snapshot);
      else if (snapshot && renderer) renderer.setState(snapshot);
      completed = false;
      emit({
        type: 'entity-changed',
        patch: {
          goalsSatisfied: 0,
          goalsTotal: mission?.goal?.all?.length ?? 0,
          energy: snapshot?.energy ?? mission?.energy ?? 0,
          snapshot
        }
      });
      return true;
    },

    snapshot() {
      return engine?.getState() ?? null;
    },

    applyActions() {
      return [{ ok: false, detail: 'Este motor ejecuta código Python directamente: usa executeCode().' }];
    },

    async executeCode(code, options = {}) {
      await ready;
      if (!engine || !runner) {
        return { ok: false, completed: false, reason: 'El motor todavía no está listo.' };
      }
      // Cada ejecución parte del estado inicial de la misión para evaluar el código de forma justa.
      const snapshot = engine.reset();
      completed = false;
      runNotices = [];
      runActions = [];
      runError = null;
      if (snapshot && renderer && mission) {
        renderer.setScene(mission, snapshot);
      }
      emit({
        type: 'entity-changed',
        patch: {
          goalsSatisfied: 0,
          goalsTotal: mission?.goal?.all?.length ?? 0,
          energy: snapshot?.energy ?? mission?.energy ?? 0,
          snapshot
        }
      });
      try {
        const execOptions = {};
        if (options?.actionDelay !== undefined) execOptions.actionDelay = options.actionDelay;
        const result = await runner.execute(String(code ?? ''), snapshot, execOptions);
        const ok = result?.ok !== false;
        const endSnapshot = engine.getState();
        emit({
          type: 'entity-changed',
          patch: {
            energy: endSnapshot?.energy ?? 0,
            snapshot: endSnapshot
          }
        });
        return {
          ok,
          completed,
          reason: ok ? undefined : 'La ejecución terminó con errores.',
          snapshot: endSnapshot,
          notices: [...runNotices],
          actions: [...runActions],
          error: runError
        };
      } catch (err) {
        const reason = err?.message ?? String(err);
        emit({ type: 'log', text: reason, level: 'error' });
        return {
          ok: false,
          completed,
          reason,
          snapshot: engine.getState(),
          notices: [...runNotices],
          actions: [...runActions],
          error: runError ?? { message: reason }
        };
      }
    },

    getStatus() {
      if (!engine) return { phase: 'loading', reason: 'Cargando el motor.' };
      if (completed) return { phase: 'won', reason: 'Misión completada.' };
      return { phase: 'ready', reason: 'Mundo listo.' };
    },

    getMission() {
      return mission;
    },

    destroy() {
      renderer?.destroy();
      runner?.destroy();
      engine?.destroy();
      renderer = null;
      runner = null;
      engine = null;
      mission = null;
    }
  };
}

export default { createGame };
