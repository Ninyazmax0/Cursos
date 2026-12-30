const COLORS = new Set(['violeta', 'dorado', 'cian', 'verde', 'rosa']);

export function summarizeStars({ core, edge, integration, secret }) {
    let base = 0;
    if (core) base = 1;
    if (base === 1 && edge) base = 2;
    if (base === 2 && integration) base = 3;
    return { base, secret: base === 3 && Boolean(secret) };
}

export function validateBrain(text) {
    let config;
    try {
        config = JSON.parse(text);
    } catch {
        return { ok: false, base: 0, secret: false, errors: ['El JSON no está bien formado. Revisa comas y comillas.'] };
    }

    const errors = [];
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
        errors.push('La raíz debe ser un objeto JSON.');
    } else {
        if (typeof config.nombre !== 'string' || !config.nombre.trim() || config.nombre.trim().length > 24) {
            errors.push('nombre debe tener entre 1 y 24 caracteres.');
        }
        const validHex = typeof config.color === 'string' && /^#[0-9a-f]{6}$/i.test(config.color);
        if (!validHex && !COLORS.has(config.color)) {
            errors.push('color debe ser violeta, dorado, cian, verde, rosa o un hexadecimal #RRGGBB.');
        }
        if (!Number.isFinite(config.energia) || config.energia < 1 || config.energia > 100) {
            errors.push('energia debe ser un número entre 1 y 100.');
        }
        if (!Number.isFinite(config.velocidad) || config.velocidad < 1 || config.velocidad > 10) {
            errors.push('velocidad debe ser un número entre 1 y 10.');
        }
        if (config.accesibilidad !== undefined &&
            (!config.accesibilidad || typeof config.accesibilidad !== 'object' ||
             typeof config.accesibilidad.reducirMovimiento !== 'boolean')) {
            errors.push('accesibilidad.reducirMovimiento debe ser true o false.');
        }
    }

    if (errors.length) return { ok: false, base: 0, secret: false, errors };

    config.nombre = config.nombre.trim();
    return {
        ok: true,
        base: 1,
        secret: config.accesibilidad?.reducirMovimiento === true,
        errors: [],
        config
    };
}

function responseIsValid(response) {
    return response && typeof response.ok === 'boolean' &&
        Object.prototype.hasOwnProperty.call(response, 'datos') &&
        Object.prototype.hasOwnProperty.call(response, 'error');
}

function inventoryFrom(response) {
    if (!responseIsValid(response) || !response.ok) return null;
    if (Array.isArray(response.datos)) return response.datos;
    if (response.datos && Array.isArray(response.datos.inventario)) return response.datos.inventario;
    return null;
}

function structuredError(response) {
    return responseIsValid(response) && response.ok === false && response._runtime_error !== true && response.error &&
        typeof response.error.code === 'string' && response.error.code &&
        typeof response.error.message === 'string' && response.error.message;
}

export function evaluateInventory(calls) {
    const validCalls = Array.isArray(calls) ? calls : [];
    const green = validCalls.some((call, index) => {
        const id = call.request?.objeto?.id;
        if (call.request?.accion !== 'agregar' || !id || !call.response?.ok) return false;
        const previous = validCalls.slice(0, index).filter(previousCall => previousCall.request?.accion === 'listar');
        const hasBaseline = previous.some(previousCall => inventoryFrom(previousCall.response) !== null);
        const existedBefore = previous.some(previousCall =>
            (inventoryFrom(previousCall.response) || []).some(item => item?.id === id)
        );
        const addedAfter = validCalls.slice(index + 1).some(later =>
            later.request?.accion === 'listar' &&
            (inventoryFrom(later.response) || []).some(item => item?.id === id)
        );
        return hasBaseline && !existedBefore && addedAfter;
    });

    const amber = validCalls.some(call => structuredError(call.response));

    let idempotent = false;
    let removal = false;
    let missingRemovalError = false;

    for (let i = 0; i < validCalls.length; i++) {
        const first = validCalls[i];
        const id = first.request?.objeto?.id;
        if (first.request?.accion !== 'agregar' || !id || !first.response?.ok) continue;

        for (let j = i + 1; j < validCalls.length; j++) {
            const second = validCalls[j];
            if (second.request?.accion === 'agregar' && second.request?.objeto?.id === id && second.response?.ok) {
                const duplicateSeen = validCalls.slice(j + 1).some(later =>
                    later.request?.accion === 'listar' &&
                    (inventoryFrom(later.response) || []).filter(item => item?.id === id).length === 1
                );
                if (duplicateSeen) idempotent = true;
            }
            if (second.request?.accion === 'retirar' && second.request?.id === id && second.response?.ok) {
                const existedBeforeRemoval = validCalls.slice(0, j).some(later =>
                    later.request?.accion === 'listar' &&
                    (inventoryFrom(later.response) || []).some(item => item?.id === id)
                );
                const removed = existedBeforeRemoval && validCalls.slice(j + 1).some(later =>
                    later.request?.accion === 'listar' &&
                    !(inventoryFrom(later.response) || []).some(item => item?.id === id)
                );
                if (removed) removal = true;
            }
            if (second.request?.accion === 'retirar' && second.request?.id === id && structuredError(second.response)) {
                missingRemovalError = true;
            }
        }
    }

    const violet = idempotent || removal;
    const chests = [];
    if (green) chests.push('verde');
    if (amber) chests.push('ambar');
    if (violet) chests.push('violeta');

    const stars = summarizeStars({ core: green, edge: amber, integration: violet, secret: idempotent && removal && missingRemovalError });
    return { chests, base: stars.base, secret: stars.secret, idempotent, removal };
}
