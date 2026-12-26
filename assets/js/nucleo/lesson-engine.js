import { getLessonStep, getLessonSteps } from './lessons.js';

export function createLessonEngine(missionId, saved = {}) {
    const steps = getLessonSteps(missionId);
    if (!steps.length) throw new Error('No existe una aventura guiada para esta misión.');
    let index = Number.isInteger(saved.index) ? Math.max(0, Math.min(steps.length - 1, saved.index)) : 0;
    let done = saved.done === true;

    function getStep() {
        return { ...getLessonStep(missionId, index) };
    }

    return {
        getStep,
        getHint(level) {
            const safeLevel = Math.max(0, Math.min(3, Number.isFinite(level) ? level : 0));
            return getStep().hints[safeLevel];
        },
        complete(action) {
            const step = getStep();
            if (done) return { ok: false, reason: 'finished', step };
            if (step.requires !== action) return { ok: false, reason: 'wrong-action', required: step.requires, step };
            const last = index === steps.length - 1;
            if (last) done = true;
            else index++;
            return { ok: true, advanced: !last, finished: last, step: getStep() };
        },
        getProgress() {
            return {
                index,
                total: steps.length,
                phase: done ? 'Completado' : getStep().phase,
                done
            };
        },
        getState() {
            return { index, done, baseline: saved.baseline || null };
        }
    };
}
