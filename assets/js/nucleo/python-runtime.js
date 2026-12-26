const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/';
let session = null;
let queue = Promise.resolve();

const PYTHON_RUN = String.raw`
import json
import copy
_estado = json.loads(__initial_json)
_responses = []
_fatal = None
_user_globals = {}
try:
    exec(__source, _user_globals)
except Exception as exc:
    _fatal = str(exc)

for _peticion in json.loads(__calls_json):
    if _fatal:
        break
    try:
        _resp = _user_globals["manejar_inventario"](_peticion, _estado)
        if not isinstance(_resp, dict) or not isinstance(_resp.get("ok"), bool) or "datos" not in _resp or "error" not in _resp:
            raise ValueError("La respuesta debe contener ok, datos y error")
        if not _resp["ok"] and (not isinstance(_resp["error"], dict) or not _resp["error"].get("code") or not _resp["error"].get("message")):
            raise ValueError("Los errores necesitan code y message")
        if _resp["ok"]:
            _datos = _resp["datos"]
            if isinstance(_datos, dict) and isinstance(_datos.get("inventario"), list):
                _estado = _datos["inventario"]
            elif isinstance(_datos, list):
                _estado = _datos
    except Exception as exc:
        _resp = {"ok": False, "datos": None, "error": {"code": "ERROR_DE_EJECUCION", "message": str(exc)}, "_runtime_error": True}
    _responses.append(copy.deepcopy(_resp))

json.dumps({"fatal": _fatal, "responses": _responses, "inventory": _estado}, ensure_ascii=False)
`;

function destroySession(target = session) {
    if (!target) return;
    removeEventListener('message', target.onMessage);
    if (target.pending) {
        clearTimeout(target.pending.timer);
        target.pending = null;
    }
    target.iframe.remove();
    if (session === target) session = null;
}

