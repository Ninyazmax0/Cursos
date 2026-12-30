export function sigmoid(z) {
    const safe = Math.max(-60, Math.min(60, z));
    return 1 / (1 + Math.exp(-safe));
}

export function validateNeuron(result) {
    if (!result || !Number.isFinite(result.z) || !Number.isFinite(result.output)) {
        return { ok: false, error: 'La neurona debe devolver z y una salida numérica.' };
    }
    const expected = sigmoid(result.z);
    if (Math.abs(result.output - expected) > 1e-6) {
        return { ok: false, error: 'La salida no corresponde a la activación sigmoide de z.' };
    }
    return { ok: true };
}

export function evaluateForward(outputs) {
    if (!Array.isArray(outputs) || outputs.length !== 2 || !outputs.every(Number.isFinite)) {
        return { ok: false, error: 'La capa debe devolver dos salidas numéricas, una por neurona.' };
    }
    if (!outputs.every(output => output >= 0 && output <= 1)) {
        return { ok: false, error: 'Cada salida debe estar entre 0 y 1 después de la activación.' };
    }
    return { ok: true };
}

export function evaluateTraining({ initialLoss, finalLoss, initialWeights, finalWeights, accuracy }) {
    const weightsChanged = JSON.stringify(initialWeights) !== JSON.stringify(finalWeights);
    const ok = Number.isFinite(initialLoss) && Number.isFinite(finalLoss) && finalLoss < initialLoss && weightsChanged && accuracy >= 0.75;
    return { ok, weightsChanged, lossDecreased: finalLoss < initialLoss, accuracy, initialLoss, finalLoss };
}

function accuracyOf(predictions, targets) {
    if (!Array.isArray(predictions) || !Array.isArray(targets) || predictions.length !== targets.length || !targets.length) return 0;
    const hits = targets.reduce((total, target, index) => total + (Number(predictions[index] >= 0.5 ? 1 : 0) === target ? 1 : 0), 0);
    return hits / targets.length;
}

export function evaluateXor({ predictions, targets }) {
    const accuracy = accuracyOf(predictions, targets);
    return { ok: accuracy < 1, accuracy, provesLimitation: accuracy < 1 };
}

export function evaluateHidden({ predictions, targets, initialLoss, finalLoss }) {
    const accuracy = accuracyOf(predictions, targets);
    const ok = accuracy >= 0.75 && Number.isFinite(initialLoss) && Number.isFinite(finalLoss) && finalLoss < initialLoss;
    return { ok, accuracy, lossDecreased: finalLoss < initialLoss };
}

function finiteTree(value) {
    if (typeof value === 'number') return Number.isFinite(value);
    if (Array.isArray(value)) return value.every(finiteTree);
    return false;
}

export function validateModel(model) {
    if (!model || JSON.stringify(model.architecture) !== JSON.stringify([2, 2, 1])) {
        return { ok: false, error: 'El modelo debe conservar la arquitectura [2, 2, 1].' };
    }
    if (!finiteTree(model.weights) || !finiteTree(model.biases)) {
        return { ok: false, error: 'Los pesos y sesgos deben ser números finitos.' };
    }
    if (!Number.isFinite(model.accuracy) || model.accuracy < 0.75) {
        return { ok: false, error: 'El modelo no alcanza la precisión mínima del 75%.' };
    }
    return { ok: true };
}
