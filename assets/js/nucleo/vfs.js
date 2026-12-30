import { validateBrain } from './grader.js';

const DB_NAME = 'arcadia-nucleo-v1';
const STORE_NAME = 'projects';
const MAX_FILES = 100;
const MAX_TOTAL_BYTES = 1024 * 1024;
const MAX_FILE_BYTES = 200 * 1024;
const MAX_SERIALIZED_BYTES = 2 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['.json', '.js', '.html', '.css', '.py', '.md', '.txt']);
const encoder = new TextEncoder();

export function createProject() {
    return {
        schemaVersion: 1,
        id: 'default',
        files: {},
        currentMissionId: 'identidad',
        stars: {},
        checkpoints: {},
        worldSnapshot: {},
        lessonProgress: {},
        updatedAt: null
    };
}

export function normalizeProjectPath(path) {
    if (typeof path !== 'string' || !path.trim() || path.includes('\0')) {
        throw new Error('La ruta del archivo no es válida.');
    }

    const normalized = path.trim().replace(/\\/g, '/').replace(/^\.\//, '');
    if (normalized.startsWith('/') || /^[A-Za-z]:/.test(normalized)) {
        throw new Error(`Ruta no permitida: ${path}`);
    }

    const segments = normalized.split('/');
    if (segments.some(segment => !segment || segment === '.' || segment === '..' || !/^[A-Za-z0-9_.-]+$/.test(segment))) {
        throw new Error(`Ruta con caracteres no permitidos: ${path}`);
    }

    const safePath = segments.join('/');
    const extension = safePath.slice(safePath.lastIndexOf('.')).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(extension)) {
        throw new Error(`Extensión no permitida: ${safePath}`);
    }

    return safePath;
}

