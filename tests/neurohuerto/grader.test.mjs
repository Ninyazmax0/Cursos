import test from 'node:test';
import assert from 'node:assert/strict';
import { sigmoid, validateNeuron, evaluateTraining, evaluateXor, evaluateHidden, validateModel } from '../../assets/js/neurohuerto/grader.js';

test('sigmoide es estable y produce valores entre 0 y 1', () => {
  assert.equal(sigmoid(0), 0.5);
  assert.ok(sigmoid(1000) > 0.999);
  assert.ok(sigmoid(-1000) < 0.001);
});

test('una neurona válida calcula z y salida real', () => {
  const result = validateNeuron({ z: 2, output: sigmoid(2) });
  assert.equal(result.ok, true);
  assert.equal(validateNeuron({ z: 2, output: 0.2 }).ok, false);
});

test('el entrenamiento exige pesos cambiantes y pérdida descendente', () => {
  const result = evaluateTraining({ initialLoss: 0.8, finalLoss: 0.2, initialWeights: [0, 0], finalWeights: [0.4, -0.2], accuracy: 1 });
  assert.equal(result.ok, true);
  assert.equal(evaluateTraining({ initialLoss: 0.8, finalLoss: 0.8, initialWeights: [0], finalWeights: [0], accuracy: 1 }).ok, false);
});

test('una neurona simple falla XOR y una red oculta lo aprende', () => {
  assert.equal(evaluateXor({ predictions: [0, 0, 0, 0], targets: [0, 1, 1, 0] }).ok, true);
  assert.equal(evaluateXor({ predictions: [0, 1, 1, 0], targets: [0, 1, 1, 0] }).ok, false);
  assert.equal(evaluateHidden({ predictions: [0, 1, 1, 0], targets: [0, 1, 1, 0], initialLoss: 1, finalLoss: 0.1 }).ok, true);
});

test('el modelo exportado contiene arquitectura y pesos finitos', () => {
  const model = { architecture: [2, 2, 1], weights: [[[0.2, -0.1], [0.4, 0.3]], [[0.7], [-0.5]]], biases: [0.1, -0.2, 0.3], accuracy: 1 };
  assert.equal(validateModel(model).ok, true);
  assert.equal(validateModel({ architecture: [2, 1], weights: [], biases: [], accuracy: 1 }).ok, false);
});
