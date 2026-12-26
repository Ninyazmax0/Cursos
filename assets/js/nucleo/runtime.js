const activeFrames = new Set();
const MOVEMENT_TIMEOUT = 1200;
const MOVEMENT_WORKER_SOURCE = String.raw`
self.onmessage = function (event) {
    const send = payload => postMessage(payload);
    const record = (level, args) => {
        try {
            const text = args.map(value => typeof value === 'string' ? value : JSON.stringify(value)).join(' ').slice(0, 1000);
            send({ kind: 'log', entry: { level, text } });
        } catch {}
    };
    for (const level of ['log', 'info', 'warn', 'error']) {
        console[level] = (...args) => record(level, args);
    }
    for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon']) {
        Object.defineProperty(self, name, { value: undefined, configurable: false, writable: false });
    }
    try {
        const factory = new Function('"use strict";\n' + event.data.source + '\nreturn decidirMovimiento;');
        const decide = factory();
        if (typeof decide !== 'function') throw new Error('decidirMovimiento debe ser una función.');
        const result = decide(event.data.state, event.data.input);
        if (JSON.stringify(result).length > 2000) throw new Error('El resultado de movimiento es demasiado grande.');
        send({ kind: 'result', ok: true, result });
    } catch (error) {
        send({ kind: 'result', ok: false, error: error && error.message ? error.message : String(error) });
    }
};
`;

function createSandboxedFrame(srcdoc, hidden = true) {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.srcdoc = srcdoc;
    if (hidden) {
        iframe.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:-10px;top:-10px;';
        iframe.setAttribute('aria-hidden', 'true');
    }
    activeFrames.add(iframe);
    return iframe;
}

function removeFrame(iframe) {
    activeFrames.delete(iframe);
    iframe.remove();
}

export function runMovement(source, input = { teclas: [] }, options = {}) {
    return new Promise(resolve => {
        if (typeof source !== 'string' || source.length > 200 * 1024) {
            resolve({ ok: false, error: 'El archivo movimiento.js no es válido o es demasiado grande.', logs: [] });
            return;
        }

        const nonce = crypto.randomUUID();
        const state = { velocidad: Number.isFinite(options.velocidad) ? options.velocidad : 4 };
        const logs = [];
        const srcdoc = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; img-src 'none'; style-src 'unsafe-inline'; worker-src blob:; child-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"></head><body><script>
(() => {
    'use strict';
    const nonce = ${JSON.stringify(nonce)};
    const send = payload => parent.postMessage({ nonce, ...payload }, '*');
    const workerSource = ${JSON.stringify(MOVEMENT_WORKER_SOURCE)};
    const worker = new Worker(URL.createObjectURL(new Blob([workerSource], { type: 'text/javascript' })));
    worker.onmessage = event => send(event.data);
    worker.onerror = event => send({ kind: 'result', ok: false, error: event.message || 'Error en el Worker.' });
    addEventListener('message', event => {
        if (event.source !== parent || !event.data || event.data.nonce !== nonce) return;
        worker.postMessage({ source: event.data.source, state: event.data.state, input: event.data.input });
    });
    send({ kind: 'ready' });
})();
<\/script></body></html>`;

        const iframe = createSandboxedFrame(srcdoc);
        let settled = false;
        const finish = payload => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            removeEventListener('message', onMessage);
            removeFrame(iframe);
            resolve({ ...payload, logs });
        };
        const timer = setTimeout(() => finish({ ok: false, error: 'timeout' }), MOVEMENT_TIMEOUT);
        const onMessage = event => {
            if (event.source !== iframe.contentWindow || !event.data || event.data.nonce !== nonce) return;
            const data = event.data;
            if (data.kind === 'log' && data.entry && typeof data.entry.text === 'string') {
                if (logs.length < 100) logs.push({ level: data.entry.level || 'log', text: data.entry.text.slice(0, 1000) });
                return;
            }
            if (data.kind === 'ready') {
                iframe.contentWindow.postMessage({ nonce, source, state, input }, '*');
                return;
            }
            if (data.kind !== 'result') return;
            if (!data.ok) {
                finish({ ok: false, error: String(data.error || 'No se pudo ejecutar movimiento.js.') });
                return;
            }
            const result = data.result;
            if (!result || !Number.isFinite(result.x) || !Number.isFinite(result.y)) {
                finish({ ok: false, error: 'decidirMovimiento debe devolver { x, y } con números finitos.' });
                return;
            }
            finish({ ok: true, result: { x: result.x, y: result.y } });
        };
        addEventListener('message', onMessage);
        document.body.appendChild(iframe);
    });
}

export function renderProfilePreview(html, css) {
    if (typeof html !== 'string' || typeof css !== 'string') {
        throw new Error('El perfil HTML y CSS deben ser texto.');
    }

    const parsed = new DOMParser().parseFromString(html, 'text/html');
    const data = {
        nombre: (parsed.querySelector('#perfil-nombre')?.textContent || '').trim().slice(0, 80),
        lema: (parsed.querySelector('#perfil-lema')?.textContent || '').trim().slice(0, 180)
    };
    parsed.querySelectorAll('script, meta, iframe, object, embed, link, base, form, a, area, map, use, input, button').forEach(element => element.remove());
    parsed.querySelectorAll('*').forEach(element => {
        for (const attribute of ['href', 'xlink:href', 'src', 'action', 'formaction', 'target']) {
            element.removeAttribute(attribute);
        }
    });
    const safeHtml = parsed.body.innerHTML;
    const safeCss = css.replace(/<\/style/gi, '<\\/style');
    const srcdoc = `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; connect-src 'none'; img-src data:; style-src 'unsafe-inline'; font-src data:; object-src 'none'; base-uri 'none'; form-action 'none'"><style>${safeCss}</style></head><body>${safeHtml}</body></html>`;
    const iframe = createSandboxedFrame(srcdoc, false);
    iframe.setAttribute('sandbox', '');
    iframe.title = 'Vista previa aislada del perfil';
    return { iframe, data, dispose: () => removeFrame(iframe) };
}

export function disposeRuntimes() {
    for (const iframe of activeFrames) iframe.remove();
    activeFrames.clear();
}
