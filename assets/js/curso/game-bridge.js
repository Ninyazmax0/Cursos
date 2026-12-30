/**
 * Game Bridge — conecta la interfaz con un motor de juego externo.
 * @module game-bridge
 */

/** @type {readonly string[]} Métodos obligatorios que debe exponer el motor. */
export const ENGINE_REQUIRED_METHODS = Object.freeze([
  'loadLevel',
  'start',
  'pause',
  'reset',
  'snapshot',
  'applyActions',
  'getStatus',
  'destroy'
]);

/**
 * Crea un puente hacia el motor de juego.
 * @param {Object} options
 * @param {HTMLCanvasElement} options.canvas — Canvas donde el motor dibujará.
 * @param {Function} options.onEvent — Callback para eventos del motor (name, payload).
 * @returns {Object} API del puente.
 */
export function createGameBridge({ canvas, onEvent }) {
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new TypeError('createGameBridge: "canvas" debe ser un HTMLCanvasElement.');
  }
  if (typeof onEvent !== 'function') {
    throw new TypeError('createGameBridge: "onEvent" debe ser una función.');
  }

  let engine = null;
  let moduleUrl = null;
  let phase = 'waiting'; // 'waiting' | 'loading' | 'ready' | 'error'
  let destroyCalled = false;

  /**
   * Valida que una URL sea same-origin relativa permitida.
   * @param {string} url
   * @returns {boolean}
   */
  function isAllowedModuleUrl(url) {
    if (typeof url !== 'string') return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    // Rechazar esquemas absolutos y pseudo-esquemas
    if (/^(https?:|javascript:|data:)/i.test(trimmed)) return false;
    // Rechazar traversal
    if (trimmed.includes('..')) return false;
    // Aceptar solo rutas relativas que empiecen por /, ./ o assets/
    return /^(\/|\.\/|assets\/)/.test(trimmed);
  }

  /**
   * Importa el módulo del motor con timeout.
   * @param {string} url
   * @returns {Promise<Object>} Módulo con createGame.
   */
  async function importEngineModule(url) {
    let timeoutId;
    const timeout = new Promise((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error('Timeout importando el motor (15s).')), 15000);
    });
    try {
      // import() no admite cancelación: el timeout solo deja de esperar la respuesta.
      const mod = await Promise.race([import(url), timeout]);
      const createGame = mod?.createGame ?? mod?.default?.createGame;
      if (typeof createGame !== 'function') {
        throw new Error('El módulo no exporta "createGame" (ni en default.createGame).');
      }
      return { createGame };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Valida que el motor tenga todos los métodos requeridos.
   * @param {Object} engineInstance
   * @throws {Error} Si falta algún método.
   */
  function validateEngine(engineInstance) {
    const missing = ENGINE_REQUIRED_METHODS.filter(m => typeof engineInstance[m] !== 'function');
    if (missing.length > 0) {
      throw new Error(`El motor no implementa los métodos requeridos: ${missing.join(', ')}`);
    }
  }

  /**
   * Crea wrappers seguros que no rompen si el motor no está conectado.
   */
  const safe = {
    loadLevel(level) {
      if (!engine) return false;
      try { engine.loadLevel(level); return true; } catch { return false; }
    },
    start() {
      if (!engine) return false;
      try { engine.start(); return true; } catch { return false; }
    },
    pause() {
      if (!engine) return false;
      try { engine.pause(); return true; } catch { return false; }
    },
    reset() {
      if (!engine) return false;
      try { engine.reset(); return true; } catch { return false; }
    },
    snapshot() {
      if (!engine) return null;
      try { return engine.snapshot(); } catch { return null; }
    },
    applyActions(actions) {
      if (!engine) {
        return [{ ok: false, detail: 'El motor todavía no está conectado.' }];
      }
      if (!Array.isArray(actions)) {
        return [{ ok: false, detail: 'applyActions espera un array de acciones.' }];
      }
      try {
        const result = engine.applyActions(actions);
        return Array.isArray(result) ? result : [{ ok: false, detail: 'Respuesta inválida del motor.' }];
      } catch (err) {
        return [{ ok: false, detail: String(err) }];
      }
    },
    async executeCode(code, options = {}) {
      if (!engine) {
        return { ok: false, completed: false, reason: 'El motor no está conectado.' };
      }
      if (typeof engine.executeCode !== 'function') {
        return { ok: false, completed: false, reason: 'Este motor no ejecuta código directamente.' };
      }
      try {
        const result = await engine.executeCode(code, options);
        return result && typeof result === 'object'
          ? result
          : { ok: false, completed: false, reason: 'Respuesta inválida del motor.' };
      } catch (err) {
        return { ok: false, completed: false, reason: String(err?.message ?? err) };
      }
    },
    getStatus() {
      if (!engine) {
        return { phase: 'waiting', reason: 'El motor no está conectado.' };
      }
      try {
        const status = engine.getStatus();
        return status && typeof status === 'object' ? status : { phase: 'unknown' };
      } catch {
        return { phase: 'error', reason: 'Error al obtener estado del motor.' };
      }
    },
    getEngineInfo() {
      return { connected: !!engine, phase, moduleUrl };
    },
    isConnected() {
      return !!engine;
    }
  };

  /**
   * Conecta el motor.
   * @param {Object} [opts={}]
   * @param {string} [opts.moduleUrl] — Ruta relativa same-origin al módulo ES del motor.
   * @returns {Promise<void>}
   */
  async function connect({ moduleUrl: providedUrl } = {}) {
    if (engine) {
      // Ya conectado: no hacer nada (idempotente)
      return;
    }
    phase = 'loading';

    let createGameFn = null;

    try {
      if (providedUrl) {
        if (!isAllowedModuleUrl(providedUrl)) {
          throw new Error('moduleUrl no permitido: debe ser ruta relativa same-origin que empiece por /, ./ o assets/ y sin "..".');
        }
        moduleUrl = providedUrl;
        const mod = await importEngineModule(moduleUrl);
        createGameFn = mod.createGame;
      } else if (typeof window.NeuroGame?.createGame === 'function') {
        createGameFn = window.NeuroGame.createGame;
        moduleUrl = 'window.NeuroGame';
      } else {
        throw new Error('No se proporcionó moduleUrl y window.NeuroGame.createGame no está disponible.');
      }
    } catch (err) {
      phase = 'error';
      moduleUrl = null;
      throw err;
    }

    // Instanciar motor
    try {
      engine = createGameFn(canvas, { onEvent });
    } catch (err) {
      phase = 'error';
      engine = null;
      throw new Error(`Error instanciando el motor: ${err}`);
    }

    // Validar métodos requeridos
    try {
      validateEngine(engine);
    } catch (err) {
      // Limpiar si falla validación
      try { engine.destroy?.(); } catch {}
      engine = null;
      phase = 'error';
      throw err;
    }

    // El motor puede haber dejado también window.NeuroGame tras importar
    // (no hacemos nada extra, solo documentamos que puede ocurrir)

    phase = 'ready';
    destroyCalled = false;
  }

  /**
   * Desconecta el motor de forma segura.
   */
  function disconnect() {
    if (engine && !destroyCalled) {
      destroyCalled = true;
      try { engine.destroy(); } catch {}
    }
    engine = null;
    moduleUrl = null;
    phase = 'waiting';
  }

  // API pública
  return Object.freeze({
    connect,
    disconnect,
    loadLevel: safe.loadLevel,
    start: safe.start,
    pause: safe.pause,
    reset: safe.reset,
    applyActions: safe.applyActions,
    snapshot: safe.snapshot,
    executeCode: safe.executeCode,
    getStatus: safe.getStatus,
    isConnected: safe.isConnected,
    getEngineInfo: safe.getEngineInfo
  });
}