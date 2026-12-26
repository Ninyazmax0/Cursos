import { createProject, normalizeProjectPath, openProjectStore } from './vfs.js';
import { exportProject, readProjectFile } from './exporter.js';
import { getMission, getNextMissionId, MISSION_ORDER } from './missions.js';
import { createGame } from './game.js';
import { createGuide } from './guide.js';
import { createEditor } from './editor.js';
import { createFeedback } from './feedback.js';
import { runLearningMission } from './mission-runner.js';
import { disposeRuntimes, runMovement } from './runtime.js';
import { createLessonEngine } from './lesson-engine.js';
import { disposePythonRuntime } from './python-runtime.js';

const $ = id => document.getElementById(id);
const languageByExtension = { json: 'json', js: 'javascript', html: 'html', css: 'css', py: 'python', md: 'markdown', txt: 'plaintext' };
const extensionOf = path => path.split('.').pop().toLowerCase();
const isoNow = () => new Date().toISOString();

let store;
let project;
let game;
let editor;
let guide;
let currentFile = null;
let currentView = 'juego';
let saveTimer = 0;
let saveChain = Promise.resolve();
let running = false;
let pendingWrites = 0;
let hintLevel = 0;
let lastResult = null;
let lesson = null;

const feedback = createFeedback({ output: $('console-output'), counter: $('console-count'), toastRegion: $('toast-region') });
const mission = () => getMission(project.currentMissionId);
const currentStars = () => project.stars[mission().id] || { base: 0, secret: false };

function createWorld(snapshot = null) {
    if (game) game.destroy();
    game = createGame($('world'), {
        onLog: feedback.addLog,
        onChestOpened(id) { guide.show('chest', { id }); },
        onStateChange(snapshot) {
            if (!project) return;
            project.worldSnapshot = snapshot;
            if (store) saveProject();
        }
    });
    if (snapshot) game.restoreSnapshot(snapshot);
    game.start();
}

function setSaveStatus(text) {
    $('save-status').textContent = text;
}

function saveProject(immediate = false) {
    clearTimeout(saveTimer);
    const write = async () => {
        project.updatedAt = isoNow();
        project.worldSnapshot = game ? game.getSnapshot() : project.worldSnapshot;
        const operation = saveChain.catch(() => {}).then(() => store.save(project));
        saveChain = operation;
        pendingWrites++;
        try {
            await operation;
            setSaveStatus(store.persistent ? 'Guardado local' : 'Memoria temporal: exporta tu proyecto');
        } catch (error) {
            setSaveStatus('Guardado pendiente: exporta una copia');
            feedback.addLog({ level: 'error', text: `No se pudo guardar: ${error.message}` });
        } finally {
            pendingWrites--;
        }
    };
    if (immediate) return write();
    setSaveStatus('Guardando...');
    saveTimer = setTimeout(write, 350);
    return Promise.resolve();
}

function flushEditor() {
    if (!currentFile || !project.files[currentFile]) return;
    project.files[currentFile].content = editor.getValue();
    project.files[currentFile].updatedAt = isoNow();
}

function fileLanguage(path) {
    return languageByExtension[extensionOf(path)] || 'plaintext';
}

function selectFile(path, { flush = true } = {}) {
    if (flush) flushEditor();
    else currentFile = null;
    currentFile = path && project.files[path] ? path : null;
    const file = currentFile ? project.files[currentFile] : null;
    editor.setValue(file ? file.content : '');
    editor.setLanguage(file ? fileLanguage(currentFile) : 'plaintext');
    $('editor-file-name').textContent = file ? currentFile.split('/').pop() : 'Elige un archivo';
    $('editor-file-path').textContent = file ? `guardian-core/${currentFile}` : 'Tu proyecto está vacío';
    $('editor-language').textContent = file ? fileLanguage(currentFile).toUpperCase() : 'EDITOR';
    $('editor-file-icon').style.background = file ? mission().accent : '#3d4562';
    $('editor').disabled = !file;
    renderFiles();
}

function renderFiles() {
    const tree = $('file-tree');
    tree.innerHTML = '';
    const paths = new Set(Object.keys(project.files));
    for (const required of mission().requiredFiles) paths.add(required);

    if (!paths.size) {
        tree.innerHTML = '<p class="file-empty">Todavía no hay archivos.<br>Crea el primero con +.</p>';
        return;
    }

    for (const path of [...paths].sort()) {
        const exists = Boolean(project.files[path]);
        const button = document.createElement('button');
        button.className = `file-item ${path === currentFile ? 'is-active' : ''}`;
        const icon = document.createElement('small');
        icon.textContent = exists ? extensionOf(path).slice(0, 3) : '+';
        const label = document.createElement('span');
        label.textContent = path;
        button.append(icon, label);
        button.title = exists ? path : `Crear ${path}`;
        if (!exists) button.style.opacity = '.55';
        button.addEventListener('click', () => exists ? selectFile(path) : createRequiredFile(path));
        tree.appendChild(button);
    }
}

