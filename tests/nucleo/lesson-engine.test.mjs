import test from 'node:test';
import assert from 'node:assert/strict';
import { createLessonEngine } from '../../assets/js/nucleo/lesson-engine.js';
import { getLessonStep } from '../../assets/js/nucleo/lessons.js';

test('empieza desde cero con humor y no permite ejecutar para saltarse la explicación', () => {
  const lesson = createLessonEngine('movimiento');
  assert.match(lesson.getStep().text, /dedos/i);
  assert.equal(lesson.complete('run').ok, false);
  assert.equal(lesson.complete('acknowledge').ok, true);
  assert.equal(lesson.getStep().type, 'demo');
});

test('exige la acción real de cada paso y avanza en orden', () => {
  const lesson = createLessonEngine('movimiento');
  lesson.complete('acknowledge');
  assert.equal(lesson.complete('edit').ok, false);
  lesson.complete('demo');
  lesson.complete('acknowledge');
  assert.equal(lesson.complete('edit').ok, true);
  lesson.complete('acknowledge');
  assert.equal(lesson.complete('run').ok, true);
  lesson.complete('predict');
  assert.equal(lesson.getStep().type, 'edit');
});

test('ofrece cuatro pistas distintas y limita el nivel', () => {
  const lesson = createLessonEngine('movimiento');
  const hints = [0, 1, 2, 3].map(level => lesson.getHint(level));
  assert.equal(new Set(hints).size, 4);
  assert.equal(lesson.getHint(99), hints[3]);
  assert.equal(lesson.getHint(-4), hints[0]);
});

test('el ejemplo no entrega la solución completa de movimiento', () => {
  const lesson = createLessonEngine('movimiento');
  const step = getLessonStep('movimiento', 1);
  assert.ok(step.example);
  assert.equal(step.example.includes('ArrowDown'), false);
});

test('el progreso tiene una fase visible por etapa', () => {
  const lesson = createLessonEngine('movimiento');
  assert.equal(lesson.getProgress().phase, 'Entiendo');
  lesson.complete('acknowledge');
  assert.equal(lesson.getProgress().phase, 'Planeo');
});
