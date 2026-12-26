/* Dedicated Pyodide Web Worker for Duolingo-style Python Academy */
import { PY_HELPERS_SOURCE } from './py-helpers.js';

let pyodide = null;
let initializing = null;
let runtimeBaseUrl = new URL('../../neurohuerto/vendor/pyodide/', self.location.href).href;

const RUNNER_PRELUDE = `
import builtins as _builtins
import io
import json
import sys
import time
import traceback

def __run_academy_python(source, stdin_list_json="[]", test_source="", setup_source="", cleanup_source="", max_steps=8000, timeout_seconds=7):
    started = time.monotonic()
    counter = {"steps": 0}
    stdin_queue = list(json.loads(stdin_list_json))

    def _mock_input(prompt=""):
        if prompt:
            print(prompt, end="")
        val = str(stdin_queue.pop(0)) if stdin_queue else "Steven"
        print(val)
        return val

    def _fresh_ns(name):
        env = {"__name__": name, "__builtins__": dict(vars(_builtins))}
        env["__builtins__"]["input"] = _mock_input
        return env

    ns = _fresh_ns("__main__")
    setup_ns = _fresh_ns("__preparacion__")
    cleanup_ns = _fresh_ns("__limpieza__")

    def trace(frame, event, arg):
        if event == "line" and frame.f_code.co_filename in ("<programa>", "<pruebas>", "<preparacion>", "<limpieza>"):
            counter["steps"] += 1
            if counter["steps"] > int(max_steps):
                raise TimeoutError("El programa superó el límite de instrucciones.")
            if time.monotonic() - started > float(timeout_seconds):
                raise TimeoutError("El programa tardó demasiado. Revisa si hay un ciclo infinito.")
        return trace

    sys.settrace(trace)
    try:
        if setup_source and str(setup_source).strip():
            exec(compile(str(setup_source), "<preparacion>", "exec"), setup_ns, setup_ns)
        exec(compile(str(source), "<programa>", "exec"), ns, ns)
        test_results = []
        if test_source and str(test_source).strip():
            ns["__TEST_RESULTS__"] = test_results
            ns["__USER_SOURCE__"] = str(source)
            ns.update(_ACADEMY_HELPERS)
            exec(compile(str(test_source), "<pruebas>", "exec"), ns, ns)
        return json.dumps({
            "ok": True,
            "steps": counter["steps"],
            "tests": test_results
        }, ensure_ascii=False)
    except BaseException as error:
        extracted = traceback.extract_tb(error.__traceback__)
        user_frames = [f for f in extracted if f.filename == "<programa>"]
        line = user_frames[-1].lineno if user_frames else getattr(error, "lineno", None)
        name = type(error).__name__
        message = str(error)
        explanations = {
            "NameError": "Usaste un nombre que no existe todavía. Revisa la ortografía o crea la variable antes.",
            "SyntaxError": "Hay un error de escritura en Python. Revisa dos puntos (:), paréntesis o comillas.",
            "IndentationError": "La sangría (los 4 espacios) no coincide dentro de tu bloque.",
            "TypeError": "Estás combinando tipos incompatibles (por ejemplo texto con número sin usar int() o str()).",
            "ValueError": "El valor no tiene el formato esperado para esa operación.",
            "ZeroDivisionError": "Intentaste dividir entre cero.",
            "IndexError": "Pediste una posición que está fuera del tamaño de la lista.",
            "KeyError": "Esa llave no existe dentro del diccionario.",
            "FileNotFoundError": "Ese archivo no existe. Revisa la ruta que estás usando.",
            "TimeoutError": "El código se detuvo por seguridad. Revisa si hay un ciclo while que nunca termina."
        }
        return json.dumps({
            "ok": False,
            "steps": counter["steps"],
            "tests": [],
            "error": {
                "name": name,
                "message": message,
                "line": line,
                "explanation": explanations.get(name, "Revisa esta línea y vuelve a intentar.")
            }
        }, ensure_ascii=False)
    finally:
        try:
            if cleanup_source and str(cleanup_source).strip():
                exec(compile(str(cleanup_source), "<limpieza>", "exec"), cleanup_ns, cleanup_ns)
        except BaseException:
            pass
        sys.settrace(None)
`;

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
    pyodide.runPython(PY_HELPERS_SOURCE);
    pyodide.runPython(RUNNER_PRELUDE);
    const version = pyodide.runPython('import sys; sys.version.split()[0]');
    self.postMessage({ type: 'ready', pythonVersion: version });
    return pyodide;
  })();

  try {
    return await initializing;
  } catch (err) {
    initializing = null;
    self.postMessage({ type: 'runtimeError', message: err?.message || String(err) });
    throw err;
  }
}

async function execute(msg) {
  const runtime = await initialize(msg.runtimeBaseUrl);
  const fn = runtime.globals.get('__run_academy_python');
  try {
    const raw = fn(
      String(msg.code ?? ''),
      JSON.stringify(Array.isArray(msg.inputs) ? msg.inputs : []),
      String(msg.testCode ?? ''),
      String(msg.setupCode ?? ''),
      String(msg.cleanupCode ?? ''),
      Number(msg.maxSteps ?? 8000),
      Number(msg.timeoutSeconds ?? 7)
    );
    const parsed = JSON.parse(String(raw));
    self.postMessage({ type: 'done', ...parsed });
  } finally {
    fn?.destroy?.();
  }
}

self.onmessage = async (event) => {
  const msg = event.data ?? {};
  if (msg.type === 'init') {
    try { await initialize(msg.runtimeBaseUrl); } catch { /* handled */ }
    return;
  }
  if (msg.type === 'run') {
    try {
      await execute(msg);
    } catch (err) {
      self.postMessage({
        type: 'done',
        ok: false,
        tests: [],
        error: { name: 'RuntimeError', message: err?.message || String(err), line: null, explanation: 'Error interno ejecutando Python.' }
      });
    }
  }
};