function createRequiredFile(path) {
    const content = mission().starterFiles[path] ?? '';
    project.files[path] = { content, updatedAt: isoNow() };
    feedback.addLog({ level: 'success', text: `${path} creado en el proyecto local.` });
    selectFile(path);
    saveProject(true);
}

function openFileDialog() {
    const suggested = mission().requiredFiles.find(path => !project.files[path]) || 'notas.md';
    $('file-name').value = suggested;
    $('file-dialog').showModal();
    setTimeout(() => $('file-name').select(), 50);
}

function createFileFromDialog(event) {
    event.preventDefault();
    try {
        const path = normalizeProjectPath($('file-name').value);
        if (project.files[path]) throw new Error(`${path} ya existe.`);
        const content = mission().starterFiles[path] ?? '';
        project.files[path] = { content, updatedAt: isoNow() };
        $('file-dialog').close();
        feedback.addLog({ level: 'success', text: `${path} creado. El archivo es local y no toca Firebase.` });
        selectFile(path);
        saveProject(true);
    } catch (error) {
        feedback.toast(error.message, 'error');
    }
}

function isUnlocked(id) {
    const index = MISSION_ORDER.indexOf(id);
    if (index <= 0) return true;
    return (project.stars[MISSION_ORDER[index - 1]]?.base || 0) >= 1;
}

function renderMission() {
    const current = mission();
    const stars = currentStars();
    $('mission-language').textContent = `${current.language} / MISIÓN 0${current.number}`;
    $('mission-title').textContent = current.title;
    $('mission-brief').textContent = current.brief;
    const worldGoal = current.id === 'identidad' ? 'Crea cerebro.json' : current.id === 'movimiento' ? 'Escribe decidirMovimiento' : current.id === 'apariencia' ? 'Diseña tu perfil' : 'Abre los tres cofres';
    $('world-objective').innerHTML = `<span>MISIÓN ACTIVA</span><strong>${worldGoal}</strong>`;
    $('stars').setAttribute('aria-label', `${stars.base} de 3 estrellas${stars.secret ? ' y estrella secreta conseguida' : ''}`);
    document.querySelectorAll('[data-star]').forEach(star => {
        star.classList.toggle('is-earned', Number(star.dataset.star) <= stars.base);
        star.setAttribute('aria-hidden', 'true');
    });
    $('secret-star').classList.toggle('is-earned', Boolean(stars.secret));
    $('secret-star').setAttribute('aria-label', stars.secret ? 'Estrella secreta conseguida' : 'Estrella secreta no conseguida');
    $('next-mission-button').hidden = !(stars.base >= 1 && getNextMissionId(current.id));
    $('profile-preview-section').hidden = current.id !== 'apariencia';
    document.querySelectorAll('.trail-step').forEach(button => {
        const id = button.dataset.missionId;
        button.classList.toggle('is-current', id === current.id);
        button.classList.toggle('is-done', (project.stars[id]?.base || 0) >= 1);
        button.setAttribute('aria-current', id === current.id ? 'step' : 'false');
    });
    feedback.renderTests($('test-list'), [{ label: current.objective, status: stars.base ? 'pass' : '' }]);
    renderFiles();
}

async function setMission(id, showIntro = true) {
    if (running) {
        feedback.toast('Espera a que termine la ejecución actual.', 'error');
        return;
    }
    if (!isUnlocked(id)) {
        feedback.toast('Completa primero la misión anterior con al menos una estrella.', 'error');
        return;
    }
    flushEditor();
    project.currentMissionId = getMission(id).id;
    game.setMovementEnabled(false);
    game.setMovementHandler(null);
    $('app').classList.remove('movement-active');
    hintLevel = 0;
    lastResult = null;
    if (!project.checkpoints[id]) project.checkpoints[id] = { files: JSON.parse(JSON.stringify(project.files)), createdAt: isoNow() };
    const firstFile = mission().requiredFiles.find(path => project.files[path]);
    selectFile(firstFile || null);
    renderMission();
    if (id === 'movimiento') {
        project.lessonProgress ||= {};
        lesson = createLessonEngine('movimiento', project.lessonProgress.movimiento || {});
        guide.setLesson(lesson);
    } else {
        lesson = null;
        if (showIntro) guide.setMission(id, true);
    }
    await saveProject(true);
}

