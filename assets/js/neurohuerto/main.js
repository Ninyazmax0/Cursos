import kaplay from 'https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs';
import { createEditor } from '../nucleo/editor.js';
import { MISSIONS, getMission } from './missions.js';
import { sigmoid, validateNeuron, evaluateForward, evaluateTraining, evaluateXor, evaluateHidden, validateModel } from './grader.js';
import { runPython, disposePython } from './python.js';
import { createGuide } from './guide.js';
import { createWorld } from './world.js';
import { createNetworkView } from './network-view.js';

const $ = selector => document.querySelector(selector);
const STORAGE_KEY = 'verdadera-academia:neurohuerto:v1';
const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
})();
const state = {
    current: saved.current || 'activacion',
    completed: new Set(Array.isArray(saved.completed) ? saved.completed : []),
    drafts: saved.drafts && typeof saved.drafts === 'object' ? saved.drafts : {},
    model: saved.model || null,
    running: false
};
let world = null;
let network = null;

function persist() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ current: state.current, completed: [...state.completed], drafts: state.drafts, model: state.model }));
    } catch {}
}

const guide = createGuide({
    lumen: $('#nh-lumen'), intro: $('#nh-mission-intro'), definition: $('#nh-definition'),
    hintBox: $('#nh-hint-box')
});

const editor = createEditor({
    textarea: $('#nh-code'), monacoHost: $('#nh-editor-host'),
    onChange(value) { state.drafts[state.current] = value; persist(); }
});
window.nhEditor = editor;
window.nhState = state;

function setStatus(kind, text) {
    const status = $('#nh-status');
    status.dataset.state = kind;
    status.textContent = text;
}

function setFeedback(text) { $('#nh-feedback').textContent = text; }
function setConsole(text) { $('#nh-console').textContent = text || 'Sin mensajes.'; }

function updateProgress() {
    const count = state.completed.size;
    $('#nh-progress-text').textContent = `Misión ${getMission(state.current).number} de ${MISSIONS.length}`;
    $('#nh-percent').textContent = `${Math.round(count / MISSIONS.length * 100)}% completado`;
    $('#nh-progress-bar').style.width = `${count / MISSIONS.length * 100}%`;
    for (const button of document.querySelectorAll('.nh-mission-button')) {
        button.classList.toggle('complete', state.completed.has(button.dataset.mission));
        const index = button.querySelector('.nh-mission-index');
        index.textContent = state.completed.has(button.dataset.mission) ? '✓' : String(getMission(button.dataset.mission).number).padStart(2, '0');
    }
    $('#nh-model-state').textContent = state.model ? `Modelo listo · ${Math.round(state.model.accuracy * 100)}% precisión` : 'Todavía no entrenado';
    $('#nh-export').disabled = !state.model;
}

function renderMissionList() {
    const list = $('#nh-mission-list');
    list.replaceChildren();
    for (const mission of MISSIONS) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nh-mission-button';
        button.dataset.mission = mission.id;
        button.innerHTML = `<span class="nh-mission-index">${String(mission.number).padStart(2, '0')}</span><span><strong></strong><small></small></span>`;
        button.querySelector('strong').textContent = mission.title;
        button.querySelector('small').textContent = mission.concept;
        button.addEventListener('click', () => loadMission(mission.id));
        list.appendChild(button);
    }
}

function loadMission(id) {
    if (state.running) return;
    const mission = getMission(id);
    state.current = mission.id;
    persist();
    $('#nh-concept').textContent = mission.concept;
    $('#nh-mission-title').textContent = mission.title;
    $('#nh-mission-brief').textContent = mission.brief;
    $('#nh-mission-goal').textContent = mission.goal;
    $('#nh-mission-number').textContent = String(mission.number).padStart(2, '0');
    $('#nh-filename').textContent = mission.file;
    editor.setValue(state.drafts[mission.id] || mission.starter);
    editor.setLanguage('python');
    $('#nh-next').hidden = true;
    setStatus('idle', 'Sin ejecutar');
    setFeedback('Cuando ejecutes, revisaré el cálculo y te diré exactamente qué falta.');
    setConsole('Listo para ejecutar.');
    $('#nh-loss').textContent = '—';
    $('#nh-output').textContent = '—';
    $('#nh-accuracy').textContent = '—';
    for (const button of document.querySelectorAll('.nh-mission-button')) button.classList.toggle('active', button.dataset.mission === mission.id);
    guide.setMission(mission);
    updateProgress();
}

function completeMission(message) {
    state.completed.add(state.current);
    persist();
    updateProgress();
    setStatus('ok', 'Misión superada');
    setFeedback(message);
    guide.success(message);
    const mission = getMission(state.current);
    const next = MISSIONS[mission.number];
    if (next) {
        $('#nh-next').hidden = false;
        $('#nh-next').textContent = `Siguiente: ${next.title}`;
    }
}