function createSession() {
    const nonce = crypto.randomUUID();
    const workerSource = `
let pyodide = null;
const bootstrap = ${JSON.stringify(PYTHON_RUN)};
const send = payload => postMessage(payload);
const sendLog = (level, text) => send({ kind: 'log', entry: { level, text: String(text).slice(0, 1000) } });
self.onmessage = async event => {
    if (event.data.kind === 'init') {
        try {
            importScripts(${JSON.stringify(PYODIDE_URL + 'pyodide.js')});
            pyodide = await loadPyodide({ indexURL: ${JSON.stringify(PYODIDE_URL)}, stdout: text => sendLog('info', text), stderr: text => sendLog('error', text) });
            send({ kind: 'ready' });
        } catch (error) {
            send({ kind: 'fatal', error: error && error.message ? error.message : String(error) });
        }
        return;
    }
    if (event.data.kind !== 'run' || !pyodide) return;
    try {
        pyodide.globals.set('__source', event.data.source);
        pyodide.globals.set('__calls_json', JSON.stringify(event.data.calls));
        pyodide.globals.set('__initial_json', JSON.stringify(event.data.inventory || []));
        const output = pyodide.runPython(bootstrap);
        if (output.length > 250000) {
            send({ kind: 'result', callId: event.data.callId, fatal: 'La respuesta de Python supera el tamaño permitido.' });
        } else {
            send({ kind: 'result', callId: event.data.callId, ...JSON.parse(output) });
        }
    } catch (error) {
        send({ kind: 'result', callId: event.data.callId, fatal: error && error.message ? error.message : String(error) });
    }
};
`;
    const srcdoc = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' ${PYODIDE_URL}; connect-src ${PYODIDE_URL}; worker-src blob: ${PYODIDE_URL}; child-src 'none'; img-src 'none'; style-src 'unsafe-inline'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><script>
(() => {
    'use strict';
    const nonce = ${JSON.stringify(nonce)};
    const send = payload => parent.postMessage({ nonce, ...payload }, '*');
    const workerSource = ${JSON.stringify(workerSource)};
    const worker = new Worker(URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' })));
    worker.onmessage = event => {
        if (event.data.kind === 'ready') {
            const policy = document.createElement('meta');
            policy.httpEquiv = 'Content-Security-Policy';
            policy.content = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval'; connect-src 'none'; worker-src blob:; child-src 'none'; img-src 'none'; object-src 'none'";
            document.head.appendChild(policy);
        }
        send(event.data);
    };
    worker.onerror = event => send({ kind: 'fatal', error: event.message || 'Error en el Worker Python.' });
    addEventListener('message', event => {
        if (event.source !== parent || !event.data || event.data.nonce !== nonce) return;
        worker.postMessage(event.data);
    });
    worker.postMessage({ kind: 'init' });
})();
<\/script></body></html>`;

    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.srcdoc = srcdoc;
    iframe.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-10px;top:-10px;';
    iframe.setAttribute('aria-hidden', 'true');

    session = {
        iframe,
        nonce,
        pending: null,
        ready: null,
        resolveReady: null,
        rejectReady: null
    };
    session.ready = new Promise((resolve, reject) => {
        session.resolveReady = resolve;
        session.rejectReady = reject;
    });

    session.onMessage = event => {
        if (!session || event.source !== session.iframe.contentWindow || !event.data || event.data.nonce !== session.nonce) return;
        const data = event.data;
        if (data.kind === 'ready') session.resolveReady();
        if (data.kind === 'fatal') {
            const pending = session.pending;
            session.rejectReady(new Error(data.error || 'No se pudo iniciar Python.'));
            if (pending) pending.reject(new Error(data.error || 'No se pudo iniciar Python.'));
            destroySession();
            return;
        }
        if (data.kind === 'log' && session.pending && data.entry) {
            if (session.pending.logs.length < 100) {
                session.pending.logs.push({ level: data.entry.level || 'info', text: String(data.entry.text).slice(0, 1000) });
            }
        }
        if (data.kind === 'result' && session.pending && data.callId === session.pending.callId) {
            const pending = session.pending;
            session.pending = null;
            clearTimeout(pending.timer);
            if (data.fatal) {
                pending.reject(new Error(data.fatal));
            } else {
                const serialized = JSON.stringify({ responses: data.responses, inventory: data.inventory });
                if (serialized.length > 250000) pending.reject(new Error('La respuesta de Python supera el tamaño permitido.'));
                else pending.resolve({ ok: true, responses: data.responses, inventory: data.inventory, logs: pending.logs });
            }
        }
    };
    addEventListener('message', session.onMessage);
    document.body.appendChild(iframe);
    return session;
}

async function executeInventory(source, calls, options) {
    const current = session || createSession();
    try {
        await Promise.race([
            current.ready,
            new Promise((_, reject) => setTimeout(() => reject(new Error('Python tardó demasiado en iniciarse.')), options.loadTimeout || 25000))
        ]);
    } catch (error) {
        destroySession(current);
        throw error;
    }

    if (current.pending) throw new Error('Python está ocupado con otra ejecución.');
    return new Promise((resolve, reject) => {
        const callId = crypto.randomUUID();
        const timeout = options.timeout || 2000;
        const pending = { callId, resolve, reject, logs: [], timer: 0 };
        current.pending = pending;
        pending.timer = setTimeout(() => {
            if (current.pending !== pending) return;
            current.pending = null;
            destroySession(current);
            resolve({ ok: false, error: 'timeout', logs: pending.logs });
        }, timeout);
        current.iframe.contentWindow.postMessage({
            nonce: current.nonce,
            kind: 'run',
            callId,
            source,
            calls,
            inventory: options.inventory || []
        }, '*');
    });
}

export function runInventory(source, calls, options = {}) {
    if (typeof source !== 'string' || source.length > 200 * 1024 || !Array.isArray(calls) || calls.length > 20) {
        return Promise.resolve({ ok: false, error: 'El archivo Python o las llamadas no son válidos.', logs: [] });
    }
    const execute = () => executeInventory(source, calls, options).catch(error => ({ ok: false, error: error.message, logs: [] }));
    queue = queue.then(execute, execute);
    return queue;
}

export function disposePythonRuntime() {
    destroySession();
    queue = Promise.resolve();
}
