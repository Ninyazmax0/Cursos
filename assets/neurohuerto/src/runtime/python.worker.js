/* Dedicated worker: learner code never runs on the visual/UI thread. */
let pyodide = null;
let initializing = null;
let runtimeBaseUrl = new URL('../../vendor/pyodide/', self.location.href).href;

async function initialize(baseUrl) {
  if (pyodide) return pyodide;
  if (initializing) return initializing;
  runtimeBaseUrl = baseUrl || runtimeBaseUrl;
  runtimeBaseUrl = new URL(runtimeBaseUrl, self.location.href).href;
  if (!runtimeBaseUrl.endsWith('/')) runtimeBaseUrl += '/';
  initializing = (async () => {
    const moduleUrl = new URL('pyodide.mjs', runtimeBaseUrl).href;
    const { loadPyodide } = await import(moduleUrl);
    pyodide = await loadPyodide({ indexURL: runtimeBaseUrl });
    pyodide.setStdout({ batched: (text) => self.postMessage({ type: 'stdout', text }) });
    pyodide.setStderr({ batched: (text) => self.postMessage({ type: 'stderr', text }) });
    self.postMessage({ type: 'ready', pythonVersion: pyodide.runPython('import sys; sys.version.split()[0]') });
    return pyodide;
  })();
  try { return await initializing; }
  catch (error) {
    initializing = null;
    self.postMessage({ type: 'runtimeError', message: error?.message || String(error) });
    throw error;
  }
}

async function execute(message) {
  const runtime = await initialize(message.runtimeBaseUrl);
  const apiUrl = new URL('./api.py', self.location.href);
  const response = await fetch(apiUrl);
  if (!response.ok) throw new Error(`No se pudo cargar la API Python (${response.status}).`);
  const apiSource = await response.text();
  const namespace = runtime.toPy({});
  namespace.set('__world_json', JSON.stringify(message.state));
  namespace.set('__action_delay', Number(message.actionDelay ?? 0.18));
  namespace.set('__neuro_emit', (raw) => {
    try { self.postMessage(JSON.parse(String(raw))); }
    catch (error) { self.postMessage({ type: 'runtimeError', message: `No se pudo comunicar una acción: ${error.message}` }); }
  });
  runtime.runPython(apiSource, { globals: namespace });
  namespace.set('__source', String(message.code ?? ''));
  namespace.set('__max_steps', Number(message.maxSteps ?? 6000));
  namespace.set('__timeout_seconds', Number(message.pythonTimeoutSeconds ?? 8));
  try {
    runtime.runPython('__run_user_code(__source, __max_steps, __timeout_seconds)', { globals: namespace });
  } finally {
    namespace.destroy();
  }
}

self.onmessage = async (event) => {
  const message = event.data ?? {};
  if (message.type === 'init') {
    try { await initialize(message.runtimeBaseUrl); }
    catch { /* Error has already been reported through runtimeError. */ }
    return;
  }
  if (message.type === 'run') {
    try { await execute(message); }
    catch (error) {
      self.postMessage({ type: 'runtimeError', message: error?.message || String(error) });
      self.postMessage({ type: 'done', ok: false });
    }
  }
};