function isRecord(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cloneJson(value) {
    return JSON.parse(JSON.stringify(value));
}

function validateWorldSnapshot(snapshot) {
    if (snapshot.brain != null) {
        const result = validateBrain(JSON.stringify(snapshot.brain));
        if (!result.ok) throw new Error(`worldSnapshot contiene una identidad inválida: ${result.errors[0]}`);
    }
    if (snapshot.chests !== undefined &&
        (!Array.isArray(snapshot.chests) || snapshot.chests.some(id => !['verde', 'ambar', 'violeta'].includes(id)))) {
        throw new Error('worldSnapshot contiene cofres inválidos.');
    }
    if (snapshot.guardian !== undefined) {
        if (!isRecord(snapshot.guardian) ||
            (snapshot.guardian.x !== undefined && !Number.isFinite(snapshot.guardian.x)) ||
            (snapshot.guardian.y !== undefined && !Number.isFinite(snapshot.guardian.y))) {
            throw new Error('worldSnapshot contiene una posición inválida.');
        }
    }
    if (snapshot.inventory !== undefined) {
        if (!Array.isArray(snapshot.inventory) || snapshot.inventory.length > 50 ||
            snapshot.inventory.some(item => !isRecord(item) || typeof item.id !== 'string' || typeof item.nombre !== 'string')) {
            throw new Error('worldSnapshot contiene un inventario inválido.');
        }
    }
    if (snapshot.appearance !== undefined &&
        (!isRecord(snapshot.appearance) || typeof snapshot.appearance.nombre !== 'string' || typeof snapshot.appearance.lema !== 'string')) {
        throw new Error('worldSnapshot contiene una apariencia inválida.');
    }
}

function validateStarsAndCheckpoints(project) {
    for (const [id, value] of Object.entries(project.stars)) {
        if (!isRecord(value) || !Number.isInteger(value.base) || value.base < 0 || value.base > 3 || typeof value.secret !== 'boolean') {
            throw new Error(`Las estrellas de ${id} no son válidas.`);
        }
    }
    for (const [id, checkpoint] of Object.entries(project.checkpoints)) {
        if (!isRecord(checkpoint) || !isRecord(checkpoint.files)) {
            throw new Error(`El checkpoint ${id} no contiene archivos válidos.`);
        }
        for (const [path, file] of Object.entries(checkpoint.files)) {
            normalizeProjectPath(path);
            if (!isRecord(file) || typeof file.content !== 'string' || encoder.encode(file.content).byteLength > MAX_FILE_BYTES) {
                throw new Error(`El checkpoint ${id} contiene un archivo inválido: ${path}`);
            }
        }
    }
}

function validateLessonProgress(progress) {
    if (progress === undefined) return;
    if (!isRecord(progress)) throw new Error('El progreso de lecciones no es válido.');
    for (const [id, value] of Object.entries(progress)) {
        if (!isRecord(value) || !Number.isInteger(value.index) || value.index < 0 || value.index > 8 || typeof value.done !== 'boolean') {
            throw new Error(`El progreso de la lección ${id} no es válido.`);
        }
        if (value.baseline !== undefined && value.baseline !== null && typeof value.baseline !== 'string') {
            throw new Error(`La referencia de la lección ${id} no es válida.`);
        }
    }
}

export function validateProject(project) {
    if (!isRecord(project) || project.schemaVersion !== 1) {
        throw new Error('La versión del proyecto no es compatible.');
    }
    if (project.id !== 'default') {
        throw new Error('El proyecto debe usar el identificador interno default.');
    }
    if (!isRecord(project.files)) {
        throw new Error('El proyecto no contiene una lista de archivos válida.');
    }

    const entries = Object.entries(project.files);
    if (entries.length > MAX_FILES) {
        throw new Error(`El proyecto supera el máximo de ${MAX_FILES} archivos.`);
    }

    let totalBytes = 0;
    for (const [rawPath, file] of entries) {
        normalizeProjectPath(rawPath);
        if (!isRecord(file) || typeof file.content !== 'string') {
            throw new Error(`El contenido de ${rawPath} no es texto válido.`);
        }
        const bytes = encoder.encode(file.content).byteLength;
        if (bytes > MAX_FILE_BYTES) {
            throw new Error(`${rawPath} supera el máximo de 200 KiB por archivo.`);
        }
        totalBytes += bytes;
    }

    if (totalBytes > MAX_TOTAL_BYTES) {
        throw new Error('El proyecto supera el máximo de 1 MiB de contenido.');
    }
    if (typeof project.currentMissionId !== 'string' || !project.currentMissionId) {
        throw new Error('La misión actual no es válida.');
    }
    for (const key of ['stars', 'checkpoints', 'worldSnapshot']) {
        if (!isRecord(project[key])) {
            throw new Error(`La sección ${key} no es válida.`);
        }
    }
    validateWorldSnapshot(project.worldSnapshot);
    validateStarsAndCheckpoints(project);
    validateLessonProgress(project.lessonProgress);
    if (encoder.encode(JSON.stringify(project)).byteLength > MAX_SERIALIZED_BYTES) {
        throw new Error('El proyecto serializado supera el máximo de 2 MiB, incluidos checkpoints.');
    }

    return true;
}

export function serializeProject(project) {
    validateProject(project);
    return JSON.stringify(project, null, 2);
}

export function parseProjectImport(text) {
    if (typeof text !== 'string') {
        throw new Error('La importación no contiene texto JSON.');
    }

    let raw;
    try {
        raw = JSON.parse(text);
    } catch {
        throw new Error('El archivo no contiene JSON válido.');
    }

    raw.id = 'default';
    validateProject(raw);
    const project = createProject();
    project.currentMissionId = raw.currentMissionId;
    project.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : null;
    project.stars = cloneJson(raw.stars);
    project.checkpoints = cloneJson(raw.checkpoints);
    project.worldSnapshot = cloneJson(raw.worldSnapshot);
    project.lessonProgress = raw.lessonProgress ? cloneJson(raw.lessonProgress) : {};

    for (const [rawPath, file] of Object.entries(raw.files)) {
        const path = normalizeProjectPath(rawPath);
        project.files[path] = {
            content: file.content,
            updatedAt: typeof file.updatedAt === 'string' ? file.updatedAt : null
        };
    }

    return project;
}

function createMemoryStore() {
    let current = null;
    return {
        persistent: false,
        async load() {
            return current ? cloneJson(current) : null;
        },
        async save(project) {
            validateProject(project);
            current = cloneJson(project);
        },
        async clear() {
            current = null;
        }
    };
}

function requestToPromise(request) {
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('Error de IndexedDB.'));
    });
}

function transactionToPromise(transaction) {
    return new Promise((resolve, reject) => {
        transaction.oncomplete = () => resolve();
        transaction.onabort = () => reject(transaction.error || new Error('La transacción de guardado fue cancelada.'));
        transaction.onerror = () => reject(transaction.error || new Error('La transacción de guardado falló.'));
    });
}

async function createIndexedDbStore() {
    const db = await new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains(STORE_NAME)) {
                request.result.createObjectStore(STORE_NAME, { keyPath: 'id' });
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('No se pudo abrir IndexedDB.'));
    });

    return {
        persistent: true,
        async load() {
            const transaction = db.transaction(STORE_NAME, 'readonly');
            const project = await requestToPromise(transaction.objectStore(STORE_NAME).get('default'));
            if (!project) return null;
            validateProject(project);
            return project;
        },
        async save(project) {
            validateProject(project);
            const transaction = db.transaction(STORE_NAME, 'readwrite');
            transaction.objectStore(STORE_NAME).put(cloneJson(project));
            await transactionToPromise(transaction);
        },
        async clear() {
            const transaction = db.transaction(STORE_NAME, 'readwrite');
            transaction.objectStore(STORE_NAME).delete('default');
            await transactionToPromise(transaction);
        }
    };
}

export async function openProjectStore(options = {}) {
    if (options.forceMemory || typeof indexedDB === 'undefined') {
        return createMemoryStore();
    }

    try {
        return await createIndexedDbStore();
    } catch {
        return createMemoryStore();
    }
}
