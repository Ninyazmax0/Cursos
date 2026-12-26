const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/';
let session = null;
let queue = Promise.resolve();

const PYTHON_RUN = String.raw`
import json
_error = None
_result = None
_user_globals = {}
try:
    exec(__source, _user_globals)
    if __entry not in _user_globals:
        raise NameError(f"No se encontró la función {__entry}")
    if isinstance(__input, dict):
        _result = _user_globals[__entry](**__input)
    else:
        _result = _user_globals[__entry](__input)
except Exception as exc:
    _error = str(exc)
json.dumps({"result": _result, "error": _error}, ensure_ascii=False)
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
self.onmessage = async event => {
    if (event.data.kind === 'init') {
        try {
            importScripts(${JSON.stringify(PYODIDE_URL + 'pyodide.js')});
            pyodide = await loadPyodide({ indexURL: ${JSON.stringify(PYODIDE_URL)}, stdout: text => send({ kind: 'log', entry: { level: 'info', text: String(text).slice(0, 1000) } }), stderr: text => send({ kind: 'log', entry: { level: 'error', text: String(text).slice(0, 1000) } }) });
            send({ kind: 'ready' });
        } catch (error) { send({ kind: 'fatal', error: error && error.message ? error.message : String(error) }); }
        return;
    }
    if (event.data.kind !== 'run' || !pyodide) return;
    try {
        pyodide.globals.set('__source', event.data.source);
        pyodide.globals.set('__entry', event.data.entry);
        pyodide.globals.set('__input', JSON.stringify(event.data.input));
        pyodide.runPython('import json\\n__input = json.loads(__input)');
        const output = pyodide.runPython(bootstrap);
        if (output.length > 250000) send({ kind: 'result', callId: event.data.callId, error: 'La respuesta supera el tamaño permitido.' });
        else send({ kind: 'result', callId: event.data.callId, ...JSON.parse(output) });
    } catch (error) {
        send({ kind: 'result', callId: event.data.callId, error: error && error.message ? error.message : String(error) });
    }
};
`;
    const srcdoc = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' ${PYODIDE_URL}; connect-src ${PYODIDE_URL}; worker-src blob: ${PYODIDE_URL}; child-src 'none'; img-src 'none'; object-src 'none'"></head><body><script>
(() => {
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

    session = { iframe, nonce, pending: null, ready: null, resolveReady: null, rejectReady: null, onMessage: null };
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
            destroySession(session);
            return;
        }
        if (data.kind === 'log' && session.pending && data.entry && session.pending.logs.length < 100) {
            session.pending.logs.push({ level: data.entry.level || 'info', text: String(data.entry.text).slice(0, 1000) });
            if (session.pending.onLog) {
                try { session.pending.onLog(session.pending.logs.at(-1)); } catch {}
            }
        }
        if (data.kind === 'result' && session.pending && data.callId === session.pending.callId) {
            const pending = session.pending;
            session.pending = null;
            clearTimeout(pending.timer);
            if (data.error) pending.reject(new Error(data.error));
            else pending.resolve({ ok: true, result: data.result, logs: pending.logs });
        }
    };
    addEventListener('message', session.onMessage);
    document.body.appendChild(iframe);
    return session;
}

async function execute(source, input, entry, options) {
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

    return new Promise((resolve, reject) => {
        const callId = crypto.randomUUID();
        const pending = { callId, resolve, reject, logs: [], timer: 0, onLog: options.onLog || null };
        current.pending = pending;
        pending.timer = setTimeout(() => {
            if (current.pending !== pending) return;
            current.pending = null;
            destroySession(current);
            resolve({ ok: false, error: 'timeout', logs: pending.logs });
        }, options.timeout || 2500);
        current.iframe.contentWindow.postMessage({ nonce: current.nonce, kind: 'run', callId, source, entry, input }, '*');
    });
}

export function runPython(sourceOrRequest, input = {}, entry = 'main', options = {}) {
    const request = sourceOrRequest && typeof sourceOrRequest === 'object'
        ? sourceOrRequest
        : { source: sourceOrRequest, input, entry, options };
    const source = request.source;
    const runInput = request.input ?? input ?? {};
    const runEntry = request.entry ?? entry ?? 'main';
    const runOptions = request.options ?? options ?? {};
    const timeout = runOptions.timeout ?? runOptions.timeoutMs ?? 2500;
    const loadTimeout = runOptions.loadTimeout ?? runOptions.loadTimeoutMs ?? 25000;
    const onLog = typeof runOptions.onLog === 'function' ? runOptions.onLog : null;

    if (typeof source !== 'string' || source.length > 200 * 1024 || typeof runEntry !== 'string') {
        return Promise.resolve({ ok: false, error: 'El código o la función no son válidos.', logs: [] });
    }
    const executeQueued = () => execute(source, runInput, runEntry, { ...runOptions, timeout, loadTimeout, onLog })
        .catch(error => ({ ok: false, error: error.message, logs: [] }));
    queue = queue.then(executeQueued, executeQueued);
    return queue;
}

export function disposePython() {
    destroySession(session);
    queue = Promise.resolve();
}
