import { EventBus } from '../core/EventBus.js';

export const PYODIDE_VERSION = '314.0.8';
// Bundled, same-origin runtime. This path also works from the dist/ copy.
export const DEFAULT_PYODIDE_BASE_URL = new URL('../../vendor/pyodide/', import.meta.url).href;

export class PythonRunner {
  constructor({ runtimeBaseUrl = DEFAULT_PYODIDE_BASE_URL, timeoutMs = 12000, actionDelay = 0.18 } = {}) {
    this.runtimeBaseUrl = runtimeBaseUrl;
    this.timeoutMs = timeoutMs;
    this.actionDelay = actionDelay;
    this.events = new EventBus();
    this.worker = null;
    this.ready = false;
    this.running = false;
    this.timer = null;
    this.pending = null;
    this.#spawnWorker();
  }

  #spawnWorker() {
    if (typeof Worker === 'undefined') {
      this.events.emit('runtimeError', { message: 'Este navegador no permite Web Workers.' });
      return;
    }
    this.worker = new Worker(new URL('./python.worker.js', import.meta.url), { type: 'module' });
    this.worker.onmessage = ({ data }) => {
      if (data.type === 'ready') {
        this.ready = true;
        this.events.emit('ready', data);
      } else if (data.type === 'runtimeError') {
        this.events.emit('runtimeError', data);
        if (this.pending) {
          this.#settle(false, new Error(data.message));
        }
      } else {
        this.events.emit('message', data);
        if (data.type === 'done') this.#settle(data.ok !== false, null, data);
      }
    };
    this.worker.onerror = (error) => {
      this.events.emit('runtimeError', { message: error.message || 'Fallo inesperado en el worker de Python.' });
      this.#settle(false, error);
    };
    this.worker.postMessage({ type: 'init', runtimeBaseUrl: this.runtimeBaseUrl });
  }

  on(event, listener) { return this.events.on(event, listener); }

  execute(code, state, options = {}) {
    if (this.running) return Promise.reject(new Error('Ya hay un programa en ejecución.'));
    if (!this.worker) return Promise.reject(new Error('El worker de Python no está disponible.'));
    this.running = true;
    this.pending = {};
    this.events.emit('executionStarted', { code });
    const timeoutMs = options.timeoutMs ?? this.timeoutMs;
    this.timer = setTimeout(() => {
      this.#terminateWorker();
      this.#spawnWorker();
      this.events.emit('timeout', { message: 'La ejecución superó el tiempo permitido y se detuvo.' });
      this.#settle(false, new Error('Tiempo límite de ejecución superado.'));
    }, timeoutMs);
    this.worker.postMessage({
      type: 'run',
      code,
      state,
      runtimeBaseUrl: this.runtimeBaseUrl,
      actionDelay: options.actionDelay ?? this.actionDelay,
      maxSteps: options.maxSteps ?? 6000,
      pythonTimeoutSeconds: options.pythonTimeoutSeconds ?? 8,
    });
    return new Promise((resolve, reject) => {
      this.pending.resolve = resolve;
      this.pending.reject = reject;
    });
  }

  #settle(ok, error, data) {
    if (!this.pending) return;
    clearTimeout(this.timer);
    this.timer = null;
    const pending = this.pending;
    this.pending = null;
    this.running = false;
    if (error) pending.reject(error);
    else pending.resolve({ ok, ...data });
    this.events.emit('executionSettled', { ok, error, data });
  }

  #terminateWorker() {
    if (this.worker) {
      this.worker.onmessage = null;
      this.worker.onerror = null;
      this.worker.terminate();
    }
    this.worker = null;
    this.ready = false;
  }

  stop() {
    if (!this.running) return false;
    this.#terminateWorker();
    clearTimeout(this.timer);
    const pending = this.pending;
    this.pending = null;
    this.running = false;
    pending?.resolve?.({ ok: false, stopped: true });
    this.events.emit('stopped', {});
    this.#spawnWorker();
    return true;
  }

  setRuntimeBaseUrl(url) {
    this.runtimeBaseUrl = url;
    this.#terminateWorker();
    this.#spawnWorker();
  }

  destroy() {
    this.#terminateWorker();
    clearTimeout(this.timer);
    this.pending?.resolve?.({ ok: false, stopped: true });
    this.pending = null;
    this.events.clear();
  }
}
