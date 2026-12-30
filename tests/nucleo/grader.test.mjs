import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBrain, evaluateInventory, summarizeStars } from '../../assets/js/nucleo/grader.js';

const brain = JSON.stringify({ nombre: 'Ari', color: '#7aa2f7', energia: 80, velocidad: 4 });

test('acepta una identidad válida sin exigir una solución textual', () => {
  const result = validateBrain(brain);
  assert.equal(result.ok, true);
  assert.equal(result.config.nombre, 'Ari');
  assert.equal(result.base, 1);
});

test('detecta JSON roto y valores fuera de rango', () => {
  assert.equal(validateBrain('{').ok, false);
  assert.equal(validateBrain(JSON.stringify({ nombre: '', color: 'url(x)', energia: 200, velocidad: 0 })).ok, false);
});

test('reconoce movimiento reducido como objetivo secreto solo con base perfecta', () => {
  const result = validateBrain(JSON.stringify({ nombre: 'Ari', color: 'violeta', energia: 100, velocidad: 10, accesibilidad: { reducirMovimiento: true } }));
  assert.equal(result.ok, true);
  assert.equal(result.secret, true);
  assert.equal(summarizeStars({ core: true, edge: true, integration: true, secret: result.secret }).secret, true);
  assert.equal(summarizeStars({ core: true, edge: false, integration: false, secret: true }).secret, false);
});

const ok = datos => ({ ok: true, datos, error: null });
const fail = (code, message) => ({ ok: false, datos: null, error: { code, message } });

test('abre los tres cofres por comportamiento y exige mejora extra para el secreto', () => {
  const calls = [
    { request: { accion: 'listar' }, response: ok({ inventario: [] }) },
    { request: { accion: 'agregar', objeto: { id: 'llave', nombre: 'Llave' } }, response: ok({ inventario: [{ id: 'llave' }] }) },
    { request: { accion: 'listar' }, response: ok({ inventario: [{ id: 'llave' }] }) },
    { request: { accion: 'agregar', objeto: null }, response: fail('OBJETO_INVALIDO', 'Falta el objeto') },
    { request: { accion: 'agregar', objeto: { id: 'llave', nombre: 'Llave' } }, response: ok({ inventario: [{ id: 'llave' }] }) },
    { request: { accion: 'listar' }, response: ok({ inventario: [{ id: 'llave' }] }) },
    { request: { accion: 'retirar', id: 'llave' }, response: ok({ inventario: [] }) },
    { request: { accion: 'retirar', id: 'llave' }, response: fail('NO_EXISTE', 'No existe') },
    { request: { accion: 'listar' }, response: ok({ inventario: [] }) }
  ];
  const result = evaluateInventory(calls);
  assert.deepEqual(result.chests.sort(), ['ambar', 'verde', 'violeta']);
  assert.equal(result.base, 3);
  assert.equal(result.secret, true);
});

test('una excepción no abre ámbar y un objeto preexistente no demuestra agregar', () => {
  const exception = evaluateInventory([
    { request: { accion: 'agregar', objeto: null }, response: { ...fail('ERROR_DE_EJECUCION', 'null'), _runtime_error: true } }
  ]);
  assert.equal(exception.chests.includes('ambar'), false);
  const preexisting = evaluateInventory([
    { request: { accion: 'listar' }, response: ok({ inventario: [{ id: 'llave' }] }) },
    { request: { accion: 'agregar', objeto: { id: 'llave' } }, response: ok({ inventario: [{ id: 'llave' }] }) },
    { request: { accion: 'listar' }, response: ok({ inventario: [{ id: 'llave' }] }) }
  ]);
  assert.equal(preexisting.chests.includes('verde'), false);
});

test('una secuencia incompleta no recibe estrellas de más', () => {
  const result = evaluateInventory([
    { request: { accion: 'listar' }, response: ok({ inventario: [] }) },
    { request: { accion: 'agregar', objeto: { id: 'gema' } }, response: ok({ inventario: [{ id: 'gema' }] }) },
    { request: { accion: 'listar' }, response: ok({ inventario: [{ id: 'gema' }] }) }
  ]);
  assert.deepEqual(result.chests, ['verde']);
  assert.equal(result.base, 1);
  assert.equal(result.secret, false);
});
