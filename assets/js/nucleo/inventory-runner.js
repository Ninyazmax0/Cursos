import { runInventory } from './python-runtime.js';
import { evaluateInventory } from './grader.js';

const CALLS = [
    { accion: 'listar' },
    { accion: 'agregar', objeto: { id: 'llave', nombre: 'Llave del Núcleo' } },
    { accion: 'listar' },
    { accion: 'agregar', objeto: null },
    { accion: 'desconocida' },
    {},
    { accion: 'agregar', objeto: { id: 'llave', nombre: 'Llave del Núcleo' } },
    { accion: 'listar' },
    { accion: 'retirar', id: 'llave' },
    { accion: 'retirar', id: 'llave' },
    { accion: 'listar' }
];

export async function runInventoryMission(project, { game, feedback }) {
    const file = project.files['api/inventario.py'];
    if (!file) {
        return { ok: false, base: 0, secret: false, error: 'Crea primero api/inventario.py.', tests: [{ label: 'api/inventario.py', status: 'fail' }] };
    }

    const runtime = await runInventory(file.content, CALLS, { inventory: [], timeout: 2500 });
    for (const entry of runtime.logs) feedback.addLog(entry);

    if (!runtime.ok) {
        return {
            ok: false, base: 0, secret: false,
            error: runtime.error === 'timeout' ? 'La ejecución tardó demasiado y fue detenida. Revisa bucles o llamadas infinitas.' : runtime.error,
            tests: [{ label: 'Runtime Python', status: 'fail' }]
        };
    }

    const calls = CALLS.map((request, index) => ({ request, response: runtime.responses[index] }));
    for (const call of calls) {
        feedback.addLog({ level: 'api', text: `${call.request.accion} → ${JSON.stringify(call.response).slice(0, 500)}` });
    }

    const evaluation = evaluateInventory(calls);
    if (evaluation.base >= 1) {
        for (const id of evaluation.chests) game.openChest(id);
    }
    game.setInventory(runtime.inventory);

    const tests = ['verde', 'ambar', 'violeta'].map(id => ({
        label: `Cofre ${id}`,
        status: evaluation.chests.includes(id) ? 'pass' : 'fail',
        detail: id === 'verde' ? 'Agregar y listar' : id === 'ambar' ? 'Error estructurado' : 'Idempotencia o retirada'
    }));
    const ok = evaluation.base >= 1;
    return {
        ok,
        base: evaluation.base,
        secret: evaluation.secret,
        tests,
        error: ok ? '' : 'Todavía no se abre ningún cofre. Empieza por agregar un objeto válido y listar el inventario.'
    };
}
