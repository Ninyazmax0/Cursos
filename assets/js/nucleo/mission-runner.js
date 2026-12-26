import { validateBrain, summarizeStars } from './grader.js';
import { runMovement, renderProfilePreview } from './runtime.js';

let disposePreview = null;

function missing(path) {
    return { ok: false, base: 0, secret: false, error: `Crea primero ${path}.`, tests: [{ label: path, status: 'fail' }] };
}

export async function runLearningMission(missionId, project, { game, feedback, previewHost }) {
    if (missionId === 'identidad') return runIdentity(project, game);
    if (missionId === 'movimiento') return runMovementMission(project, game, feedback);
    if (missionId === 'apariencia') return runAppearance(project, game, previewHost);
    throw new Error('La misión de inventario usa el runtime Python.');
}

function runIdentity(project, game) {
    const file = project.files['cerebro.json'];
    if (!file) return missing('cerebro.json');
    const validation = validateBrain(file.content);
    if (!validation.ok) {
        return {
            ok: false, base: 0, secret: false,
            error: validation.errors[0],
            tests: validation.errors.map(label => ({ label, status: 'fail' }))
        };
    }

    game.applyBrain(validation.config);
    game.applyBrain(validation.config);
    const snapshot = game.getSnapshot();
    const integration = snapshot.brain?.nombre === validation.config.nombre && snapshot.guardian.velocidad === validation.config.velocidad;
    const stars = summarizeStars({ core: true, edge: true, integration, secret: validation.secret });
    return {
        ok: true, base: stars.base, secret: stars.secret, error: '',
        tests: [
            { label: 'JSON válido', status: 'pass' },
            { label: 'Identidad aplicada', status: 'pass' },
            { label: 'Estado persistente', status: integration ? 'pass' : 'fail' }
        ]
    };
}

async function runMovementMission(project, game, feedback) {
    const file = project.files['movimiento.js'];
    if (!file) return missing('movimiento.js');
    const source = file.content;

    async function call(teclas, velocidad = 4) {
        const response = await runMovement(source, { teclas }, { velocidad });
        for (const entry of response.logs) feedback.addLog(entry);
        if (!response.ok) throw new Error(response.error);
        return response.result;
    }

    try {
        const right = await call(['ArrowRight']);
        const left = await call(['ArrowLeft']);
        const up = await call(['ArrowUp']);
        const down = await call(['ArrowDown']);
        const empty = await call([]);
        const fast = await call(['ArrowRight'], 8);
        const diagonal = await call(['ArrowRight', 'ArrowDown']);
        const wasd = await call(['w', 'd']);

        const core = right.x > 0 && left.x < 0 && up.y < 0 && down.y > 0;
        const edge = empty.x === 0 && empty.y === 0;
        const integration = fast.x > right.x && Number.isFinite(diagonal.x) && Number.isFinite(diagonal.y);
        const secret = wasd.x !== 0 || (Math.abs(diagonal.x) <= 4 && Math.abs(diagonal.y) <= 4 && diagonal.x !== 0 && diagonal.y !== 0);
        const stars = summarizeStars({ core, edge, integration, secret });
        const tests = [
            { label: 'Cuatro direcciones', status: core ? 'pass' : 'fail' },
            { label: 'Reposo estable', status: edge ? 'pass' : 'fail' },
            { label: 'Velocidad coherente', status: integration ? 'pass' : 'fail' }
        ];

        if (!core) return { ok: false, base: 0, secret: false, error: 'La función aún no responde correctamente a las cuatro flechas.', tests };

        game.setMovementHandler(async ({ estado, entrada }) => {
            const response = await runMovement(source, entrada, estado);
            if (!response.ok) throw new Error(response.error);
            return response.result;
        });
        game.setMovementEnabled(true);
        return { ok: true, base: stars.base, secret: stars.secret, error: '', tests };
    } catch (error) {
        return {
            ok: false, base: 0, secret: false, error: error.message,
            tests: [{ label: 'Contrato { x, y }', status: 'fail', detail: error.message }]
        };
    }
}

function runAppearance(project, game, previewHost) {
    const html = project.files['perfil.html'];
    const css = project.files['apariencia.css'];
    if (!html) return missing('perfil.html');
    if (!css) return missing('apariencia.css');

    if (disposePreview) disposePreview();
    const preview = renderProfilePreview(html.content, css.content);
    disposePreview = preview.dispose;
    previewHost.replaceChildren(preview.iframe);
    const data = preview.data;
    const cssSource = css.content.replace(/\/\*[\s\S]*?\*\//g, '');
    const source = `${html.content}\n${cssSource}`;
    const core = Boolean(data.nombre) && /\.perfil\b/.test(cssSource);
    const safe = !/<\s*(script|iframe|object|embed|link)\b|javascript:|expression\s*\(|url\s*\(\s*['"]?https?:/i.test(source);
    const integration = /display\s*:\s*(flex|grid)/.test(cssSource) && /(gap|padding)\s*:/.test(cssSource);
    const secret = /@media|prefers-reduced-motion|:focus-visible/.test(cssSource);
    const stars = summarizeStars({ core, edge: safe, integration, secret });
    const tests = [
        { label: 'Estructura del perfil', status: core ? 'pass' : 'fail' },
        { label: 'Preview confinada', status: safe ? 'pass' : 'fail' },
        { label: 'Diseño legible', status: integration ? 'pass' : 'fail' }
    ];

    if (!core) return { ok: false, base: 0, secret: false, error: 'Conserva #perfil-nombre y aplica estilos a .perfil.', tests };
    game.applyAppearance(data);
    return { ok: true, base: stars.base, secret: stars.secret, error: '', tests };
}