function advanceLesson(action) {
    const completion = lesson.complete(action);
    if (!completion.ok) return false;
    guide.showStep(completion.step);
    project.lessonProgress[mission().id] = lesson.getState();
    saveProject(true);
    return true;
}

function installGuidedMovement(source, gameRef) {
    gameRef.setMovementHandler(async ({ estado, entrada }) => {
        const response = await runMovement(source, entrada, estado);
        if (!response.ok) throw new Error(response.error);
        return response.result;
    });
    gameRef.setMovementEnabled(true);
}

async function runGuidedMovementStep(projectRef, gameRef) {
    const step = lesson.getStep();
    const file = projectRef.files['movimiento.js'];
    if (!file) {
        guide.reactToError('Crea movimiento.js desde el explorador para continuar.');
        return;
    }

    if (step.id === 3) {
        if (!/x\s*:\s*5\b/.test(file.content)) {
            guide.reactToError('Cambia únicamente x: 0 por x: 5. Después pulsa Ejecutar.');
            return;
        }
        feedback.addLog({ level: 'success', text: 'Primera edición conseguida: ahora x contiene 5.' });
        advanceLesson('edit');
        return;
    }

    if (step.id === 5 || step.id === 6) {
        if (step.id === 5 && (!/\bif\s*\(/.test(file.content) || !/includes\s*\(/.test(file.content))) {
            guide.reactToError('Todavía falta la condición. Usa if e includes para responder solo cuando la tecla esté en la lista.');
            return;
        }
        const response = await runMovement(file.content, { teclas: ['ArrowRight'] }, { velocidad: 5 });
        if (!response.ok) {
            guide.reactToError(response.error);
            return;
        }
        if (step.id === 5 && !(response.result.x > 0 && response.result.y === 0)) {
            guide.reactToError('Cuando pulses ArrowRight, x debe ser positiva e y debe quedar en cero.');
            return;
        }
        if (step.id === 5) {
            const empty = await runMovement(file.content, { teclas: [] }, { velocidad: 5 });
            if (!empty.ok || empty.result.x !== 0 || empty.result.y !== 0) {
                guide.reactToError('Cuando no hay teclas, la función también debe devolver { x: 0, y: 0 }.');
                return;
            }
        }
        if (step.id === 6 && !(response.result.x < 0)) {
            guide.reactToError('Para comprobar tu predicción, cambia el signo de x a negativo y vuelve a ejecutar.');
            return;
        }
        installGuidedMovement(file.content, gameRef);
        feedback.addLog({ level: 'success', text: step.id === 5 ? 'Primera condición: ArrowRight ya responde.' : 'Predicción comprobada: el signo cambia la dirección.' });
        advanceLesson(step.id === 6 ? 'predict' : 'run');
        return;
    }

    if (step.id === 7 || step.id === 8) {
        if (step.id === 8 && file.content === project.lessonProgress.movimiento.baseline) {
            guide.reactToError('El reto necesita una mejora nueva. Añade WASD o corrige la velocidad diagonal antes de volver a ejecutar.');
            return;
        }
        const result = await runLearningMission('movimiento', projectRef, { game: gameRef, feedback, previewHost: $('profile-preview-host') });
        if (!result.ok) {
            guide.reactToError(result.error);
            feedback.renderTests($('test-list'), result.tests);
            return;
        }
        if (step.id === 8 && !result.secret) {
            guide.reactToError('El movimiento funciona, pero el reto necesita una mejora válida: WASD o una diagonal normalizada.');
            return;
        }
        const previous = currentStars();
        project.stars.movimiento = { base: Math.max(previous.base, result.base), secret: previous.secret || result.secret };
        feedback.addLog({ level: 'success', text: `Movimiento completo: ${result.base}/3 estrellas${result.secret ? ' + secreta' : ''}.` });
        renderMission();
        feedback.renderTests($('test-list'), result.tests);
        if (step.id === 7) project.lessonProgress.movimiento.baseline = file.content;
        advanceLesson('run');
        $('app').classList.add('movement-active');
        $('world').focus();
    }
}

async function runCurrentMission() {
    if (running) return;
    running = true;
    const missionId = mission().id;
    const projectRef = project;
    const gameRef = game;
    flushEditor();
    $('run-button').disabled = true;
    $('world-status-text').textContent = 'Ejecutando tu código...';
    feedback.addLog({ level: 'info', text: `Ejecutando misión: ${mission().title}.` });

    try {
        if (missionId === 'movimiento' && lesson && !lesson.getProgress().done) {
            await runGuidedMovementStep(projectRef, gameRef);
            return;
        }
        let result;
        if (missionId === 'inventario') {
            const module = await import('./inventory-runner.js');
            result = await module.runInventoryMission(projectRef, { game: gameRef, feedback });
        } else {
            result = await runLearningMission(missionId, projectRef, { game: gameRef, feedback, previewHost: $('profile-preview-host') });
        }
        if (project !== projectRef || game !== gameRef || mission().id !== missionId) {
            feedback.addLog({ level: 'warn', text: 'La ejecución anterior quedó descartada porque el contexto cambió.' });
            return;
        }
        lastResult = result;
        feedback.renderTests($('test-list'), result.tests);

        if (result.ok) {
            const previous = currentStars();
            project.stars[missionId] = { base: Math.max(previous.base, result.base), secret: previous.secret || result.secret };
            feedback.addLog({ level: 'success', text: `Misión superada: ${result.base}/3 estrellas${result.secret ? ' + secreta' : ''}.` });
            feedback.toast(`${mission().title}: ${result.base}/3 estrellas`, 'success');
            guide.celebrate();
            $('world-status-text').textContent = missionId === 'movimiento' ? 'Tu función controla al guardián' : 'Tu código cambió el mundo';
            if (missionId === 'movimiento') {
                $('app').classList.add('movement-active');
                $('world').focus();
            }
            renderMission();
            feedback.renderTests($('test-list'), result.tests);
        } else {
            feedback.addLog({ level: 'error', text: result.error });
            guide.reactToError(result.error);
            $('world-status-text').textContent = 'Hay algo que revisar en tu código';
        }
        await saveProject(true);
    } catch (error) {
        lastResult = { ok: false, error: error.message, tests: [] };
        feedback.addLog({ level: 'error', text: error.message });
        guide.reactToError(error.message);
    } finally {
        running = false;
        $('run-button').disabled = false;
    }
}

function restoreMission() {
    if (running) {
        feedback.toast('Espera a que termine la ejecución actual.', 'error');
        return;
    }
    const checkpoint = project.checkpoints[mission().id];
    if (!checkpoint) {
        feedback.toast('Todavía no existe un checkpoint de esta misión.', 'error');
        return;
    }
    selectFile(null, { flush: false });
    for (const path of mission().requiredFiles) {
        if (checkpoint.files[path]) project.files[path] = JSON.parse(JSON.stringify(checkpoint.files[path]));
        else delete project.files[path];
    }
    $('restore-dialog').close();
    selectFile(mission().requiredFiles.find(path => project.files[path]) || null, { flush: false });
    if (mission().id === 'movimiento') {
        project.lessonProgress.movimiento = { index: 0, done: false };
        lesson = createLessonEngine('movimiento', project.lessonProgress.movimiento);
        guide.setLesson(lesson);
    }
    feedback.addLog({ level: 'info', text: `Misión ${mission().id} restaurada desde su checkpoint.` });
    guide.show('custom', { text: 'Checkpoint restaurado. Mira lo que cambió y prueba otra estrategia.' });
    saveProject(true);
}

function applyMobileView() {
    const mobile = matchMedia('(max-width: 980px)').matches;
    document.querySelector('.world-panel').hidden = mobile && currentView !== 'juego';
    document.querySelector('.dev-panel').hidden = mobile && currentView === 'juego';
    document.querySelectorAll('[data-mobile-target]').forEach(button => button.classList.toggle('is-active', button.dataset.mobileTarget === currentView));
    if (mobile && currentView === 'mision') $('mission-title').scrollIntoView({ block: 'start' });
}

function bindUi() {
    $('run-button').addEventListener('click', runCurrentMission);
    $('new-file-button').addEventListener('click', openFileDialog);
    $('file-create').addEventListener('click', createFileFromDialog);
    $('file-cancel').addEventListener('click', () => $('file-dialog').close());
    $('clear-console').addEventListener('click', feedback.clear);
    $('export-button').addEventListener('click', async () => {
        flushEditor();
        await saveProject(true);
        try {
            exportProject(project);
            feedback.toast('Proyecto exportado como arcadia-nucleo.arcadia.json', 'success');
        } catch (error) {
            feedback.toast(error.message, 'error');
        }
    });
    $('import-button').addEventListener('click', () => {
        if (running) return feedback.toast('Espera a que termine la ejecución actual.', 'error');
        $('import-dialog').showModal();
    });
    $('import-cancel').addEventListener('click', () => $('import-dialog').close());
    $('import-confirm').addEventListener('click', async () => {
        if (running) return feedback.toast('Espera a que termine la ejecución actual.', 'error');
        try {
            const imported = await readProjectFile($('import-file').files[0]);
            selectFile(null, { flush: false });
            project = imported;
            await store.save(project);
            $('import-dialog').close();
            disposeRuntimes();
            disposePythonRuntime();
            createWorld(project.worldSnapshot);
            await setMission(project.currentMissionId, false);
            guide.show('custom', { text: 'Proyecto importado sin ejecutar código. Revisa los archivos y pulsa Ejecutar cuando estés listo.' });
            feedback.addLog({ level: 'success', text: 'Proyecto importado y validado sin ejecutar contenido.' });
        } catch (error) {
            feedback.toast(error.message, 'error');
        }
    });
    $('restore-button').addEventListener('click', () => $('restore-dialog').showModal());
    $('restore-cancel').addEventListener('click', () => $('restore-dialog').close());
    $('restore-confirm').addEventListener('click', restoreMission);
    $('next-mission-button').addEventListener('click', () => setMission(getNextMissionId(mission().id)));
    document.querySelectorAll('[data-mission-id]').forEach(button => button.addEventListener('click', () => setMission(button.dataset.missionId)));
    $('hint-now').addEventListener('click', () => { hintLevel = guide.hint(hintLevel); hintLevel = Math.min(2, hintLevel + 1); });
    $('hint-error').addEventListener('click', () => guide.reactToError(lastResult?.error || mission().objective));
    $('dismiss-ribbon').addEventListener('click', () => $('local-ribbon').remove());
    document.querySelectorAll('[data-mobile-target]').forEach(button => button.addEventListener('click', () => {
        currentView = button.dataset.mobileTarget;
        applyMobileView();
    }));
    document.querySelectorAll('[data-key]').forEach(button => {
        const release = () => game.setTouchKey(button.dataset.key, false);
        button.addEventListener('pointerdown', event => { event.preventDefault(); button.setPointerCapture(event.pointerId); game.setTouchKey(button.dataset.key, true); });
        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
    });
    addEventListener('keydown', event => {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            event.preventDefault();
            runCurrentMission();
        }
    });
    addEventListener('resize', applyMobileView);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            flushEditor();
            saveProject(true);
        }
    });
    addEventListener('beforeunload', event => {
        flushEditor();
        saveProject(true);
        if (pendingWrites > 0) {
            event.preventDefault();
            event.returnValue = '';
        }
        disposeRuntimes();
        disposePythonRuntime();
    });
}