function fail(message, detail = '') {
    setStatus('error', 'Todavía no');
    setFeedback(message);
    setConsole(detail || message);
    guide.error(message);
}

function activationGraph(result) {
    network?.setWeights({ x1: { h1: 0.5, h2: 0.25 }, x2: { h1: 0.5, h2: -0.25 } });
    network?.setPrediction(result.output);
    $('#nh-output').textContent = result.output.toFixed(4);
}

async function evaluateCurrent(source, logs) {
    const id = state.current;
    if (id === 'activacion') {
        const result = await runPython({ source, entry: 'activar', input: { x1: 1, x2: 0, w1: 0.5, w2: 0.5, sesgo: 0 }, onLog: logs });
        if (result.error) throw new Error(result.error);
        const check = validateNeuron(result.result);
        if (!check.ok || Math.abs(result.result.z - 0.5) > 1e-6) throw new Error(check.error || 'Con estas entradas, z debe ser 0.5. Revisa la suma ponderada.');
        activationGraph(result.result);
        completeMission(`La neurona calculó z = ${result.result.z} y produjo ${result.result.output.toFixed(4)}. La fórmula y la salida coinciden.`);
        return;
    }
    if (id === 'conexiones') {
        const previous = state.drafts.activacion || getMission('activacion').starter;
        const combined = `${previous}\n${source.replace('from neurona import activar', '')}`;
        const input = { entradas: [1, 0], capa: [{ pesos: [0.5, 0.5], sesgo: 0 }, { pesos: [-0.25, 0.75], sesgo: 0.1 }] };
        const result = await runPython({ source: combined, entry: 'propagar', input, onLog: logs });
        if (result.error) throw new Error(result.error);
        const check = evaluateForward(result.result);
        if (!check.ok) throw new Error(check.error);
        network?.setPrediction(result.result.at(-1));
        $('#nh-output').textContent = result.result.at(-1).toFixed(4);
        completeMission(`La capa devolvió [${result.result.map(value => value.toFixed(4)).join(', ')}]. Cada neurona produjo una salida válida.`);
        return;
    }
    if (id === 'aprender') {
        const input = { datos: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]], pesos: [0, 0], sesgo: 0, tasa: 0.5, epocas: 2000 };
        const result = await runPython({ source, entry: 'entrenar', input, onLog: logs });
        if (result.error) throw new Error(result.error);
        const trained = result.result;
        if (!Array.isArray(trained.historial) || trained.historial.length < 2) throw new Error('Guarda la pérdida de cada época en historial.');
        const predictions = input.datos.map(row => sigmoid(row[0] * trained.pesos[0] + row[1] * trained.pesos[1] + trained.sesgo));
        const accuracy = input.datos.filter((row, index) => (predictions[index] >= 0.5 ? 1 : 0) === row[2]).length / 4;
        const check = evaluateTraining({ initialLoss: trained.historial[0], finalLoss: trained.historial.at(-1), initialWeights: input.pesos, finalWeights: trained.pesos, accuracy });
        if (!check.ok) throw new Error('La pérdida debe bajar, los pesos deben cambiar y la precisión tiene que llegar al menos al 75%.');
        network?.setLoss(check.finalLoss);
        network?.setPrediction(predictions.at(-1));
        $('#nh-loss').textContent = check.finalLoss.toFixed(5);
        $('#nh-output').textContent = predictions.at(-1).toFixed(4);
        $('#nh-accuracy').textContent = `${Math.round(accuracy * 100)}%`;
        completeMission(`La pérdida bajó de ${check.initialLoss.toFixed(4)} a ${check.finalLoss.toFixed(4)} y los pesos cambiaron. Eso es aprender.`);
        return;
    }
    if (id === 'xor') {
        const result = await runPython({ source, entry: 'evaluar_xor', input: { pesos: [0.5, 0.5], sesgo: -0.2 }, onLog: logs });
        if (result.error) throw new Error(result.error);
        const predictions = result.result.predicciones;
        const check = evaluateXor({ predictions, targets: [0, 1, 1, 0] });
        if (!check.ok) throw new Error('Con estos pesos, una neurona simple no debería resolver las cuatro combinaciones. Revisa las predicciones.');
        $('#nh-accuracy').textContent = `${Math.round(check.accuracy * 100)}%`;
        network?.setPrediction(predictions.at(-1));
        completeMission(`Precisión: ${Math.round(check.accuracy * 100)}%. El fallo demuestra el límite de una frontera lineal.`);
        return;
    }
    if (id === 'oculta') {
        const result = await runPython({ source, entry: 'entrenar_red', input: { epocas: 5000, tasa: 0.5 }, onLog: logs, timeoutMs: 20000 });
        if (result.error) throw new Error(result.error);
        const trained = result.result;
        const check = evaluateHidden({ predictions: trained.predicciones, targets: [0, 1, 1, 0], initialLoss: trained.perdida_inicial, finalLoss: trained.perdida_final });
        if (!check.ok) throw new Error('La red oculta debe alcanzar al menos 75% y reducir la pérdida. Revisa la retropropagación.');
        network?.setLoss(check.finalLoss);
        network?.setPrediction(trained.predicciones.at(-1));
        $('#nh-loss').textContent = check.finalLoss.toFixed(5);
        $('#nh-accuracy').textContent = `${Math.round(check.accuracy * 100)}%`;
        completeMission(`La red 2 → 2 → 1 alcanzó ${Math.round(check.accuracy * 100)}%. La capa oculta rompió el límite de XOR.`);
        return;
    }
    const plots = world?.snapshot().plots || [
        { id: 0, moisture: 0.24, light: 0.62 }, { id: 1, moisture: 0.48, light: 0.71 }, { id: 2, moisture: 0.18, light: 0.56 }
    ];
    const parcelas = plots.map(plot => ({ id: plot.id, humedad: plot.moisture, luz: plot.light, objetivo: plot.moisture < 0.35 ? 1 : 0 }));
    const modelo = { architecture: [2, 2, 1], weights: [[[4, -2], [-4, 2]], [[6, 6]]], biases: [[-1, 3], [-3]], accuracy: 1 };
    const result = await runPython({ source, entry: 'decidir_riego', input: { parcelas, modelo }, onLog: logs, timeoutMs: 12000 });
    if (result.error) throw new Error(result.error);
    const check = validateModel(result.result.modelo);
    if (!check.ok) throw new Error(check.error);
    if (!Array.isArray(result.result.decisiones) || !result.result.decisiones.length) throw new Error('Devuelve una decisión de riego para cada parcela.');
    state.model = result.result.modelo;
    const dry = parcelas.find(plot => plot.objetivo === 1);
    if (dry) world?.setRobotDecision({ action: 'regar', plotId: dry.id });
    $('#nh-accuracy').textContent = `${Math.round(state.model.accuracy * 100)}%`;
    persist();
    completeMission(`El modelo decidió el riego y alcanzó ${Math.round(state.model.accuracy * 100)}% de precisión. Ya puedes exportarlo.`);
}

