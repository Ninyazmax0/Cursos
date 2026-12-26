/**
 * Runner limpio de Python en Pyodide para Academia Python con Lumen.
 * @module curso/py-runner
 */

const DEFAULT_PYODIDE_URL = new URL('../../neurohuerto/vendor/pyodide/', import.meta.url).href;

export function createPythonAcademyRunner({ runtimeBaseUrl = DEFAULT_PYODIDE_URL, timeoutMs = 15000, onEvent } = {}) {
  let worker = null;
  let ready = false;
  let running = false;
  let pending = null;
  let timer = null;

  function emit(event) {
    try { onEvent?.(event); } catch { /* ignore */ }
  }

  function settle(result) {
    if (!pending) return;
    clearTimeout(timer);
    timer = null;
    const p = pending;
    pending = null;
    running = false;
    p.resolve(result);
  }

  function terminate() {
    if (worker) {
      worker.onmessage = null;
      worker.onerror = null;
      worker.terminate();
      worker = null;
    }
    ready = false;
  }

  function spawn() {
    if (typeof Worker === 'undefined') {
      emit({ type: 'runtime-error', message: 'Este navegador no soporta Web Workers.' });
      return;
    }
    worker = new Worker(new URL('./py-duolingo.worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      if (!data) return;
      if (data.type === 'ready') {
        ready = true;
        emit({ type: 'ready', pythonVersion: data.pythonVersion });
      } else if (data.type === 'stdout') {
        emit({ type: 'stdout', text: data.text ?? '' });
      } else if (data.type === 'stderr') {
        emit({ type: 'stderr', text: data.text ?? '' });
      } else if (data.type === 'runtimeError') {
        emit({ type: 'runtime-error', message: data.message });
        settle({
          ok: false,
          tests: [],
          error: { name: 'RuntimeError', message: data.message, line: null, explanation: data.message }
        });
      } else if (data.type === 'done') {
        settle({
          ok: Boolean(data.ok),
          steps: data.steps ?? 0,
          tests: Array.isArray(data.tests) ? data.tests : [],
          error: data.error ?? null
        });
      }
    };
    worker.onerror = (err) => {
      const msg = err?.message || 'Error inesperado en el worker de Python.';
      emit({ type: 'runtime-error', message: msg });
      settle({ ok: false, tests: [], error: { name: 'WorkerError', message: msg, line: null, explanation: msg } });
    };
    worker.postMessage({ type: 'init', runtimeBaseUrl });
  }

  spawn();

  return {
    isReady() { return ready; },
    isRunning() { return running; },
    execute({ code, inputs = [], testCode = '', setupCode = '', cleanupCode = '', maxSteps = 8000, timeoutSeconds = 7 }) {
      if (running) {
        return Promise.resolve({ ok: false, tests: [], error: { name: 'Busy', message: 'Ya hay una ejecución en curso.' } });
      }
      if (!worker) {
        return Promise.resolve({ ok: false, tests: [], error: { name: 'NoWorker', message: 'Python no está disponible.' } });
      }
      running = true;
      return new Promise((resolve) => {
        pending = { resolve };
        timer = setTimeout(() => {
          terminate();
          spawn();
          settle({
            ok: false,
            tests: [],
            error: {
              name: 'TimeoutError',
              message: 'La ejecución superó el tiempo límite.',
              line: null,
              explanation: 'Revisa si dejaste un bucle infinito.'
            }
          });
        }, timeoutMs);
        worker.postMessage({
          type: 'run',
          code: String(code ?? ''),
          inputs,
          testCode,
          setupCode,
          cleanupCode,
          maxSteps,
          timeoutSeconds,
          runtimeBaseUrl
        });
      });
    },
    destroy() {
      clearTimeout(timer);
      terminate();
    }
  };
}