async function init() {
    store = await openProjectStore();
    project = await store.load() || createProject();
    if (!project.currentMissionId || !getMission(project.currentMissionId)) project.currentMissionId = 'identidad';

    editor = createEditor({
        textarea: $('editor'),
        monacoHost: $('monaco-host'),
        onChange() {
            if (!currentFile) return;
            project.files[currentFile].content = editor.getValue();
            project.files[currentFile].updatedAt = isoNow();
            saveProject(true);
        },
        onCursor(position) { $('cursor-position').textContent = `Línea ${position.lineNumber}, columna ${position.column}`; }
    });
    guide = createGuide($('guide'), {
        onFinished: id => { if (id === 'identidad') guide.setMission('identidad', true); },
        onLessonAction: action => advanceLesson(action)
    });
    createWorld(project.worldSnapshot);
    bindUi();
    await setMission(project.currentMissionId, false);
    guide.show('intro');
    applyMobileView();
    setSaveStatus(store.persistent ? 'Proyecto local' : 'Memoria temporal: exporta tu proyecto');
    if (!store.persistent) feedback.toast('El almacenamiento persistente no está disponible. Exporta antes de salir.', 'error');

    window.nucleo = {
        getProject: () => JSON.parse(JSON.stringify(project)),
        runCurrentMission,
        setMission,
        selectFile,
        getEditorMode: () => editor.getMode(),
        getGuideText: () => guide.getCurrentText(),
        getLessonProgress: () => lesson ? lesson.getProgress() : null
    };
    window.nucleoReady = true;
}

init().catch(error => {
    console.error(error);
    feedback.addLog({ level: 'error', text: `No se pudo iniciar Núcleo: ${error.message}` });
    feedback.toast(error.message, 'error');
});