async function run() {
    if (state.running) return;
    state.running = true;
    const button = $('#nh-run');
    button.disabled = true;
    button.textContent = 'Ejecutando…';
    setStatus('running', 'Calculando');
    setFeedback('Ejecutando tu Python en un entorno aislado.');
    setConsole('');
    guide.running();
    const logs = [];
    try {
        await evaluateCurrent(editor.getValue(), entry => {
            logs.push(entry.text);
            setConsole(logs.join('\n'));
        });
    } catch (error) {
        const message = error?.message || String(error);
        fail('El código se ejecutó, pero la comprobación encontró algo que corregir.', message);
    } finally {
        state.running = false;
        button.disabled = false;
        button.innerHTML = 'Ejecutar código <kbd>Ctrl Enter</kbd>';
    }
}

async function initWorld() {
    window.kaplay = kaplay;
    kaplay({ root: $('#nh-world'), width: 600, height: 280, font: 'happy-o', background: [11, 16, 32] });
    const load = src => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src; script.onload = resolve; script.onerror = () => reject(new Error(`No se pudo cargar ${src}`));
        document.head.appendChild(script);
    });
    await load(new URL('../vendor/cropbots/map.js', import.meta.url).href);
    await load(new URL('../vendor/cropbots/ai.js', import.meta.url).href);
    await load(new URL('../vendor/cropbots/draw.js', import.meta.url).href);
    world = createWorld();
    network = createNetworkView($('#network'));
    window.nhWorld = world;
    window.nhNetwork = network;
}

$('#nh-run').addEventListener('click', run);
$('#nh-reset').addEventListener('click', () => {
    if (state.running) return;
    editor.setValue(getMission(state.current).starter);
    setConsole('Código restaurado. Puedes volver a intentarlo.');
});
$('#nh-hint').addEventListener('click', guide.hint);
$('#nh-explain').addEventListener('click', guide.explain);
$('#nh-next').addEventListener('click', () => {
    const next = MISSIONS[getMission(state.current).number];
    if (next) loadMission(next.id);
});
$('#nh-guide-toggle').addEventListener('click', event => {
    const collapsed = document.body.classList.toggle('nh-guide-collapsed');
    event.currentTarget.setAttribute('aria-pressed', String(!collapsed));
});
$('#nh-export').addEventListener('click', () => {
    if (!state.model) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(state.model, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'modelo.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
});
document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') { event.preventDefault(); run(); }
});
window.addEventListener('pagehide', disposePython);

renderMissionList();
loadMission(state.current);
await initWorld();
